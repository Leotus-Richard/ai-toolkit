# Source

Original workflow contributed to AI-SKILLS under Apache-2.0.

Reference documentation:

- <https://developer.hashicorp.com/terraform/cli/commands/plan>
- <https://developer.hashicorp.com/terraform/cli/commands/validate>

## Changes in 1.1.0 (6 December 2026)

Added the `## Left to a person` section that every skill in this library carries. It refuses a changelog or a comment on a pull request, keeps emails and Teams chat messages as drafts the person sends, and leaves a work item's size and impact for a person to set. Wiki documentation and comments in code stay allowed. Nothing else in the skill changed.

## Changes in 1.2.0 (15 December 2026)

What changed, in terms that can be checked against `SKILL.md`:

- **Cause per action.** Step 3 now asks for one cause beside every planned action: the edit under review, drift, a forced replacement, or a cascade from another resource. An action none of these explains is reported as unexplained.
- **Moves.** A change that only moves an address needs a `moved` block per address (step 2), and the plan must show a move with nothing destroyed (step 3). A destroy and a create of the same type under two addresses is treated as a missing `moved` block.
- **Version bumps.** A provider, module or engine version bump is reported as a change of its own, with its own plan (step 2) and its own section in the summary (step 4).
- **Who applies.** Step 1 finds out who or what applies the root (a person, a pipeline, a GitOps controller) and what approval stands between plan and apply. Step 4 reports it.
- **Risks a plan cannot show.** Step 4 closes with a fixed list of them.
- **OpenTofu.** The description, the prerequisites and step 1 treat OpenTofu as an engine equal to Terraform. The root's engine and version are recorded, and that engine's CLI is used throughout.
- **Policy gate.** When the repository has a policy-as-code check on the plan, step 3 treats its result as a gate before apply. Open Policy Agent and Sentinel are named as examples only; the skill asserts nothing about how a particular tool behaves.
- **New reference.** `references/plan-review.md` holds the cause table, the version floors of `moved`, `import` and `removed` blocks in each engine, and the detail behind the points above.
- **Named skills.** The text now names `terraform-state-layout-review` and `terraform-import-resources` as the skills for two neighbouring tasks. Neither is required.
- **Examples and troubleshooting.** One worked example and five troubleshooting rows were added. The existing example and row are unchanged.

Unchanged: the skill still stops at a preview, and deployment still needs a separate request. Its four steps, their order and the existing sentences are kept.

### Works that informed it

- *Mastering Terraform* by Mark Tinderholt (causes of planned actions, address moves, version upgrades, failures that appear only at apply)
- *Implementing GitOps with Kubernetes* by Pietro Libro, Artem Lajko (a controller as the applier of a root)
- *Building the Sovereign Internal Developer Platform* by Weave Intelligence (the suggestion to treat OpenTofu as an equal engine)
- *The Four Levels of Agentic Software Development in the Enterprise* by Weave Intelligence (the suggestion of a policy check before apply)

These works come from the repository owner's reading library and are named as attribution. The skill's text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill. The two reports are vendor-commissioned; only the two suggestions named above were taken from them, and no figure. None of these works documents OpenTofu's behaviour or a policy tool, so every statement about either rests on the documentation below.

### Upstream documentation checked

All pages were read on 15 December 2026. The Terraform pages were the v1.17 documentation and the OpenTofu pages the current (1.13) documentation, plus the older versions named.

- [terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan) and [tofu plan](https://opentofu.org/docs/cli/commands/plan/): detailed exit codes, the plan output symbols and the `# forces replacement` and "not in configuration" annotations (Terraform page), the caution on `-target` (and OpenTofu's `-exclude`), `-refresh=false`, Terraform's note on refresh during provider upgrades, and that a plan made for review can differ from the final plan.
- [terraform apply](https://developer.hashicorp.com/terraform/cli/commands/apply) and [tofu apply](https://opentofu.org/docs/cli/commands/apply/): a saved plan file is applied without a prompt.
- [Terraform JSON output format](https://developer.hashicorp.com/terraform/internals/json-format) and [OpenTofu JSON output format](https://opentofu.org/docs/internals/json-format/): `action_reason` and its documented values, `previous_address`, `resource_drift`, `replace_paths` and `importing`. Parity is stated for those fields only. OpenTofu documents three more reasons and a `forget` action that the Terraform page does not list.
- [Terraform refactoring](https://developer.hashicorp.com/terraform/language/modules/develop/refactoring), its [v1.1 version](https://developer.hashicorp.com/terraform/language/v1.1.x/modules/develop/refactoring), the [moved block reference](https://developer.hashicorp.com/terraform/language/block/moved) and [OpenTofu refactoring](https://opentofu.org/docs/language/modules/develop/refactoring/) with its [1.6 version](https://opentofu.org/docs/v1.6/language/modules/develop/refactoring/): `moved` blocks from Terraform 1.1 and in OpenTofu's earliest documentation, and the advice to keep historical blocks in shared modules.
- [Move configuration tutorial](https://developer.hashicorp.com/terraform/tutorials/configuration-language/move-config): how a move appears in Terraform's plan output.
- [terraform state mv](https://developer.hashicorp.com/terraform/cli/commands/state/mv) and [tofu state mv](https://opentofu.org/docs/cli/commands/state/mv/): the warning about plans made between a code change and the command.
- [terraform state rm](https://developer.hashicorp.com/terraform/cli/commands/state/rm) and [tofu state rm](https://opentofu.org/docs/cli/commands/state/rm/): a create can fail when an untracked object already holds the name.
- [Terraform removed block reference](https://developer.hashicorp.com/terraform/language/block/removed), [Terraform 1.7 resource syntax](https://developer.hashicorp.com/terraform/language/v1.7.x/resources/syntax), [OpenTofu resource syntax](https://opentofu.org/docs/language/resources/syntax/), its [1.9 version](https://opentofu.org/docs/v1.9/language/resources/syntax/) and [What's new in OpenTofu 1.7](https://opentofu.org/docs/v1.7/intro/whats-new/): the `removed` block from 1.7 in both engines. They differ: Terraform requires the `lifecycle` block, and OpenTofu's 1.7 to 1.9 documentation shows a bare block, with `lifecycle { destroy = false }` recommended from 1.10.
- [Terraform import](https://developer.hashicorp.com/terraform/language/v1.5.x/import) and [OpenTofu import 1.6](https://opentofu.org/docs/v1.6/language/import/): `import` blocks from Terraform 1.5 and in OpenTofu's earliest documentation.
- [Terraform lifecycle](https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle) and [OpenTofu resource behavior](https://opentofu.org/docs/language/resources/behavior/): `prevent_destroy` does not act once the resource block is removed.
- [Terraform dependency lock file](https://developer.hashicorp.com/terraform/language/files/dependency-lock) and [OpenTofu dependency lock file](https://opentofu.org/docs/language/files/dependency-lock/): the lock file records provider selections and not module versions.
- [Terraform module sources](https://developer.hashicorp.com/terraform/language/modules/sources) and [OpenTofu module sources](https://opentofu.org/docs/language/modules/sources/): a Git source with no `ref` uses the repository's default branch.
- [OpenTofu files and directories](https://opentofu.org/docs/language/files/): OpenTofu reads `.tofu` files.
- [HCP Terraform policy enforcement](https://developer.hashicorp.com/terraform/cloud-docs/policy-enforcement) and [Open Policy Agent: Terraform](https://www.openpolicyagent.org/docs/terraform): only that Sentinel and Open Policy Agent policies can be evaluated against a plan, which is why they are named as examples.

### Limits of the evidence

- The skill was not run against a model.
- `evals/terraform-changes/evals.json` holds 14 cases, 11 of them added with this version. None has been run.
- No engine was executed. The plan excerpts in the example and in the eval cases were written by hand to match the documented output format; they were not captured from a run.
- Version floors were read from documentation, not tested against the binaries.
- How a move or a removal is worded in OpenTofu's text plan was not checked; the skill relies on the documented JSON fields and summary counts there.
- The list of risks a plan cannot show comes from the book and from general practice. Apart from name conflicts with untracked objects, its items were not checked against engine documentation, and they are worded as things to check.
