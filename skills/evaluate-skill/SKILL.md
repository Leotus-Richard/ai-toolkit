---
name: evaluate-skill
description: "Assess when an agent skill is selected and whether it improves task outcomes using matched baseline and candidate runs."
metadata:
  version: "1.2.0"
  author: "Leotus-Richard"
  tags: [workflow]
---

# Evaluate skill

## Prerequisites

A versioned candidate, comparable baseline, held-out prompts, explicit success criteria and an available evaluator. Identify access to a model before claiming measured lift. A cost figure also needs the usage each run reported. A verdict on the skill needs the evidence floor in step 4. A run below the floor is still reported, with what it can and cannot support.

## Instructions

1. Freeze the skill revision, model, tools, fixtures and scoring rubric. Include positive, near-miss and insufficient-evidence cases. Keep expected outputs out of the agent's context.
2. Check metadata, links, package contents and deterministic helpers. Where the library harness is available, use its SkillSpector and SkillEvaluator Tier 1 checks. Record these as static results.
3. For a behavioral comparison run the same cases with and without the skill under comparable conditions. Record selected skill, observed output, side effects and per-case score. Track missed triggers separately from incorrect selections. A missing attempt leaves the comparison incomplete.
4. Before any verdict on the skill, hold the run to the evidence floor. An arm is one side of the comparison: with the skill or without it. The [evidence floor](references/evidence-floor.md) reference says how to run and record each part.
   - **Noise run.** Run two arms with the same configuration alongside the comparison. The size of their difference is the noise floor. Report a lift that is no larger, positive or negative, as no measurable difference.
   - **Attempts.** Run at least four attempts per case in each arm, let all of them finish, and report the spread across attempts for each case.
   - **Order.** Counterbalance which arm runs first, and record the order.
   - **Host model.** Give one verdict per host model. Never pool models into one figure.
   - **Outcome classes.** Count an attempt that delivered nothing apart from one that delivered a wrong result.
   - **Infrastructure failures.** Set aside attempts that failed in the sandbox, network, provider or harness. Report them per arm and repeat them. Do not score them.
   - **Cost.** When usage was recorded, report cost per solved task beside cost per task.
   - **Revisions.** Accept a revised skill only when its gain over the version it replaces holds on the cases used to revise it and on held-out cases.
5. Return a versioned table with model/provider, attempts, outcomes, failures and paired score differences. State the limits of the sample and distinguish a smoke test from measured lift. Where a part of the floor is missing, give no verdict on the skill. Name the missing part and state what the result can and cannot support.

## Examples

A candidate passes four cases and skips the hardest fifth case. Show the missing trial and withhold a lift claim until both arms complete the paired set.

Ten cases run once each on one model: eight solved with the skill, six without, and no noise run. Report the counts as a smoke test. The result shows that the setup runs and how each case went on this sample. It cannot show lift, because one attempt per case gives no spread and there is no noise floor to compare the difference with, and it says nothing about another model.

## Troubleshooting

| Symptom | Next step |
| --- | --- |
| Only static checks are available | Report them and list the behavioral cases and missing runtime. |
| The lift is no larger than the difference between the two identical arms | Report no measurable difference. Add cases before another run. Repeating the run until a favorable figure appears is not a measurement. |
| The harness reports only a pass rate that counts a case once any attempt passes | Read the per-attempt results and report how many attempts were solved for each case and arm. |
| The harness runs one arm before the other every time | Where the arms can be run separately, repeat the comparison with the order reversed. Otherwise state that order was not counterbalanced and make no cost or timing claim for the skill. |
| Infrastructure failures fall mostly in one arm | Report the counts per arm and repeat those attempts. Check whether that arm's configuration causes them before treating them as chance. |
| Usage was not recorded for some runs | Give no cost figure for that arm. Report outcomes and say cost was not measured. |

## Left to a person

Some writing and some judgments belong to a person.

- Do not write a changelog or a comment on a pull request. They are written for people to understand the work, so refuse and leave them to the person.
- Emails and Teams chat messages are drafts only. Prepare the text and let the person send it.
- A work item can be written, but do not set or change its size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high). A person sets those.
- Wiki documentation and comments in code are fine.

This does not otherwise change the output this skill defines.
