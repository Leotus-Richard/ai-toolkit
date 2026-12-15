# Source

Original workflow contributed to AI-SKILLS under Apache-2.0.

Reference documentation:

- <https://github.com/NVIDIA/SkillEvaluator>

## Changes in 1.1.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 1.2.0 (15 December 2026)

Added an evidence floor that a run must meet before the skill gives a verdict on a skill.

- `SKILL.md` has a new step 4 with eight parts: a noise run with two identical arms, at least four attempts per case with the spread reported, counterbalanced arm order, one verdict per host model, attempts that delivered nothing counted apart from wrong results, infrastructure failures set aside and reported, cost per solved task, and a revised skill accepted only when its gain holds on the cases used to revise it and on held-out cases.
- The former step 4 is now step 5. Its two sentences are unchanged, and it ends with the rule for a run below the floor: no verdict, the missing part named, and what the result can and cannot support.
- A new reference, `references/evidence-floor.md`, says how to run and record each part and what a result supports when a part is missing.
- Prerequisites gain three sentences, Examples one example and Troubleshooting five rows. Steps 1 to 3 and the description are unchanged.

Works that informed the change:

- *Six Pitfalls in Measuring the Cost of Coding Agents: Evidence from a Cross-provider Study of Code Mode* (<https://arxiv.org/abs/2612.15434>): the noise run with identical arms, counterbalanced order, cost per solved task, unrecorded usage reported as not measured, and a separate reading for each model.
- *NovaHarness: Recursive Self-Improvement of Financial Agent Harnesses* (<https://arxiv.org/abs/2612.07186>): repeated runs of each task and the spread between them.
- *HarnessWeaver: Continual Self-Improvement through Task-Conditioned Harness Composition and Model Routing* (<https://arxiv.org/abs/2612.16328>): infrastructure failures kept out of scored outcomes, and candidates validated on tasks withheld from the proposer.
- *HarnessWorld: Learning to Look Ahead for Efficient Recursive Self-Improvement of Agent Harnesses* (<https://arxiv.org/abs/2612.15249>): a revision kept only on evidence from both a held-in and a held-out set.
- *OntologyBench: Benchmarking How Agents Construct, Utilize, and Refine Ontologies for Enterprise Data* (<https://arxiv.org/abs/2612.10226>): repairs made from observed failures that recovered those failures without a gain on held-out questions.
- *Personal Agent Market with Verification* (<https://arxiv.org/abs/2612.15861>): non-delivery counted apart from a wrong delivery.
- *Agentic Skill Attribution via Causal Graph Discovery* (<https://arxiv.org/abs/2612.15898>): background for judging skill text by controlled removal over repeated seeds, not by association.

These works come from the repository owner's reading library and are named as attribution. The added text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill.

What the first paper measured, for scale: the same configuration, collected twice with 31 tasks, came out 5.3% apart in cost, with an interval half-width of 11.6%. Its authors estimate that about 170 paired tasks would be needed to resolve a 5% difference. For one model, the arm that looked 54% more expensive per task was 101% more expensive per solved task, because it also solved fewer. These are cost measurements on coding tasks. Applying the same controls to skill lift is this library's inference.

The revision rule is stricter than the acceptance rule in the HarnessWorld paper, which also keeps a revision that improves one set and leaves the other unchanged. This skill reports that outcome as a fix for the revision cases that is not shown to carry further.

Upstream documentation checked on 15 December 2026, at commit `3188a7f` of NVIDIA/SkillEvaluator:

- [Tier 3 results](https://github.com/NVIDIA/SkillEvaluator/blob/3188a7f0b16bfbe2423a729f5580180840a43072/docs/tier3-results.mdx): Skill Lift is the difference between the with-skill and baseline arms on the cases both scored, the pass rate over repeated attempts counts a case when at least one attempt passes, and missing resource measurements are reported as not available instead of zero.
- [Tier 3 run options](https://github.com/NVIDIA/SkillEvaluator/blob/3188a7f0b16bfbe2423a729f5580180840a43072/docs/tier3-run-options.mdx): the attempt count is set for each run, and an option stops a case at its first passing attempt.

Those pages describe a later release than the 1.0.1 this repository pins. The skill names no option of the tool.

Limits of the evidence:

- The skill was not run against a model. `evals/evaluate-skill/evals.json` holds 14 cases that have not been run.
- Four attempts is a floor chosen so that a spread is visible for each case. None of the works shows it to be enough.
- The floor has not been exercised with this repository's evaluation workflow, whose default is three attempts per case.
