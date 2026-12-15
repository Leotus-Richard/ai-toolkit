# Source and adaptation notes

Adapted from pstack's `principle-prove-it-works` skill in [cursor/plugins](https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack), pinned to commit `1e5c90a4b6f249917bd21fe361b3a2a7deb741b8`.

- Upstream file: <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-prove-it-works/SKILL.md>
- Upstream SHA-256: `ec79a15025bac8d33d62011c54f3b612733fd2a024e623b531b3637aa75070e2`. The text was checked against it before conversion.

`SKILL.md` is the upstream text with these changes:

- Frontmatter: upstream's `disable-model-invocation: true` is dropped so the principle can trigger on its own description, and `metadata` (`version`, `author`, `tags`) is added. The name and description are upstream's.
- A sentence says the skills named in the text are optional.
- A one-line source note is added at the end.

History:

- 1.0.0 (24 November 2026): imported from Engineering Toolkit v1.3 (archive SHA-256 `7f405a52796e66437fd04795b4ae14cff4b8a1f633437e17313c3c5f03c5e967`), which wrapped the original in a task-scoped hub and a shared `references/local-execution-contract.md`, with the upstream text at `references/upstream/ORIGINAL-SKILL.md`. The archive does not record who prepared that adaptation.
- 2.0.0 (24 November 2026): the hub, the contract and the separate original are removed. `SKILL.md` is now the principle itself.
- 2.1.0 (4 December 2026): an `## Instructions` heading and an `## Examples` section with one worked example are added, so the skill has the sections SkillEvaluator's Tier 1 check recommends. Both are this library's additions, not upstream text. The 'Script the check when you can' heading is now a third-level heading under Instructions.
- 2.2.0 (4 December 2026): `## Prerequisites` and `## Troubleshooting` sections are added, so the skill has the sections SkillEvaluator's Tier 1 reliability check looks for (issues #31 and #32). Both are this library's additions, not upstream text. The troubleshooting rows restate the principle's own rules as misapplications and corrections.

The MIT license (Copyright (c) 2026 Lauren Tan) is bundled in `LICENSE.txt`.

## Changes in 2.2.1 (4 December 2026)

A skill this one names was renamed: `show-me-your-work` is now `decision-trail`. The text uses the new name. Earlier notes in this file keep the names in use when they were written. Nothing else changed.

## Changes in 2.3.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 2.4.0 (15 December 2026)

Added "show the check can fail". A passing check counts as evidence for a fix only when the same check fails without the fix, so the check is run once against the revision before the fix or, where that cannot be run, against a defect seeded in a scratch copy. A check that passes both ways is reported as a proxy. Where neither run is possible, the check's power is reported as unknown and no proof is claimed.

Where it is in `SKILL.md`:

- A new subsection, `### Show the check can fail`, at the end of `## Instructions`. Its first line says it is this library's addition.
- A second worked example under `## Examples`.
- One sentence at the end of `## Prerequisites`. It names an optional input, and the fallback when that input is missing.
- Three rows at the end of the `## Troubleshooting` table.

All of it is this library's text, not upstream's. The upstream text is unchanged: the opening paragraph, the "Why" paragraph, the three rules under "Check the real thing, not a proxy" and the "Script the check when you can" subsection read as they did in 2.3.0. The name and the description are still upstream's.

### Works that informed it

- *From Vibe-Coding to Verified-Coding: A Case Study in Human-Architected, AI-Assisted, Human-Audited Verification of MoE-Inference Support in nano-vLLM* (<https://arxiv.org/abs/2612.16993>): seeding a defect to test whether a check can fail.
- *Gate Presence Is Not a Safety Invariant: Semantic Floors for Self-Editing Agent Harnesses* (<https://arxiv.org/abs/2612.08369>): a check that is still present says nothing about what it still catches.

These works come from the repository owner's reading library and are named as attribution. The added text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill.

### What the evidence shows and what it does not

- The first paper is one case study on one system. Its authors injected seven bugs of their own choosing into one component, and a full run of the end-to-end benchmark caught one of the seven.
- The second paper reports a small testbed. Every gate that an optimizer was allowed to edit stayed installed across 20 runs while the checks inside those gates were weakened. Its authors present the threat as one to anticipate and do not claim that deployed systems edit their own gates today.
- Neither paper tested this rule, and neither studied how an agent verifies its own finished task. Each shows a check that kept passing, or kept existing, while the thing it was meant to guard was broken. The rule is this library's inference from those two observations.
- Both are cited as arXiv preprints. Their peer-review status was not checked.

### Evidence

The skill was not run against a model. `evals/principle-prove-it-works/evals.json` is new and holds 13 cases, 2 of them negative, that have not been run. The pytest output shown in the eval fixtures was produced with pytest 9.2.0 from small throwaway files written for the purpose, then trimmed, with timings, commit identifiers and paths replaced by invented ones. No upstream product documentation was needed for the skill text, which names no tool.
