# Delegation rules

These rules apply once the user and the host have authorized delegates. They add to the handoff minimum and the joining rules in `coordination.md`. They do not widen what a delegate may do.

Every delegation under this skill returns to the coordinator: the delegate reports back, and the coordinator continues and stays responsible for what is passed on. Nothing here hands ownership of the request to a delegate.

## One routed skill per handoff

A handoff names one skill for the delegate's job, in the `Routed skill` field of the template.

- Pick the skill whose procedure fits the one bounded job in the brief. A job that seems to need two skills is usually two jobs. Split it, or name the skill that governs the required output and put the rest of the procedure in the brief.
- Choose from the skills that delegate actually has. Read what the host reports for that delegate, or ask the user. A delegate may have fewer skills than the coordinator, or different ones.
- Write `none` when no skill fits. A loose fit sends the delegate down the wrong procedure, and attaching several leaves the choice to the delegate.
- Write `unknown` when the delegate's skills cannot be established, and put the procedure the job needs in the brief. Do not name a skill the delegate may not have.
- The skill does not replace the brief. Owned paths, allowed operations, acceptance checks and limits still come from the handoff.

## What a report says

A delegate's report opens with one status for the required output, followed by the evidence for it.

| Status | Meaning | The report also gives |
| --- | --- | --- |
| `found` | The delegate produced or located what the handoff asked for. | Where it is: files and lines, the artifact, the command and the result it observed. |
| `not found` | The delegate carried out the search or attempt the handoff scoped and did not get it. | What was searched or tried, and where. |
| `uncertain` | The evidence it has does not settle the question either way. | What is missing: a path it could not read, a check it could not run, a result it could not interpret. |

The status describes the report. It is not a work state and does not replace the canonical states in `coordination.md`. A `found` report leaves its workstream in progress until its outputs and acceptance checks are evidenced.

## A report is a candidate

Check each report before anything in it is joined, repeated to the user or handed to another workstream.

- `found`: open the evidence. Confirm that it is the thing the handoff asked for (the right repository, symbol and revision) and that the acceptance checks in the brief hold. A status with no evidence, or with evidence for something else, counts as `uncertain`.
- `not found`: read what was searched. The result holds for that search only and is never grounds for saying the thing does not exist. If the search did not cover the handoff's scope, the report counts as `uncertain`. If it did, pass the result on together with the scope.
- `uncertain`, or a report with no status: nothing in it is passed on as a result.

A delegate that could not start, timed out or lost its session is a transient failure under the Scope limits, not an `uncertain` report.

## One re-delegation, then stop

On `uncertain`, re-delegate once. The second handoff keeps the same job and names what was missing: the path that could not be read, the check that has to run, the narrower question. It carries forward the evidence the delegate needs, not the first attempt's transcript.

If the second report is still `uncertain`, stop that workstream. Report it as unresolved, with the question, what each attempt covered and what is still missing, and leave the next step to the user. Do not choose the likelier reading and present it as the result. The other workstreams and their checked results stand.

This re-delegation counts toward the refinement limit in the Scope section. If the user set a different limit, that limit applies.

## Split by piece of work, and start the heaviest first

- Divide by piece of work: a repository slice, a set of paths, a contract, a question. Each workstream then has its own inputs, outputs and acceptance check. Roles (one delegate implements, one tests and one documents the same paths) need different amounts of tool work, so a role split tends to leave the join waiting on one slow delegate, and it puts several writers on the same files.
- This keeps the checker. A separate reviewer or verifier wanted for independent judgment is a verification decision and still gets its own brief. Read-only research also stays apart from implementation, as `coordination.md` says.
- When delegates run at the same time, start the piece expected to take longest first. The join waits for the last delegate to finish, and starting the heaviest piece first keeps a late start from adding to that wait. Judge weight by the tool work expected, such as files to read, builds and test runs, and say that the order rests on an estimate.
- A real dependency decides order before weight does. When the work runs in sequence, weight does not change the total, so use dependency order.
