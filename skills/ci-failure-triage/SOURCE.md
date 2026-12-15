# Source

Adapted from `agent-library/.agents/skills/ci-failure-triage/` in the user-supplied archive `agent-skills-library.zip`, SHA-256 `78ad310c7cd24f4a578285fd2bf2b64d315014975a236f1836cd84b437b3a712`. The supplied version 1.0.0 declares Apache-2.0. The archive supplies the JSON schema. The local operating instructions and example were rewritten for a portable evidence-to-report workflow. The source refers to a failure-pattern reference it does not include. The local instructions define the example classes directly.

The local extractor replaces the archive helper’s full-file read and raw matched lines with bounded head/tail reads and fixed diagnostic classes. No message text is emitted.

The bundled license is Apache-2.0. Model performance has not been measured.

Provider-specific evidence paths follow the official [GitHub Actions workflow log guide](https://docs.github.com/en/actions/how-tos/monitor-workflows/use-workflow-run-logs), [GitLab job log guide](https://docs.gitlab.com/ci/jobs/job_logs/), and [Azure Pipelines log guide](https://learn.microsoft.com/en-us/azure/devops/pipelines/troubleshooting/review-logs?view=azure-devops). The scoped keys and offline queue fallback are local additions.

## Changes in 1.4.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 1.5.0 (15 December 2026)

The skill now says where a failure originates and what that means for a rerun, and it no longer accepts three kinds of misleading evidence.

- **Evidence check.** Before classifying, the identifiers a log carries are compared with the run being triaged. A log from another run, job or revision yields `unknown` with confidence 0, and `likelyCause` names the identifiers that differ. An excerpt with no identifiers is used as supplied, as before.
- **Long logs.** A log too long to read whole is reduced by a written rule: the failed step's own log first, otherwise the lines that identify the run, each step boundary with its result, the first error with its surroundings and the final status. Confidence drops when the reduction could have removed the cause.
- **Tolerated failures.** Step 1 covers a job or pipeline reported as passed while a step or job inside it failed under `continue-on-error`, `allow_failure` or `continueOnError`. The tolerated failure is the finding.
- **Origin.** A new step 2 sorts the failure into the CI runtime, the change or the target environment when the evidence establishes it, states the origin at the start of `likelyCause`, and says for each origin whether a rerun is reasonable. The skill suggests a rerun and never starts one. The former steps 2 to 4 are now steps 3 to 5 with their text unchanged.
- **Azure DevOps.** The new `references/azure-devops-run-states.md` separates the states in which a run, stage or job has not started: no run created, a paused pipeline, a resource permission, approvals and checks, an exclusive lock, a stage that is not yet eligible, and a job waiting for an agent.
- A second example, one sentence under "Headless use" on what the script does not do, and four troubleshooting rows.

Unchanged: the seven report fields, `references/triage-schema.json`, both scripts, their arguments and the key format. The origin is written into `likelyCause`. A separate field was not added, because the schema does not allow additional properties and a consumer validating against the 1.4.0 schema would reject one. A report for an excerpt whose origin is not established reads as it did before.

Works that informed this version:

- *CI/CD Design Patterns* by Garima Bajpai, Michel Schildmeijer, Muktesh Mishra, Pawel Piwosz (sorting the cause of a failed run by where it originates, and failures hidden by a tolerated step)
- *Implementing CI-CD Using Azure Pipelines* by Piti Champeethong, Roberto Mardeni (the list of waiting states worth covering, and nothing more: every statement in the reference comes from Microsoft's documentation)
- *Where the Tokens Go: Decision Models and Harness Optimizations in a Production Coding Agent*, <https://arxiv.org/abs/2612.11850> (replacing long test output with a rule-based summary before it is read; the rule in this skill is its own and is written for triage)
- *Under Insufficient Evidence, Decision Models Become Confidently Wrong, and a Decision Sink Fixes It*, <https://arxiv.org/abs/2612.16699> (wording an abstention as a statement the evidence can support or refute, and testing it with evidence taken from another source)

These works come from the repository owner's reading library and are named as attribution. The skill's text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill. Two things in the first book were not adopted: it describes tolerating a failed step as acceptable in places, and it defines two delivery metrics at pipeline level. Here a tolerated failure is reported as a finding, and the skill defines no metric. Neither paper studied CI triage, so applying them here is an inference.

Upstream documentation checked on 15 December 2026:

- The Microsoft Learn pages listed at the end of `references/azure-devops-run-states.md`: every state, message and API value in that file.
- [Task types and usage](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/tasks?view=azure-devops) and [Logging commands](https://learn.microsoft.com/en-us/azure/devops/pipelines/scripts/logging-commands?view=azure-devops): a failed task with `continueOnError` lets the job continue and leaves the run partially succeeded at best.
- [Contexts reference](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts) and [Workflow syntax for GitHub Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax): a failed step with `continue-on-error` has the outcome `failure` and the conclusion `success`, and the job passes.
- [CI/CD YAML syntax reference](https://docs.gitlab.com/ci/yaml/#allow_failure): a failed job with `allow_failure` is shown with a warning and the pipeline is successful.

Limits of the evidence: this version was not run against a model. `evals/ci-failure-triage/evals.json` holds 17 cases that have not been run. The Azure DevOps reference was written from documentation and was not checked against a live organization. Two Microsoft pages describe demands that no agent satisfies differently (the pipeline does not start, or the job fails), and the reference says so instead of choosing one. The scripts and the schema are unchanged, and the repository's two test files for them were run and passed.
