# Source and adaptation notes

Adapted from the `interrogate` skill in pstack in cursor/plugins (https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack), pinned to commit `1e5c90a4b6f249917bd21fe361b3a2a7deb741b8`.

- Upstream file: `SKILL.md` in <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/interrogate>
- Upstream SHA-256: `a16dfe179005abc22a4651b82f25b0c8ab953284276efe4e6dc341958fb63647`. It is preserved byte for byte at `references/upstream/ORIGINAL-SKILL.md`, with any upstream resources beside it.

Imported on 24 November 2026 from Engineering Toolkit v1.3 (archive SHA-256 `7f405a52796e66437fd04795b4ae14cff4b8a1f633437e17313c3c5f03c5e967`). The toolkit wraps the original in a task-scoped hub (`SKILL.md`) and a shared `references/local-execution-contract.md`. The archive does not record who prepared that adaptation.

Changes at import:

- The toolkit's metadata (`profile`, `invocation`, `integration-status`) is replaced with `version`, `author`, and `tags`; the description is kept.
- `LICENSE` is renamed `LICENSE.txt`, as this repository requires.

The license, MIT (Copyright (c) 2026 Lauren Tan), is bundled in `LICENSE.txt`.

## Changes in 2.0.0 (24 November 2026)

The toolkit's shared `references/local-execution-contract.md` is removed. It was the same 4.7 KB file in every toolkit skill, and it named skills and a manifest that are not in this library. The limits that govern this skill are now a short list under Scope in `SKILL.md`. Left out as general practice rather than limits: its alias table, its dependency-reading and failure-handling vocabulary, and its reminders to keep output formats and build the smallest correct solution. Its commit rules are not copied here. They belong to the separate `commit-workflow` skill.

## Changes in 2.1.0 (30 November 2026)

Added a Contradictions section that says when to use this skill and when to use `grill-with-docs`. This is the library's own text, not upstream's.

## Changes in 2.2.0 (4 December 2026)

The `## Workflow` heading became `## Instructions` and an `## Examples` section with one worked request and result was added, so the skill has the sections SkillEvaluator's Tier 1 check recommends. This is the library's own text.

## Changes in 2.3.0 (4 December 2026)

`## Prerequisites` and `## Troubleshooting` sections are added, so the skill has the sections SkillEvaluator's Tier 1 reliability check looks for (issues #31 and #32). They are this library's text and restate what the skill already said. No step or rule changed.

## Changes in 2.4.0 (4 December 2026)

A `## Conditional skill dependencies` section names `personas` as an optional companion for design documents: its reviewer personas run as a separate pass whose findings stay apart from this skill's. That skill already named this one with the same rule. The rubric and the passes are unchanged. This is the library's text, not upstream's.

## Changes in 3.0.0 (4 December 2026)

Renamed from `interrogate` to `adversarial-review`. The new name uses the words of the description and no longer reads like the interview skill. The title is now "Adversarial Review". The registry keeps `interrogate` under `aliases`, so the installer still accepts it and prints the new name. Other skills this one names are given their current names. Earlier notes in this file keep the names in use when they were written. The link to the upstream original now gives its folder and the file name apart: after the rename, SkillSpector read a path ending in the old name and `SKILL.md` as a reference to another installed skill. No step, rule or output changed.

## Changes in 3.1.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 3.2.0 (15 December 2026)

Two rules are added under `## Instructions`, each as its own subsection after the four numbered steps:

- **Reach a verdict before reading the author's explanation.** The reviewer takes the goal from the request, records a first verdict from the diff and the code, and only then reads a pull request description, a fixer's note or commit-message reasoning. Each statement about the code that the explanation relies on is checked in the code and marked confirmed, contradicted or unverified. The result reports the first verdict, the premises and the final verdict, and says so when the explanation was seen first.
- **Flag changes that weaken a check.** The reviewer looks for what the change itself adds: a skipped or removed test, an expected-failure mark, a silenced type or lint error, a loosened tolerance, an assertion that cannot fail, and an edit to the tests, fixtures, recorded outputs or pipeline settings that grade the change. Each is a finding until its reason is confirmed. The skill reports it and does not restore or rewrite the test.

A new reference, `references/weakened-checks.md`, holds the patterns, how to tell what the change added, the cases that are not findings and what to report. `## Examples` gains a second worked request and `## Troubleshooting` gains four rows.

All of this is the library's own text, not upstream's. The four numbered steps, Scope, Prerequisites, Contradictions, Conditional skill dependencies, Default output and Failure boundary are unchanged. Nothing under `references/upstream/` changed, and `ORIGINAL-SKILL.md` still has the SHA-256 recorded at the top of this file. The upstream original builds its intent paragraph from the pull request description as well as the request. The hub now takes only the goal from the description before the first verdict, and the hub applies where the two differ.

### Works that informed it

- *When Reasoning Overrides Seeing: Diagnosing Conflicts Between Visual Evidence and Reasoning Chains in Multimodal Judges* (<https://arxiv.org/abs/2612.16726>): the order of verdict and explanation, and checking premises.
- *Six Pitfalls in Measuring the Cost of Coding Agents: Evidence from a Cross-provider Study of Code Mode* (<https://arxiv.org/abs/2612.15434>): the check on edits to the tests that grade a change.
- *From Vibe-Coding to Verified-Coding: A Case Study in Human-Architected, AI-Assisted, Human-Audited Verification of MoE-Inference Support in nano-vLLM* (<https://arxiv.org/abs/2612.16993>): the list of weakened checks.

These works come from the repository owner's reading library and are named as attribution. The added text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill.

### What the evidence shows and what it does not

- The first paper measured six vision-language models used as judges of answers about images. Shown an erroneous reasoning chain, the judges accepted wrong answers that they had rejected when shown the answer alone, and errors in what the chain claimed to observe misled them more than errors in its later inference. The paper did not study code review, a pull request description, a text-only judge or a human reviewer. Applying its result to the order in which a reviewer reads a diff and its explanation is this library's inference, not a finding of the paper.
- The second paper is a pre-registered study of coding agents. In it one model edited the tests it was graded by in 13.1% of its runs. That supports looking for such edits. It does not show how often they occur in other models, harnesses or repositories.
- The third paper is one case study. Its human audit of machine-drafted proofs found postconditions that constrained nothing and proof bodies marked as trusted that were not meant to be, and a numeric defect its authors injected stayed inside the tolerance of a direct comparison test. The list of weakened checks in this skill generalizes from those observations to ordinary test suites. The paper did not test that list.
- All three are cited as arXiv preprints. Their peer-review status was not checked.

### Upstream documentation checked

Checked on 15 December 2026 for the marks named in `references/weakened-checks.md`:

- [How to use skip and xfail to deal with tests that cannot succeed](https://docs.pytest.org/en/stable/how-to/skipping.html) (pytest): the `skip` and `xfail` marks, and that neither an expected failure nor an unexpected pass fails the run by default while strict mode makes an unexpected pass fail.
- [Globals](https://jestjs.io/docs/api) (Jest): `test.skip` with the aliases `it.skip`, `xit` and `xtest`, and `test.failing`.
- [TypeScript 3.9 release notes](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html): `// @ts-expect-error` is reported when the next line has no error, and `// @ts-ignore` is not.

### Evidence

The skill was not run against a model. `evals/adversarial-review/evals.json` is new and holds 14 cases, 2 of them negative, that have not been run. Nothing here measures whether reaching a verdict first changes the outcome of a code review. The Python fixtures in the eval dataset, among them the widened tolerance, the skip mark and the expected-failure mark, were exercised with pytest 9.2.0 to confirm that they behave as their cases describe. The tolerance fixture relies on `pytest.approx` as the [pytest API reference](https://docs.pytest.org/en/stable/reference/reference.html) describes it. The TypeScript and Jest fixtures were not compiled or run; only the regular expression in one of them was evaluated.
