# Source

Original workflow contributed to AI-SKILLS under Apache-2.0.

Reference documentation:

- <https://docs.github.com/en/rest/checks/runs>
- <https://docs.gitlab.com/ci/pipelines/merged_results_pipelines/>
- <https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies>

## Changes in 1.1.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 1.2.0 (15 December 2026)

Three kinds of green result no longer count as evidence, and quality gates are reported on their own.

- **Wrong pipeline or revision.** Step 2 matches each required check to the pipeline or workflow the policy names. A green run of another pipeline on the same revision is not the required check. Each run's own revision is compared with the current source, because a policy can keep showing a status earned on an earlier revision.
- **Tolerated failure.** Step 3 looks inside a passed required check. A step or job that failed under `continue-on-error`, `allow_failure` or `continueOnError` leaves the check not proven. The report cites the step and states both what the provider shows and what the step results show. When step results cannot be read, the report says the inside of the check was not inspected.
- **Quality gates.** A new step 4 reports each gate, such as a coverage threshold or an analysis gate, as its own result and says whether the policy requires it. A gate that failed inside a passing job is a failed gate. The former step 4 is now step 5 with its text unchanged.
- One more example and three troubleshooting rows.

Unchanged: the skill still returns revisions, check identities, run references, outcomes and unmet conditions, and it reports readiness without merging, approving or rerunning anything.

Work that informed this version:

- *CI/CD Design Patterns* by Garima Bajpai, Michel Schildmeijer, Muktesh Mishra, Pawel Piwosz (several pipelines running for one change, quality gates as checks of their own, and failures hidden by a tolerated step)

This work comes from the repository owner's reading library and is named as attribution. The skill's text is original wording for this repository. No sentence, table, figure or example from it is reproduced, none is bundled, and it is not presented as endorsing this skill. The book describes tolerating a failed step as acceptable in places. That view was not adopted: here a tolerated failure leaves the check not proven.

Upstream documentation checked on 15 December 2026:

- [Contexts reference](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts) and [Workflow syntax for GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax): a failed step with `continue-on-error` has the outcome `failure` and the conclusion `success`, and the job passes.
- [CI/CD YAML syntax reference](https://docs.gitlab.com/ci/yaml/#allow_failure): a failed job with `allow_failure` is shown with a warning and the pipeline is successful.
- [Task types and usage](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/tasks?view=azure-devops) and [Logging commands](https://learn.microsoft.com/en-us/azure/devops/pipelines/scripts/logging-commands?view=azure-devops): a failed task with `continueOnError` lets the job continue and leaves the run partially succeeded at best.
- [Set and manage branch policies](https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies): with a manual trigger and an expiration of "Never", a build validation policy keeps its status after the source branch is updated.

Limits of the evidence: this version was not run against a model. `evals/verify-branch-ci/evals.json` holds 11 cases that have not been run. How each provider's merge policy treats a partially succeeded or warning result was not established from documentation, so the skill reports what the provider shows beside what the step results show and does not predict whether the provider would allow the merge.
