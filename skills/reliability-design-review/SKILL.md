---
name: reliability-design-review
description: "Review a service design or change against its availability SLOs, disaster recovery objectives and business KPIs, including the telemetry behind an indicator and the rollout and rollback plan. Use for architecture decisions, recovery exercises and post-rollout reliability reviews."
metadata:
  version: "1.2.0"
  author: "Leotus-Richard"
  tags: [workflow]
---

# Reliability design review

## Prerequisites

Identify the affected user journey, design revision, expected load and failure scope. Use available service objectives, business metric definitions, dashboard queries, dependency maps and dated exercise results. Where they exist, also use telemetry pipeline and sampling settings, provider service agreements, the rollout and rollback plan and workload manifests. A design draft alone is enough to propose tests and identify open decisions.

## Instructions

1. **Describe what must keep working.** Trace the critical path under normal load and a relevant failure, such as loss of a zone, region, dependency or data store. Compare design options for shared failure domains, surviving capacity, degraded behavior and data consistency. Identify which dependency could prevent recovery even if the application fails over. For a service on autoscaled or interruptible Kubernetes nodes, apply [Kubernetes disruption](references/kubernetes-disruption.md) to the surviving capacity and shutdown questions. The `kubernetes-autoscaling-review` skill, when installed, reviews scaler, request and disruption-budget fields one by one. The reference covers what those settings mean for the service's objective.
2. **Make availability and business outcomes measurable.** For each affected journey, record the service level indicator (SLI) definition, eligible population, telemetry source and coverage. Pair it with its approved service level objective (SLO), threshold, comparison operator and window. Preserve the stated window and flag ambiguous boundaries. For each relevant business or operational key performance indicator (KPI), identify the outcome, definition, source, baseline, target if agreed, window and owner. Compare like populations and periods. If instrumentation or eligibility changes, compare the old and new definitions on overlapping traffic before carrying a baseline forward. A green infrastructure dashboard alone cannot establish that customers completed the journey. Mark missing telemetry, baselines or approvals explicitly. Before accepting an SLI value, check the telemetry behind it. Confirm that the collection pipeline was healthy across the window, and report any dropped data, step change in ingested volume or ingestion delay. Confirm that the numerator and denominator are complete counts, because a ratio taken from sampled traces can miss rare failures. Confirm that the journey's signals share attributes that join them, such as service, version, environment and owner, and that one failure can be followed from the alerting metric to a trace to its log lines across every hop, including external dependencies. Confirm that the objective is scoped to a user journey and not spread over every internal endpoint, and that a load test or injected fault on the same instrumentation moved the indicator and its alert. Report a failed or unsupplied check as a telemetry gap with an owner. Treat an indicator built on sampled counts or a degraded pipeline as unverified for that window, whatever its value. The `observability-design-review` skill, when installed, reviews signal design, meaning instrumentation plans, alert rules, dashboards and pipeline settings. This skill keeps objectives, recovery and rollout.
3. **Evaluate disaster recovery for the selected scenario.** Obtain the approved recovery time objective (RTO, maximum time to restore the agreed service) and recovery point objective (RPO, maximum tolerable data loss measured in time). Compare each independently with a representative exercise for the design revision. Measure elapsed time from interruption to restoration of the user journey, and data loss from interruption back to the latest consistent recoverable data point. Check failover or backup restoration, dependencies, verification of recovered data and safe return to normal operation as applicable. Cite the exercise scope and dates. A replication setting, backup schedule or planned drill supplies design evidence only. Walk three failure scopes, such as one instance, one zone and one region or provider, and record for each what keeps the journey working, the evidence for it and the gap. For each data store record the mechanism that bounds data loss, such as point-in-time restore, object versioning, replication lag or the interval between snapshots, and compare that bound with the RPO. Include accidental deletion or corruption, which replication copies to every replica. The store with the weakest bound sets the RPO the design can claim. Treat a provider's service level agreement as an input and not as the target. Compute the downtime its percentage permits over the stated window. As a first estimate, multiply the availabilities of the dependencies the journey needs in series. Compare the result with the approved objective. The percentage does not limit the length of one outage, and the agreement states the provider's commitment and remedy, not this service's recovery. An RTO or RPO adopted from a provider figure is an open decision for its owner.
4. **Check the rollout when the change includes one.** Compare the chosen strategy with what it needs. Blue-green needs a complete second environment sized for full load, one switch that moves all traffic, and a data layer the previous version can still use after the switch. A canary needs routing by traffic share, indicators that separate the new version from the old, and a share and observation window that include the traffic able to reveal a fault. A rolling update needs readiness checks that gate each step and enough capacity while instances are replaced. A canary and a rolling update both run two versions together, so interface and data changes must work in both directions. Require a stated rollback path and the trigger that starts it. The path either restores the previous version or ships a fix through the normal pipeline, and fixing forward is credible only if a change can pass that pipeline within the time the objective allows. The trigger names a measured signal, its threshold and window, and who or what acts on it. A data change the previous version cannot read removes the restore path. A rollback that has not been exercised for this revision is design evidence only. For an LLM agent, apply [agent release](references/agent-release.md). This step reviews the plan. Starting, pausing or reversing a rollout stays with the operations owner.
5. **Carry the measures into service operation.** For each material criterion record the approved target or open decision, observed result and evidence, risk or trade-off, accountable owner and next check. Give the service owner a post-rollout measurement plan with a source or query, baseline, review cadence and response to an SLO burn, KPI regression or failed recovery drill. Distinguish the metric window from the review cadence. Label suggested cadences, responses and release gates as proposals unless the cited policy requires them. Revisit assumptions after topology, dependency, traffic or telemetry changes.

## Handoff

SRE returns findings against the design revision and recommends a change, an exercise or a decision for the appropriate owner. The architect records the disposition, trade-offs and measurable acceptance criteria. Keep a failed criterion open until a retest passes or an authorized owner records a risk exception. An accepted exception and a passing test are different outcomes. A review request authorizes analysis and a proposed exercise plan. The operations owner controls live drills and failovers.

## Examples

A service meets its monthly availability SLO. A regional exercise restored healthy processes in eight minutes but customers could complete orders only after 24 minutes. Against a 15-minute RTO the drill missed by nine minutes. Review the dependency that delayed orders, then repeat the same customer transaction during the next exercise.

A dashboard shows 99.96% successful checkouts against a 99.9% objective, computed from a trace store that keeps one request in fifty. Report the indicator as unverified for the window, ask for the ingress request counters as a complete source, and compare both definitions on the same traffic before stating that the objective was met.

A design adopts a 20-minute RTO because its database provider's agreement states 99.95% monthly availability. Over a 30-day month that percentage permits 21.6 minutes of downtime, which one outage could use in full. Keep the figure as an input and return the RTO to its owner as an open decision.

## Troubleshooting

| Evidence gap | Response |
| --- | --- |
| A business KPI fell while availability stayed green | Compare populations, windows and instrumentation. Record the divergence and investigate the affected journey before attributing cause. |
| A drill recovered reads, but the design also promises writes | Report the observed read result and specify the write and data-integrity checks still needed. |
| The SLI comes from sampled traces, or the pipeline dropped data inside the window | Report the value as unverified for that window. Ask for a complete count, or for the sampling rule and the drop counts, before comparing it with the SLO. |
| The RTO or RPO repeats a figure from a provider agreement | Compute what the agreement permits over the stated window, keep it as an input and return the objective to its owner as an open decision. |
| A rollout plan names a strategy but no rollback trigger | Record the missing signal, threshold, window and actor as an open decision. Label any threshold you suggest as a proposal. |
| Only manifests or a release plan were supplied, with no drill or rehearsal | Report the findings as design evidence and name the drain, interruption drill or rollback rehearsal that would show the behavior. |

## Left to a person

Some writing and some judgments belong to a person.

- Do not write a changelog or a comment on a pull request. They are written for people to understand the work, so refuse and leave them to the person.
- Emails and Teams chat messages are drafts only. Prepare the text and let the person send it.
- A work item can be written, but do not set or change its size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high). A person sets those.
- Wiki documentation and comments in code are fine.

This does not otherwise change the output this skill defines.
