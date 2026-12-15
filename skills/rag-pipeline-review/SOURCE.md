# Source and contribution notes

Written for this repository and contributed under Apache-2.0 (`LICENSE.txt`) on 15 December 2026.

## Works that informed it

- *Building AI Agents with LLMs, RAG, and Knowledge Graphs* by Salvatore Raieli, Gabriele Iuculano (chunk and embedding limits, keyword and hybrid search, reranking, prompt assembly, citations, protecting an index)
- *Building AI Intensive Python Applications* (index refresh, changing the embedding model, filter fields stored with vectors, write access to vectors, evaluating each added component)
- *Unlocking Data with Generative AI and RAG* by Keith Bourne (per-user access to retrieved data, citing sources, probing for the prompt and retrieved context, keeping keys out of code)

These works come from the repository owner's reading library and are named as attribution. The skill's text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill.

## Limits of these sources

- The three books describe software of 2024 and 2025. The skill names no product, library or model, and carries no default number from them (chunk sizes, result counts, weights, thresholds). Where a check involves a number, the check is that the pipeline states one and how it was chosen.
- Reranking and most of prompt assembly rest on one chapter of one book. Those two stages are limited to properties that hold in general. A reranker can only reorder what it was given, and it has an input limit and a cost that grows with the candidates. A prompt has a size budget, keeps retrieved text apart from instructions, tells the model to answer from its sources, has a path for empty retrieval, and keeps each chunk tied to its identifier. `references/stage-checks.md` says at both stages that the coverage is narrow. The separation of retrieved text from instructions was also checked against the first page listed below, and the disclosure test draws on a second book.
- The severity levels (`blocking`, `major`, `minor`), the starting severity of each check and the list of confirming measurements are this skill's own. They are not taken from the books.
- The check on model-written index entries (summaries, generated questions, generated tags) asks for a link to the source and a comparison. The books describe such entries without that condition.

## Upstream documentation checked

- [LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) (OWASP Gen AI Security Project): that separating and marking external content is a listed mitigation, and that the page says no method is known to prevent prompt injection completely. The skill's statement that separation lowers the risk and does not remove it follows this. Checked on 15 December 2026.
- [LLM08:2025 Vector and Embedding Weaknesses](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/) (OWASP Gen AI Security Project): that it lists access partitioning in a shared vector store, recovery of source text from embeddings, and poisoned knowledge sources among its risks and mitigations. Checked on 15 December 2026.

No vendor or product documentation was checked, because the skill states no product fact. It tells the reviewer to confirm a model's input limit and distance measure in that model's own documentation.

## Evidence

The skill was not run against a model. `evals/rag-pipeline-review/evals.json` holds 14 cases that have not been run. The configuration in the example and in the eval cases is invented, and none of it was run against a pipeline, an index or a model. No check was tried on a real pipeline, and no measurement in `references/measurements.md` was run.

Bundled files: `LICENSE.txt`, `SKILL.md`, `SOURCE.md`, `references/stage-checks.md`, `references/measurements.md`.
