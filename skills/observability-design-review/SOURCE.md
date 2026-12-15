# Source and contribution notes

Written for this repository and contributed under Apache-2.0 (`LICENSE.txt`) on 15 December 2026.

## Works that informed it

- *Observability in the AI-Native Era* by Andreas Grabner, Hilliary Lipsig, Robert Rati, Max Körbächer (asking of each health indicator whether it alerts, scales or serves troubleshooting; indicators at each level of the stack, the telemetry stack included; when a fixed threshold fits and when a baseline does; enrichment, sampling and retention; cardinality of metric dimensions; choosing indicators through load tests)
- *Cloud Native Anti-Patterns* by Gerald Bachlmayr, Aiden Ziegelaar, Alan Blockley, Bojan Zivic (separating metrics of user impact from diagnostic ones; collecting a metric or raising an alert only for a stated purpose; correlation identifiers in logs; tracing a journey end to end, external calls included; observability in test environments)
- *Observability for Platform Engineers* by Weave Intelligence (a vendor report; only the idea of following one failure from the alerting metric to a trace and then to its logs through shared attributes; no figure from it is used)

These works come from the repository owner's reading library and are named as attribution. The skill's text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill.

The six layer names, the finding labels (`blocker`, `gap`, `question`) and the `unproven` mark are this skill's own vocabulary. The purposes and the threshold kinds use common terms of the field. Arranging them as the columns of one map is this skill's choice.

## Upstream documentation checked

All pages were read on 15 December 2026.

- [Google SRE Workbook, Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/): the definition of burn rate, the relation that the share of the allowance spent equals burn rate × alert window ÷ objective window, the threshold written as burn rate × allowed error fraction, the caveat for low-traffic services, and that a long alert window keeps an alert firing long after the fault ends. `references/indicator-map.md` applies this method to its own numbers (99.5% over 28 days, a factor of 10 over 2 hours), computed for this skill. No table or example from the chapter is reproduced.
- [Google SRE Book, Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/): the distinction between symptoms and causes, that a page should be urgent, actionable and visible to users, that a response which could be scripted should not page, and that a mean hides the tail of a latency distribution.
- [OpenTelemetry, Logs specification](https://opentelemetry.io/docs/specs/otel/logs/): logs correlate with traces and metrics by execution context and by the resource they come from.
- [OpenTelemetry, Logs Data Model](https://opentelemetry.io/docs/specs/otel/logs/data-model/): a log record has trace identifier, span identifier and resource fields.
- [OpenTelemetry, Service semantic conventions](https://opentelemetry.io/docs/specs/semconv/resource/service/) and [Deployment semantic conventions](https://opentelemetry.io/docs/specs/semconv/resource/deployment-environment/): resource attributes exist for service name, service version and deployment environment (semantic conventions 1.45.0 when read). The skill states these as roles and gives no attribute keys, because a key can be renamed: the [deployment attribute registry](https://opentelemetry.io/docs/specs/semconv/registry/attributes/deployment/) lists an earlier environment key as deprecated and replaced.
- [OpenTelemetry, Context propagation](https://opentelemetry.io/docs/concepts/context-propagation/): trace context is carried from one service to the next so that spans join one trace.
- [OpenTelemetry, Sampling](https://opentelemetry.io/docs/concepts/sampling/): head sampling decides early and cannot ensure that traces containing an error are kept; tail sampling decides on the whole trace and must hold spans until then.
- [OpenTelemetry, TraceState: Probability Sampling](https://opentelemetry.io/docs/specs/otel/trace/tracestate-probability-sampling/): the adjusted count is the inverse of the sampling probability and estimates the count without sampling. The page was marked "Development" when read.
- [OpenTelemetry Collector, Internal telemetry](https://opentelemetry.io/docs/collector/internal-telemetry/): a collector reports what it accepts, refuses, sends and fails to send and the size of its queue against capacity; a difference between received and sent counts does not by itself establish loss, because filtering, sampling and batching change or delay the relation; its own telemetry should travel a path that still reports when the pipeline fails.
- [Prometheus, Metric and label naming](https://prometheus.io/docs/practices/naming/): each combination of label values is a separate time series, and unbounded values such as user identifiers should not be labels.
- [Prometheus, Histograms and summaries](https://prometheus.io/docs/practices/histograms/): precomputed quantiles cannot be aggregated across instances, and histograms can.

The skill's checks are stated without product names. `references/signal-checks.md` names OpenTelemetry twice: as an example of an open convention for shared attributes, and for its term "adjusted count".

## Evidence

The skill was not run against a model. `evals/observability-design-review/evals.json` holds 15 cases, two of them negative, that have not been run. The alert rules, plans, pipeline settings and dashboard lists in the examples and the eval cases are invented. They were not loaded into a monitoring system, and no rule in them was evaluated. The sampling example in `references/signal-checks.md` and the burn-rate figures in `references/indicator-map.md` are arithmetic done for this skill.

Not covered: the choice of an objective's target and window, recovery objectives and rollout (see `reliability-design-review` in this library), the settings of an autoscaler, the visual layout of dashboards, and telemetry specific to AI workloads.

Bundled files: `LICENSE.txt`, `SKILL.md`, `SOURCE.md`, `references/indicator-map.md`, `references/signal-checks.md`.
