# Disruption and node scaling

Checked on 15 December 2026 against the Kubernetes documentation (then describing v1.37), the Cluster Autoscaler FAQ on the main branch of `kubernetes/autoscaler`, and the Karpenter documentation for v1.15. Node autoscalers differ by version and by cloud provider. State which one a finding relies on.

## What a disruption budget covers

| Event | Does the budget apply? |
| --- | --- |
| Eviction through the Eviction API: `kubectl drain`, a node autoscaler consolidating or replacing a node, the vertical autoscaler's updater | Yes. An eviction that would break the budget is refused and retried |
| A scaler lowering the replica count, a rolling update, deleting a pod or its workload directly | No. These removals do not go through the Eviction API. Pods made unavailable by a rolling update still count against the budget for later evictions |
| A node failing, a provider reclaiming an interruptible node, eviction because the node ran short of resources | No. They cannot be prevented, and they count against the budget |

## Allowed evictions at the scaler's minimum

Use the scaler's minimum replica count as the number of desired replicas.

| Budget | Evictions allowed at the minimum | Note |
| --- | --- | --- |
| `minAvailable: N` | minimum − N | Zero or less means none |
| `minAvailable: P%` | minimum − P% of the minimum, rounded up | `50%` with a minimum of 1 keeps the one pod and allows none |
| `maxUnavailable: N` | N | `0` allows none at any scale |
| `maxUnavailable: P%` | P% of the minimum, rounded up | Rounding up allows at least one eviction for any percentage above zero, also with a single replica |

- A budget that allows none blocks every drain of a node that holds one of the pods. The drain does not complete until the budget changes or the pod goes away.
- `maxUnavailable` follows the replica count as it changes, so it suits a scaled workload better than a fixed `minAvailable`.
- The selector has to match the pod template's labels. A pod matched by two budgets cannot be evicted at all.
- `unhealthyPodEvictionPolicy` defaults to `IfHealthyBudget`: pods that run but are not Ready can be evicted only while the workload has its desired number of healthy pods, so a workload that never becomes Ready blocks drains. `AlwaysAllow` lets such pods be evicted. The field is stable from v1.31.
- With cluster access, `kubectl get pdb -n <namespace>` shows the current figure in the `ALLOWED DISRUPTIONS` column.

## Single replicas and interruptible nodes

- With one replica and no budget, each eviction is an outage that lasts until a new pod is Ready. With one replica and a budget that allows none, node maintenance stalls instead. Neither is wrong by itself. Report which one the manifests choose and ask whether it was meant.
- A provider reclaims an interruptible node after a short notice and without regard to budgets. Several nodes can go in the same window. Count the replicas left if every interruptible node holding this workload goes at once.
- Two replicas protect only when they cannot share a node or a zone. Look for a topology spread constraint or pod anti-affinity that is required, not preferred.
- The notice period is set by the provider. Take it from the user or from the provider's documentation and record it as an input. Karpenter's documentation gives two minutes for EC2 Spot.

## Termination timing

The sequence for a pod that is evicted or otherwise removed:

1. The grace period starts. Its default is 30 seconds (`terminationGracePeriodSeconds`).
2. The `preStop` hook runs, if one is defined. The termination signal is sent only after the hook returns.
3. The container receives the termination signal and shuts down.
4. When the grace period ends, anything still running is killed. A hook still running at that moment gets one extension of two seconds.

In parallel the pod's endpoint is marked as terminating and not ready, so Services stop sending it new traffic.

Checks:

- Hook time plus shutdown time has to fit inside the grace period. A hook that sleeps for the whole period leaves no time for step 3.
- The grace period has to fit inside the shortest deadline that applies to the node: the provider's notice on interruptible capacity, Cluster Autoscaler's limit, or Karpenter's node-level `terminationGracePeriod`.
- A workload whose items take longer than any grace period it can be given needs a different shape, such as one job per item, or checkpoints. Say so and leave the design to the owner.

## Cluster Autoscaler

- It adds nodes when pods cannot be scheduled for lack of resources. It never reacts to CPU or memory usage.
- It treats a node as removable when the sum of requests on it is below a threshold (50% of allocatable by default, `--scale-down-utilization-threshold`), every pod on it can move elsewhere, and this has held for 10 minutes by default.
- It does not remove a node that holds a pod with a budget that allows no eviction, a pod annotated `cluster-autoscaler.kubernetes.io/safe-to-evict: "false"`, a pod without a controller, a pod with local storage (unless annotated as safe), or a pod that fits nowhere else. By default a `kube-system` pod without a budget has the same effect. Report such a pod as pinning its node.
- It evicts through the Eviction API and honours budgets. It gives pods at most 10 minutes to terminate by default (`--max-graceful-termination-sec`), after which the node goes anyway.
- The reaction time and thresholds are flags on the autoscaler. When they were not supplied, list them as not assessed.

## Karpenter

- It sizes nodes from pod requests and launches them for pods that cannot be scheduled.
- **Graceful methods** are consolidation, drift and, in recent versions, node repair. They are rate-limited by the NodePool's own budgets, and consolidation and drift respect disruption budgets on pods. **Forceful methods** are expiry (`expireAfter`, 720 hours by default), provider interruption and manual node deletion. NodePool budgets do not limit them.
- A pod with a blocking budget, or with the annotation `karpenter.sh/do-not-disrupt: "true"`, keeps its node out of consolidation. The same pod delays the drain of an expired node, at most until the NodePool's `terminationGracePeriod`: Karpenter deletes the pod in time for its own grace period to end by that deadline. Without a `terminationGracePeriod`, such a pod can hold an expired node indefinitely.
- When the NodePool sets `terminationGracePeriod`, drift may also take a node with blocked pods, and a pod whose own grace period is longer than the node's is cut short.
- **NodePool budgets** (`spec.disruption.budgets`): when the list is absent, one budget of `nodes: 10%` applies. A budget without `reasons` covers every reason. A budget with `reasons` (`Empty`, `Drifted`, `Underutilized`, and `Unhealthy` in recent versions) covers only those. For each reason Karpenter takes the smallest allowance among the budgets that cover it. The documentation gives no allowance for a reason that no budget covers, and in the source on the date above such a reason is not limited. Report it as "not limited by the supplied budgets", propose a budget without reasons as a ceiling, and ask the owner to confirm for their version.
- A budget of `nodes: "0"` with no schedule and no `reasons` stops all graceful disruption. Schedules are in UTC.
- **Drift:** a change to the NodePool's node template marks existing nodes as drifted, and drifted nodes are replaced within the budgets. Labels and taints are part of the template. A change to requirements drifts only the nodes that no longer satisfy them. The fields that do not cause drift are `spec.weight`, `spec.limits` and everything under `spec.disruption`. Treat an edit to template labels or taints as a rollout of the nodes, and confirm it for the version in use.
- Consolidation starts as soon as a node qualifies when `consolidateAfter` is `0s`, the documented default in v1.15. For a workload that scales in and out within minutes, a longer value reduces churn at the cost of idle capacity. The right value needs usage data.
- Preferred anti-affinity and preferred topology spread can hold back consolidation. Report them when the owner expects nodes to be reclaimed.
