# Source and contribution notes

Adapted from the `status-updates` skill of the Chief of Staff plugin:

- https://github.com/BittahCriminal/Chief-of-Staff/blob/a8619fe1f99f2651f3597ed17465f0543b8ba46b/skills/status-updates/SKILL.md

Retrieved 4 December 2026 at commit `a8619fe1f99f2651f3597ed17465f0543b8ba46b` (dated 9 August 2026), plugin version 0.1.0. The repository is licensed under Apache-2.0, and its license text is bundled as `LICENSE.txt`. The plugin's manifest names L. Richard as its author. The repository owner supplied the link and contributed the skill here, as one of seven imported together.

The source names no book, article or talk for its method. Whether it draws on one is not known and was not checked.

## Changes at import

- Frontmatter is the repository's form: a one-line `description`, and `metadata` with `version` (starting at 1.0.0), `author` and `tags`.
- Links written as double-bracketed names became plain skill names.
- The three templates are unchanged.
- The skill requires `voice-profile`, as the source's text did through a link.
- The source pulled items through the plugin's `workstream` skill, which is not in this library. The skill now takes them from the tracker, the repository history or what the user pastes, read-only, with whatever tool the environment has. The description was reworded to match.
- The agent steps add: state the cadence and period chosen, never invent an item, metric, date or grade, and do not post the update.
- The brag document is mentioned as the user's own, since the plugin skill that described it is not in this library.
- The source's "As an agent" section is headed "Instructions for an agent".
- An example request, the expected result, checks and limitations were added, with a statement of what the skill requires and which skills are optional companions.

## Not imported

The plugin has four more skills (`chief-of-staff-setup`, `workstream`, `impress-your-boss` and `world-class-engineer-habits`), a harness description and a mail connector note. None is part of this library, and this skill does not depend on any of them.

## Evidence

No update was generated from a real tracker for this import. The text was read and adapted; it was not run against a model, and no evaluation has measured whether it changes an agent's output. `evals/status-updates/evals.json` holds a dataset for that, not yet run.

Bundled files: `LICENSE.txt`, `SKILL.md`, `SOURCE.md`.

## Changes in 1.1.0 (4 December 2026)

`## Prerequisites` and `## Troubleshooting` sections are added, so the skill has the sections SkillEvaluator's Tier 1 reliability check looks for (issues #31 and #32). They are this library's text and restate what the skill already said. No step or rule changed.

## Changes in 2.0.0 (6 December 2026)

Step 6 no longer sends an update by email or in chat on explicit request. Posting to a wiki page still needs an explicit request and an available tool. Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed.

## Changes in 2.1.0 (15 December 2026)

Added a `## Ratings` section, which is this library's text.

- It defines on track, at risk and off track by what the cited facts show about a commitment (the agreed scope, the agreed date and the people assigned) and gives the order in which to apply them. A team's own written definitions take precedence. Otherwise the update prints the definitions it used.
- It does not rate when the sources record no commitment or nothing about progress against it, and it does not copy a rating that the facts do not support.
- Everything rated at risk or off track carries a recovery action with an owner and a date taken from the sources or the user. A missing owner or date is flagged and asked for, not chosen.
- A rating is not a work item's size or impact and is not written to a tracker.

Step 3, the checks before finishing, the examples and the troubleshooting table each gained lines that match. The three templates, the description, the required `voice-profile` skill and the rule that the user sends the update are unchanged.

Work that informed this change:

- *Technical Program Manager's Handbook* by Joshua Alan Teter (its chapter on stakeholder management: writing down what each rating means, and giving anything that is not on track a recovery action with an owner and a date)

This work comes from the repository owner's reading library and is named as attribution. It describes one practitioner's method, not a standard, and the section states this skill's own definitions. Its text is original wording for this repository. No sentence, table, figure or example from the work is reproduced, none is bundled, and it is not presented as endorsing this skill. The statement above that the imported source names no book for its method still describes the plugin.

Upstream documentation checked: none. The change states no product fact.

Evidence: the change was read and checked for structure only. It was not run against a model, and no update was generated from a real tracker. `evals/status-updates/evals.json` grew from 5 cases to 12, 2 of them negative; none has been run.
