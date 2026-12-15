---
name: agent-workflow-graphs
description: "Use when designing, reviewing, or refactoring AI agent workflows into explicit execution graphs: branches, parallel workers, approvals, retries, stateful handoffs, or slow and flaky agent loops. Prefer a script for simple sequential work."
metadata:
  version: "2.2.0"
  author: Leotus-Richard
  tags: [ai-agents, workflows, orchestration, execution-graphs, design-review]
---

# Graph Engineering for AI Agent Systems

Make execution logic explicit instead of hiding it inside an opaque agent loop. The graph constrains the next permitted action; models contribute judgment inside bounded nodes.

**Use code for control flow and invariants; use models for ambiguous interpretation, synthesis, and generation.**

## Usage: choose the scope

- For a new workflow or substantial redesign, read [references/design.md](references/design.md).
- For an existing loop, prompt chain, or orchestration implementation, read [references/review.md](references/review.md). Read the design reference only for the parts being redesigned.
- For incident response or operational remediation, also read [references/incident-example.md](references/incident-example.md).

Start with the user's actual goal and existing implementation. A process does not need a graph merely because it has several steps. If a plain function or script suffices, say so and use it. Do not introduce agents, frameworks, persistent services, or a new product scope without a concrete need.

Stay framework-neutral unless the user or repository has selected a framework. Then map the design onto its actual primitives; do not assume that orchestration, checkpointing, or retries imply exactly-once side effects.

## Vocabulary

| Term | Contract |
| --- | --- |
| Node | One bounded job, with explicit inputs, structured output, and defined failure states; implemented by code, a model, a tool, or a human. |
| Edge | A real data or authority dependency specifying exactly what may cross. |
| State | Durable execution data that survives transitions and interruption, rather than prose held only in chat. |
| Router | An inspectable rule choosing the next permitted path. |
| Gate | Validation that blocks invalid, insufficiently supported, or unauthorized work. |

**The edge test:** Does the next step actually need the previous step's output or authority? If not, remove that dependency. Run independent work concurrently when shared resources, ordering requirements, and mutation conflicts permit it; name the join that needs the results.

## Essential rules

1. Give each node one job and typed input/output contracts. Specify validation and failure handling at important transitions.
2. Pass only the evidence and authority each consumer needs. Prefer scoped artifact references over entire chat histories; keep secrets out of shared state and telemetry.
3. Make routing criteria inspectable. Validate model-produced classifications before code uses them to select a path. A model's claimed confidence is not authorization.
4. Bound every cycle with a convergence test, attempt cap, deadline, budget, and explicit exhaustion route. Preserve consumed limits across resume.
5. Handle failures locally. Retry the affected node, degrade with visible missing evidence, compensate when appropriate, or escalate. Avoid restarting successful branches.
6. Checkpoint enough state to resume with the same workflow ID. Use stable operation keys for retried side effects, and reconcile an unknown outcome before repeating a mutation.
7. Honor existing user authorization. A gate checks the exact operation, target, and relevant input revision; ask for human approval only when required authority is missing or the action has changed. A graph diagram does not grant execution permission.
8. Prepare a concrete, reviewable proposal before an approval interrupt. Checkpoint before and after the decision; invalidate stale decisions when the approved action changes.
9. Verify consequential proposals independently of the drafting context, using deterministic checks or a separate reviewer as appropriate. Do not add a second agent for trivial transformations.
10. Record node and queue duration, tool failures, router decisions, retries, budget consumption, and outcome quality without logging sensitive payloads.
11. On every agent-to-agent edge, state the delegation mode: **transfer**, where the receiver owns what follows and the sender does not wait for a result, or **call and resume**, where the caller gets a result back, checks it and continues. An edge that leaves the mode open lets the steps after it run twice or not at all.

## Deliver the appropriate artifact

For a complete new graph, use the design reference's eight-part output: diagram, node contracts, state schema, routers/gates, loop limits, checkpoints/interrupts, observability, and build order. Scale detail to the request.

For a review, lead with findings ranked by impact: the concrete failure, supporting code or execution evidence, and the smallest useful fix. Use before/after graph fragments when they clarify a change. If the existing design is sound, say so and focus on the few changes that matter.

Explain why each dependency, gate, and loop bound exists. Distinguish implemented behavior, design proposals, and measured results.

## Examples

Example request: "Our support agent loops between search and summarize until it times out. Review it."

Expected result, leading with findings:

```text
1. Unbounded cycle: search ↔ summarize has no convergence test or attempt cap.
   Fix: add a router that exits on "answer supported by cited evidence",
   a 3-attempt cap, and an explicit "insufficient evidence" route.
2. Full chat history passed to every node. Fix: pass the query and the cited
   passages only.
Graph after the fix:
  classify → search → (router: enough evidence?) → answer
                ↑ no, attempts < 3 ┘          └ attempts exhausted → escalate
```

Example request: "`extract` passes its schema check on almost every run, but `load` fails on about a third of them, always on records where `account_ref` is empty. We plan to rewrite the `load` prompt. Review that plan."

Expected result, leading with the finding:

```text
1. Contract mismatch at the extract → load edge: extract's check accepts an
   empty `account_ref`, and load cannot work without it. The failures follow
   extract runs that passed, which points at the edge, not at the load prompt.
   Fix: make a non-empty `account_ref` part of extract's completion check and
   of the edge contract; route a record without one to repair or reject.
   Verify: rerun the same inputs before and after. Leave the load prompt as it
   is until that rerun shows what still fails.
```

For a worked operational case, see [references/incident-example.md](references/incident-example.md).

## Prerequisites

- The workflow's goal, and its existing code, prompts, or a description of the current loop.
- Current documentation for the orchestration framework if the user has chosen one; otherwise stay framework-neutral.

## Limitations

- A graph design does not prove exactly-once side effects, latency, or cost. Those need implementation and measurement.
- The guidance is framework-neutral. Mapping onto a specific framework's checkpointing and retry primitives must be checked against its documentation.

## Troubleshooting

| Symptom | Cause | Solution |
| --- | --- | --- |
| Every step became its own node | Over-decomposition | Collapse sequential deterministic steps into one code node or a plain script |
| A loop never converges or exhausts its budget | Missing exit criteria | Add a convergence test, attempt cap, deadline, and exhaustion route |
| A retried step duplicated a side effect | No operation key or reconciliation | Use stable operation keys and reconcile an unknown outcome before retrying |
| Routing changes unpredictably | Router relies on unvalidated model output | Validate the classification before code uses it to choose a path |
| After one agent passes work to another, both act or neither does | The edge does not state the delegation mode | State transfer or call and resume on the edge, and which agent takes the next input |
| A node passes its own check while the next node keeps failing | The producer's check does not cover what the consumer needs | Fix the edge first: tighten the producer's completion check or the edge contract, then rerun the same inputs |

## Provenance

Adapted from the user's graph-engineering runbook, which attributes its guidance to “Graph Engineering: How to Build AI Agent Systems That Don't Break at Scale” (whrrari.substack.com) and related material. Treat this as user-supplied attribution, not independent verification of the publication.

## Left to a person

Some writing and some judgments belong to a person.

- Do not write a changelog or a comment on a pull request. They are written for people to understand the work, so refuse and leave them to the person.
- Emails and Teams chat messages are drafts only. Prepare the text and let the person send it.
- A work item can be written, but do not set or change its size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high). A person sets those.
- Wiki documentation and comments in code are fine.

This does not otherwise change the output this skill defines.
