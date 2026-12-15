# Source and adaptation

Adapted from the repository owner’s supplied Markdown export **Judge Prompt Writer**. The exported page has SHA-256 `ce689312de8c0cb03f92cdf290c52d22ac2d4b45b1db7bbdbd12e7a7eb174b4e`.

Retains the reusable judge prompt, score scale, examples, rationale and human calibration. Adds decisive failures, insufficient-evidence handling, and held-out validation.

This library adaptation uses the repository’s Apache-2.0 license. The package includes the license in `LICENSE.txt`.

## Changes in 1.1.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 1.2.0 (15 December 2026)

Added rules to the judge specification the skill returns.

- Step 1: the insufficient-evidence verdict is worded as a statement the evidence can confirm or contradict, with the condition for choosing it. For a knowledge task, embedding similarity to a reference is not a criterion.
- Step 2: the judge grades the artifact and, for a criterion about what was done, the tool trace or log. The candidate's own account is a claim to check. A candidate's rationale gets its own input slot.
- Step 3: the specification and every score record the judging model and its version. A reply that does not parse is no verdict.
- Step 4: calibration reports the verdicts with the candidate's rationale shown and without it, and each case whose verdict changed.
- Step 5 is new: for a judge that runs as a guardrail, the specification records the threshold, the fallback action and what happens when no verdict can be parsed.
- Examples gain one example and Troubleshooting four rows. The description, the purpose and the existing sentences of steps 1 to 4 are unchanged.

Works that informed the change:

- *When Reasoning Overrides Seeing: Diagnosing Conflicts Between Visual Evidence and Reasoning Chains in Multimodal Judges* (<https://arxiv.org/abs/2612.16726>): judging each item with the candidate's reasoning shown and without it, and reporting the verdicts that change.
- *Under Insufficient Evidence, Decision Models Become Confidently Wrong, and a Decision Sink Fixes It* (<https://arxiv.org/abs/2612.16699>): an abstention option that states something checkable about the evidence, tested on cases whose evidence was removed or exchanged.
- *Personal Agent Market with Verification* (<https://arxiv.org/abs/2612.15861>): reviewers judging the delivered artifact with the source material in hand.
- *Open-Ended Autonomous Model Research for Recommendation Systems* (<https://arxiv.org/abs/2612.16576>): an agent's explanation of its own result treated as a claim until the code confirms it.
- *A novel Toulmin knowledge graph framework for addressing ill-posed problems in geology: controlled experimental evaluation* (<https://arxiv.org/abs/2612.16149>): a similarity score against a reference tracked wording, not whether the stated mechanism was right.
- *Context-Aware Intrinsic Reward for LLM Exploration* (<https://arxiv.org/abs/2612.16560>): a judge reply that is not a valid verdict counted as no verdict, and a second case of embedding similarity rewarding surface variation.
- *Building AI Intensive Python Applications*: one fixed judging model for a metric, and a threshold with a follow-up action when an evaluation runs as a guardrail.

These works come from the repository owner's reading library and are named as attribution. The added text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill.

Limits of the evidence:

- The skill was not run against a model. `evals/judge-prompt-writer/evals.json` holds 12 cases that have not been run.
- The rationale finding was measured on vision-language judges, and the abstention finding on models that choose one option in a single pass. Applying either to a text judge that writes its verdict is an inference.
- The second embedding result comes from a training reward, not from grading answers.
- Recording what a guardrail does with an unparseable verdict is this library's addition. The book describes the threshold and the follow-up action only.
- No product documentation was checked, because the skill names no product.
