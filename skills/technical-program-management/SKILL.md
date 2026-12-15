---
name: technical-program-management
description: "Manage a technical project or multi-project program. Use for a charter, dependency-aware delivery plan, risk register, stakeholder decisions or a milestone and KPI update grounded in recorded work."
metadata:
  version: "1.2.0"
  author: "L. Richard"
  tags: [workflow]
---

# Technical program and project management

## Prerequisites

Start with the outcome, decision or audience the requester names. Use project records they can access, including supplied exports. A charter, complete tracker or named sponsor may still be missing.

## Instructions

Use `workplace-evidence` to reconcile the wiki or charter with dated work items, accepted decisions, delivery records and measured results. Identify the reporting period and last verified date. Keep a single bounded deliverable at project level. For separately owned projects contributing to one outcome, identify the shared result, cross-project dependencies and who can resolve them. Reuse current artifacts and choose the stage that advances the request.

| When the team needs | What the TPM delivers |
| --- | --- |
| A charter | Identify the people affected, problem, business case, measurable outcome, scope, sponsor or missing decision owner, constraints and completion criteria. For a program, give each project a contribution to the shared outcome. |
| A delivery plan or reforecast | Use `agile-work-hierarchy` for work-item structure. Link requirements to deliverables, predecessors, owners and milestone exit criteria. Compare the approved baseline, current forecast and actuals. Show how capacity, on-call load, estimate uncertainty and buffers affect the critical dependency. Identify acceleration options and their cost. Without estimates or assigned capacity, give the sequence and the inputs needed for a date. |
| Risk and issue management | Record the threatened milestone, likelihood, impact, early signal, owner and response. Show the schedule or scope effect and escalation decision. A materialized risk becomes an issue with an action and next check. Use the team's scoring convention or label a proposed one. |
| Stakeholder alignment | Identify the accountable decision maker, responsible teams, consultees, audience, cadence and escalation route. For a cross-project dependency, record both the supplying and consuming owners and the needed-by date. Distinguish proposed assignments from accepted commitments. |
| A status or decision brief | Use `status-updates` to draft for the intended reader. Compare the previous report with verified milestone exits, changed forecasts, metric results and outstanding decisions. Explain any health rating against the team's criteria. Give an at-risk milestone a recovery option, owner and next decision or review date. |

For a capacity reforecast, a risk that has materialized or a contested cross-project dependency, use the [worked planning and escalation guidance](references/delivery-decisions.md).

Before treating work as a program, or when it is unclear whether a risk belongs to one project or to the program, use [one project or a program](references/project-or-program.md). To build a plan from requirements or to audit one that exists, use [building or auditing a plan](references/plan-construction.md): every row traces to a requirement, and each buffer is a labeled line apart from the estimates.

## Checks before handing off

For material claims, cite the original source, date and relevant location. Keep committed dates, forecasts and actual completion distinct. A count of closed tickets needs a defined denominator and scope to support a percentage, and milestone completion needs its exit evidence. Link SLO or KPI exceptions to the affected deliverable and the SRE or product owner. Report them alongside the recorded milestone exit criteria. Adding a release gate or replacing the baseline date is a proposed decision until the accountable owner accepts it. State what evidence would change the assessment.

Deliver the requested brief, plan or register in the reply. Apply a requested document edit within its named destination and scope when the host permits it. A draft for leadership is ready for the requester to review. Publication, assignments, tracker writes and schedule changes need their own authorized workflow.

## Examples

A roadmap forecasts general availability on 20 May. A merged change and a 5% pilot prove delivery to the pilot. Report pilot scope, keep general availability open against its exit criteria and give the release owner the missing measurement or decision.

## Troubleshooting

| Finding | Next action |
| --- | --- |
| Two teams report the same completed dependency | Trace both to the original deliverable and record it once in the program rollup. |
| A risk threatens a target with no accepted delivery date | Show the affected dependency and the next decision. Keep the date as a forecast until the owner confirms it. |

## Left to a person

Some writing and some judgments belong to a person.

- Do not write a changelog or a comment on a pull request. They are written for people to understand the work, so refuse and leave them to the person.
- Emails and Teams chat messages are drafts only. Prepare the text and let the person send it.
- A work item can be written, but do not set or change its size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high). A person sets those.
- Wiki documentation and comments in code are fine.

This does not otherwise change the output this skill defines.
