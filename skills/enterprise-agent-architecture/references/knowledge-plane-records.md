# Knowledge plane records

Three records carry the evidence rules of the Domain Knowledge Plane into a design: the claim record, the route record and the index record. They add fields. The T0 to T5 tiers and the Confirmed, Inferred, Unknown and Conflicting labels keep their meaning.

## Claim record

| Field | Content |
| --- | --- |
| Claim | One statement that an answer or action depends on |
| Source and locator | Source ID, tenant or project, and the place in the source: a revision with a section or line, or the query that was run |
| Observed or revised | When the value was read, or the revision it comes from |
| Authority tier | T0 to T5 |
| Verification status | executed, span-matched, reviewed or model-inferred |
| Checked by | The check, tool or person, and when |
| Label | Confirmed, Inferred, Unknown or Conflicting |

How each status is earned:

- **executed.** Name the query, command or test, what it ran against and the result that came back. A check that was written and not run earns nothing. A check over a sample is executed for that sample only, so state the sample.
- **span-matched.** Quote the passage and give a locator precise enough for another reader to find it. Say whether the match was exact or made after normalizing whitespace or case. A quotation that cannot be found is not a quotation: mark the statement model-inferred and drop the quotation marks.
- **reviewed.** Name the reviewer or approval step, the date and the revision reviewed. A review covers what the reviewer was shown and nothing derived from it afterwards.
- **model-inferred.** The default for anything a model wrote that nothing above covers: a summary or paraphrase, an extracted relationship, a join between two datasets, the meaning of a unit or code, generated metadata. The reasoning that links evidence to a claim is also the model's own. Keep it apart from quoted text.

The first three are different kinds of check, not a ranking. An executed check shows what a system returned. A span match shows what a source says, and the tier still decides how much that is worth. A review shows that a person accepted the statement. When the source moves to a new revision, the status stays with the old one until the check is repeated.

| Statement | Tier | Status |
| --- | --- | --- |
| A quota of 12, read from the tenant-scoped API in this session | T0 | executed |
| A limit of 8, quoted from the approved policy with the section located | T1 | span-matched |
| A runbook step signed off by its owning team at the current revision | T3 | reviewed |
| "Queue A feeds service B", taken from a model-built dependency map of the engineering docs | T2 | model-inferred |
| A chat message quoted exactly | T5 | span-matched |

Few teams can review everything a model writes into a knowledge model. Send to a person first the entries where one error spreads into many answers: joins and relationships that no key enforces, units and coded values, rules that exist only as prose, and anything the model marked as unsure. Where a check can be run instead (key uniqueness, whether every reference resolves, value ranges), run it and record the entry as executed.

## Route record

One record per question, or per part of a question that was split.

| Field | Content |
| --- | --- |
| Shape | One of the shapes below |
| Mechanisms | Which of the five were used, in order |
| Reason | One line |
| Scope | The identity, tenant or project filter applied before the search |
| Fallback | What was tried when the first route returned nothing |
| Evidence | How many items each mechanism returned |

| Question shape | Sign | Route |
| --- | --- | --- |
| Exact lookup | An identifier, error code or quoted string | Exact |
| Conceptual | "How" or "why", loose wording, no identifier | Semantic |
| Current value | "What is it now" | Structured |
| Relation | The owner of a thing, or what it depends on | Relationship, one hop |
| Chain | What is affected if a thing changes, or a path between two things | Relationship, several hops. State how many were followed |
| Coverage | A count, a total, a ranking, "all" or "none" | Structured query or traversal over the whole set |
| Change over time | What changed, and since when | Temporal |

Split a question that mixes shapes and route each part. A router built from rules is predictable and blind to meaning. A model used as a router reads the wording and will sometimes choose wrongly. Log the route either way. A regression case names the expected shape and mechanism for a question and fails when the logged route differs.

When the route that fits returns nothing, the answer is Unknown with the route named. Model memory is not a fallback route. Keep the question text out of the record where it could hold private data.

## Index record

One record per indexed source, kept in the source registry.

| Field | Content |
| --- | --- |
| Source and tier | The source the index was built from |
| Kind and content | Vector, keyword or graph, and which fields are indexed |
| Refresh trigger | A new record, a change to an indexed field, a removal, a schedule |
| Refresh mode and lag | With the write or after it, and the longest the index may trail the source |
| Last refresh | As observed, not as scheduled |
| Embedding model | Name and version of the model that built the vectors |
| Model change plan | One of the three ways below |
| Sensitivity | The source's classification, carried over |
| Readers and writer | Who may query the index, and the one identity that writes it |
| Filter fields | The tenant and access fields stored beside each entry |

**Refresh.** Refreshing with the write suits an indexing step that is fast and local. A slow or remote embedding step belongs after the write, and the design states the window in which the index trails the source. Inside that window the index describes an older revision, so evidence from it carries that revision. Removals count: a record deleted from the source and still in the index is still being served. If older material moves to archive storage and is no longer fully searchable, say so in the record. A miss there is Unknown, not absent.

**Changing the embedding model.** Vectors from different models do not share a space, so a query embedded by one model cannot be compared with vectors stored by another. Plan the change before a provider retires a model, and choose by the downtime the service can accept.

| Downtime the service can accept | Way to change | Cost |
| --- | --- | --- |
| None | Move records over gradually. Search each vector set with its own model and fuse the two ranked lists. A field marks which model embedded each record | The most moving parts, with two query paths until the old set is retired |
| The length of a deployment | Build the new vectors beside the old for every record, then switch the query path in one release | Storage and memory for two vector sets |
| A maintenance window | Rebuild the index in place | Retrieval is unavailable or degraded during the rebuild |

Keep the old vectors until the new path has been checked on known questions. Record what re-embedding the whole source costs.

**Sensitivity.** An index holds its source's content in another form, and published work has recovered text from embedding vectors alone. Give the index the source's classification, access rules and encryption. Its readers are a subset of the source's readers. The identity filter runs before the search, on filter fields stored beside each entry. One indexing identity writes the index. Record who can add content to each source, because whoever can write to the corpus can change what the agent answers.

**Model-written layers.** Summaries, generated questions, generated metadata and extracted relationships that are indexed beside the source are model-inferred until checked. An answer found through such a layer cites the underlying passage, not the layer.
