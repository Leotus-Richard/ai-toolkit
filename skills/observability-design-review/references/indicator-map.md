# The indicator map

The map is the second half of the review's output: one row per indicator, five columns. It shows which signals notify a person, which drive automation and which are only read, and it exposes every row where one of those answers is missing.

## What counts as an indicator

An indicator is a signal that something relies on: an alert rule, a scaling rule, a dashboard panel, or a question the instrumentation plan says it must answer. A signal that is collected but used by none of these gets no row. List it in the findings as a candidate to stop collecting.

Name the indicator by what it measures and where. "Failed-request ratio of `orders-api`, counted at the service" says more than a metric name. When two names resolve to the same source expression, keep one row and note both names. When the same quantity is measured in two places, such as at the caller and at the service, keep two rows, because they can disagree.

## Layer

The layer says what the indicator observes, from what users feel down to the machinery.

| Layer | What it observes | Typical indicators |
| --- | --- | --- |
| `journey` | Whether a user or calling system can finish what it came to do | Orders completed per minute, the result of a scripted end-to-end check, time to complete a transfer |
| `service` | One service's own requests at its boundary | Failure ratio, duration distribution, request rate |
| `dependency` | Something the service calls but does not own: a shared queue, database or identity service, or an external provider | Age of the oldest queued message, timeouts calling a provider, wait for a database connection |
| `platform` | The runtime that schedules, restarts and scales workloads | Workloads waiting to be scheduled, restart loops, replicas at their maximum |
| `resource` | Compute, memory, storage and network capacity | Processor and memory in use, free disk, network errors |
| `telemetry` | The pipeline that collects, moves and stores the signals themselves | Data refused or not sent, queue fill, delay before data can be queried, a step in received volume |

Rows in the top two layers are the ones users feel. The lower a row sits, the more likely it is a cause, and the more it needs a reason to page.

## Purpose

Purpose is what the indicator sets in motion.

- `page`: a person is notified. Note whether the notification interrupts them or files a ticket.
- `scale`: automation changes capacity without a person.
- `diagnose`: nothing happens by itself. Someone reads the signal while investigating.

Decide the purpose from the wiring (routing and scaling rules), not from a name or a comment. Record what was found. If the review proposes another purpose, add it in parentheses, as in `page (proposed: diagnose)`.

A row has one purpose. When one signal is wired to both a notification and a scaling rule, write `page + scale` and raise a finding. Two things usually go wrong: a person is paged for a condition that automation is already absorbing, and two thresholds on one signal drift apart. The usual proposal is to let the signal scale and to page on a different indicator: the scaler failing or sitting at its limit while the condition persists, or the symptom users feel.

What each purpose needs:

- `page` needs user impact, an action, an owner and proof.
- `scale` needs a complete and timely count, an owner of the scaling rule, and a paging indicator for the case where scaling fails or reaches its limit. This review judges the signal, not the scaler's settings.
- `diagnose` needs a place where it is read, such as a panel or a named question, and a reason to keep paying for it.

## Threshold kind

| Kind | The rule compares the signal with | Fits | Check |
| --- | --- | --- | --- |
| `static` | A fixed number | Quantities with a hard ceiling or an agreed figure: a quota, a connection pool, free disk, a contractual response time | Where the number came from. A fixed number on a signal whose normal level moves with traffic fires at every peak or never. |
| `rate of change` | Its own behaviour: a slope, or a departure from its recent or seasonal normal | Signals whose normal level moves with load or time of day; events that a self-healing platform retries, where frequency matters and one event does not | The reference period, what the rule does before it has history, and whether a slow drift can pass under it. |
| `burn rate` | How fast an objective's error allowance is being spent | Notifications tied to a service objective | The arithmetic below. |
| `none` | Nothing | `diagnose` rows | A `page` or `scale` row with no threshold is a finding. |

For a `scale` row the threshold is the scaler's target or trigger level, which is usually `static`.

For every kind, check that the rule looks at a stated window and must hold for a stated duration, and check what it does when its input stops arriving.

### Checking a burn-rate threshold

The method follows the chapter on alerting in the Google SRE Workbook ([Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/)). The numbers are this skill's own example. Every figure depends on the objective's window, so state the window with it.

Objective: 99.5% of requests succeed over 28 days, which is 672 hours. The allowed bad fraction is 1 − 0.995 = 0.005.

- Burn rate is the observed bad fraction divided by the allowed bad fraction. With 2% of requests failing it is 0.02 ÷ 0.005 = 4.
- At a constant burn rate the allowance lasts the window divided by the burn rate: 28 days ÷ 4 = 7 days. A burn rate of 1 spends exactly the whole allowance over the window.
- A rule that fires once burn rate *b* has held for alert window *w* has by then spent *b* × *w* ÷ objective window of the allowance. For a factor of 10 over 2 hours that is 10 × 2 ÷ 672 = 3.0%.
- Written as an error ratio, the same rule compares against *b* × allowed bad fraction: 10 × 0.005 = 5% over 2 hours.

What to check on the row:

1. The objective and its window are stated. If not, raise a `question`. Whether it is the right objective is outside this review.
2. The factor, the alert window and the share of the allowance they imply agree with each other and with any comment on the rule.
3. The factor was sized for this window. The same factor of 10 over 2 hours spends 10 × 2 ÷ 168 = 11.9% of a 7-day allowance.
4. Low traffic. With few requests in the alert window, one failure can exceed the factor. Look for a minimum request count or another stated way of handling quiet periods.
5. Recovery. A long window alone keeps the rule firing well after the fault ends. Look for how the rule clears.

## Owner

The owner is the team or rotation that receives the indicator and has the access to act on it: the on-call rotation for a `page` row, the team that maintains the scaling rule for a `scale` row, and the team that decides whether to keep collecting it for a `diagnose` row. A shared inbox, a default route or a department with no rotation behind it is `not stated`. Two owners is a finding: ask which one acts first.

## Format

```markdown
| Indicator | Layer | Purpose | Threshold kind | Owner |
| --- | --- | --- | --- | --- |
| Orders completed per minute, from the order store | journey | page | rate of change | team-orders on-call |
| Age of the oldest unprocessed order event | dependency | scale | static | team-orders |
| Replicas at maximum while event age stays high | platform | page | static | team-orders on-call |
| Container memory in use | resource | diagnose | none | team-orders |
| Share of spans the collector failed to send | telemetry | page | static | not stated |
```

Sort by layer from `journey` down, so that the rows users feel come first.
