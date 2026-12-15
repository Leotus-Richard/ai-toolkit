# Source and contribution notes

Written for Engineering Toolkit v1.3 (archive SHA-256 `7f405a52796e66437fd04795b4ae14cff4b8a1f633437e17313c3c5f03c5e967`), where it was labelled version 1.3.0, as a portable adaptation of a `orchestrate` skill bundled with the GitHub Copilot app. The archive does not record who wrote the adaptation.

The repository owner contributed it here under Apache-2.0 (`LICENSE.txt`). The Copilot original, which the toolkit kept at `references/upstream/ORIGINAL-SKILL.md` without a license, is **not redistributed**. Ownership of that original is not established, and its license is unknown.

Changes at import:

- The hub no longer points at the omitted original.
- Companion skills (`work-tracking`, `graph-engineering`, `commit-workflow`, `show-me-your-work`) are used only when installed; the toolkit's `graph-engineering-skill` maps to this library's `graph-engineering`.
- Toolkit metadata is replaced with `version`, `author`, and `tags`; this repository starts the skill at 1.0.0.

Bundled files: `LICENSE.txt`, `SKILL.md`, `assets/handoff.md`, `references/coordination.md`.

## Changes in 2.0.0 (24 November 2026)

The toolkit's shared `references/local-execution-contract.md` is removed. It was the same 4.7 KB file in every toolkit skill, and it named skills and a manifest that are not in this library. The limits that govern this skill are now a short list under Scope in `SKILL.md`. Left out as general practice rather than limits: its alias table, its dependency-reading and failure-handling vocabulary, and its reminders to keep output formats and build the smallest correct solution. Its commit rules are not copied here. They belong to the separate `commit-workflow` skill, which this skill uses when it is installed.

## Changes in 2.1.0 (30 November 2026)

The two mentions of a `work-tracking` skill, which is not in this library, now name `agile-work-hierarchy`.

## Changes in 2.2.0 (4 December 2026)

The `## Workflow` heading became `## Instructions` and an `## Examples` section with one worked request and result was added, so the skill has the sections SkillEvaluator's Tier 1 check recommends. This is the library's own text.

## Changes in 2.3.0 (4 December 2026)

`## Prerequisites` and `## Troubleshooting` sections are added, so the skill has the sections SkillEvaluator's Tier 1 reliability check looks for (issues #31 and #32). They are this library's text and restate what the skill already said. No step or rule changed.

## Changes in 2.3.1 (4 December 2026)

Skills this one names were renamed: `graph-engineering` is now `agent-workflow-graphs`, `show-me-your-work` is now `decision-trail`. The text uses the new names. Earlier notes in this file keep the names in use when they were written. Nothing else changed.

## Changes in 2.4.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 2.5.0 (15 December 2026)

Four delegation rules are added. They are this library's own text, written for this change. Nothing was taken from the Copilot original described above, which was not consulted.

- A handoff names one routed skill for the delegate's job, chosen from the skills that delegate has, or `none` when no skill fits. `assets/handoff.md` gains a `Routed skill` field.
- A delegate's report opens with `found`, `not found` or `uncertain` and is checked before anything in it is joined or passed on. `not found` holds only for the scope that was searched. `assets/handoff.md` gains three fields in its result record.
- On `uncertain` the coordinator re-delegates once, naming what was missing. If the second report is still `uncertain`, it stops that workstream and reports it as unresolved.
- Work is split by piece of work, not by role, and when delegates run at the same time the piece expected to take longest starts first.

The rules are stated in steps 2, 4, 5 and 7 of `SKILL.md`, where sentences were added at the end of each step and the existing wording was kept. The detail is in the new `references/delegation.md`, which the resources paragraph now points to. `SKILL.md` also gains a second example and four Troubleshooting rows. The description, the Scope limits and the authorization rules are unchanged, and the skill names no skill it did not name before.

Works that informed the change:

- *Skill-Routed Agentic Delegation for Tool-Integrated Visual Reasoning*, <https://arxiv.org/abs/2612.11154> (one routed skill per delegated subtask, and a three-status report that the orchestrator treats as a candidate)
- *A Large-Scale Characterization of Human-Driven Agentic Workloads*, <https://arxiv.org/abs/2612.11778> (fan-outs divided by role ran less evenly than fan-outs divided by work, and the suggestion to start heavy subagents first)
- *Building Agents with OpenAI Agents SDK* by Henry Habib (the difference between passing control to another agent and calling one and continuing)
- *30 Agents Every AI Engineer Must Build* by Imran Ahmad (a step that succeeds while its result is not what was asked for)
- *AI Driven Swift Architecture* by Walid SASSI, Dave Poirier (a fix reported as done from a written description while the external check still failed)

These works come from the repository owner's reading library and are named as attribution. The added text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill. The books describe particular frameworks and tools; the rules here are stated without a product name.

Limits of the evidence:

- The first paper measured what a routed skill did to subagent reports: complete reports rose from 50.2% to 83.6% and tool-call terminations fell from 29.8% to 2.9%, for about 16% more tokens. The tasks were visual-reasoning benchmarks and the models came from one family, so the size of the effect may not carry over to coding or coordination work.
- The limit of one re-delegation, and stopping with an unresolved report afterwards, are this library's choices and follow the skill's existing limits. They do not come from a measurement.
- The second paper is an observational study of recorded coding-agent sessions. It reports the uneven run times and suggests the starting order. It did not test either rule as a change.
- No upstream product documentation was checked, because the added rules state no product behavior.
- The skill was not run against a model, and no delegate was started to try these rules. `evals/orchestrate/evals.json` is new and holds 13 cases with invented fixtures, two of them negatives. It has not been run.

Bundled files are now `LICENSE.txt`, `SKILL.md`, `SOURCE.md`, `assets/handoff.md`, `references/coordination.md` and `references/delegation.md`.
