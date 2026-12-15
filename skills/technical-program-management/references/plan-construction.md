# Building or auditing a plan

Use this to build a delivery plan from a requirements list and the team's estimates, or to audit a plan that already exists. An audit reads the plan and reports what it finds. It does not drop a row, move work under another parent or alter an estimate. Those are proposals for the plan's owner. Work-item structure follows `agile-work-hierarchy`. The capacity arithmetic for a reforecast is in the delivery decisions reference (`delivery-decisions.md`, linked from `SKILL.md`).

## Every row traces to a requirement

Give each plan row the ID of the requirement it serves, in the same sheet as its estimate and its predecessor. Then check in both directions.

| Finding | What it means | What to do |
| --- | --- | --- |
| A requirement with no row | Scope the plan does not deliver | List it. The plan's total is incomplete until the requirement has a row and an estimate. |
| A row with no requirement, or with an ID that is not in the list | Either a requirement nobody wrote down or work nobody asked for. The plan cannot say which. | List it and ask the requirements owner. Show the total with and without the row. |
| A requirement that asks for several behaviors at once | Rows cannot trace to it cleanly | Propose one requirement for each behavior, numbered under the original ID, which stays valid for anything that already cites it. |
| A requirement that rests on an undefined term or an unnamed standard | Every row traced to it rests on a guess | Return it as a question. Do not fill in the meaning. |

Enabling work, such as a test environment, a migration script or a release step, traces to the requirement it enables. Never make up a requirement ID so that a row passes.

## Buffers are stated, not hidden

The dates in a plan rest on three different numbers. Keep them apart.

1. The estimate as given: the effort the estimator named, assuming uninterrupted work on that task. Record who gave it.
2. A buffer for uncertainty: time added because the task is unclear or the estimator is unsure.
3. Time the plan does not get: leave and public holidays, standing meetings, support and on-call rotations, release freezes, training and team events.

Write the second and the third as labeled lines, each with its size, what it covers, who supplied it or what it was derived from, and where it applies: on each row, on the longest dependency chain only, or as one block before the milestone.

- Ask each estimator whether the number already includes padding. If it does, record how much and for what, and add no buffer for the same cause.
- Count each cause once. On-call, for example, is modeled as reduced capacity, as rows of its own or inside a general buffer. Pick one.
- A single "overhead" figure may cover only some of these causes. Ask what it includes, cause by cause.
- A plan with no buffer has made an assumption too. Write "no buffer stated" so the line is not simply absent.
- This skill has no standard percentage. Use the team's own record of plan against actuals where one exists. Label any other figure as proposed and say who chose it.
- As actuals arrive, report how much of each buffer is used. A used-up buffer is a reason to reforecast. Moving a date is still the owner's decision.

Signs of a hidden buffer: plan durations that add up to more than the estimates with no line for the difference, every estimate rounded up to the same unit, a capacity figure below full time with no reason given, or gaps between dates that no row explains. Report the difference and ask what it covers. Leave it in place, and add no second buffer on top.

A buffer changes a duration in the plan. It does not change a work item's size or points, which a person sets.

## What to return

- The plan table, with a requirement ID on every row or the row marked untraced.
- The trace gaps in both directions.
- Each buffer and each capacity assumption as a labeled line of its own, or "not stated".
- Questions for the requirements owner and the estimators.
- The effect on the forecast only where the inputs support one. Without a start date and assigned capacity, give the sequence and the missing inputs.

## Example

Requirements R1 to R3. Rows: A (R1) 4 days, B (R2) 6 days, C (no ID) 3 days. The sheet shows a total of 16 days.

Return: R3 has no row. Row C traces to no requirement, so ask the requirements owner whether it is wanted. The estimates total 13 days, or 10 without C. The sheet's 16 days include 3 that no line explains: ask who added them and what they cover. No date is confirmed until R3 has an estimate and the 3 days are labeled.
