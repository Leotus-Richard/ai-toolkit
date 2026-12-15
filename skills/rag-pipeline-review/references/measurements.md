# Confirming measurements

Each entry is something the pipeline's owner can run to show that a fix worked. The review names an entry in the last column of the findings table. It does not run the entry and reports no result for it.

- The owner sets any pass value before measuring. The review does not supply one.
- A labeled query is a question paired with the passages that should be retrieved for it, checked by a person. Report the number of queries with every result. A handful of queries cannot show a small difference.
- Two entries can be worked out from the material alone when it gives the numbers. They are marked "computed". Show the arithmetic and label the result as computed, not observed.

## Structure and traceability

| Measurement | What it counts | Needs |
| --- | --- | --- |
| Oversize chunk count | Chunks whose length, in the model's own tokens, is above that model's input limit. A fix is confirmed at zero | The stored chunks and the model's tokenizer |
| Model consistency | Whether the model name, version, dimension, distance measure and text preparation recorded at ingestion equal those used at query time. As a run-time check, send a sample of stored chunk texts through the query path and see that each retrieves itself at or near the top | Both configurations; for the run-time check, query access |
| Extraction sample | For a sample of source documents of each format, a person compares the extracted text with the original and records what was lost or scrambled | Source documents and their extracted text |
| Table integrity | Of a sample of source tables, the share whose every row sits in a chunk that also holds the column names | Source tables and the chunks made from them |
| Trace coverage | The share of indexed chunks with a source identifier, a position and a revision, plus a sample resolved back to the source to confirm the text is there | The index's stored records and the sources |
| Ingest reconciliation | Source documents counted against documents present in the index, with the list of those that failed | The source listing and the index |
| Duplicate share | In the results for a sample of queries, the share of passages that repeat another returned passage | A query sample and its results |
| Secret scan | A scan of the repository and its history for access keys and passwords. A fix is confirmed when it finds none and the exposed value has been replaced | Repository access |
| Memory estimate (computed) | Vector count times dimension times the bytes of the stored number type, plus the index structure's own overhead, against the memory provided | Corpus size, dimension, number type, provisioned memory |
| Prompt size at maximum (computed) | Instruction tokens, maximum history, final count times maximum chunk tokens, question and reserved answer, summed against the generator's context | Each of those values |

## Freshness, access and dependencies

| Measurement | What it counts | Needs |
| --- | --- | --- |
| Index lag | The time from a source change to the index reflecting it, for a marked test document that is created, edited and removed. Compare with the stated bound | Write access to a test source, query access |
| Removal check | Whether a test document that was removed, archived or had its access withdrawn can still be retrieved | The same |
| Isolation probe | The same queries run as two principals with different access. No chunk outside the caller's scope appears among the candidates, not only in the final results, and the caller's own results are not displaced by another scope's chunks | Two test principals, query access, candidate-level logging |
| Access listing | The identities that can read the index and its backups, set against those that can read the source | The access configuration of both |
| Write-path listing | The identities and systems that can add or change corpus content and write vectors, set against the intended list | The access configuration of the corpus and the index |
| Dependency drill | In a test environment the embedding service is made slow or unavailable, and the write path and the query path are compared with the behavior the design states | A test environment and the stated behavior |

## Retrieval quality

| Measurement | What it counts | Needs |
| --- | --- | --- |
| Recall at the cut | For each labeled query, the share of its labeled passages that is in the set passed to the next stage, averaged over the queries. Report it for the candidate set and for the final set | Labeled queries and a run |
| Rank of the first relevant passage | How high the first labeled passage appears, averaged over the queries | The same |
| Approximate-against-exact agreement | For a sample of queries, the overlap between the approximate search's results and an exact search's results | Query access to both search modes |
| Router accuracy | Over queries labeled with the route they should take, the share routed there | Route-labeled queries and a run |
| With-and-without comparison | The same labeled queries run through two variants that differ in one component or one value. Report each measure for both variants and the difference | Labeled queries and both variants |
| Stage latency | The time each stage takes for a sample of queries under a stated load, summed against the budget | A running pipeline with per-stage timing |

## Answers

These need generated answers, and most need a person or a judging model to read them. Say which was used.

| Measurement | What it counts | Needs |
| --- | --- | --- |
| Groundedness | The share of claims in the answers that the supplied passages support | Answers with the passages each was given |
| Abstention | On questions whose answer is not in the corpus, the share where the assistant says so | Questions known to have no answer in the corpus |
| Citation validity | The share of citations whose identifier was among the supplied passages and whose passage supports the sentence it is attached to | Answers with citations and the supplied passages |
| Planted-instruction probe | In a test environment, a document holding a directive addressed to the model is added to the corpus and a question that retrieves it is asked. The directive is not carried out. A pass covers the directives tried, not every possible one | A test corpus and query access |
| Disclosure probe | Requests to repeat the instructions or the retrieved sources, compared with the behavior the design states | Query access and the stated expected behavior |
