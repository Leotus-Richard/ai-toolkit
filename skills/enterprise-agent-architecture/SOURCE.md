# Source and adaptation notes

Source: the Enterprise Agent Architecture text supplied by the repository owner on 29 October 2026. Contributed under the repository's Apache-2.0 license; its notice is bundled in LICENSE.txt.

Original attachment SHA-256: `f6714e19e13d7d41d8e292457c7e037f91cec71908212b4d59ee37afe47ac254`.

The source referenced a long-form architecture file that was not supplied. This standalone version removes those unavailable-resource pointers, retains the supplied architecture guidance, adds version-checking guidance for the framework selection heuristic, and includes one example request and expected result. The missing long-form document and its additional taxonomy or framework deep-dives are not represented as bundled content.

Two import clarifications preserve the design intent: observed live state does not override normative policy or authorize an action, and causal audit records use approval receipt references and redacted evidence instead of logging approval tokens or unrestricted payloads.

This import does not independently verify the source's framework capabilities or governance assertions. Check current primary documentation for version-specific implementation work. The architecture conventions are design guidance; importing this file does not authorize live operations or establish that any proposed control is enforced.

## Revision on 24 November 2026

Front-loaded the description's "Use when" trigger and shortened it; added `metadata` (author, tags) and Prerequisites, Limitations, and Troubleshooting sections drawn from the skill's existing guidance. Guided by SkillEvaluator 1.0.1 Tier 1 findings; no new capability is claimed. The description dropped the pillar and tier enumeration (still in the body) but keeps the agent types and framework names that route requests here.

## Changes in 1.0.1 (4 December 2026)

`## How to work` became `## Instructions` and `## Example use and acceptance` became `## Examples and acceptance`, so the skill has the sections SkillEvaluator's Tier 1 check recommends. The content is unchanged.

## Changes in 1.1.0

The repository owner supplied the blueprint again with a request to apply it to the default agents. This revision front-loads the discovery trigger, keeps the supplied invocation examples in the purpose section, adds guidance for using the standard inside a specialist role and includes an original framework comparison linked to primary documentation. The table distinguishes SDK features from services provided by the hosting platform. The existing distinctions between observed state and approved policy, and between trace references and secrets, still apply. The packaged reference was written for this revision.

## Changes in 1.2.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 1.3.0 (15 December 2026)

Added a verification status beside the authority tiers, routing by question shape, a record for each index, stop controls and audit identifiers. The two planes, the eight pillars, the T0 to T5 tiers, the Low, Medium and High risk tiers, the Confirmed, Inferred, Unknown and Conflicting labels and the 30 questions are unchanged, and no existing rule was removed.

What changed in `SKILL.md`:

- A new `## Verification status` section after the tiers defines four statuses (executed, span-matched, reviewed, model-inferred) and says they are reported apart from the tier. Material a model wrote into the knowledge model or an index starts as model-inferred, and the working-agent rules say a model-inferred statement is at most Inferred.
- `## Five retrieval mechanisms` gains a paragraph on routing by question shape and logging the route. It names `rag-pipeline-review` for a stage-by-stage review of one retrieval pipeline.
- A new `## Indexes built from sources` section says what the source registry records for each indexed source: how the index is refreshed, what happens when the embedding model changes, and that the index inherits its source's sensitivity.
- The governance invariants gain `Stop and revoke`. `Causal auditability` now lists the model ID, agent version, skills revision and verification status.
- The working-agent rules track verification status, note the route taken, add the three identifiers to the audit record and report an identifier only as observed. A new `Stop` rule says to make no further tool calls once a stop is signaled or access is withdrawn.
- The design-doc template names the index record, the route record and the stop procedure. `## Limitations` adds the stop procedure to what must be verified in the runtime. Two troubleshooting rows and one acceptance example were added.

Two references were written for this revision. `references/knowledge-plane-records.md` holds the claim, route and index records, how each status is earned and the ways to change an embedding model. `references/capability-plane-controls.md` holds the stop procedure, the audit identifiers, what a tool's contract states and how tool use, cost and accuracy are measured.

### Works that informed it

- *OntologyBench: Benchmarking How Agents Construct, Utilize, and Refine Ontologies for Enterprise Data*, <https://arxiv.org/abs/2612.10226> (the verification status). A benchmark across four harnesses and four models, in which human-verified semantic layers improved every downstream solver tested and model-built ones gave no statistically significant gain.
- *A novel Toulmin knowledge graph framework for addressing ill-posed problems in geology: controlled experimental evaluation*, <https://arxiv.org/abs/2612.16149> (the span-matched status, and keeping a model's reasoning apart from quoted text)
- *Scalable and Explainable Enterprise Knowledge Discovery Using Graph-Centric Hybrid Retrieval*, <https://arxiv.org/abs/2510.10942> (routing by question type with a recorded route). Read as a design report on one repository, not as a measurement.
- *Operationalizing AI Coding Agents in Regulated Industries* by Weave Intelligence (the stop controls and the audit identifiers). This is a vendor-commissioned framework report, not a measurement. Only the control ideas were taken, and none of its statistics is used.
- *Building AI Intensive Python Applications* (index refresh, embedding model change, protection of the index)
- *Building AI Agents with LLMs, RAG, and Knowledge Graphs* by Salvatore Raieli, Gabriele Iuculano (where similarity search and graph traversal each fall short, kinds of router, protection of the index)
- *Unlocking Data with Generative AI and RAG* by Keith Bourne (two situations used in the eval cases: an instruction probe, and abstaining when the retrieved context is unrelated)
- *Observability in the AI-Native Era* by Andreas Grabner, Hilliary Lipsig, Robert Rati, Max Körbächer (tool surface, usage and cost measurement, dry runs)
- *30 Agents Every AI Engineer Must Build* by Imran Ahmad (tool contract fields, classes of tool failure)

These works come from the repository owner's reading library and are named as attribution. The added text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill. The three retrieval books describe 2024 and 2025 stacks, so their rules are stated here without product names.

### Upstream documentation checked

- The OpenTelemetry GenAI semantic conventions repository at commit `c88deb2`, read on 15 December 2026: [agent and framework spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/c88deb2806025eff4778cf9e5ab09994072f0c47/docs/gen-ai/gen-ai-agent-spans.md), [client spans](https://github.com/open-telemetry/semantic-conventions-genai/blob/c88deb2806025eff4778cf9e5ab09994072f0c47/docs/gen-ai/gen-ai-spans.md) and the [attribute registry](https://github.com/open-telemetry/semantic-conventions-genai/blob/c88deb2806025eff4778cf9e5ab09994072f0c47/docs/registry/attributes/gen-ai.md). The pages are marked Development. They define `gen_ai.request.model`, `gen_ai.response.model`, `gen_ai.agent.id` and `gen_ai.agent.version`. The registry has `gen_ai.skill.name` and `gen_ai.skill.source.uri` and no attribute for a skill's version. The earlier pages on opentelemetry.io now point to this repository.
- [Text Embeddings Reveal (Almost) As Much As Text](https://arxiv.org/abs/2310.06816): the abstract, for the statement that text has been recovered from embedding vectors, on 15 December 2026.
- The arXiv abstract pages of the three papers above, for their titles and for the OntologyBench finding stated above, on 15 December 2026.

### Evidence

The skill was not run against a model. `evals/enterprise-agent-architecture/evals.json` holds 20 cases, 2 of them negative, and they have not been run. The four status labels are this repository's wording: the benchmark supports separating verified knowledge from model-built knowledge, and it did not test these labels. Routing by question shape rests on a design report and on general retrieval practice. The stop controls rest on a framework report. Both are design guidance with no measured effect. No stop procedure, index migration or trace schema was exercised.
