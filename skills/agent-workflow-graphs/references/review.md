# Reviewing an existing agent workflow

Inspect actual code, tool contracts, persisted state, and representative execution evidence when available. Separate confirmed failures from design risks and unmeasured latency or cost claims. Do not assume the user's description proves implementation behavior.

Trace a successful run, a failure, and a resume. Apply the edge test and check the transitions below. Report findings ranked by concrete impact, with code/evidence references when available.

| Check | Failure to look for | Typical fix |
| --- | --- | --- |
| Fake dependencies | Independent evidence collection is serialized, extending latency. | Fan out within resource/concurrency limits; join under an explicit completion policy. |
| God nodes | One prompt retrieves, reasons, mutates, and judges its own result. | Split responsibilities and validate typed outputs at transitions. |
| Unstructured handoffs | Whole histories or ambiguous prose cross node boundaries. | Scoped typed inputs and durable artifact references with provenance. |
| Hidden routing | A model silently selects tools or next steps without inspectable criteria. | Validate the model's classification; route through explicit code conditions. |
| Missing gates | Invalid evidence or missing authorization reaches a consequential action. | Separate validity, evidence, and authorization checks before execution. |
| Self-approval | The drafting context is the only verifier of a consequential proposal. | Independent checks or reviewer with evidence and criteria; no automatic extra agent for trivial work. |
| Unbounded loops | Refinement/retries lack convergence, caps, deadlines, or shared budgets. | Bound all cycles, including nested retries and resumed runs; define exhaustion behavior. |
| Global failure | One query restarts successful branches or kills the entire run. | Local retry, explicit partial results, targeted repair, or escalation. |
| Missing durability | A crash loses evidence, human decisions, limits, or run identity. | Minimum durable state and checkpoints with a tested resume path. |
| Duplicate side effects | Timeout/restart repeats a possibly successful mutation. | Stable operation key, destination deduplication, and outcome reconciliation. |
| Stale results | Old callbacks or decisions apply after inputs change or cancellation. | Revision/generation checks, scoped decisions, and dispatch-time cancellation gates. |
| Missing observability | Operators cannot explain paths, cost, delays, or failure location. | Correlated structured events, route reasons, metrics, and progress alerts. |
| Unstated delegation mode | An agent-to-agent edge does not say whether control transfers or the caller resumes, so the join, gate or reply after it runs twice or not at all. | State transfer or call and resume on the edge; name who takes the next input, or the result contract and the caller's route on failure. |
| Edge contract mismatch | A node passes its own completion check while its successor fails on what that node handed over. | Fix the boundary first: make the edge contract and the producer's check cover what the successor needs, then rerun the same inputs. |

For each material finding, state:

1. What is wrong and where the evidence supports it.
2. Which concrete failure it causes, including conditions required to trigger it.
3. The smallest useful fix, including any cost or behavior tradeoff.
4. How to verify the fix; include a before/after graph fragment only when useful.

Do not label every missing mechanism a defect. A short deterministic transformation may need neither a framework nor durable orchestration. Preserve sound existing contracts and the user's chosen architecture.

## Locating a contract mismatch at an edge

A node can meet its own completion check and still hand its successor something the successor cannot use. Per-node pass rates hide this: the producer looks healthy and the successor looks broken.

1. With run evidence, group the successor's failures by what the producer handed over. When they follow producer runs that passed, and the handed-over outputs share a property (an empty optional field, a different unit, the wrong entity, a valid shape with the wrong content), the edge is the first suspect.
2. Without run evidence, compare the two contracts. List every field the successor requires, with its type, unit and whether it may be empty, against what the producer's check actually asserts. A check on shape alone (the call succeeded, the schema validates) does not show that the content is what the successor needs. Report a gap found this way as a design risk, not as a confirmed failure.
3. Fix the boundary before the successor's internals. Settle what the successor needs, write it into the edge contract, make the producer's completion check assert it, and give a non-conforming output a route: repair, reject or escalate. Rewriting the successor to tolerate bad input leaves the producer reporting success on work that cannot be used.
4. Verify on the same inputs before and after. The producer now fails or repairs the cases that used to break the successor, and the successor's failures on those inputs stop. Until that rerun, the diagnosis is a hypothesis.

Change that edge only. Leave the nodes after the successor alone unless their own evidence shows a failure.

## Targeted behavioral validation

Choose tests for the actual findings, rather than checking diagram headings or matching generated wording:

- Fail one independent branch; verify successful branches are retained and the join reports incompleteness honestly.
- Feed malformed or unsupported model output; verify no unauthorized route or tool invocation occurs.
- Exhaust retries, time, or budget; verify a terminal or human-wait outcome and no reset on resume.
- Interrupt after an external action succeeds but before checkpointing; verify reconciliation or deduplication rather than blind repetition.
- Change proposal inputs while waiting for a human; verify the old decision cannot authorize the changed action.
- Cancel during an in-flight call; verify late results cannot start downstream work.
- Resume a checkpoint with the same workflow ID; verify state, evidence references, and valid prior authorization survive.
- Follow one agent-to-agent edge through a run; verify that exactly one agent acts next, and that on a call-and-resume edge the caller's later steps run once.
- Hand a successor an output that passes its producer's check but lacks what the successor needs; verify the edge rejects or repairs it before the successor runs.

Use fixtures or isolated environments where possible. A review or design task does not authorize live remediation, deployment, spending, or external communication. Existing exact authorization remains valid within its scope; do not invent an additional approval requirement just because the workflow contains a gate.

If the design is already sound, say so. Suggest only changes supported by the observed behavior or a clearly explained failure condition.
