# Services on autoscaled or interruptible Kubernetes nodes

Use this when the service under review runs on Kubernetes nodes that a node autoscaler adds and removes, or on capacity the provider can reclaim at short notice. It covers what node loss means for the service's objective. A field-by-field review of scalers, resource requests and budgets is a separate task.

This is a reading of manifests and settings. It applies nothing, drains no node and changes no budget.

The Kubernetes statements below were checked against the Kubernetes documentation, and the autoscaler statements against the Karpenter v1.15 and Cluster Autoscaler documentation, on 15 December 2026. Confirm them against the versions the cluster runs.

## Inputs

- The workload manifests: replica count, pod template, PodDisruptionBudget, spread or anti-affinity rules.
- The node pool or node autoscaler settings and the capacity type.
- The provider's interruption notice for that capacity type. It differs by provider, so record it as an input with its source.
- The measured time from pod creation to ready, including a node launch.
- The approved objective and its window.

Mark a missing input as not assessed. Do not fill it with a typical value.

## Two kinds of node loss

| Kind | Examples | What limits it |
| --- | --- | --- |
| Voluntary | A drain for an upgrade or repair, a node autoscaler consolidating underused nodes, a node replaced because its configuration changed | Evictions made through the Eviction API respect a PodDisruptionBudget. A node autoscaler may add its own rate limit. |
| Involuntary | Hardware or kernel failure, a virtual machine that disappears, reclaimed interruptible capacity, a network partition | A PodDisruptionBudget cannot prevent it. Pods lost this way still count against the budget. |

Deleting a pod or its Deployment directly bypasses the budget. A rolling update of the workload is limited by the workload's own update settings, not by the budget.

## Checks

1. **Surviving capacity.** Count the replicas that stay ready when the nodes that can fail together are lost: one node, every node in one zone, or several interruptible nodes reclaimed inside one notice period. The availability floor has to come from the replica count and placement. With one replica, every node loss is an outage that lasts until a replacement is ready.
2. **Disruption budget.** Without a budget, the Eviction API allows every eviction of the service's pods, so any limit on a drain has to come from the platform. A budget that allows zero evictions, which is `maxUnavailable` of 0 or `minAvailable` of 100% or the replica count, means a drain of a node running those pods never completes. Check that the selector matches the pods and that the budget leaves at least one pod evictable while the floor from check 1 holds.
3. **Graceful termination.** An evicted pod is given its `terminationGracePeriodSeconds`, 30 seconds unless set. A `preStop` hook runs first and its time counts against the same period. The TERM signal follows, and anything still running when the period ends is killed. Endpoint updates start when shutdown starts and not before it. Add the hook's wait, the time to finish in-flight work and any deregistration delay of an external load balancer, and compare the total with the grace period.
4. **Interruption notice.** On interruptible capacity, compare the same total with the provider's notice. Ask what drains the node when the notice arrives. Karpenter's documentation describes this for its AWS integration when interruption handling is enabled. The kubelet's graceful node shutdown acts on a detected system shutdown and is inactive until both of its grace-period settings are non-zero. If nothing drains the node, treat the shutdown sequence as not run.
5. **Spreading.** A topology spread constraint with `whenUnsatisfiable: DoNotSchedule` is a requirement. `ScheduleAnyway` is a preference and guarantees nothing. Constraints are applied when a pod is scheduled, so later removals can leave replicas uneven. With a required constraint, a pod that cannot be placed within the allowed skew stays unscheduled, so each zone needs capacity the node autoscaler is allowed to provide.
6. **Replacement time.** After an involuntary loss the capacity gap lasts for node launch, registration, image pull, application start and readiness. Use a measured figure. Compare it with the load the remaining replicas must carry and with the objective.
7. **Stateful placement.** A pod that claims a zonal persistent volume can only be placed in that volume's zone, so its replacement needs capacity there. Ask how the pod and its volume move after an abrupt node loss. The Kubernetes documentation describes StatefulSet pods left terminating, with their volumes still attached, when a node shuts down undetected. Whether the platform clears that state automatically is a question for its owner.
8. **Consolidation and enforced lifetimes.** Consolidation removes nodes whose pods can run elsewhere, so evictions are routine and not confined to upgrades. It considers resource requests, not measured usage. Record how often it acts and what limits it. In Karpenter, NodePool disruption budgets rate-limit consolidation, drift and node repair, with one budget of 10% of nodes when none is defined. They do not limit node expiry or interruption handling, and neither of those waits for a replacement node to be ready. A NodePool `terminationGracePeriod` sets a drain deadline. Pods still on the node are deleted in time to meet it, including pods behind a blocking budget. Cluster Autoscaler evicts through the Eviction API and leaves the node in place when an eviction fails. For another autoscaler, ask for the equivalent settings.

## What it means for the objective

- A disruption budget limits how many pods voluntary evictions take at once. It is not an availability guarantee, and it cannot keep pods running on a node the provider reclaims.
- Estimate the cost of routine node churn. Multiply the evictions per window by the requests lost per eviction, or for a single replica by the replacement time. Compare the product with the error allowance of the objective over the same window and state both figures with the window. The interruption and consolidation rates are inputs from the provider or the fleet's history.
- A shutdown that fits inside the notice protects in-flight requests. It does not answer the recovery time question, which is about restoring the journey after capacity is lost. Report the two separately.

## Evidence

Manifests and autoscaler settings are design evidence. Behavior is shown by a drain or an interruption drill on the design revision, during which the user journey's indicator is watched and the application's shutdown log is read. The review proposes the drill and its pass criteria. The operations owner runs it.

With read access to the cluster, read-only queries such as `kubectl get poddisruptionbudgets` can confirm what is deployed. Without it, work from the supplied files and say what could not be observed.
