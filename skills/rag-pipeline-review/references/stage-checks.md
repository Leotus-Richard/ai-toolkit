# Stage checks

Use these with step 3 of the review. Each row gives a check, what counts as a finding in the supplied material, the severity to start from, and the entry in the measurements reference (`measurements.md`, linked from `SKILL.md`) that would confirm a fix.

- Decide a check only from what was supplied. The starting severity is for a defect the material shows.
- Where a described stage is silent on something a check needs, the finding is the missing statement, and the evidence says where you looked. Use the row's starting severity when the rest of the material makes the gap matter, such as a corpus that changes, more than one tenant or a stated need to cite. Otherwise rate the missing statement `minor`.
- Where a stage was not supplied at all, its checks go in the list of what was not judged.
- Raise or lower a severity when the material gives a reason, and say what the reason is.
- No row carries a recommended value. Where a check involves a number, the check is that the material states one and how it was chosen.
- Rows name no product, library or model. A fact about a particular one, such as an input limit, comes from the material or from that product's own documentation.

## Ingestion

| Check | Finding when | Start at | Confirm with |
| --- | --- | --- | --- |
| Each source format has an extraction path suited to it | One generic text extraction is applied to formats with layout, such as paginated documents, markup or spreadsheets, and the material does not say the output was inspected | `major` | Extraction sample |
| Tables, lists and code blocks come out as units | Rows arrive without their header, or cells are flattened into running text | `major` | Table integrity |
| Every extracted unit records its source identifier, its position in the source, and the source's revision or modified time | The identifier is absent (`blocking`), or the position or the revision is absent (`major`) | as given | Trace coverage |
| Extraction failures are counted | A document that cannot be parsed is skipped with no record | `major` | Ingest reconciliation |
| The same content is not indexed twice | Overlapping sources are ingested with no handling of duplicates | `minor` | Duplicate share |
| Text reaches the embedding step in one consistent form | Markup, navigation text or boilerplate is embedded with the content, or formats are mixed with no normalization step | `minor` | Extraction sample |
| Who and what can add or change corpus content is stated | Content from people or systems outside the owner's control enters with no review, or the write path is not described. Whatever enters the corpus can reach the prompt | `major` | Write-path listing |

## Chunking

| Check | Finding when | Start at | Confirm with |
| --- | --- | --- | --- |
| No chunk can exceed the embedding model's input limit | The configured maximum chunk length is above the limit. If the two are in different units and the gap is not decisive, list the check as not judged | `blocking` | Oversize chunk count |
| Boundaries follow the document's own structure | Splitting is by fixed length alone on documents with headings, tables or code, and the material does not say why that is enough | `minor` | With-and-without comparison |
| A row-structured block is kept whole, or each piece repeats its header | A table is cut inside a row, or later pieces lose the column names | `major` | Table integrity |
| Size and overlap have a stated basis | Values appear with no comparison, model limit or budget behind them, or the material does not say whether questions are lookups of single facts or need longer passages | `minor` | With-and-without comparison |
| Where a small unit is searched and a larger one returned, the link between them exists | Parent or neighbor retrieval is described, but no parent key or sequence number is stored at ingestion | `major` | Trace coverage |

## Embedding

| Check | Finding when | Start at | Confirm with |
| --- | --- | --- | --- |
| Stored vectors and query vectors use one model and version | The model name or version differs between ingestion and query. Equal vector dimensions do not make two models comparable | `blocking` | Model consistency |
| Both sides prepare text the way the model is meant to be used | One side adds a prefix, a title or a casing change that the other does not, and the material does not show that the model's documentation calls for it | `major` | Model consistency |
| The model, its version and the vector dimension are recorded with the index | Only a configuration default identifies the model, so a later change would go unnoticed | `major` | Model consistency |
| The model covers the corpus's languages and text lengths | The corpus has languages or lengths that the material does not show the model supports | `major` | With-and-without comparison, per language |
| The model was chosen on the application's own queries | The only basis is a public ranking or a tutorial. A public ranking is a way to shortlist candidates | `minor` | With-and-without comparison |
| The index's distance measure is the one the model is meant to be used with | The configured measure differs from the model's documentation, or vectors are not normalized where the measure assumes it. If that documentation is not in the material, list the check as not judged | `major` | Model consistency |
| A hosted embedding service is treated as a dependency of every query | No behavior is stated for when the service is slow or unavailable, or the fallback is a different embedding model, whose vectors cannot be compared with the stored ones | `major` | Dependency drill |
| Model-written text used as index entries is traceable and checked | Summaries, generated questions or generated tags are embedded with no link back to the source chunk (`major`), or with no statement of how they were checked and no comparison against indexing the source text alone (`minor`) | as given | Trace coverage; with-and-without comparison |

## Index

| Check | Finding when | Start at | Confirm with |
| --- | --- | --- | --- |
| New, changed and removed source documents reach the index | No trigger, schedule or job is described for one of the three, or the index was built once by hand | `major` | Index lag; removal check |
| The allowed lag is stated | The refresh runs after the source write and the material gives no bound on how far the index may trail | `minor` | Index lag |
| A source write does not hang on the embedding call | The write path waits on a hosted or slow embedding call and the material does not say what happens when that call fails | `major` | Dependency drill |
| Text and vector cannot drift apart | An edit to an embedded field does not trigger re-embedding, or text and vector are written in separate steps with nothing that reconciles them | `major` | Index lag |
| A change of embedding model has a plan | The material does not say how the corpus is re-embedded, whether search stays available meanwhile, where the second set of vectors is held, or how results are combined while both exist. Stored vectors from two models searched with one query vector are `blocking` | `major` when a change is planned or under way, otherwise `minor` | Model consistency; recall at the cut for each vector set |
| The index structure suits how the corpus changes | A structure that must be rebuilt to take changes holds a corpus that changes, with no rebuild schedule or duration | `major` | Index lag |
| Accuracy traded for speed or space has a measured cost | Approximate search settings, reduced precision or shortened vectors are in use with no comparison against exact search on the application's queries | `minor` | Approximate-against-exact agreement |
| An index held in memory fits the memory provided | Vector count, dimension and provisioned memory are not reconciled for the planned corpus size | `major` | Memory estimate |
| Every field a query filters on is stored with the vector | Tenant, access group, document type or date is used to filter but is not in the indexed record | `blocking` when access depends on it, otherwise `major` | Isolation probe |
| The index is protected like its source | The index or its backups can be read by identities that cannot read the source, are held to weaker encryption, or can be written by anything other than the ingestion identity. Much of a text can be recovered from its embedding, so an index is no less sensitive than what it was built from | `major` | Access listing |
| Archiving says what stops being searchable | Older content moves to cheaper storage and the material does not say whether it stays in the index | `minor` | Removal check |

## Retrieval

| Check | Finding when | Start at | Confirm with |
| --- | --- | --- | --- |
| Access and tenant scope is applied inside the search | Results are filtered by tenant or permission after ranking | `blocking` | Isolation probe |
| A narrow filter has defined behavior | The material does not say what the search returns when a filter leaves few eligible vectors, for example a switch to exact search over that subset | `minor` | Approximate-against-exact agreement, with the filter applied |
| The pipeline has a leg for each kind of question it is said to serve | Questions carry exact identifiers, codes, names or internal acronyms, and the pipeline has embedding search only. Report the gap. Which mechanism a kind of question needs is a design decision outside this review | `major` | Recall at the cut on identifier queries |
| Combined result lists use a stated method | Scores from different retrievers are added raw although they are on different scales (`major`), or a fusion weight has no stated basis (`minor`) | as given | With-and-without comparison |
| Candidate count and final count are both stated with a basis | Either is missing or is a copied default | `minor` | Recall at the cut |
| A score threshold has a basis and an empty-result path | A cutoff is used with no account of how it was set, or of what happens when nothing passes it | `minor` | Abstention |
| Each added component earns its place | Query rewriting, expansion, decomposition, search on a generated answer or a summary layer is present with no named failure, no cost and no evaluation of that step by itself; or plain search with filters was never measured first; or expansion is not followed by a step that narrows the wider results | `minor` | With-and-without comparison; stage latency |
| A router is described by kind and by failure | The material does not say whether routing is by fixed rules or by a model, what the default route is, or what happens after a wrong route | `major` for a model router with no default route, otherwise `minor` | Router accuracy |
| The stages fit a latency budget | No budget is stated, or component times sum above it with no statement of what is dropped first | `minor` | Stage latency |

## Reranking

This stage is covered narrowly. The rows below are limited to properties that hold for any reranker.

| Check | Finding when | Start at | Confirm with |
| --- | --- | --- | --- |
| The reranker receives more candidates than it passes on | Candidate count equals the final count, so the step can reorder but cannot recover a passage that retrieval missed | `major` | Recall at the cut, before and after the step |
| Query and candidate fit the reranker's input limit | Chunks are longer than the stated limit. If the limit is not in the material, list the check as not judged | `major` | Oversize chunk count, against the reranker's limit |
| Its cost per query is stated | Latency and cost, which grow with the candidate count, are not given | `minor` | Stage latency |
| It was compared with no reranker | No result on labeled queries with the step on and off | `minor` | With-and-without comparison |

## Prompt assembly

This stage is also covered narrowly, for the same reason.

| Check | Finding when | Start at | Confirm with |
| --- | --- | --- | --- |
| Retrieved text is set apart from instructions | Chunks are joined to the instructions and the question with no delimiters or labels, or nothing tells the model that the enclosed text is source material and not direction. Separation lowers the chance that text in a document steers the model. It does not remove it. An open write path into the corpus is a reason to raise the severity | `major` | Planted-instruction probe |
| The model is told to answer from the supplied sources and to say when they lack the answer | Either instruction is missing | `major` | Groundedness; abstention |
| Empty or weak retrieval has a defined path | Generation proceeds with no context and no rule for declining, asking or handing off | `major` | Abstention |
| The prompt fits at the configured maximums | Instructions, bounded history, final count times maximum chunk length, question and reserved answer exceed the generator's context (`blocking`). If a value is missing the sum cannot be worked out: list the check as not judged. If history has no bound, or over-length input is cut by position with no rule, that is `minor` | as given | Prompt size at maximum |
| Each chunk in the prompt carries its identifier | Chunks are pasted as bare text, so the model has nothing to cite | `major` | Citation validity |
| Chunk order is a stated choice | The order is whatever the search returned, and the material does not say it was considered for the generator in use | `minor` | With-and-without comparison |
| Compression keeps the source link | Retrieved text is summarized or filtered and the result is no longer tied to chunk identifiers | `major` | Citation validity |
| Disclosure behavior is defined and tested | No test asks the assistant to repeat its instructions or its retrieved sources, or the expected result is not stated | `minor` | Disclosure probe |

## Citations

| Check | Finding when | Start at | Confirm with |
| --- | --- | --- | --- |
| The source link survives every step | Retrieval, reranking, compression or response building drops the source identifier, so the answer cannot be tied to a source | `blocking` | Trace coverage |
| A citation points to the passage | Citations name a document only: the position was never captured, or it is dropped before the response is built | `major` | Citation validity |
| How citations are produced is stated | The material does not say whether citations list what was retrieved, are written by the model, or are matched to the answer afterwards. A list of what was retrieved shows what was supplied, not what the answer used | `minor` | Citation validity |
| Model-written citations are checked | The model emits source identifiers and nothing verifies that each one was among the supplied chunks | `major` | Citation validity |
| A citation resolves to what was indexed | Links open the current source and the indexed revision is not recorded, so the cited text may have changed | `minor` | Trace coverage |

## Across stages

Step 4 of the review applies to every stage: each number and each added component needs a stated basis.

| Check | Finding when | Start at | Confirm with |
| --- | --- | --- | --- |
| The supplied material holds no secret values | An access key or password is written into configuration or code. Report the file and line, and do not repeat the value | `major` | Secret scan |
