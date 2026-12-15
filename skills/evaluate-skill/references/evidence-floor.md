# Evidence floor

The least a run must show before it supports a verdict on a skill: helps, harms or no measurable difference. Each part closes one way a comparison can mislead. The floor is a minimum. Meeting it does not make a result certain, and a run below it is still worth reporting for what it does show.

An arm is one side of the comparison: the cases run with the skill, or the same cases run without it. A verdict belongs to one skill version, one host model and one grader. Record all three.

## The parts

### 1. Noise run

Run two arms with the same configuration: the same skill state, model, tools, cases, attempts and grader. The arm without the skill, run twice, is the simplest choice, because it does not depend on the skill being selected. Compute the difference between the two copies exactly as lift is computed. The size of that difference is the noise floor for this dataset, model and grader.

- Interleave the two copies with the comparison where the harness allows it, so that all arms see the same conditions. If they ran at another time, say so.
- Run it for each host model that gets a verdict.
- Report a lift that is no larger than the noise floor, positive or negative, as no measurable difference.
- Report a larger lift with the noise floor beside it. One noise run is a single sample, so clearing it is necessary and not conclusive.
- Use it to size the dataset. When the lift that would matter is smaller than the noise floor, the dataset needs more cases before it can show that lift.
- If the harness labels a lift with a pass or fail band, find out how the band is set. A fixed threshold is not a measurement of noise and does not replace this run.

### 2. Attempts and spread

Run at least four attempts for every case in each arm, and let every planned attempt finish.

- Report, for each case and arm, how many attempts were solved. For a graded score, give the lowest and highest. That is the spread.
- A rate that counts a case once any attempt passes can only go up as attempts are added. Do not report it alone. Give the share of all attempts that were solved beside it.
- Turn off any option that stops a case at its first pass. It removes the attempts that would show the spread.
- Four attempts make a spread visible. They do not make a per-case rate precise.
- A run with fewer attempts is a smoke test. One attempt per case is still the right first run, to show that the setup works.

### 3. Order

Alternate which arm runs first across cases and attempts, so that each arm leads in about half of the pairs. Record the position of every run.

- Run order is not neutral. Caches warm, rate limits tighten and endpoints drift while a run is in progress, and a fixed order can turn any of these into a difference between the arms.
- Arms that run at the same time in separate sandboxes have no lead. Record that instead.
- Where the harness can only run one whole arm at a time, run the comparison twice with the order reversed and report both passes.
- If the order stayed fixed, say so. Make no cost or timing claim for the skill from that run.

### 4. Host model

Give a verdict for each host model from its own runs and its own noise run.

- Do not average or pool models into one figure. A skill can help one model and do nothing for another, or harm it, and a pooled figure hides both.
- Do not carry a verdict to a model that was not run.
- When the host model or the grader changes, earlier results are history. They are not evidence for the new pair.

### 5. Outcome classes

Put every attempt in exactly one class.

| Class | Meaning | Scored |
| --- | --- | --- |
| Solved | Delivered a result that meets the case's criteria | Yes |
| Wrong | Delivered a result that fails them | Yes |
| Nothing delivered | Ended without the requested result: an empty or cut-off output, or the agent's own time, turn or token budget ran out | Yes, as unsolved, in its own column |
| Infrastructure failure | The environment failed, not the agent: a sandbox, network, provider or harness error | No |

- Report "wrong" and "nothing delivered" side by side for each arm. A skill that turns wrong answers into no answer, or the reverse, changes behavior even when the solve rate does not move.
- A refusal or a question back to the user is a delivered response. Score it against the case. On a near-miss case it can be the correct result.
- When the record cannot show whether the agent or the environment ended an attempt, mark it unclassified and report how many there are. Do not file it under "wrong".

### 6. Infrastructure failures

- Set them aside. They enter neither arm's score and neither arm's cost.
- Report them for each arm with the cause, and repeat the attempt so that its pair is complete.
- An attempt that was not repeated leaves its pair incomplete, and the comparison with it. Report what the completed pairs show and label it partial. Do not present it as the lift for the dataset, and do not compute a lift that the harness withheld.
- When the failures cluster in one arm, say so. Look for a cause in that arm, such as longer runs reaching a time limit, before treating them as chance. A failure that the skill provokes belongs under "nothing delivered".

### 7. Cost per solved task

When usage was recorded, report two figures for each arm.

- Cost per task: the arm's total cost divided by its scored attempts.
- Cost per solved task: the same total, unsolved attempts included, divided by the number of solved attempts.

An arm that is cheaper per task and solves fewer tasks can cost more per solved task. Where both arms solved some of the same cases, the cost difference on those cases shows whether the gap remains when both succeed.

- Take cost from the usage the provider reported for each run, with cached input priced as the provider prices it. If only token counts exist, report tokens per solved task and call them tokens.
- When usage is missing for a run, the cost figure for that arm is "not measured". Do not fill the gap with zero or with a list price.
- If an arm solved nothing, cost per solved task is undefined. Say that and print no number.

### 8. Revisions

A revision written to fix observed failures is tested on two sets: the cases whose results were used to revise the skill, and held-out cases that played no part in the revision. Keep the held-out cases and their results away from whoever writes the revision.

Compare the revised skill with the version it replaces on both sets, under the same floor. A gain is an increase that exceeds the noise floor.

| Result | Report |
| --- | --- |
| A gain on both sets | Accept the revision. |
| A gain on the revision cases and no change on the held-out cases | The revision fits the cases it was written against and is not shown to carry further. Do not record it as an improvement of the skill. |
| No gain on the revision cases | The revision did not fix what it was written to fix. Do not accept. |
| Lower on either set | Do not accept. List the cases that got worse. |

- Check case by case. A higher total can hide a case that used to pass and now fails.
- Held-out cases that the previous version already solves on every attempt cannot show a gain. Say so, and add held-out cases that the previous version fails.

## When a part is missing

Give no verdict on the skill. Report what was observed, name the missing part and state what the result supports.

| Missing part | The result can support | The result cannot support |
| --- | --- | --- |
| Noise run | The scores observed in each arm on this sample | That the difference between the arms is more than run-to-run variation |
| Four attempts per case | That the setup runs, and a first look at each case | A per-case rate, a spread or a lift |
| Counterbalanced order | The outcomes observed, with the order stated | That a difference between the arms comes from the skill and not from run order, and any cost or timing difference credited to the skill |
| Separate results per host model | What was observed across the pooled runs | A verdict for any single model, or for a model that was not run |
| Separate outcome classes | A solve rate | Whether the skill changes how often the agent is wrong or how often it finishes |
| Repeats of infrastructure failures | What the completed pairs show, labeled partial | A lift for the dataset |
| Cost per solved task | Cost per task as observed | That the skill is cheaper or more expensive for the work it completes |
| Held-out cases for a revision | That the revision fixes the cases it was written against | That the skill improved |

Usage that was never recorded is not a missing part of the floor. It means the run supports no cost figure of any kind.

## What to record

Add these to the table the skill returns: skill version, host model and provider, grader and judging model, noise floor, attempts per case and arm, spread per case, outcome classes per arm, infrastructure failures per arm, run order, cost per task and per solved task or "not measured", and for a revision the result on each set.
