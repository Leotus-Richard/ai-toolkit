---
name: kubernetes-autoscaling-review
description: "Review a Kubernetes workload's autoscaling: requests and limits, horizontal, vertical, event-driven and node-level scalers, the disruption budget and shutdown timing. Returns findings field by field and what cannot be judged without usage data. Use before enabling or changing a scaler."
metadata:
  version: "1.0.0"
  author: "Leotus-Richard"
  tags: [workflow]
---

# Kubernetes autoscaling review

## Prerequisites

- **Inputs.** The workload manifest with its full pod template: every container's `resources`, probes, lifecycle hooks, `terminationGracePeriodSeconds` and scheduling constraints. Every scaler that targets it: HorizontalPodAutoscaler, VerticalPodAutoscaler, KEDA ScaledObject or ScaledJob. The PodDisruptionBudget. The node-level scaler's settings where they touch this workload: Cluster Autoscaler flags and pod annotations, or the Karpenter NodePool. The load shape in a sentence or two: steady, daily cycle, bursts and their length, queue-driven, time to become ready. For a chart, the rendered manifests.
- **Versions.** Kubernetes, KEDA, the Vertical Pod Autoscaler and the node autoscaler, when known. Several rules depend on them.
- **Tools.** None are required. The review works from supplied files. With cluster access, `kubectl get` and `kubectl describe` show live state.
- **Limits.** This skill reads and reports. It leaves the workload, its scalers, its budget and the nodes as they are. A change is a proposal for the owner. A value that depends on real usage is reported as something to measure, not as a recommended number.

## Instructions

1. **Map scalers to targets and list what is missing.** For each scaler record its target (`scaleTargetRef` or `targetRef`), its metric and its bounds. List what was not supplied. Manifests cannot show three things: defaults added at admission (a LimitRange or a mutating webhook can add requests), settings on the controllers themselves (for example a cluster-wide scale-down window), and live usage. Mark each finding `from manifests` or `observed in cluster`.
2. **Check requests and limits against the scaler's metric.** Read every container in the pod template, sidecars included.
   - A utilisation target is a percentage of the request. When any container lacks a request for the scaled resource, utilisation is undefined and the horizontal scaler takes no action on that metric. A limit without a request counts as a request equal to the limit, unless a namespace default supplies one. A `ContainerResource` metric reads only the container it names.
   - A CPU limit caps usage, so utilisation cannot rise above limit ÷ request. A target at or above that ratio never triggers a scale-up.
   - A CPU limit turns extra load into throttling. Report it when latency is the scaling signal, and ask for the reason behind the limit when none is given.
   - Node autoscalers add and remove nodes from requests, not from usage. A pod without requests adds nothing to that sum.
3. **Find scaler conflicts.** One controller may own a replica count, and one may own a container's requests.
   - A horizontal scaler on CPU or memory together with a vertical scaler that manages the same resource in any mode other than `Off`.
   - Two HorizontalPodAutoscalers, a hand-written one beside a KEDA ScaledObject, or two ScaledObjects on one target. More than one VerticalPodAutoscaler matching the same pods.
   - A `replicas` value in a workload manifest that is re-applied while a scaler owns the count. Each apply resets it.
4. **Check bounds, stabilisation and scale-down.** Use [scaler fields](references/scaler-fields.md) for defaults and version notes.
   - Minimum and maximum are set on purpose. A KEDA ScaledObject without `minReplicaCount` scales to zero. That suits a queue consumer. For a service that answers requests synchronously it is a finding, unless something holds requests while no replica runs.
   - A HorizontalPodAutoscaler without a `behavior` block scales down through a 300-second stabilisation window by default, so an absent block is not a finding. Flag a window set to zero or to less than the gap between bursts when the load is described as spiky, `selectPolicy: Disabled`, and a scale-up window or policy that delays the reaction to a burst.
   - In KEDA, `cooldownPeriod` governs only the last step to zero. Scale-down between one and many replicas follows the `behavior` block inside `horizontalPodAutoscalerConfig`, under `advanced`.
   - With several metrics the largest proposal wins, and a metric that cannot be read stops scale-down. Check what happens when the metric source fails: KEDA `fallback` (its coverage depends on the version) and any pause annotation left on the object.
   - Add up the reaction time: metric collection, the scaler's interval, scheduling, node launch, image pull and start-up. When the sum is longer than the burst, scaling cannot absorb the burst and the workload needs standing headroom. List the sum as needing measurement.
5. **Compare minimums with the disruption budget.** Use [disruption and node scaling](references/disruption-and-node-scaling.md).
   - Work out the evictions the budget allows when the workload sits at the scaler's minimum. Zero means no node can be drained or consolidated while it holds one of these pods. `maxUnavailable: 0`, `minAvailable: 100%`, and `minAvailable` equal to the minimum replica count all give zero.
   - A budget covers evictions requested through the Eviction API. It does not stop a node being reclaimed or failing, and it does not hold back a scaler that lowers the replica count.
   - With a minimum of one replica, an eviction the budget allows is an outage until a replacement is ready, and one it refuses stalls the drain. On interruptible nodes the provider reclaims the node regardless of the budget. Check that replicas above one cannot all land on one node.
   - Check what the node-level scaler may evict and what blocks it: budgets, opt-out annotations, node expiry and forced termination deadlines.
6. **Check start-up and termination timing.**
   - The termination grace period covers the `preStop` hook and the container's own shutdown, in that order. A hook that runs as long as the grace period leaves the application no time after the termination signal.
   - The grace period has to fit the shortest deadline that applies: the provider's notice on interruptible nodes and any limit the node-level scaler sets. Take the notice period from the user or the provider's documentation.
   - A workload that is slow to start needs a start-up probe, or a readiness probe that passes only after warm-up, so that the scaler does not read the start-up CPU peak as load. Start-up time is part of the reaction time in step 4.
7. **Report.** One row per finding, in the order of the steps:

   | Column | Content |
   | --- | --- |
   | Object and field | Kind, name and field path, for example `HorizontalPodAutoscaler/orders-api .spec.minReplicas` |
   | Found | The value in the manifest, or "not set" with the default that applies |
   | Rule | The rule it breaks, with the version it holds for when that matters |
   | Consequence | What happens, and under which load or disruption |
   | Proposed change | The field to change. Give a value only when the manifests determine it |
   | Evidence | `from manifests` or `observed in cluster`, and a read-only command that shows it when one exists |

   Then three lists. **Reviewed, no finding:** the fields checked and found consistent. **Cannot be judged without usage data:** whether requests match real use, whether the metric follows load, the right target, minimum and maximum, window lengths, start-up time, reaction time against burst length, and capacity downstream at the maximum. Name the measurement that would settle each. **Not supplied:** the inputs that were missing.

   What a disruption means for the service's objectives and recovery targets belongs to `reliability-design-review`. This review stops at the fields.

## Examples

Input: three manifests and the note "daily cycle, quiet at night".

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders-api
  namespace: shop
spec:
  selector:
    matchLabels:
      app: orders-api
  template:
    metadata:
      labels:
        app: orders-api
    spec:
      terminationGracePeriodSeconds: 30
      containers:
      - name: api
        image: registry.example/orders-api:4.2.0
        resources:
          requests:
            cpu: 500m
            memory: 512Mi
          limits:
            memory: 512Mi
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: orders-api
  namespace: shop
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: orders-api
  minReplicas: 3
  maxReplicas: 12
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 65
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: orders-api
  namespace: shop
spec:
  minAvailable: 3
  selector:
    matchLabels:
      app: orders-api
```

Expected result, in short:

| Object and field | Found | Rule | Consequence | Proposed change | Evidence |
| --- | --- | --- | --- | --- | --- |
| `PodDisruptionBudget/orders-api .spec.minAvailable` against `HorizontalPodAutoscaler/orders-api .spec.minReplicas` | Both 3 | The budget must allow at least one eviction at the scaler's minimum | Whenever the workload sits at three replicas, which the note says happens at night, no eviction is allowed and node drains and consolidation stall on its nodes | Replace `minAvailable: 3` with `maxUnavailable: 1`, or raise `minReplicas` to 4 | From manifests. `kubectl get pdb orders-api -n shop` shows `ALLOWED DISRUPTIONS` 0 at three replicas |

- **Reviewed, no finding:** the only container has a CPU request, so the utilisation target is defined. No CPU limit. `behavior` is absent, so scale-down uses the default 300-second window. One scaler owns the replica count.
- **Cannot be judged without usage data:** whether 500m matches real use, whether 65% leaves room for the morning rise, time to become ready against the rate of that rise, and whether twelve replicas fit the capacity downstream.
- **Not supplied:** probes, the node-level scaler's settings, the node capacity type and the versions in use.

## Troubleshooting

| Symptom | Cause | Solution |
| --- | --- | --- |
| The manifest has no requests, but live pods show them | A LimitRange or a mutating webhook added defaults at admission | Read a live pod with `kubectl get pod <name> -o yaml`, report the admitted values, and note that namespace defaults are not sized for this workload |
| A workload has a hand-written HorizontalPodAutoscaler and one named `keda-hpa-<name>` | KEDA creates its own for each ScaledObject | Report the conflict and leave the choice of controller to the owner |
| A chart was supplied instead of rendered manifests | Values decide which scalers and limits exist | Ask for the rendered output or the values in use. Do not review a branch whose condition is unknown |
| `ALLOWED DISRUPTIONS` is 0 although spare replicas run | The budget's selector does not match the pod labels, two budgets select the same pods, or pods are not Ready | Compare the selector with the template labels, list the budgets in the namespace, and check pod readiness |
| The component versions are unknown | Several rules changed between releases | Give the reading for each side of the version boundary and ask for the version |
| The load shape was not given | Stabilisation, scale to zero and headroom cannot be judged without it | State the assumption used, and move the affected checks to the "cannot be judged" list |
| The user asks for the right request size or target value | That needs usage data | Name the measurement and the period to observe. Do not supply a number |

## Left to a person

Some writing and some judgments belong to a person.

- Do not write a changelog or a comment on a pull request. They are written for people to understand the work, so refuse and leave them to the person.
- Emails and Teams chat messages are drafts only. Prepare the text and let the person send it.
- A work item can be written, but do not set or change its size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high). A person sets those.
- Wiki documentation and comments in code are fine.

This does not otherwise change the output this skill defines.
