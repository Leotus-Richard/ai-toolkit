# Source and adaptation notes

Adapted from the `show-me-your-work` skill in pstack in cursor/plugins (https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack), pinned to commit `1e5c90a4b6f249917bd21fe361b3a2a7deb741b8`.

- Upstream file: `SKILL.md` in <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/show-me-your-work>
- Upstream SHA-256: `920a8217cbb62f92a2222fb81fc9eab17ecd554a0277e444a95a927195139bd1`. It is preserved byte for byte at `references/upstream/ORIGINAL-SKILL.md`, with the other upstream resources beside it.

Imported on 24 November 2026 from Engineering Toolkit v1.3 (archive SHA-256 `7f405a52796e66437fd04795b4ae14cff4b8a1f633437e17313c3c5f03c5e967`). The toolkit wraps the original in a task-scoped hub (`SKILL.md`) and a shared `references/local-execution-contract.md`. The archive does not record who prepared that adaptation.

Changes at import:

- The toolkit's metadata (`profile`, `invocation`, `integration-status`) is replaced with `version`, `author`, and `tags`. The description is kept.
- `LICENSE` is renamed `LICENSE.txt`, as this repository requires.
- The commit handoff now applies only when a `commit-workflow` skill is installed. That skill was written for the toolkit and has no public source, so it is not bundled.
- `work-tracking` was written for the toolkit and has no public source, so it is not bundled; the hub uses it only when it is installed.
- Workflow step 1 now gives the bundled script's actual path, `references/upstream/scripts/log.sh`, as a later line already did.
- Bundled pstack's unslop from <https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack/skills/unslop> into `references/upstream/related/unslop/`. Its `SKILL.md` is stored as `unslop.md`, because nested `SKILL.md` files are not allowed here. Only link targets changed: links to `SKILL.md` now name `unslop.md`, and a link to a folder now names its `README.md`.

Bundled files:

  - `related/unslop/unslop.md`: upstream SHA-256 `ccab208e315ce05e2fab8eeee2f7879f1289b5c6844840b2d307adf31c79144f`

The license, MIT (Copyright (c) 2026 Lauren Tan), is bundled in `LICENSE.txt`.

## Changes in 2.0.0 (24 November 2026)

The toolkit's shared `references/local-execution-contract.md` is removed. It was the same 4.7 KB file in every toolkit skill, and it named skills and a manifest that are not in this library. The limits that govern this skill are now a short list under Scope in `SKILL.md`. Left out as general practice rather than limits: its alias table, its dependency-reading and failure-handling vocabulary, and its reminders to keep output formats and build the smallest correct solution. Its commit rules are not copied here. They belong to the separate `commit-workflow` skill, which this skill uses when it is installed.

## Changes in 2.1.0 (30 November 2026)

The two mentions of a `work-tracking` skill, which is not in this library, now name `agile-work-hierarchy`, and "completionEvidence" is written out as recorded completion evidence.

## Changes in 2.2.0 (4 December 2026)

The `## Workflow` heading became `## Instructions` and an `## Examples` section with one worked request and result was added, so the skill has the sections SkillEvaluator's Tier 1 check recommends. This is the library's own text.

## Changes in 2.3.0 (4 December 2026)

`## Prerequisites` and `## Troubleshooting` sections are added, so the skill has the sections SkillEvaluator's Tier 1 reliability check looks for (issues #31 and #32). They are this library's text and restate what the skill already said. No step or rule changed.

## Changes in 3.0.0 (4 December 2026)

Renamed from `show-me-your-work` to `decision-trail`. The new name uses the words of the description. The title is now "Decision Trail". The registry keeps `show-me-your-work` under `aliases`, so the installer still accepts it and prints the new name. Other skills this one names are given their current names. Earlier notes in this file keep the names in use when they were written. The link to the upstream original now gives its folder and the file name apart: after the rename, SkillSpector read a path ending in the old name and `SKILL.md` as a reference to another installed skill. No step, rule or output changed.

## Changes in 3.1.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 3.2.0 (15 December 2026)

Step 6 is added to Instructions, with a second example and two troubleshooting rows. When work resumes in a new session, after a handover to another agent, or from a compacted or summarized context, a row is read as a pointer. The evidence it names is reopened before an action that depends on it, and the re-check is appended as its own row, which names the `ts` of the row checked and records whether the claim holds, no longer holds, or the evidence was not found. A row that no longer holds is superseded. Only the rows the next action depends on are re-checked. Steps 1 to 5, the scope limits and the outputs are unchanged.

Step 6 governs reading rows back. It does not change what starts a run: the upstream original counts a summary of a conversation as part of the same run.

This is the library's own text in `SKILL.md`. Nothing under `references/upstream/` changed. The SHA-256 of `references/upstream/ORIGINAL-SKILL.md` was recomputed after the edit and equals the value recorded at the top of this file.

The work that informed the change is *Remembering Is Not Being Right: Long-Horizon Agents Hold State but Do Not Check It* (<https://arxiv.org/abs/2612.11030>). Across 48 runs, the paper reports that for three of the four models tested 53.0% of failures carried a wrong value forward, and that such failures rose from 0.2% of required actions at depth 1 to 21.4% at depth 4 or more. When the authors edited the agent's own record, the edit reached the next action in 23 of 30 cases and was corrected before that action in 1 of 30.

The paper comes from the repository owner's reading library and is named as attribution. The added text is original wording for this repository. No sentence, table, figure or example from the paper is reproduced, and it is not presented as endorsing this skill.

Upstream documentation checked: none, because the change states no product fact. The arXiv listing was opened on 15 December 2026 to confirm the title.

Limits of the evidence: the paper measured agents doing rule-governed casework by email, and its record-edit test did not cover every model and harness in the study. Applying its findings to a decision trail kept during software work is an inference. The change was not run against a model. `evals/decision-trail/evals.json` is new and holds 13 cases, among them trail rows whose evidence no longer matches the code, rows that still hold and two negatives. None has been run.
