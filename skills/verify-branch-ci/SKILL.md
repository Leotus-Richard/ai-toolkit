---
name: verify-branch-ci
description: "Verify merge readiness against required branch checks on the actual revision in GitHub Actions, GitLab CI/CD or Azure Pipelines."
metadata:
  version: "1.2.0"
  author: "Leotus-Richard"
  tags: [workflow]
---

# Verify branch CI

## Prerequisites

The PR or merge request, target branch, latest source revision, applicable check policy and job results. An authorized read connector or supplied metadata is sufficient.

## Instructions

1. Record the current source SHA and base target. Determine the applicable required workflows, jobs or build policies and their expected triggers. If the policy cannot be read, list observed checks and keep readiness unverified.
2. On GitHub match check suites and workflow runs to the PR and source SHA. On GitLab match the MR pipeline, ref, SHA and pipeline source. On Azure DevOps match PR iteration, build definition and source version to the build validation policy. For a synthetic merge revision, verify its source and target parents or the provider's equivalent revision mapping. Match each required check to the pipeline or workflow the policy names. A green run of another pipeline on the same revision, such as a scheduled or push-triggered one, is not the required check. Compare each run's own revision with the current source, because a policy can keep showing a status that was earned on an earlier revision.
3. Use the latest applicable run and attempt for each required check. Missing, queued, running, failed, canceled, or stale evidence keeps the gate open. Treat a skipped or neutral result according to the actual policy. Look inside a passed required check before counting it. A step or job that failed under a setting that tolerates failure (`continue-on-error` in GitHub Actions, `allow_failure` in GitLab CI/CD, `continueOnError` in Azure Pipelines) leaves the check green or partially succeeded without proving its criterion. Report that check as not proven, cite the step, and state both what the provider shows and what the step results show. If step results cannot be read, say that the inside of the check was not inspected. Report separate evidence for expected behavior if a test suite has gaps.
4. Report each quality gate as its own result. A coverage threshold, a static-analysis or security-scan gate, or a similar policy check gets its own line with its identity, its threshold and observed value where stated, its outcome and its run reference. A passing job does not show that a gate inside it was evaluated or passed, and a gate that failed inside a passing job is a failed gate. Say whether the policy requires the gate. Do not fold gate results into one overall pass.
5. Re-read the source and target immediately before reporting readiness. Return the revisions, check identities, run references, outcomes and unmet conditions. This skill reports readiness.

## Examples

The previous commit was green but a new commit is queued. Report pending against the new SHA and include the old run only as historical context.

The required check `unit` is green on the current SHA, and its test step failed with the failure tolerated. Report the check as not proven and cite the step. State that the provider shows the check as passed, and keep readiness unverified.

## Troubleshooting

| Symptom | Next step |
| --- | --- |
| A PR shows many green jobs but one required policy is absent | Identify the missing job and its expected trigger. |
| A required check is green but a step inside it failed | Report the check as not proven and cite the tolerated step. State what the provider shows and what the step results show. |
| Green runs exist on the revision but none comes from the required pipeline | Report the required check as missing and name the trigger of the required pipeline to inspect. |
| A coverage or analysis gate failed inside a job that passed | Report the gate as failed on its own line, with its threshold and observed value where stated. |

## Left to a person

Some writing and some judgments belong to a person.

- Do not write a changelog or a comment on a pull request. They are written for people to understand the work, so refuse and leave them to the person.
- Emails and Teams chat messages are drafts only. Prepare the text and let the person send it.
- A work item can be written, but do not set or change its size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high). A person sets those.
- Wiki documentation and comments in code are fine.

This does not otherwise change the output this skill defines.
