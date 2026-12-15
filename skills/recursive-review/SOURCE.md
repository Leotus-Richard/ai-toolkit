# Source

Original Apache-2.0 workflow for resolving substantive review findings and reviewing the revised change. The existing adversarial review skill provides the review method. Its provenance and notices accompany that dependency.

## Changes in 1.1.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 1.2.0 (15 December 2026)

Each stage now re-checks what it was handed. The additions are in steps 1, 3, 4 and 5, one paragraph after the steps, the return paragraph, a second example and two troubleshooting rows.

- Step 1: a findings list that came through another stage is matched against its source. A finding that was dropped, merged, weakened or lowered in severity with no recorded reason goes back on the list as open.
- Step 3: the revision a check ran on is noted.
- Step 4: the re-review confirms in the code that each reported fix is present before it relies on the fix report.
- Step 5 and the return paragraph: a finding is reported as fixed and verified only with a named check that has a passing run on the final revision. A run from an earlier revision is repeated, or the finding stays open with that run cited.
- A sound handoff is not redone. When the list matches its source and each cited run is on the current revision, the loop proceeds without repeating a review or a check that already covers that revision.

The set of dispositions, the dependency on `adversarial-review` and the rule on nits are unchanged.

Works that informed the change:

- *Remembering Is Not Being Right: Long-Horizon Agents Hold State but Do Not Check It* (<https://arxiv.org/abs/2612.11030>). Across 48 runs, the paper reports that for three of the four models tested 53.0% of failures carried a wrong value forward, and that such failures rose from 0.2% of required actions at depth 1 to 21.4% at depth 4 or more. When the authors edited the agent's own record, the edit reached the next action in 23 of 30 cases and was corrected before that action in 1 of 30.
- *From Vibe-Coding to Verified-Coding: A Case Study in Human-Architected, AI-Assisted, Human-Audited Verification of MoE-Inference Support in nano-vLLM* (<https://arxiv.org/abs/2612.16993>), a single case study, for the observation that machine-checked proofs drafted by an agent still needed changes when a person audited them against the implementation.
- *Anydev-Auto: A Self-Improving System for AI Inference, from Human-in-the-Loop to Fully Automatic* (<https://arxiv.org/abs/2612.10445>), a vendor report, for the practice of tying each recorded result to the code version it was produced on and judging completion from recorded results. No figure from it is used.

These works come from the repository owner's reading library and are named as attribution. The added text is original wording for this repository. No sentence, table, figure or example from them is reproduced, and they are not presented as endorsing this skill.

Upstream documentation checked: none, because the change states no product fact. The three arXiv listings were opened on 15 December 2026 to confirm the titles.

Limits of the evidence: the first paper measured agents doing rule-governed casework by email, not code review, and its record-edit test did not cover every model and harness in the study. Applying its findings to handoffs between review stages is an inference. The change was not run against a model. `evals/recursive-review/evals.json` now holds 12 cases, among them seeded handoffs, sound handoffs and two negatives. None has been run.
