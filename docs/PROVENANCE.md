# Provenance and licensing

This repository combines original repository tooling and documentation with skills that retain their own source history and notices. The root [Apache License 2.0](../LICENSE) covers the repository scaffold and original contributions; it does not replace notices attached to imported or adapted material. See the root [NOTICE](../NOTICE).

## Where the evidence lives

- [`registry/skills.json`](../registry/skills.json) records each skill's category, applicable license designation, and provenance metadata.
- Each `skills/<name>/SOURCE.md` describes the material used and relevant adaptation or evidence limits.
- License files inside each skill travel with that skill into its individual upload ZIP.
- [`generated/catalog.json`](../generated/catalog.json) and the [human-readable catalog](CATALOG.md) are generated views of source metadata, not independent provenance authorities.

Source references identify the versions used to create this collection. They do not claim that an upstream default branch remains unchanged. Verify current APIs, policies, or external behavior when a new task depends on them.

## Workflow skills

### Agile Work Hierarchy

Agile Work Hierarchy is original Apache-2.0 guidance implementing the repository owner's Epic/Milestone → Feature → User Story → Task convention, with Bugs independent unless explicitly specified. It adapts Graph Engineering's contracts, distinct dependency edges, validation, and resumable mutation model into a self-contained skill.

Its four provider references use dated official documentation and distinguish native hierarchy from logical projections. Its bundled offline validator checks declared graph invariants and completion assertions; it does not establish live tracker enforcement or delivered software. Exact sources, attribution limits, and the reference Graph Engineering revision are in [`skills/agile-work-hierarchy/SOURCE.md`](../skills/agile-work-hierarchy/SOURCE.md).

### Enterprise Agent Architecture

Enterprise Agent Architecture is user-supplied design guidance, contributed under Apache-2.0. The supplied entrypoint describes its two-plane model, eight pillars, evidence authority tiers, retrieval, tool governance, observability, and evaluation.

The source mentioned a long-form reference that was not supplied. This import removes the dangling reference pointers and keeps the entrypoint self-contained; it does not invent or bundle the missing material. Framework-specific claims are retained as a selection heuristic and require current primary-source verification before implementation. An example request and expected result make the intended use explicit. The import also distinguishes observed state from policy authority and replaces raw approval-token/payload logging with receipt references and redacted audit evidence.

The original attachment's digest and the limited adaptation are recorded in [`skills/enterprise-agent-architecture/SOURCE.md`](../skills/enterprise-agent-architecture/SOURCE.md).

### Graph Engineering

Graph Engineering is the user's supplied runbook, contributed here under Apache-2.0. Its core guide and local design, review, and incident references are retained. Host interface metadata is omitted because it is not needed for a standalone portable skill.

The runbook attributes its guidance to “Graph Engineering: How to Build AI Agent Systems That Don't Break at Scale” and related material. That attribution is **user-supplied and was not independently verified**. This repository preserves the caveat; it does not claim ownership of, or republish additional text from, the attributed publication. No verified upstream repository commit is asserted for this contribution.

The contribution's notice and source explanation are in [`skills/agent-workflow-graphs/`](../skills/agent-workflow-graphs/).

### Grill with Docs and Wayfinder

The adaptation of Wayfinder is the `recon` skill in this library.

These skills adapt Matt Pocock's MIT-licensed [skills repository](https://github.com/mattpocock/skills/tree/a496f5513d4a4cf889bc48e189e579f4b0bdf6aa), using source revision:

```text
a496f5513d4a4cf889bc48e189e579f4b0bdf6aa
```

The source snapshot was retrieved on 29 October 2026. Grill with Docs originally delegates to the `grilling` and `domain-modeling` skills; this collection includes the working interview method, glossary guidance, and ADR format directly. Wayfinder carried its own copy of that method until 2.0.0; it now lists `grill-with-docs` under `requires` in the registry, and the installer and the upload ZIP bring it along. Wayfinder preserves its destination, map, decision tickets, frontier, fog, human participation, and session boundaries while using a portable decision register.

The adaptations replace host-specific Skill-tool calls, setup commands, mandatory background-agent assumptions, automatic tracker writes, and throwaway branch instructions with explicit procedures and capability-aware outputs. Displaying a map or document in a response is distinguished from saving it through an actual tool. The original source is MIT-licensed; its copyright and permission notices remain in the affected skill folders.

Relevant upstream paths include:

- `skills/engineering/grill-with-docs/`
- `skills/productivity/grilling/`
- `skills/engineering/domain-modeling/`
- `skills/engineering/wayfinder/`
- Supporting research, prototype, and local-tracker conventions named by the individual `SOURCE.md` files.

See [`skills/grill-with-docs/`](../skills/grill-with-docs/) and [`skills/recon/`](../skills/recon/) for the exact included references and notices. This collection is an adaptation, not a claim that its authors endorse every host integration or later change here.

## Contribution and redistribution rules

Keep upstream notices with copied or substantially adapted material. When changing an adaptation, record the relevant source revision and explain the change; do not overwrite the source's attribution with the root project's name. If no reusable upstream license or contribution terms are established, resolve that before importing the material.

External links are citations, not bundled grants for unrelated publications, services, or assets. A reusable workflow also does not grant authority to mutate an external tracker, send communications, spend money, or publish work. Those actions remain governed by the user's actual task and the available tools.

Generated catalogs and ZIPs preserve provenance rather than creating a new upstream claim. Packaging checks, checksums, and isolated installer tests establish structural evidence. They do not establish that every agent has loaded a skill or that a consequential workflow has been run successfully.

## Account research, marketing, and store operations

The workflows in the [Perplexity skills integration plan](PERPLEXITY-SKILLS-PLAN.md) are original Apache-2.0 contributions. The supplied downloads identified candidate workflows. Packaged instructions and examples were written for this library, and the downloads and their forms stay outside the packages. Each new skill's `SOURCE.md` records its intake name and any primary reference documentation used. The additions to `web-audit` and `web-visual-polish` have their own version records within those skills.

## Engineering principles (pstack)

The 24 `principle-*` skills come from pstack in [cursor/plugins](https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8/pstack), pinned to commit `1e5c90a4b6f249917bd21fe361b3a2a7deb741b8`, under the MIT license (Copyright (c) 2026 Lauren Tan) bundled in each skill.

They were first imported from Engineering Toolkit v1.3, which wraps each upstream skill in a task-scoped hub with a shared contract file and keeps the original at `references/upstream/ORIGINAL-SKILL.md`. The archive does not record who prepared that adaptation. Version 2.0.0 of each principle removes the wrapper: `SKILL.md` is the upstream text, checked against the pinned upstream file's SHA-256 before conversion.

The changes from upstream are small and listed in each `SOURCE.md`:

- Upstream's `disable-model-invocation` flag is dropped, so a principle can trigger on its own description.
- Links to other pstack principles become name references to the matching skill in this library. Those skills are optional, and no principle bundles a copy of another.
- Four terse originals lean on their description for the rule, so they repeat it as the opening paragraph.
- `principle-explain-the-number` bundles pstack's `benchmark-checklist`, which is not in this library, at `references/benchmark-checklist.md`.

## Engineering practice skills

`retro` and `prototype` (Matt Pocock, [mattpocock/skills](https://github.com/mattpocock/skills/tree/49dd158d1076134a641b33efb035946536778336) at `49dd158d1076134a641b33efb035946536778336`), `deslop` (Cursor Team Kit) and `adversarial-review` (named `interrogate` upstream) and `maintain-verification-skill` (pstack, both in [cursor/plugins](https://github.com/cursor/plugins/tree/1e5c90a4b6f249917bd21fe361b3a2a7deb741b8) at `1e5c90a4b6f249917bd21fe361b3a2a7deb741b8`) were imported from Engineering Toolkit v1.3 under MIT, with each upstream original preserved byte for byte and its license bundled.

Skills the hubs tell the agent to read are bundled from the same pinned commits when they are not in this library: `writing-for-agents` and pstack's `correct` (as `dry`) in `retro`. Only link targets in those copies changed. A skill that is in this library is not copied. `maintain-verification-skill` lists `create-verification-skill` under `requires` in the registry, and the installer and the upload ZIP bring it along. The toolkit's own `commit-workflow` skill is now in this library, and the skills that can commit list it under `related`: they use it when it is installed. Each `SOURCE.md` lists bundled files with their upstream SHA-256.

`domain-modeling` (Matt Pocock, same commit) sits in the `workflow` category beside `grill-with-docs`, which inlines an older revision (`a496f55`) of the same method. Its upstream description is restored with a pointer to `grill-with-docs` for interview-style work, so the two can be told apart. In `prototype`, links from `UI.md` and `LOGIC.md` to the upstream `SKILL.md` now name the bundled `ORIGINAL-SKILL.md`.

`decision-trail`, `create-verification-skill` and `how-it-works` (pstack, same commit) were imported after reviewing their SkillSpector findings. Two HIGH memory-poisoning findings are false positives: "Never edit or delete history" in decision-trail, and "clear states" of a search box in create-verification-skill's example. They are accepted in `.skillspector-baseline.yaml`, with reasons. `how-it-works` is the toolkit's rename of pstack `how`; its provenance link names the upstream folder. Dependencies that are not in this library are bundled from the pinned commit: `unslop` in decision-trail, and `control-ui` and `control-cli` (Cursor Team Kit) in create-verification-skill. create-verification-skill names `maintain-verification-skill` as an optional follow-up, listed under `related`. The toolkit-only `work-tracking` is used only when installed.

### The shared contract file and the commit skill

The toolkit gave every skill the same `references/local-execution-contract.md` and told the agent to read it at task start. It named toolkit skills and a manifest that are not in this library. The principles dropped it in their 2.0.0. The other twelve toolkit skills dropped it in their next major version: the limits that apply are now a short list under Scope in each `SKILL.md`, and each `SOURCE.md` says what was left out.

The contract's commit rules were not copied into those skills. They are the subject of `commit-workflow`, which the toolkit wrote as its commit policy (its manifest records the source as `authored-local-commit-policy`) and which adapts no third-party skill. The repository owner contributed it under Apache-2.0. The toolkit's gate script for it is not bundled, because the security scan cannot fully analyse a script whose commands are decided at run time; `skills/commit-workflow/SOURCE.md` has the details.

## LaTeX and Orchestrate (toolkit hubs, Apache-2.0)

`math-in-markdown` (category `design-and-formatting`) and `orchestrate` (`workflow`) are hubs written for Engineering Toolkit v1.3 as portable adaptations of skills bundled with the GitHub Copilot app. The repository owner contributed the hubs and `orchestrate`'s coordination and handoff resources under Apache-2.0. The toolkit kept the Copilot originals without a license; their ownership is not established, so they are **not redistributed** here. Checked at import: the kept files share no sentences with those originals. The hubs no longer point at them, and `orchestrate` uses its companion skills only when installed.

## Impeccable

`web-design-playbooks` (category `design-and-formatting`) is Impeccable 4.0.3 by Paul Bakaus, from [pbakaus/impeccable](https://github.com/pbakaus/impeccable) at tag `skill-v4.0.3`, under Apache-2.0, with its `NOTICE.md`. The hub and its support files come from Engineering Toolkit v1.3.

The upstream files were fetched from GitHub at the pinned tag (the GitHub Copilot variant), not taken from the toolkit's copy: that copy came from a desktop app install and contained absolute paths from a local Windows profile. The package bundles the upstream hub and 35 of its 38 reference playbooks. It leaves out the native scripts and the three playbooks that only drive them (live mode, hooks, doctor). Six lines in two playbooks were reworded so the scanners can inspect every file; `skills/web-design-playbooks/SOURCE.md` lists each change with before and after hashes. Thirteen SkillSpector findings in the playbooks were reviewed and accepted as false positives in `.skillspector-baseline.yaml`, each with its reason.

## Negative Space Programming

`negative-space-programming` (category `engineering-practice`) is an original skill by the repository owner, written in their private Notion Skills database and contributed under Apache-2.0. The author's text is kept; the import adds repository sections drawn from it and fixes one word in the bundled TypeScript example so it loads under Node.js type stripping. Details are in [`skills/negative-space-programming/SOURCE.md`](../skills/negative-space-programming/SOURCE.md).


## Deep Learning

`deep-learning` (category `engineering-practice`, named `understand-anything` until 2.0.0) adapts [Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) by Egonex, plugin version 2.9.8, under MIT (Copyright (c) 2026 Yuxiang Lin; Copyright (c) 2026 Infinite Universe, Inc.), with its license bundled. The files were read from the repository owner's [fork](https://github.com/Leotus-Richard/Understand-Anything/tree/b232f356446295e4eaa05b9b285e08ce5cd5e8a0) at commit `b232f356446295e4eaa05b9b285e08ce5cd5e8a0`, which was identical to upstream at that commit.

The plugin has nine skills. Four of them only read a knowledge graph the plugin has already written: chat, explain, diff and onboard. This skill is a portable adaptation of those four, with their shared graph description kept once. The other five build or display a graph. They depend on the plugin's analysis library, subagent definitions, hooks, dashboard and a build step inside the plugin folder, so they cannot run from one skill folder and are **not included**. The skill hands those requests to the installed plugin and reports the gap when it is absent.

Two parts added in 2.0.0 are this library's own work. The diagram mode (`references/diagram.md` and `scripts/graph_diagram.py`) has no upstream counterpart. The guidance for reading wiki and Figma design graphs (`references/wiki.md` and `references/design.md`) was written from the plugin's `understand-knowledge` and `understand-figma` files; building those graphs still needs the plugin.

The plugin was not installed or run for this import. The graph format was checked against the plugin's type declarations and its bundled sample graph, which is a codebase graph; no wiki or design graph written by the plugin was read. What the skill says the plugin does was read from its files at the pinned commit. [`skills/deep-learning/SOURCE.md`](../skills/deep-learning/SOURCE.md) lists the upstream files with their SHA-256, each change from upstream and the evidence limits. SkillSpector 2.13.6 reports no findings for it.

## GPUI

`gpui-desktop-ui` (category `design-and-formatting`) is an original skill written for this repository and contributed under Apache-2.0. Its API facts were read from two snapshots of GPUI, the Zed team's Apache-2.0 UI framework: [`crates/gpui` in the Zed repository](https://github.com/zed-industries/zed/tree/a36d4850f3c087bfef8a3552e2e15d72d97efdf4/crates/gpui) at commit `a36d4850f3c087bfef8a3552e2e15d72d97efdf4`, and the `gpui` 0.2.2 crate published on crates.io. The two share a version number but differ in API, so the skill's first step is to find which one a project builds against.

The text is original and no upstream file is bundled; short code snippets are modelled on the upstream examples named in [`skills/gpui-desktop-ui/SOURCE.md`](../skills/gpui-desktop-ui/SOURCE.md). Nothing was compiled or run, because the authoring machine had no Rust toolchain, so every signature was checked by reading declarations only. GPUI is pre-1.0, and no release newer than 0.2.2 existed when the skill was written, so the skill tells the agent to re-verify against the version in use. SkillSpector 2.13.6 reports no findings for it. `evals/gpui-desktop-ui/` holds a Tier 3 dataset that has not been run.

## Website skills

Seven skills in category `design-and-formatting` were written by the repository owner and contributed under Apache-2.0: `web-brand-tokens`, `web-marketing-pages`, `web-ui-patterns`, `web-performance`, `web-ai-discoverability`, `web-visual-polish` and `web-audit`.

The owner describes them as synthesized from a private reading library of design books, articles and talks. Each skill's `SOURCE.md` lists the works the owner names for it. That attribution is **user-supplied and was not checked**: none of the works was read during the import, no claim is verified against them, and no source file is bundled. The text was contributed as the owner's own wording and was not compared with those works.

The import changed the skills where they disagreed with skills already in this library, so that no new contradiction is recorded:

- `web-ui-patterns` takes the error summary shape, label position and undo rule of `web-accessibility-rules` and the chip alignment of `web-dashboard-rules`. Its 44px touch target is a floor that gives way to a larger minimum, such as that skill's 50×50px.
- `web-ai-discoverability` dropped its own A2UI payload format and requires `a2ui-catalog-builder` for it.
- `web-marketing-pages` dropped its own starter palette and requires `web-brand-tokens`, as `web-ui-patterns` does. All seven use that skill's token names.
- `web-visual-polish` follows the `web-design-playbooks` playbook of the same name, and its limits, when that skill is installed.
- `web-audit`'s script no longer reports the tokens skill's reference palette as failing.

Four skills bundle a Python 3 script that uses only the standard library and makes no network requests. Each was run once on a small fixture, and each `SOURCE.md` records the result. No page was rendered, no assistive technology or answer engine was used, and no Core Web Vitals were measured. `evals/` holds a Tier 3 dataset for each skill; none has been run.

## Chief of Staff skills

Seven skills in category `workflow` are adapted from the Chief of Staff plugin, version 0.1.0, at <https://github.com/BittahCriminal/Chief-of-Staff/tree/a8619fe1f99f2651f3597ed17465f0543b8ba46b>: `dealing-with-ambiguity`, `design-docs`, `email-templates`, `personas`, `rapid-onboarding`, `status-updates` and `voice-profile`. The plugin is licensed under Apache-2.0 and each skill bundles that license text. Its manifest names L. Richard as author, and the repository owner supplied the link.

The plugin's other four skills (`chief-of-staff-setup`, `workstream`, `impress-your-boss` and `world-class-engineer-habits`), its harness description and its mail connector note are not imported. The import replaced what depended on them:

- `voice-profile` and `personas` kept personal files at fixed paths in a Claude Code folder that the setup skill created. They now take a path the user gives or the host's per-user folder, and still read files the plugin made at its original paths.
- `status-updates`, `email-templates` and `personas` read work items through `workstream`. They now use the tracker, repository history or material the user supplies, with whatever tool the environment has.
- `design-docs` no longer abbreviates its architecture review as ADR, which in this library is the decision record `grill-with-docs` writes.
- `dealing-with-ambiguity` waits for the user only before expensive or hard-to-reverse work, so it does not disagree with `principle-never-block-on-the-human`. No contradiction is recorded for any of the seven.

`email-templates` and `status-updates` require `voice-profile`. Every other link is optional. `recon` 2.2.0 (then named `wayfinder`) and `deep-learning` 1.2.0 (then named `understand-anything`) each name one of the new skills as an optional companion.

The source names no book, article or talk for its methods, and none was checked. No skill was run against a model. `evals/` holds a dataset for each; none has been run.

## Git Commit Discipline

`git-commit-discipline` (category `engineering-practice`) was written by the repository owner and contributed under Apache-2.0 on 5 December 2026 as a folder of four files. It adapts no third-party skill, and the owner names no source for it.

It bundles the owner's `scripts/pre_commit_guard.py`, which uses the Python standard library only, runs `git` with fixed argument lists and writes nothing. The import fixed defects that were reproduced first and are now covered by `tests/pre-commit-guard.test.mjs`: people whose names contain a product word were refused as agents while bot identities passed, files with non-ASCII names were not checked, a staged file that is not UTF-8 crashed the script, and prose was reported as debug code. Two rules gained a way through that the references already described: a package settings file without a credential, and build output a repository commits on purpose. `skills/git-commit-discipline/SOURCE.md` lists every change with the hash of each supplied file.

The library already had `commit-workflow`. Both are kept. They disagree on purpose about committing without asking, so the pair is recorded as the contradiction `committing-without-asking`, and `commit-workflow` 1.4.0 names the new skill. No rule was removed from either.

SkillSpector matches phrases, so a skill that forbids force-pushes and lists credential files draws findings for naming them. Four sentences were reworded so `SKILL.md` passes with no suppression, and seven reviewed rules in `.skillspector-baseline.yaml` accept the rest. Six name the script or `references/atomic-splitting-and-safety.md`, whose tables list what never to run and never to commit; the seventh is the capability notice for the script.

The guard was run on repositories built for the purpose, on Linux with Python 3.14.8 and git 2.56.0. The skill was not run against a model. `evals/git-commit-discipline/evals.json` holds a dataset that has not been run.

## Technical Program/Project Manager

The `technical-program-management` skill adapts the charter, planning, risk, stakeholder and status workflows from L. Richard’s TPM plugin at version 0.1.0. The `tpm` agent combines them with the library’s existing evidence, Agile work hierarchy and reporting skills. Attribution, adaptations and the upstream license travel with the skill. [Pinned plugin](https://github.com/BittahCriminal/tpm-plugin/tree/cb7d3efabc807136e17d5146184f1e95ddbee5a4) · [Adaptation notes](../skills/technical-program-management/SOURCE.md)

## Reviews and upgrades informed by the owner's reading library

Six skills in category `workflow` were written for this repository and contributed under Apache-2.0 on 15 December 2026: `kubernetes-access-review`, `kubernetes-autoscaling-review`, `observability-design-review`, `rag-pipeline-review`, `terraform-import-resources` and `terraform-state-layout-review`. Each is a review or a procedure with a checkable result. Each reads and reports, and none applies a change.

Their checks were informed by books, papers and reports in the repository owner's reading library. Each skill's `SOURCE.md` names those works as attribution. The text is original wording for this repository: no sentence, table, figure or example from a named work is reproduced, none is bundled, and none is presented as endorsing a skill. Statistics from vendor-commissioned reports are not used.

Product facts were not taken from the books, because books date and some of their statements differ from current documentation. Statements about Kubernetes and its autoscalers, Terraform, OpenTofu, OpenTelemetry and Prometheus were checked on 15 December 2026 against the project documentation each `SOURCE.md` lists, and version-dependent statements say which version they describe. The Azure DevOps reference added to `ci-failure-triage` was written from Microsoft's documentation in the same way.

Sixteen existing skills gained library-written additions in the same change, each recorded under "Changes in" in its `SOURCE.md`: `adversarial-review`, `agent-workflow-graphs`, `ci-failure-triage`, `decision-trail`, `enterprise-agent-architecture`, `evaluate-skill`, `judge-prompt-writer`, `orchestrate`, `principle-explain-the-number`, `principle-prove-it-works`, `recursive-review`, `reliability-design-review`, `status-updates`, `technical-program-management`, `terraform-changes` and `verify-branch-ci`. Where a skill keeps upstream text, that text is unchanged:

- `adversarial-review` and `decision-trail` still preserve their pstack originals byte for byte. The additions are in the hub text this library owns.
- `principle-prove-it-works` adds a subsection, "Show the check can fail", marked in the file as this library's addition. `principle-explain-the-number` adds two examples and two troubleshooting rows in the library's own sections. The upstream rules and MIT notices are unchanged.
- `agent-workflow-graphs` keeps its attribution caveat. The runbook's attribution remains user-supplied and unverified, and the two additions are not taken from the attributed publication.
- `status-updates` and `technical-program-management` keep their plugin notices. The Chief of Staff source still names no book for its method. The ratings added in `status-updates` 2.1.0 are this library's text, informed by a work its `SOURCE.md` names.

Where a change rests on a paper, `SOURCE.md` says what the paper measured and where applying it here is an inference. The additions were read and checked for structure. None was run against a model, and the eval datasets added or extended under `evals/` have not been run.
