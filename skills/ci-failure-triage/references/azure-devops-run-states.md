# Azure DevOps: a run that has not started

Microsoft documentation checked on **15 December 2026**; the pages are listed at the end. This file covers YAML pipelines in Azure DevOps Services. Classic release pipelines gate deployments with their own approvals, gates and queuing policies, which are not described here. Portal labels, limits and timeouts change, so follow the links for current values. These are notes for one provider. They do not show that any organization or run was inspected.

Use this file when a run, stage or job is described as queued, waiting or not started. Those words cover several states with different owners, and agent capacity is only one of them. Find the level that is waiting, then report what was observed there.

## Find the level that is waiting

Azure Pipelines handles a run in a fixed order. It expands templates and picks a stage, authorizes the resources that stage uses, and only then evaluates each job's condition and requests an agent ([Pipeline runs](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/runs?view=azure-devops)). The first step that has not completed is the state to report.

| What is observed | Read |
| --- | --- |
| The push, pull request or schedule left no entry in the pipeline's run list | No run was created |
| A run exists and none of its stages has begun | The run is queued and nothing has started, then A stage is waiting |
| A stage shows a permission prompt, pending checks or a manual start | A stage is waiting |
| The stage began and one of its jobs has no agent | A job is waiting for an agent |
| A job started and the run then paused | Started, then paused |

## No run was created

There is no job and nothing is queued. [Troubleshoot pipeline triggers](https://learn.microsoft.com/en-us/azure/devops/pipelines/troubleshooting/troubleshoot-triggers?view=azure-devops) lists these causes:

- Trigger settings saved in the pipeline's web interface override the `trigger` and `pr` blocks in the YAML file.
- The organization or project setting that disables the implied CI trigger is on, and the YAML file has no `trigger` section.
- The repository is Azure Repos Git, where a YAML `pr` trigger is not used. Pull request validation there comes from a build validation branch policy.
- The `include` and `exclude` filters for branches, tags or paths do not match the commit.
- A schedule is written in UTC and was read as local time, or schedules defined in the web interface replaced the ones in YAML.
- The organization went dormant after its last user signed out.

A disabled pipeline has the same effect. That [pipeline setting](https://learn.microsoft.com/en-us/azure/devops/pipelines/customize-pipeline?view=azure-devops#pipeline-settings) turns off every trigger, and a build validation policy that uses the pipeline reports that it cannot queue the build.

Next check: the trigger definition and the pipeline settings, compared with the branch and paths of the commit.

Report that no run exists for the revision. Use `unknown` with confidence 0 unless the trigger definition is in the evidence and shows the cause. Leave `queued` out of the key, because nothing was queued.

## The run is queued and nothing has started

Check the pipeline's setting for processing new run requests before looking at stages. When it is paused, run requests are accepted and queued without starting, and processing resumes from the first queued request once the setting is enabled again ([Customize your pipeline](https://learn.microsoft.com/en-us/azure/devops/pipelines/customize-pipeline?view=azure-devops#pipeline-settings)).

If the pipeline is enabled, the wait belongs to the first stage or to its first job. Continue below.

## A stage is waiting

Three gates can hold a stage before any of its jobs starts. They have different owners, so name the one that was observed.

**Permission for a resource.** The run shows the message `This pipeline needs permission to access a resource before this run can continue`. The pipeline is not yet allowed to use a protected resource: a repository, environment, service connection, agent pool, secure file or variable group ([Resource security](https://learn.microsoft.com/en-us/azure/devops/pipelines/security/resources?view=azure-devops)). A person with rights on that resource permits the pipeline from the run's review prompt, which adds the pipeline to the resource's authorized list ([Troubleshoot pipeline runs](https://learn.microsoft.com/en-us/azure/devops/pipelines/troubleshooting/troubleshooting?view=azure-devops)). This is not an approval: nobody is being asked to review this deployment. Next check: which resource the prompt names and who administers it.

**Approvals and checks.** A resource owner defines them on the resource in the web interface, so the pipeline's YAML file does not show them. Every check on every resource a stage uses must pass before the stage starts, and evaluation begins once the stage's own condition is met ([Define approvals and checks](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/approvals?view=azure-devops)). The built-in kinds are an approval by named people (which can be deferred to a later time), business hours, an Azure Function or REST API call that is evaluated again at an interval, a query for active Azure Monitor alerts, branch control, a required template, artifact evaluation and an exclusive lock. Extensions can add others.

- A stage held by checks has not run. It did not deploy and then wait.
- When the checks do not all pass before their timeout, or one ends in a final negative decision such as a rejected approval, the stage is not executed. The documentation records an approval that timed out as a skipped stage, and a failed branch control or artifact check as a failed stage. Read the stage's recorded result instead of assuming that the whole run was cancelled.
- A stage can be retried after its approvals and checks time out.
- A run that is waiting for an approval does not hold a parallel job, so it does not explain other runs waiting for an agent ([Configure and pay for parallel jobs](https://learn.microsoft.com/en-us/azure/devops/pipelines/licensing/concurrent-jobs?view=azure-devops)).

Next check: the stage's checks panel. Record which check is pending, on which resource, who can act on it and when it times out.

**Exclusive lock.** This check looks most like a queue. Only one run of the pipeline at a time may proceed with the locked resource, and the stages of its other runs that use the resource wait until the holder finishes. With the default `lockBehavior` of `runLatest`, only the latest run takes the lock. With `sequential`, every run takes it in turn. Next check: which run holds the lock.

A stage can also be not yet eligible, which is neither a gate nor a queue ([Add stages, dependencies, and conditions](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/stages?view=azure-devops)):

- Stages it depends on have not finished. Without `dependsOn`, stages run in the order they are written.
- Its condition is not met. By default a stage runs only when the stages it depends on completed and succeeded. A stage whose condition is false does not run, and it is not waiting for capacity.
- It is declared with `trigger: manual` and waits for a person to start it.

## A job is waiting for an agent

Reach this section only after the stage has started. Azure Pipelines first needs a free parallel job and then an agent from the job's pool ([Pipeline runs](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/runs?view=azure-devops), [Troubleshoot pipeline failure to start](https://learn.microsoft.com/en-us/azure/devops/pipelines/troubleshooting/troubleshoot-start?view=azure-devops)).

| Observation | Meaning | Next check |
| --- | --- | --- |
| The job reports that all potential agents are running other requests, with a position in the queue | Every eligible agent, or every parallel job, is in use | The parallel jobs page for the in-progress count against the limit, and the pool's agent list |
| In-progress jobs equal the parallel job limit | Parallel jobs are counted for the whole organization and shared by its projects, so another project's runs can hold them | [Configure and pay for parallel jobs](https://learn.microsoft.com/en-us/azure/devops/pipelines/licensing/concurrent-jobs?view=azure-devops) |
| `No hosted parallelism has been purchased or granted` | Not a wait. The documentation gives this as the error a pipeline fails with when the organization has no Microsoft-hosted parallel job | The organization's billing setup and free grant |
| A self-hosted pool whose agents satisfy the job's demands and are busy | The job waits for one of them | The pool's agent list |
| A self-hosted pool in which no agent satisfies the job's demands | No agent will take the job. One page says the pipeline does not start and another that the job fails, so read the job's recorded result | The job's demands against the agents' capabilities |
| Agents in the pool are offline or disabled | No eligible agent is available | The pool's agent list, which shows each agent's status |
| A scale set pool shortly after a burst of jobs | Azure Pipelines samples the pool at an interval and adds machines in steps, so a short wait can be a scale-out in progress | The pool's diagnostics, and [scale set agents](https://learn.microsoft.com/en-us/azure/devops/pipelines/agents/scale-set-agents?view=azure-devops) for the timings |
| None of the above | Possibly a service degradation | The Azure DevOps status page |

## Started, then paused

A `ManualValidation` task in an agentless job pauses a run inside a stage until someone resumes or rejects it. On timeout it rejects or resumes, as configured ([ManualValidation task](https://learn.microsoft.com/en-us/azure/devops/pipelines/tasks/reference/manual-validation-v1?view=azure-pipelines)). Earlier steps have already run, so this is not a queue diagnosis. Report the pending validation as the observed state.

## Reading the state from API output

When the evidence is REST output and not the portal:

- A run ([Builds - Get](https://learn.microsoft.com/en-us/rest/api/azure/devops/build/builds/get?view=azure-devops-rest-7.1)) has a `status` of `notStarted`, `postponed`, `inProgress`, `cancelling` or `completed`. Once completed it has a `result` of `succeeded`, `partiallySucceeded`, `failed` or `canceled`. Its `reason`, `definition` and `sourceVersion` show what created it, for which pipeline and on which revision. The definition's `queueStatus` is `enabled`, `paused` or `disabled`.
- Each stage, job and task is a timeline record ([Timeline - Get](https://learn.microsoft.com/en-us/rest/api/azure/devops/build/timeline/get?view=azure-devops-rest-7.1)) with a `state` of `pending`, `inProgress` or `completed`, and a `result` of `succeeded`, `succeededWithIssues`, `failed`, `canceled`, `skipped` or `abandoned`.

A `pending` record shows that something has not started. It does not show why. The reason is in the checks panel, the permission prompt or the agent request message, and without one of those the cause is not established.

## Reporting

- Report the gate that was observed, with the evidence for it. Do not infer agent capacity from the word "queued".
- Add `queued` to the deduplication key only when a stage or job is observed waiting.
- When the evidence shows only that something has not started, report `unknown` with confidence 0. The next step is the first level in the table at the top that has not been ruled out.
- Approving, permitting, starting a manual stage and rerunning belong to the people who own the resource or the run. This skill reports the state.

## Pages checked

- [Pipeline runs](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/runs?view=azure-devops)
- [Define approvals and checks](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/approvals?view=azure-devops)
- [Add stages, dependencies, and conditions](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/stages?view=azure-devops)
- [Troubleshoot pipeline triggers](https://learn.microsoft.com/en-us/azure/devops/pipelines/troubleshooting/troubleshoot-triggers?view=azure-devops)
- [Troubleshoot pipeline failure to start](https://learn.microsoft.com/en-us/azure/devops/pipelines/troubleshooting/troubleshoot-start?view=azure-devops)
- [Troubleshoot pipeline runs](https://learn.microsoft.com/en-us/azure/devops/pipelines/troubleshooting/troubleshooting?view=azure-devops)
- [Resource security](https://learn.microsoft.com/en-us/azure/devops/pipelines/security/resources?view=azure-devops)
- [Customize your pipeline](https://learn.microsoft.com/en-us/azure/devops/pipelines/customize-pipeline?view=azure-devops)
- [Configure and pay for parallel jobs](https://learn.microsoft.com/en-us/azure/devops/pipelines/licensing/concurrent-jobs?view=azure-devops)
- [Azure Virtual Machine Scale Set agents](https://learn.microsoft.com/en-us/azure/devops/pipelines/agents/scale-set-agents?view=azure-devops)
- [ManualValidation task](https://learn.microsoft.com/en-us/azure/devops/pipelines/tasks/reference/manual-validation-v1?view=azure-pipelines)
- [Builds - Get](https://learn.microsoft.com/en-us/rest/api/azure/devops/build/builds/get?view=azure-devops-rest-7.1) and [Timeline - Get](https://learn.microsoft.com/en-us/rest/api/azure/devops/build/timeline/get?view=azure-devops-rest-7.1), REST API 7.1
