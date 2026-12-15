# Source and adaptation notes

Adapted from pstack's `principle-explain-the-number` skill in [cursor/plugins](https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack), pinned to commit `1e5c90a4b6f249917bd21fe361b3a2a7deb741b8`.

- Upstream file: <https://github.com/cursor/plugins/blob/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/principle-explain-the-number/SKILL.md>
- Upstream SHA-256: `cd5a25f9e7cf023627ccb470dc5faa97542f29b4319496a32b839a8e1e988047`. The text was checked against it before conversion.

`SKILL.md` is the upstream text with these changes:

- Frontmatter: upstream's `disable-model-invocation: true` is dropped so the principle can trigger on its own description, and `metadata` (`version`, `author`, `tags`) is added. The name and description are upstream's.
- Links to other pstack principles (`../<skill>/SKILL.md`) are replaced with the name of the matching skill in this library (1 of them). The link text is kept.
- The link to pstack's benchmark-checklist skill, which is not in this library, opens a bundled copy at `references/benchmark-checklist.md`, taken unchanged from <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/benchmark-checklist> (SHA-256 `ba109e96c8f6c1c391baccf19e5d11e14370df7b3f2605e1572cd565a6c0fca0`).
- A sentence says the skills named in the text are optional.
- A one-line source note is added at the end.

History:

- 1.0.0 (24 November 2026): imported from Engineering Toolkit v1.3 (archive SHA-256 `7f405a52796e66437fd04795b4ae14cff4b8a1f633437e17313c3c5f03c5e967`), which wrapped the original in a task-scoped hub and a shared `references/local-execution-contract.md`, with the upstream text at `references/upstream/ORIGINAL-SKILL.md` and copies of the linked skills beside it. The archive does not record who prepared that adaptation.
- 2.0.0 (24 November 2026): the hub, the contract and the bundled copies of skills that are in this library are removed. `SKILL.md` is now the principle itself.
- 2.1.0 (4 December 2026): an `## Instructions` heading and an `## Examples` section with one worked example are added, so the skill has the sections SkillEvaluator's Tier 1 check recommends. Both are this library's additions, not upstream text. The description's 'something other than' became 'anything but'.
- 2.2.0 (4 December 2026): `## Prerequisites` and `## Troubleshooting` sections are added, so the skill has the sections SkillEvaluator's Tier 1 reliability check looks for (issues #31 and #32). Both are this library's additions, not upstream text. The troubleshooting rows restate the principle's own rules as misapplications and corrections.

The MIT license (Copyright (c) 2026 Lauren Tan) is bundled in `LICENSE.txt`.

## Changes in 2.3.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 2.4.0 (15 December 2026)

Two cases were added to the sections that are this library's own. The upstream text is unchanged: the three rules under `## Instructions`, the paragraphs that follow them, the name, the description and the bundled `references/benchmark-checklist.md`.

- `## Troubleshooting` gains two rows. A number that belongs to the best of many candidates is measured again on runs or inputs that played no part in choosing the winner. For a model's held-out score, the agent asks which rows every fitted step saw, and a step that saw evaluation rows is fitted again on the training rows only before the score is reported.
- `## Examples` gains one worked example for each row.

Works that informed the change:

- *Open-Ended Autonomous Model Research for Recommendation Systems* (<https://arxiv.org/abs/2612.16576>): the winner of a long search evaluated again under cross-validation, on splits other than the one the search selected on.
- *Python Feature Engineering Cookbook* by Soledad Galli: the rule that a transformation's parameters are learned from the training rows only.

These works come from the repository owner's reading library and are named as attribution. The added text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill.

Limits of the evidence:

- The skill was not run against a model, and it has no eval dataset.
- The second row follows the rule the book states. Some of the book's own recipes run an imputation step or supervised feature selection on the full table before the split. Those recipes are not a model for this rule.
- The examples are invented and no measurement stands behind their figures.
