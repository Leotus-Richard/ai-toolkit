# Signal checks

Depth for steps 3 to 5 of the review. Each section says what to look for in the artifacts, why it matters and what to propose. A statement drawn from configuration is *read*. Only a dated test or incident makes it *observed*. Say which applies.

## Paging alerts

Look at every rule that notifies a person.

- **User impact.** The condition is something a user or a calling system feels: requests failing, requests slow, work not completing, data going stale. A condition one step removed, such as a dependency timing out or a queue ageing, can page when the design shows that it leads to user impact soon. A resource level or a single restart rarely qualifies, because the platform may absorb it. The exception is a cause that is certain and close: a volume that will fill within hours, a certificate about to expire, a quota nearly used up.
- **Action.** The rule links to a procedure or states what the responder does. "Investigate" is not an action. If the action is always the same and could be scripted, propose automating it and paging only when the automation fails.
- **Self-healing platforms.** Where the platform retries or restarts by itself, one failure is normal. Page on recovery that fails, or that repeats far more often than usual.
- **One notification per fault.** If several rules fire for one underlying fault, or two teams are paged for the same symptom, propose grouping them or choosing one.
- **Changing a rule's purpose.** The review does not switch a rule off. It proposes the new purpose, usually `diagnose` on the dashboard that the paging alert links to, and leaves the change to the owner.

## Joining signals

During an incident a responder moves from the alerting metric to a trace of one affected request, and from there to that request's log lines. Each step needs a shared key.

- **Shared attributes.** Every signal of the journey carries the same attributes for the service, its version and the environment, under one naming convention. Owner and criticality are useful additions. Check deploy and configuration-change events too: without the version on them, a release cannot be compared with the one before. Open standards define such fields. OpenTelemetry, for example, defines resource attributes for service name, version and deployment environment. Check the names in use against the convention the team says it follows.
- **Trace identifier in logs.** Each log record written while handling a request carries that request's trace identifier, and preferably the span identifier. Matching by timestamp and host becomes unreliable when many requests overlap. A request or transaction identifier of the team's own serves only if the traces carry it too.
- **Propagation across hops.** Trace context is passed on every call of the journey: synchronous calls, messages on a queue, scheduled or batch steps, calls to on-premises systems and calls to external providers. A hop that starts a new trace breaks the walk. An external provider that does not continue the trace still needs an indicator for the failures and latency of the call, measured at the caller.
- **The walk.** Pick one representative failure. From the alerting metric, find a trace. From the trace, find the logs. Report the first hop where a key is missing. If the artifacts only describe the design, say that the walk was read, not observed.
- **Where attributes are added.** Note whether attributes are set at the source or added in the pipeline, and check that both routes produce the same names and values.

## Counting under sampling and aggregation

An alert or an objective can be no better than the counts behind it.

- **Find the counting point.** For each `page` row, `scale` row and objective, trace the numerator and denominator back to where they are counted: in the service, at a proxy, or derived in the pipeline from spans or log lines. Then find every sampling, filtering and aggregation step between the events and that point.
- **Counts after sampling.** A count taken from sampled traces or logs is smaller than the true count. A ratio holds on average only if both of its parts were sampled with the same probability, and even then rare failures may be missing from the sample altogether. Where each kept item records its sampling probability, a count can be estimated by weighting the item by the inverse of that probability, which OpenTelemetry calls the adjusted count. Otherwise the true count cannot be recovered.
- **Samplers that prefer failures.** Keeping every failed or slow trace and a small share of the rest suits diagnosis and spoils ratios. Example: of 50,000 requests, 400 fail, which is 0.8%. A sampler keeps every failure and 10% of the other 49,600, which is 4,960. A failure ratio taken from the kept traces is 400 ÷ 5,360 = 7.5%.
- **Proposal.** Count before the sampling step: from measurements the service records for every request, or in the pipeline ahead of the sampler. Keep the sampled detail for diagnosis.
- **Name what the sampler cannot see.** Record the sampling mode and rate. A decision made at the start of a trace cannot know that the request will fail, so it cannot promise that failing traces are kept. A decision made after the trace completes can, at the cost of holding traces until then. A `diagnose` row that depends on finding the failing trace needs the second kind.
- **A sampling change is an instrumentation change.** It alters every count taken after it. Propose comparing old and new on the same traffic before a threshold is carried over.
- **Percentiles.** A percentile computed on each instance and then averaged is not the percentile of all requests, because idle instances dilute busy ones. Look for a distribution that can be merged across instances, such as histogram buckets, with the percentile computed after merging. A mean hides the slow tail altogether.
- **Ratios.** A ratio is computed from summed counts. Averaging the ratios of instances or of intervals gives a quiet one the same weight as a busy one.
- **Dropped dimensions.** If the pipeline aggregates away a label that a rule filters or groups on, the rule cannot be evaluated as written.
- **Low traffic.** A ratio rule states what it does when few requests arrive, for example through a minimum count.

## Cardinality and retention

- **Stated label sets.** For each metric the plan lists its labels and roughly how many values each can take. A dimensional metric store keeps each distinct combination of label values as its own series, so the product of those numbers is the upper bound on what is stored.
- **Unbounded labels.** Identifiers of a user, customer, session or request, email and network addresses, raw paths with identifiers in them and free text have no upper bound. Propose a bounded substitute, such as a route template, a status class or a customer tier, and carry the identifier on traces or logs, where each event is stored once. A label is also visible to everyone who can read the metric. Ask who that is when the label holds personal data.
- **Retention is stated.** Per signal type and per environment. Unstated retention is a `question`.
- **Retention covers the rules.** The longest window that any rule or objective reads must fit inside the retention of the data it reads, at the resolution it needs. A 28-day ratio cannot be computed from 14 days of data.
- **Lower environments.** Test and development data often needs less retention than production. The same value everywhere is worth a `question`.
- **Logs.** A level policy per environment, saying what is written in production and what only in development, and a retention figure decided before the volume arrives.

## Pipeline health

Every other row depends on the pipeline, so the `telemetry` layer needs rows of its own.

- **What to look for.** Indicators for data the pipeline refuses on receipt, data it fails to send on, how full its queues are against their capacity, the delay between collection and the data being available to query, and the received volume per signal type. A sudden step in volume, up or down, can mean a misconfigured source or a change in instrumentation.
- **Intended drops are not loss.** Filters, sampling and routing change the relation between what goes in and what comes out, and batching delays it. A difference between the two counts is not by itself loss. Ask for the expected relation, then compare.
- **An independent path.** If the pipeline's health data travels only through the pipeline, it disappears in the failure it should report. Look for a path that still works then, and for a check that the health data itself keeps arriving.
- **Missing input.** For each `page` row, record what the rule does when its input stops arriving. A rule that goes quiet when its data stops looks the same as a healthy service.
- **Delay bounds every alert.** No rule can fire sooner than the pipeline delivers its input. If a `page` or `scale` row must react within a stated time, compare that time with the delay.
- **Owner.** These rows need an owner like any other, usually the team that runs the pipeline.

## Proof that a signal moves

A rule that parses and passes a unit test has been read. It has not been observed.

- **Accept as proof** a dated load test, injected fault or real incident in which the indicator moved and, for a `page` row, the notification arrived, on the same instrumentation and pipeline as production. Record the date, the fault, which indicators moved and how long the notification took.
- **Do not accept** linting, unit tests against synthetic series, a test in an environment without the telemetry stack, or an alert that fired once for an unrelated reason.
- **A fault that left no mark** on any indicator is a finding against the instrumentation, not a passed test.
- **Indicators that led.** If a test shows an indicator moving before users were affected, note it as a candidate early warning.
- **Proof expires.** A change to instrumentation, sampling or topology puts the affected rows back to `unproven`.

The review asks for this evidence and may propose the test. Running a load test or injecting a fault belongs to whoever operates the environment.

## Dashboards

- **A stated question.** Each dashboard says what question it answers and for whom, for example "Which dependency of `orders-api` is slow right now? For on-call." A title is not a question.
- **An entry point.** An incident dashboard is linked from the alert it serves. A dashboard that nothing links to and nobody opens is a candidate to retire.
- **Panels serve the question.** Each panel shows an indicator that helps answer the dashboard's question, and that indicator has a row in the map. A panel that serves no stated question is a candidate to remove, and its row with it.
- **Telemetry changes carry their consumers.** When a metric replaces a log line or a trace detail, the dashboards, alerts and procedures that read the old signal change in the same piece of work. Otherwise responders keep looking where the signal used to be.
- **Usage is evidence, not the test.** A heavily viewed dashboard with no stated question gets a `question`, not a pass. A rarely viewed one that an alert links to may be exactly right.

Visual layout is outside this review.

## Signals nobody uses

Collecting has a cost in storage, pipeline load and attention. Flag as candidates:

- a metric, log stream or span attribute that no rule, panel or named question reads;
- the same event recorded in two signal types, such as a request written as an access-log line and again as a span with the same fields;
- resolution finer than any rule or question needs.

Propose, and let the owner decide. Something outside the supplied artifacts may read the signal.
