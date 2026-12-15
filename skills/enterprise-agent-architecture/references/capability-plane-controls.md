# Capability plane controls

Depth for four controls of the Agent Capability Plane: stopping an agent, identifying what produced an action, what a tool's contract states, and how tool use, cost and accuracy are measured. Each is a design item until it has been observed in the selected runtime.

## Stop and revoke

A stop procedure answers these in writing:

1. **Who may stop the agent, and how.** A named role that can be reached outside working hours, and one action to take, not a request that waits in a queue.
2. **What halts new tool calls.** One place, normally the gateway, stops serving the agent's tools. Ending the model session alone is not a stop while scheduled runs, queued calls or sub-agents can carry on.
3. **What is revoked.** The agent's own credentials and tokens, its sessions, its scheduled and queued runs, and every approval receipt not yet spent. An identity shared with another system cannot be revoked without stopping that system too, so give the agent its own.
4. **What happens to work in flight.** Which operations can be interrupted safely, which must finish, and which need a compensating step by a person. A paused High plan stays paused and its approval is void.
5. **Time to stop.** The target time from the decision to the last tool call the agent can still make. The longest-lived credential that cannot be revoked sets the floor: if a token stays valid for an hour, the time to stop is an hour, and the design says so.
6. **What is recorded.** The stop, each revocation and who invoked them, in the audit trail. Afterwards the traces show what the agent did before it stopped.
7. **Who may restart it,** and what is checked first.

Distinguish a pause, which keeps state and can be resumed, from a revocation, which withdraws access. Exercise the procedure outside production, or in an agreed window, and measure the time to stop. Report a procedure that has never been exercised as designed, not observed.

## Audit identifiers

Three identifiers tie an action to what produced it. Without them, a change in behavior cannot be traced to a model change, an instruction change or neither.

| Identifier | Content | Read it from |
| --- | --- | --- |
| Model ID | The exact identifier of the model that answered, with its version or snapshot where the provider exposes one. Where a gateway or alias can substitute models, record the model that responded as well as the one requested | The provider's response or the gateway's record |
| Agent version | The version of the agent definition: its instructions, tool list and policy | The deployment record |
| Skills revision | The version, tag or commit of each skill or instruction set that was loaded | The deployment record or the loader |

Never take these from the model's own account of itself. Record a value the runtime does not expose as unknown, and treat that as a gap in the design.

Where traces follow the OpenTelemetry semantic conventions for generative AI, the model and the agent have attributes there: `gen_ai.request.model`, `gen_ai.response.model`, `gen_ai.agent.id` and `gen_ai.agent.version`. The conventions are marked Development and their names can change, so check them against the version the instrumentation pins. As read on 15 December 2026, the [attribute registry](https://github.com/open-telemetry/semantic-conventions-genai/blob/main/docs/registry/attributes/gen-ai.md) names a skill and its source and has no attribute for a skill's version, so the skills revision needs an attribute of the team's own.

## Tool contract

Beside its risk tier and operation class, each row of the tool inventory states:

- one job, and a description that separates the tool from its neighbors, because the model chooses largely from that text;
- what each input means, with units, formats and time zones, and the typed shape of the input and the output;
- the identity the tool runs as and the scope it can reach;
- whether a repeated call is safe, and whether its effect can be undone;
- a timeout, and what each kind of failure looks like to the caller;
- how its availability is known, and what a call costs where the backend is metered.

Shape the tool surface from use:

- Package read tools and write tools apart, so that enabling everything on offer cannot put a write tool into a read-only session.
- Derive the tool list from the requests users really bring, and add a parameter when those requests need one.
- Check syntax and permission before the backend call, and choose those checks from the failure reasons that were measured.
- Offer one general query tool and a few task-shaped tools for the common questions. Too many near-duplicates make selection fail.

| When a call | The agent |
| --- | --- |
| cannot be made because the tool is unavailable | says so, then uses a declared alternative or stops. It does not answer from memory |
| is rejected because the input does not fit the contract | corrects the input from the error once. It does not loop |
| fails while running | retries only where the contract says a repeat is safe, within a stated limit |
| succeeds but does not answer the question | checks the result against the request (scope, units, order) before using it. This failure raises no error, so it needs a check of its own |

## Measurement

| Measure | What to collect |
| --- | --- |
| Tool use | Calls per tool, including tools never called. Failure rate and reason per tool. Latency. Which principal calls what. Calls denied by policy |
| Cost | Tokens per model call and per task, retries included. Metered backend calls. Spend attributed to a user or team, which is simplest when model calls pass through one gateway |
| Accuracy | Scheduled dry runs in a sandbox, against a fault or an answer that is known in advance. Compare the agent's answer with the expected cause and procedure |

Read the measures by model ID, agent version and skills revision, so that a change in accuracy or cost can be tied to what changed. A tool nobody calls is removed or described better. A plan for these measures is a proposal until the telemetry exists. Report a number only with its source and its window.
