# Source and contribution notes

Written for this repository and contributed under Apache-2.0 (`LICENSE.txt`) on 15 December 2026.

## Works that informed it

- *Kubernetes Autoscaling* by Christian Melendez (which settings to review together: requests as the basis of every scaler, scaler conflicts, scale to zero, reaction time, disruption budgets against node-level scaling, shutdown timing)

This work comes from the repository owner's reading library and is named as attribution. The skill's text is original wording for this repository. No sentence, table, figure or example from it is reproduced, none is bundled, and it is not presented as endorsing this skill.

The field-by-field report, the list of what cannot be judged without usage data, the arithmetic for evictions at the scaler's minimum and the rule that the skill only reads are this repository's own.

## Upstream documentation checked

Every statement about Kubernetes or an autoscaler was checked on 15 December 2026 against the project's own documentation, listed below. Where the work above and the documentation differed, or the documentation was more recent, the skill follows the documentation and states the version.

Kubernetes (the pages then described v1.37):

- [Horizontal Pod Autoscaling](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/): utilisation as a share of requests, behaviour when a request is missing, the replica formula and tolerance, several metrics, readiness handling, the default scale-up and scale-down behaviour, stabilisation windows, scale to zero, `spec.replicas` under a scaler.
- [HorizontalPodAutoscaler v2 API reference](https://kubernetes.io/docs/reference/kubernetes-api/workload-resources/horizontal-pod-autoscaler-v2/): defaults and ranges of `minReplicas` and `stabilizationWindowSeconds`.
- [Vertical Pod Autoscaling](https://kubernetes.io/docs/concepts/workloads/autoscaling/vertical-pod-autoscale/): update modes and their status, resource policies, eviction with regard to disruption budgets.
- [Resource Management for Pods and Containers](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/): how requests and limits are enforced, and a limit without a request.
- [Pod Quality of Service Classes](https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/) and [Limit Ranges](https://kubernetes.io/docs/concepts/policy/limit-range/): eviction order under node pressure, and defaults applied at admission.
- [Resize CPU and Memory Resources assigned to Containers](https://kubernetes.io/docs/tasks/configure-pod-container/resize-container-resources/): the version in which in-place resize became stable.
- [Disruptions](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/) and [Specifying a Disruption Budget for your Application](https://kubernetes.io/docs/tasks/run-application/configure-pdb/): voluntary and involuntary disruptions, what a budget limits, rounding of percentages, budgets that allow no eviction, overlapping selectors, the unhealthy pod eviction policy, the status columns.
- [API-initiated Eviction](https://kubernetes.io/docs/concepts/scheduling-eviction/api-eviction/): refusal of an eviction that would break a budget.
- [Termination of Pods](https://kubernetes.io/docs/concepts/workloads/pods/pod-termination/) and [Container Lifecycle Hooks](https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/): the order of the `preStop` hook and the termination signal, the default grace period, the two-second extension, terminating endpoints.
- [Node Autoscaling](https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/): node autoscalers act on requests, not usage.

Vertical Pod Autoscaler (main branch of `kubernetes/autoscaler`):

- [Known limitations](https://github.com/kubernetes/autoscaler/blob/master/vertical-pod-autoscaler/docs/known-limitations.md): use with a horizontal scaler on the same resource, pods without a controller, recommendations larger than a node, several objects matching one pod.
- [Features](https://github.com/kubernetes/autoscaler/blob/master/vertical-pod-autoscaler/docs/features.md), [API reference](https://github.com/kubernetes/autoscaler/blob/master/vertical-pod-autoscaler/docs/api.md) and [flags](https://github.com/kubernetes/autoscaler/blob/master/vertical-pod-autoscaler/docs/flags.md): the status of `InPlaceOrRecreate` by release, `updatePolicy.minReplicas`, the updater's default of two replicas.

Cluster Autoscaler:

- [Frequently Asked Questions](https://github.com/kubernetes/autoscaler/blob/master/cluster-autoscaler/FAQ.md): what triggers a scale-up, when a node counts as unneeded, which pods keep a node from being removed, eviction with regard to budgets, the limit on graceful termination.

KEDA (v2.21, and v2.15 to v2.20 for the `fallback` field):

- [ScaledObject specification](https://keda.sh/docs/2.21/reference/scaledobject-spec/): defaults of the replica counts, intervals and cool-down, `fallback` and the metric types it covers, the generated HorizontalPodAutoscaler and its `behavior`, scaling modifiers. The `fallback` text was compared across the versions named above: it covers only `AverageValue` triggers up to v2.17 and both metric types from v2.18.
- [Scaling Deployments, StatefulSets & Custom Resources](https://keda.sh/docs/2.21/concepts/scaling-deployments/): pause annotations, activation against scaling thresholds, long-running work.
- [Admission Webhooks](https://keda.sh/docs/2.21/concepts/admission-webhooks/): rejection of a second scaler on one target and of resource triggers without requests.
- [CPU scaler](https://keda.sh/docs/2.21/scalers/cpu/): the need for requests, and scale to zero with resource triggers.

Karpenter (v1.15):

- [Disruption](https://karpenter.sh/docs/concepts/disruption/): graceful and forceful methods, consolidation defaults, drift and the fields excluded from it, expiry, interruption and the EC2 Spot notice, the node-level termination grace period, NodePool budgets and reasons, pod-level controls.
- [Scheduling](https://karpenter.sh/docs/concepts/scheduling/): node sizing from requests.
- [`nodepool.go` in `kubernetes-sigs/karpenter`](https://github.com/kubernetes-sigs/karpenter/blob/main/pkg/apis/v1/nodepool.go) and the [drift design note](https://github.com/kubernetes-sigs/karpenter/blob/main/designs/drift.md): read because the documentation does not say what limits a disruption reason that no budget names, nor list labels and taints among the drifted fields. In the source on that date such a reason has no limit, and the design note lists labels and taints as fields that drift. The skill words both points as something to confirm for the version in use.

## Evidence

The skill was not run against a model. `evals/kubernetes-autoscaling-review/evals.json` holds 17 cases that have not been run. The example manifests were not applied to a cluster, and no scaler was observed acting on them. Provider notice periods for interruptible nodes were not checked beyond the EC2 Spot figure in Karpenter's documentation; the skill treats the notice as an input.

Bundled files: `LICENSE.txt`, `SKILL.md`, `SOURCE.md`, `references/scaler-fields.md`, `references/disruption-and-node-scaling.md`.
