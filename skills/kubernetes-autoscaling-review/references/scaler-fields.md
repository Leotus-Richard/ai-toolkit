# Scaler fields

Checked on 15 December 2026 against the Kubernetes documentation (then describing v1.37), the Vertical Pod Autoscaler documentation on the main branch of `kubernetes/autoscaler` (its feature notes then reached VPA 1.7.0) and the KEDA documentation for v2.21. Each project changes these fields between releases. State the version a finding relies on, and where the version is unknown say so.

## Requests and limits

- The scheduler places a pod by its requests. Limits are enforced on the node: CPU above the limit is throttled, and a container above its memory limit can be killed.
- A limit with no request gives a request equal to the limit, unless an admission default supplies one.
- A LimitRange sets default requests and limits when a pod is admitted. It does not touch pods that already run, and its defaults are per namespace, not per workload.
- A pod where no container has any request or limit is in the BestEffort class and is evicted first when its node runs short. Under node pressure only pods using more than their requests are candidates.
- Node autoscalers provision and consolidate from requests. They do not read usage.
- Changing a container's CPU and memory in place, without recreating the pod, is stable from Kubernetes v1.35 and was beta from v1.33. Confirm the cluster version before assuming a new request avoids a new pod.

## HorizontalPodAutoscaler (`autoscaling/v2`)

The controller compares the current metric with the target and proposes `ceil(current replicas × current value ÷ target value)`. It skips a change while the ratio is within the tolerance.

| Field | Default and rule | Flag when |
| --- | --- | --- |
| `spec.scaleTargetRef` | Must name the workload | It names an object another scaler also targets |
| `spec.minReplicas` | 1 | It is 1 for a workload that must survive the loss of a pod. It is 0 without an Object or External metric, or on a cluster where the `HPAScaleToZero` feature gate is off. The concept page lists the gate as beta and on by default from v1.37, alpha before that. The API reference on the same date still called it alpha, so confirm on the cluster |
| `spec.maxReplicas` | Required | It equals the minimum, or nobody has stated what the cluster and the systems downstream can carry at that count |
| `metrics[].resource` with `target.type: Utilization` | A percentage of the summed requests of the pod's containers | A container lacks the request. A busy container can also hide behind an idle sidecar, because usage is summed over the pod |
| `metrics[].containerResource` | Reads one named container. Stable from v1.30 | The named container is missing from the pod template |
| Several entries in `metrics` | The largest proposal is used. If one metric cannot be read and the others propose fewer replicas, nothing is removed | A loose second threshold keeps the count high |
| `behavior.scaleDown.stabilizationWindowSeconds` | 300 when not set, range 0 to 3600. The controller acts on the highest proposal within the window. The controller-manager flag `--horizontal-pod-autoscaler-downscale-stabilization` changes the default for the whole cluster | It is 0 or shorter than the gap between bursts for a spiky load |
| `behavior.scaleDown.policies`, `selectPolicy` | By default all replicas above the minimum may go in one step once the window allows it. `selectPolicy: Min` picks the gentlest policy and `Disabled` stops scale-down | `Disabled` is set without a stated reason, or no rate policy protects a workload that is slow to start |
| `behavior.scaleUp` | No stabilisation window when not set, and a default rate of four pods or double the count per period, whichever is more | A window or a tight policy delays the reaction to a burst |
| `behavior.*.tolerance` | Cluster-wide default 10%. The per-object field first appeared in v1.33 and is stable in v1.37 | It is set on a cluster older than v1.33 |

Other behaviour to keep in mind:

- The control loop runs every 15 seconds by default.
- For CPU, a pod that is not yet Ready, or whose latest sample predates readiness, is set aside. The windows for this are cluster-wide flags. A start-up probe that passes only after warm-up keeps the start-up CPU peak out of the calculation.
- Remove `spec.replicas` from a Deployment or StatefulSet manifest once a scaler owns the count. Removing it carelessly can drop the workload to one replica for a moment, so follow the documented migration.

## VerticalPodAutoscaler (`autoscaling.k8s.io/v1`)

It is installed separately. The recommender computes requests from usage history, the updater applies them, and an admission webhook sets them on new pods.

| Field | Default and rule | Flag when |
| --- | --- | --- |
| `updatePolicy.updateMode: Off` | Recommends only. Read `.status.recommendation` | Never a conflict with a horizontal scaler |
| `Initial` | Sets requests when a pod is created and leaves running pods alone | A horizontal scaler uses the same resource |
| `Recreate` | Evicts pods to apply new requests | The workload cannot lose a pod, or a horizontal scaler uses the same resource |
| `InPlaceOrRecreate` | Resizes in place and falls back to eviction. Alpha in VPA 1.4.0, beta in 1.5.0, generally available in 1.6.0. Needs Kubernetes v1.33 or later | The versions in use are older |
| `InPlace` | Resizes in place and never evicts. Alpha in VPA 1.7.0, behind a feature gate | It is used as if it were stable |
| `Auto` | Deprecated since VPA 1.4.0 and equal to `Recreate` | It appears in a manifest. Propose an explicit mode |
| `updatePolicy.minReplicas` | The updater evicts only while at least this many replicas are alive. The global default is 2 | A single-replica workload expects updates, or the value is lowered to 1 without accepting a restart on every update |
| `resourcePolicy.containerPolicies[].minAllowed`, `maxAllowed` | Bounds on the recommendation | `maxAllowed` is missing. A recommendation larger than any node leaves the pod pending |
| `controlledResources` | CPU and memory when not set | It overlaps the resource a horizontal scaler uses |
| `controlledValues` | `RequestsAndLimits`: the limit moves with the request and keeps their ratio. `RequestsOnly` leaves limits alone | The moving limit breaks an assumption made elsewhere, for example a utilisation ceiling |

Further limits stated by the project: do not combine it with a horizontal scaler on the same resource (different resources, or custom and external metrics, are fine), it does not act on pods without a controller, more than one object matching a pod is undefined, and evictions by the updater respect the disruption budget.

## KEDA (`keda.sh/v1alpha1`)

A ScaledObject makes KEDA create and own a HorizontalPodAutoscaler named `keda-hpa-<name>` unless another name is set. KEDA decides between zero and one replica. That HorizontalPodAutoscaler decides between one and the maximum.

| Field | Default and rule | Flag when |
| --- | --- | --- |
| `spec.minReplicaCount` | 0 | The workload answers synchronous requests and nothing holds them while it is at zero |
| `spec.maxReplicaCount` | 100 | The default was never compared with real capacity |
| `spec.idleReplicaCount` | Only 0 is supported, and it must be below the minimum | Any other value |
| `spec.pollingInterval` | 30 seconds | It is long compared with the burst the workload must catch from zero |
| `spec.cooldownPeriod` | 300 seconds after the last active trigger, and only before the step to zero | It is shorter than the time to finish the last item of work |
| Activation values (`activation...` in a trigger) | 0. Ignored when the minimum is 1 or more | The activation value is higher than the scaling threshold. The workload then drops to zero while work remains |
| `advanced.horizontalPodAutoscalerConfig.behavior` | Passed to the generated HorizontalPodAutoscaler | The same checks as `behavior` above |
| `fallback` | Sets a replica count after `failureThreshold` failed reads. Up to v2.17 it works only for triggers of metric type `AverageValue`. From v2.18 it also covers `Value`. It never covers `cpu` and `memory` triggers, and never a ScaledJob | A workload relies on it with a trigger type or version it does not cover |
| `triggers[].type: cpu` or `memory` | Needs requests or limits on the pods. Cannot take the workload to zero unless another kind of trigger is present | Requests are missing, or the minimum is 0 with only these triggers |
| `advanced.scalingModifiers` | The formula's result replaces the metrics of the individual triggers. Every trigger used in the formula needs a `name` | A trigger is expected to scale on its own beside the formula |
| Annotations `autoscaling.keda.sh/paused`, `paused-replicas`, `paused-scale-in`, `paused-scale-out` | Stop scaling, entirely or in one direction | One is present in a manifest meant for normal operation |
| `triggers[].authenticationRef` | Points to a TriggerAuthentication | Access keys sit in the trigger metadata instead |

KEDA's admission webhook rejects a ScaledObject whose target is already scaled by another ScaledObject or by a HorizontalPodAutoscaler, and one with a `cpu` or `memory` trigger on a Deployment or StatefulSet without requests. Where the webhook is not running, neither check is made.

For work that runs long and must not be cut off, the generated scaler cannot choose which replica to remove. The two documented options are to finish the item inside the termination grace period, or to run each item as a job through a ScaledJob.
