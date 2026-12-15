# Source

Original AI-SKILLS workflow contributed under Apache-2.0. The following references inform the treatment of service objectives, recovery objectives and exercises.

- [Google SRE Workbook, Implementing SLOs](https://sre.google/workbook/implementing-slos/)
- [AWS Well-Architected, Define recovery objectives for downtime and data loss](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_objective_defined_recovery.html)
- [AWS Well-Architected, Test disaster recovery implementation](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_dr_tested.html)

## Changes in 1.1.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 1.2.0 (15 December 2026)

What changed, in terms a reader can check against `SKILL.md`:

- The description also names the telemetry behind an indicator and the rollout and rollback plan. Requests it matched before still match.
- Prerequisites list four optional inputs: telemetry pipeline and sampling settings, provider service agreements, the rollout and rollback plan, and workload manifests. None is required.
- Step 1 points to the new `references/kubernetes-disruption.md` for services on autoscaled or interruptible Kubernetes nodes.
- Step 2 checks the telemetry behind a service level indicator before its value is accepted: pipeline health in the window, complete counts in place of sampled ones, attributes that join the signals, a walk from metric to trace to log, an objective scoped to a user journey, and a load test or injected fault that moved the signal.
- Step 3 walks three failure scopes, records what bounds data loss for each data store, and computes what a provider agreement permits instead of adopting its figure as the target.
- A new step 4 checks a rollout strategy against what it needs and requires a stated rollback path and trigger. The former step 4 is now step 5 and its text is unchanged.
- Two examples and four troubleshooting rows cover the new checks.
- Two reference files are new: `references/kubernetes-disruption.md` and `references/agent-release.md`.
- The text names two other skills of this library as optional: `observability-design-review` for signal design and `kubernetes-autoscaling-review` for scaler, request and disruption-budget fields. Neither is required.

The review still reads and reports. It runs no drill, drain, rollout or rollback.

Works that informed this change:

- *Observability in the AI-Native Era* by Andreas Grabner, Hilliary Lipsig, Robert Rati, Max Körbächer (telemetry pipeline health, sampling, joining attributes, proving a signal under load)
- *Cloud Native Anti-Patterns* by Gerald Bachlmayr, Aiden Ziegelaar, Alan Blockley, Bojan Zivic (tracing across every hop, failure scopes, data-loss bounds per store, provider agreements)
- *The Platform Engineering Playbook* (objectives that report green while a journey fails)
- *Observability for Platform Engineers* by Weave Intelligence (the idea of checking signal quality and linking; no figure from it is used)
- *CI/CD Design Patterns* by Garima Bajpai, Michel Schildmeijer, Muktesh Mishra, Pawel Piwosz (what each rollout strategy needs, rollback paths and triggers)
- *Kubernetes Autoscaling* by Christian Melendez (node disruption, graceful shutdown and replacement time in `references/kubernetes-disruption.md`)
- *30 Agents Every AI Engineer Must Build* by Imran Ahmad (what an agent rollback has to restore and what a canary has to compare in `references/agent-release.md`)
- *Kubernetes - An Enterprise Guide, Third Edition* by Marc Boorshtein, Scott Surovich, and *The Kubernetes Bible* by Gineesh Madapparambath, Russ McKendrick (backup and restore scenarios used for eval cases only)

These works come from the repository owner's reading library and are named as attribution. The added text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill. Where a book and the upstream documentation differed, the documentation was followed.

Upstream documentation checked on 15 December 2026 for every Kubernetes and autoscaler statement in `references/kubernetes-disruption.md`:

- [Disruptions](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/): voluntary and involuntary disruptions, what a PodDisruptionBudget limits, that involuntary losses count against it, that direct deletion bypasses it, and that rolling updates are not limited by it.
- [Specifying a Disruption Budget for your Application](https://kubernetes.io/docs/tasks/run-application/configure-pdb/): a budget that allows zero evictions keeps a node drain from completing.
- [API-initiated Eviction](https://kubernetes.io/docs/concepts/scheduling-eviction/api-eviction/): an eviction is always allowed when no budget covers the pod.
- [Termination of Pods](https://kubernetes.io/docs/concepts/workloads/pods/pod-termination/): the 30-second default grace period, the order of the `preStop` hook, the TERM signal and the kill, and when endpoint updates start.
- [Container Lifecycle Hooks](https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/): the grace period covers the hook and the container stop together.
- [Pod Topology Spread Constraints](https://kubernetes.io/docs/concepts/scheduling-eviction/topology-spread-constraints/): `DoNotSchedule` and `ScheduleAnyway`, and that constraints are not kept when pods are removed.
- [Running in multiple zones](https://kubernetes.io/docs/setup/best-practices/multiple-zones/): a pod that claims a zonal volume is placed in that volume's zone.
- [Node Shutdowns](https://kubernetes.io/docs/concepts/cluster-administration/node-shutdown/): graceful node shutdown is inactive until configured, and what happens to StatefulSet pods and volumes after an undetected shutdown.
- [Node Autoscaling](https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/): what consolidation does and that it considers requests, not usage.
- [Karpenter, Disruption](https://karpenter.sh/docs/concepts/disruption/), version 1.15, which documents the AWS integration: which disruption methods NodePool budgets rate-limit, the default budget, expiry and interruption handling, and the NodePool `terminationGracePeriod`.
- [Cluster Autoscaler FAQ](https://github.com/kubernetes-sigs/cluster-autoscaler/blob/main/pkg/FAQ.md): evictions go through the Eviction API and a node is kept when an eviction fails.

Left out because the documentation does not settle them: what Karpenter allows for a disruption reason that no budget names, and provider notice periods for interruptible capacity, which the reference treats as an input.

Limits of the evidence. The skill and both reference files were not run against a model. `evals/reliability-design-review/evals.json` holds 15 cases that have not been run. No manifest was applied to a cluster and no drain, interruption drill, rollout or rollback was performed. `references/agent-release.md` rests on established release practice and names no provider behavior. The downtime figures in the examples are arithmetic over the stated window.
