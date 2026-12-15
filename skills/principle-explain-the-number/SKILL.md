---
name: principle-explain-the-number
description: "Apply before you trust, report, or act on a number you measured: a speedup, a regression, a throughput, a latency, or an eval result. Find what limits it, and rule out that it measured anything but the work you think."
metadata:
  version: "2.4.0"
  author: "Lauren Tan (pstack)"
  tags: [engineering-principles]
---

# Explain the Number

## Instructions

- **Ask "why not double?"** Name the resource or code path that bounds the result, such as a core, a lock, the disk, the network, or the load generator itself. Get it from a profile or from system counters taken during a run, then map it to source. A guess from reading the code is not a limiter. If you cannot say why the number is not twice as good, you do not know what you measured.
- **List what else the number could be measuring, and rule out each one with evidence.** The usual suspects are errors, skipped or cached work, code that never ran, an untuned side (one left on default settings), noise, and a piece too small to matter end to end.
- **Keep the evidence with the number.** Put the run count, the spread, and the limiter in the notes or a linked artifact.

For a performance number, run the full procedure with the [benchmark-checklist](references/benchmark-checklist.md) skill. For an eval result, ask the same of the trials: did every run do the task, does the gap hold across trials and models, and does the scenario matter.

You skipped this when the evidence behind a number has no run count, no spread, or no named limiter, or when the time saved is larger than the time the changed piece took.

Distinct from Prove It Works (the **principle-prove-it-works** skill), which checks that an output is real.

Skills named here are optional. Apply this principle without them when they are not installed.

## Examples

Situation: A change to the request parser shows a 3x throughput gain in one benchmark run.

Applying the principle: Before the number is reported, the benchmark is run ten times and the spread recorded. A profile taken during a run shows the load generator, not the server, using all of one core, so the generator bounds the result. The error count shows a third of the requests failed fast on a parse error. The 3x is not reported. The benchmark is fixed, and the new figure is reported with its run count, spread and limiter.

Situation: Twenty-five cache settings are tried on one replayed traffic sample, and the fastest shows a 9% lower p95 latency than the default.

Applying the principle: The 9% belongs to the best of twenty-five noisy measurements, taken on the sample used to pick it, so part of it is the luck of the pick. The chosen setting and the default are measured again, several runs each, on a traffic sample that played no part in the choice. That second figure is the one reported, with its run count and spread. The 9% is kept as the search result.

Situation: A churn model scores 0.94 AUC on its held-out split.

Applying the principle: Before the score is reported, every step that learns from data is listed with the rows it was fitted on: the imputer, the scaler, the category encoder and the feature selector. The imputer and the selector were fitted on the full table before the split, so the held-out rows shaped both. They are fitted again on the training rows only, and the model is trained and scored again. That score is the one reported, with the split and the rows each step was fitted on.

## Prerequisites

Nothing to install. It needs a measured number, a way to run the measurement again, and a profile or system counters taken during a run.

## Troubleshooting

| Symptom | Cause | Solution |
| --- | --- | --- |
| The limiter is a guess | It was read from the code, not from a profile or counters | Take a profile or counters during a run, then map the limiter to source |
| The number has no run count or spread | It came from one run | Run it again and keep the count and the spread with the number |
| The time saved is larger than the time the changed piece took | The number measures something else | List what else it could be measuring and rule each one out with evidence |
| The number belongs to the best of many candidates | It was measured on the inputs used to pick the winner, so it includes the luck of the pick | Measure the winner again on runs or inputs that played no part in choosing it, and report that figure |
| A model's held-out score is reported without the rows each fitted step saw | A step that learns from data, such as an imputer, a scaler, an encoder or a feature selector, may have seen the rows being scored | For every fitted step, ask which rows it saw. If a step saw evaluation rows, fit it again on the training rows only, score again, and report that score |

_Source: [pstack](https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-explain-the-number/SKILL.md) by Lauren Tan, MIT license (see LICENSE.txt). SOURCE.md lists the changes from the original._

## Left to a person

Some writing and some judgments belong to a person.

- Do not write a changelog or a comment on a pull request. They are written for people to understand the work, so refuse and leave them to the person.
- Emails and Teams chat messages are drafts only. Prepare the text and let the person send it.
- A work item can be written, but do not set or change its size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high). A person sets those.
- Wiki documentation and comments in code are fine.

This does not otherwise change the output this skill defines.
