# Releasing and rolling back an LLM agent

Use this when the service under review is an agent built on a language model: a model, prompts, tools and stored state behind one user journey. It adds release and rollback checks to step 4 of the review.

This is a reading of a release plan. It releases nothing and rolls nothing back.

## What is versioned together

An agent's behavior can change without a new build of its code. Ask for one release record that pins every part below, and check that a rollback restores all of them as a set.

| Part | What to check |
| --- | --- |
| Model | The identifier names a fixed version, with its parameters. If the provider can change what the identifier points to, behavior can change with no release, and the plan needs a way to notice. |
| Prompts | System prompt, templates and examples are stored under the same release identifier as the code that fills them. A prompt edited in place in a console or configuration store is an unrecorded release. |
| Tools | Tool definitions and the versions of the interfaces behind them are pinned. A restored agent must not call a tool schema newer than the one it was built for. |
| Retrieval | If the agent retrieves, the index or knowledge snapshot and the embedding model that built it are named. |
| Stored state | The schema of memory, conversation history and checkpoints is named. State written by the new version stays readable by the previous one, or the plan says what happens to it. |
| Safeguards and evaluation | Policy settings and filters are pinned, and so is the evaluation set that accepted the release. |

Every trace carries the release identifier, so a change in behavior can be tied to a release.

## Rollout

- Compare behavior as well as errors and latency. A regression in an agent can leave status codes and response times unchanged. Candidates are evaluation pass rate or task completion, refusals, escalation or hand-off rate, tool-call failures, cost per task and user feedback where it exists.
- The comparison between versions needs sessions that resemble real use and enough of them to tell a difference. Ask for the traffic share, the duration and the minimum session count.
- Apply the strategy checks from step 4. During a canary both versions use the same tools and stored state.

## Rollback trigger

The trigger names a signal, its threshold and window, and who or what acts on it. For an agent at least one trigger is a behavior measure from the list above, watched over a rolling window like any other indicator. Label a threshold as a proposal unless a policy sets it.

## Verifying a rollback

After a rollback the plan should show how each point is checked and recorded.

1. New traces carry the previous release identifier for the model, prompts and tools, not only for the image.
2. The evaluation set that accepted the previous release passes again on the restored version.
3. Stored state is restored from the snapshot taken before the release, or confirmed readable. The restore has been run before, not only planned.
4. Sessions that began on the new version have a stated outcome: finish, restart or migrate.
5. Actions the new version took in other systems are listed from the audit trail by release identifier. A rollback does not undo them, and a person decides on any correction.

A rollback that has not been rehearsed for this release is design evidence only.

## Reporting

Add one row per part to the review's criteria: what the plan pins, the evidence, the gap and the owner. Mark a part the plan does not mention as not assessed.
