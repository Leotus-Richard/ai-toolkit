---
name: principle-prove-it-works
description: "Apply after completing a task, before declaring done. Verify against the real artifact (run the feature, read the actual value, inspect the diff), not a proxy, self-report, or 'it compiles.'"
metadata:
  version: "2.4.0"
  author: "Lauren Tan (pstack)"
  tags: [engineering-principles]
---

# Prove It Works

Verify every task output by checking the real thing directly. Do not infer from proxies, self-reports, or "it compiles."

**Why:** Unverified work has unknown correctness. Indirect verification (file mtimes, output freshness, agent self-reports, cached screenshots) feels cheaper than direct observation. Acting on a wrong inference costs far more than checking the source.

## Instructions

Check the real thing, not a proxy:
- Check process liveness directly, not indirectly through derived state
- Read the actual value, not a cached or derived representation
- When verification fails, suspect the observation method before suspecting the system

### Script the check when you can

The strongest proof is a deterministic script that re-runs the same comparison, not a one-time eyeball. Write the script, run it, and keep its output as an artifact a reviewer can re-run instead of trusting your word.

Keep the artifact visible for the human. Commit it only for large or complex work where the trail has to be auditable later, like a big port or migration (the **decision-trail** skill).

Skills named here are optional. Apply this principle without them when they are not installed.

### Show the check can fail

_This subsection is this library's addition, not pstack text. SOURCE.md states the evidence behind it._

A passing check counts as evidence for a fix only when the same check fails without the fix. Before reporting it as proof, show that once:

- Run the check against the revision before the fix, in a scratch copy or a separate checkout so the current work is not disturbed. It should fail there with the symptom the fix addresses.
- For new work, or when the earlier revision cannot be run, seed a defect instead: in a scratch copy, break the one behavior the check guards, run the check and see it fail. Confirm afterwards that the seed is not in the work being delivered.
- A check that passes both ways is a proxy, not proof. Report it as a proxy, then change its input or its assertion until it tells the two apart.
- When neither run is possible, say that the check's power is unknown. Do not call it proof.

A seeded defect shows that the check catches that defect, not every defect. Seed the failure the work is meant to prevent, and keep both outputs, the failing run and the passing run, with the artifact.

## Examples

Situation: A fix to a scheduled job is written, and the unit tests pass.

Applying the principle: The job is run for real against a test database. A short script reads back the rows it wrote and compares them with the expected values. The script and its output go into the report. "The tests pass" is not reported as proof that the job works.

Situation: A fix for orders that were counted twice comes with a new test, and the test passes.

Applying the principle: The same test is run on the commit before the fix, in a separate checkout. It passes there too. Its input never contains a repeated order, so it cannot tell the fixed code from the broken code, and it is reported as a proxy. A repeated order is added to the input. The test now fails on the old commit and passes on the fix, and both outputs go into the report.

## Prerequisites

Nothing to install. It needs access to the real output: the running process, the actual value or the rendered result. Showing that a check can fail also uses the revision before the fix, or a scratch copy in which to seed a defect. Without either, the check's power is reported as unknown.

## Troubleshooting

| Symptom | Cause | Solution |
| --- | --- | --- |
| The work is reported as passing and is wrong | A proxy was checked, such as a file time or a self-report | Check the real thing directly |
| A check fails and the system looks fine | The observation method is faulty | Suspect the method before the system |
| A reviewer cannot repeat the check | It was a one-time look | Script the comparison and keep its output |
| A passing check is reported as proof and the defect is still there | The check also passes without the fix | Run it against the revision before the fix or a seeded defect. A check that passes both ways is a proxy |
| The check fails on the earlier revision for an unrelated reason | It does not build or import there, or a fixture is missing | Count only a failure that shows the defect. Otherwise seed the defect in a scratch copy of the current code |
| Neither the earlier revision nor a seeded defect can be run | Access is read-only, or there is no earlier state | Say that the check's power is unknown, and do not claim proof |

_Source: [pstack](https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-prove-it-works/SKILL.md) by Lauren Tan, MIT license (see LICENSE.txt). SOURCE.md lists the changes from the original._

## Left to a person

Some writing and some judgments belong to a person.

- Do not write a changelog or a comment on a pull request. They are written for people to understand the work, so refuse and leave them to the person.
- Emails and Teams chat messages are drafts only. Prepare the text and let the person send it.
- A work item can be written, but do not set or change its size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high). A person sets those.
- Wiki documentation and comments in code are fine.

This does not otherwise change the output this skill defines.
