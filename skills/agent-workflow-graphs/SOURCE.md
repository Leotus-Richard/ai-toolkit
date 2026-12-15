# Source and contribution notes

This is the user-supplied Graph Engineering runbook, contributed to this repository under Apache-2.0. Its core guide and all three design, review, and incident references are retained. Host-specific interface metadata is omitted.

The publication attribution in SKILL.md is user-supplied and was not independently verified. It is preserved as an attribution caveat, not a claim that this repository owns or republishes the attributed publication. No additional publication text is included.

The contribution license is provided in LICENSE.txt. No verified upstream repository revision is asserted for this user-supplied material.

## Revision on 24 November 2026

Front-loaded the description's "Use when" trigger and shortened it; added `metadata` (author, tags) and Prerequisites, Limitations, and Troubleshooting sections drawn from the skill's existing guidance. Guided by SkillEvaluator 1.0.1 Tier 1 findings; no new capability is claimed. Added an Examples section with a short review example; the incident example reference is unchanged.

## Changes in 1.0.1 (4 December 2026)

The `## Choose the scope` heading became `## Usage: choose the scope`, so the skill has the sections SkillEvaluator's Tier 1 check recommends. The content is unchanged.

## Changes in 2.0.0 (4 December 2026)

Renamed from `graph-engineering` to `agent-workflow-graphs`. "Graph" otherwise reads as the knowledge graph another skill uses. The registry keeps `graph-engineering` under `aliases`, so the installer still accepts it and prints the new name. Other skills this one names are given their current names. Earlier notes in this file keep the names in use when they were written. No step, rule or output changed.

## Changes in 2.1.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 2.2.0 (15 December 2026)

Two additions, both this library's text. They are not taken from the runbook or from the publication the runbook attributes its guidance to, and the attribution caveat at the top of this file is unchanged: that attribution remains user-supplied and unverified.

- **Delegation mode.** Essential rule 11 in `SKILL.md` and a new section, "Agent-to-agent edges", in `references/design.md` require every agent-to-agent edge to state whether control transfers or the caller resumes with the result, and say what each mode must specify. `references/review.md` gains the row "Unstated delegation mode".
- **Contract mismatch at an edge.** `references/review.md` gains the row "Edge contract mismatch" and a section, "Locating a contract mismatch at an edge", for a node that passes its own completion check while its successor fails on what it handed over. The fix is made at the boundary and confirmed on the same inputs.

`SKILL.md` also gains a second example and two Troubleshooting rows, and `references/review.md` gains two validation bullets. No existing line was reworded or removed apart from the version number. The description, the ten earlier rules and the eight-part design deliverable are unchanged, and the skill still names no other skill.

Works that informed the change:

- *Building Agents with OpenAI Agents SDK* by Henry Habib (two ways for one agent to involve another: pass control to it, or call it and continue)
- *30 Agents Every AI Engineer Must Build* by Imran Ahmad (a call that succeeds with a well-formed result that is not what the request meant)
- *CoGrow: Agentic Co-Evolution for Mastering Long-Horizon Tasks*, <https://arxiv.org/abs/2612.18192> (a stage that meets its own completion condition while the next stage rarely succeeds from what it was handed)
- *Skill-Routed Agentic Delegation for Tool-Integrated Visual Reasoning*, <https://arxiv.org/abs/2612.11154> (a delegate's report treated as a candidate to check, not as the answer)

These works come from the repository owner's reading library and are named as attribution. The added text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill. The books describe particular agent frameworks; the rules here are stated without a product or SDK name.

Limits of the evidence:

- The delegation-mode rule is practice described in books about specific frameworks. It rests on no measurement.
- The contract-mismatch check is applied by analogy. Its source studies agents built from a planner and separately trained controllers in game and robot-simulation environments. It has not been validated on LLM tool workflows.
- No upstream product documentation was checked, because the additions assert no product behavior. The design reference tells the reader to find out what the framework in use passes on a transfer.
- The skill was not run against a model. `evals/agent-workflow-graphs/evals.json` is new and holds 14 cases with invented fixtures: ten designs with one planted defect each, two sound designs and two negatives. It has not been run.
