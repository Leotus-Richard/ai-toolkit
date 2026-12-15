# Ten engineering workflows

Choose the outcome you need. Each example shows what to give the next person or agent and how to tell when to stop.

| I want to… | Start with | Finish with |
| --- | --- | --- |
| [Build a new API](#build-a-new-api) | A user action and an example request | A tested API contract |
| [Understand a codebase](#understand-a-codebase) | One question about a user journey | A trace from the request to the result |
| [Plan a complex change](#plan-a-complex-change) | A goal and open decisions | Owned work with acceptance criteria |
| [Review and repair a change](#review-and-repair-a-change) | A diff or findings list | A checked revision and unresolved findings |
| [Change infrastructure](#change-infrastructure) | A target stack and desired state | A reviewed preview and recovery plan |
| [Diagnose CI](#diagnose-ci) | A job and revision | A diagnosis and fresh check results |
| [Investigate an incident](#investigate-an-incident) | An alert and affected service | A recovery assessment for the on-call owner |
| [Decide what to automate](#decide-what-to-automate) | A recurring task and its exceptions | A bounded pilot with human decisions identified |
| [Evaluate a skill](#evaluate-a-skill) | A behavior you expect to improve | Paired results against a baseline |
| [Prepare a pull request](#prepare-a-pull-request) | A reviewed local change | A PR with evidence for its current revision |

## How to use these examples

These are suggested combinations. They add no installation dependencies and do not start agents. A **profile** packages a role and its skills. A **skill** supplies instructions for a task. Some names appear in both lists. See the [profile guide](DEFAULT-AGENTS.md), [skill catalog](CATALOG.md) and [composition rules](COMPOSITION.md).

Start at the first unresolved step. If one skill answers the question, stop there. On a single-agent host, carry the result into the next step yourself. Pass along the target and revision, the decision made, the evidence checked, and what remains unknown. Identify any checks you could not run. A handoff grants no new permissions.

## Build a new API

1. Give the `spec-architect` profile a sample request, a successful response and a failure case. For a small endpoint, use `grill-with-docs` to resolve only the open questions. Use `domain-modeling` when the meaning of a field or state is disputed.
2. Agree on the contract before implementation. Use `principle-validate-at-boundaries` to check incoming data and `principle-sequence-verifiable-units` to deliver one working operation at a time.
3. Use `principle-test-behavior-not-implementation` to assert the status and response a client sees. Apply `principle-prove-it-works` by exercising the service and comparing the result with the agreed contract.

**Example request**

> Add a partial update for a notification preference. First show the expected behavior when enabled is omitted, explicitly false, or null. Ask me about any undefined case. Then implement the agreed behavior and show how a client can verify the saved value.

**Acceptance check.** Start with an enabled preference. Send `{"enabled": false}`, read it back and confirm it stays disabled. Update a different field and confirm the flag remains false. A successful update response alone would miss a handler that silently ignored false.

## Understand a codebase

1. Use the `rapid-onboarding` profile for ownership and project context. For a specific behavior, go straight to the `deep-learning` profile or the `project-learning` skill.
2. Trace one request through its entry point, business rule, storage call and test. Use `how-it-works` to explain the path. If a refactor is planned, use `dark-code-audit` to rank poorly understood areas by the damage a mistake could cause.
3. Return the trace with file references at the inspected revision. Separate what the code does from what documentation claims. Record missing evidence, such as a retry policy controlled by an inaccessible service.

## Plan a complex change

1. Use `dealing-with-ambiguity` to clarify the outcome. Choose `grill-with-docs` for decisions that fit one conversation or `recon` for decisions that span sessions.
2. For an agent system, use `enterprise-agent-architecture` to define access and ownership. Use `agent-workflow-graphs` when branches, retries or checkpoints need explicit rules. A linear checklist may suffice. For a retrieval pipeline, use `rag-pipeline-review` to check its design or configuration stage by stage before it is built or changed.
3. Use `agile-work-hierarchy` to organize the work. Where independent workstreams exist, give `orchestrate` each owner's scope, dependencies and acceptance checks. Confirm authority before delegating work.

**Handoff.** For a migration, name who owns the compatibility period, what proves the last caller moved and what would stop removal of the old interface. Carry unresolved decisions into the next session.

## Review and repair a change

1. Give the `deep-review` profile the base and head revisions. Use `adversarial-review` for a targeted challenge, such as whether retries duplicate a write. Ask for a triggering input, affected caller and observed or predicted consequence.
2. For review-only work, return the findings here. If repairs are authorized, give the `recursive-review` profile the actionable findings and a review budget. Reproduce each defect, address its cause and run the relevant checks.
3. Review the complete revised diff. Record the revision and evidence for each resolved finding. Stop if a pass makes no progress or the budget runs out. Report remaining defects and blocked checks separately.

## Change infrastructure

1. Identify the owning stack, target environment and intended change. For availability or disaster recovery decisions, use `reliability-design-review` with approved objectives and available drill results. Use `observability-design-review` for alert rules, dashboards and instrumentation. For a Kubernetes workload, use `kubernetes-autoscaling-review` for scalers, requests and disruption budgets, and `kubernetes-access-review` for roles, bindings and service accounts.
2. Give the `iac` profile the target and constraints, or select `terraform-changes` or `bicep-changes` directly. Inspect the plan or what-if output for replacements, deletions, permission changes and unrelated drift. Use `terraform-state-layout-review` when the question is how state is split or protected, and `terraform-import-resources` to bring existing resources under management. Both end at a reviewed plan.
3. Hand the owner the exact preview, affected resources, recovery steps and post-change checks. Flag an unavailable preview explicitly. Stop before applying unless execution is separately authorized. Refresh the preview if the target or inputs change.

## Diagnose CI

1. Give the `ci-triage` profile or `ci-failure-triage` skill the provider, job, run and commit. Distinguish a queued job from a failed command. Capture the first relevant failure and a redacted log excerpt.
2. Use `evidence-grounded-investigation` if symptoms conflict. If a fix is in scope, apply `principle-fix-root-causes` and reproduce the failing check before and after the change.
3. Use `verify-branch-ci` to compare required results with the current head. A passing run for an earlier commit leaves the current revision unverified. Report pending jobs and missing access explicitly.

## Investigate an incident

1. Give the read-only `sre` profile the alert window, affected user journey, recent changes and approved service objectives. Establish impact and error-budget consumption from available telemetry.
2. Send the on-call owner a proposed mitigation, the evidence behind it and a measurable recovery condition. A separately authorized operator or workflow performs the change.
3. Recheck fresh observations over the agreed window. Distinguish the last individual failure from sustained recovery under the service objective. If traffic is too low to tell, report that uncertainty. Use `retro` afterward for follow-up actions.

## Decide what to automate

1. Use `work-shape-triage` to choose between a simpler process, a conversation, one agent or coordinated work. Use `workflow-audit` to classify each recurring step as automate, assist or keep human.
2. For an agent pilot, use `enterprise-agent-architecture` to define allowed reads and writes. Use `agent-workflow-graphs` to describe exception paths and when to stop.
3. Specify one measurable benefit, a failure condition and the person who can halt the pilot. For example, let an agent collect release evidence and draft a recommendation while the release owner decides whether to deploy.

## Evaluate a skill

1. Give the `skill-evaluator` profile or `evaluate-skill` skill a specific hypothesis. For example, a CI verification skill should catch stale green builds without rejecting current ones.
2. Compare the same cases with and without the skill under comparable conditions. Include positive, near-miss and held-out cases. Prefer direct checks when the answer is observable. For judgment calls, use `judge-prompt-writer` and calibrate the rubric against human examples.
3. Report paired outcomes, regressions, missing runs and the versions tested. For a report or spreadsheet, `pretty-but-wrong-detector` can cross-check reported numbers against the underlying results. Keep unrun cases separate from measured outcomes.

See [skill evaluation](SKILL-EVALUATION.md) for the evaluation procedure.

## Prepare a pull request

1. Inspect the diff and staged files. When committing is authorized, use `git-commit-discipline` for staging and `commit-workflow` for the project's commit rules. Preserve unrelated edits. Run the relevant checks and inspect the staged diff again.
2. Use `pull-request` to prepare the title and description from the actual change. Include the previous behavior, intended result, reproduction steps, checks run and outstanding gaps. Publish only within the requested scope.
3. Give the `verification` profile or `verify-branch-ci` skill the PR's current head. Refresh evidence after subsequent pushes. Leave the merge decision with the authorized reviewer.
