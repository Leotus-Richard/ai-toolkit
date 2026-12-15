# Source and contribution notes

Written for this repository and contributed under Apache-2.0 (`LICENSE.txt`) on 15 December 2026.

## Works that informed it

- *Mastering Terraform* by Mark Tinderholt (the choice between importing by hand, generating configuration and rebuilding; keeping the address apart from the platform identifier; cleaning up generated configuration; importing as a repair after a failed apply)

This work comes from the repository owner's reading library and is named as attribution. The skill's text is original wording for this repository. No sentence, table, figure or example from it is reproduced, none is bundled, and it is not presented as endorsing this skill.

On two points the skill follows the current documentation of both engines and not the book: whether `count` can be set on an `import` block, and whether the engine can generate configuration during an import. The book does not cover OpenTofu, so everything said about it comes from the documentation below.

## Upstream documentation checked

All pages were read on 15 December 2026. The Terraform pages were the v1.17 documentation and the OpenTofu pages the current (1.13) documentation, plus the older versions named.

- [Terraform import block reference](https://developer.hashicorp.com/terraform/language/block/import): the block's arguments (`to`, `id`, `identity`, `for_each`, `provider`; no `count`), and that `id` is a string known during planning.
- [Terraform: import resources overview](https://developer.hashicorp.com/terraform/language/import) and [Import a single resource](https://developer.hashicorp.com/terraform/language/import/single-resource): the workflow, importing into `count` and `for_each` instances and into modules, the `provider` argument, and that a block is idempotent and may be removed or kept after the apply.
- [Terraform import, v1.5](https://developer.hashicorp.com/terraform/language/v1.5.x/import) and [v1.7](https://developer.hashicorp.com/terraform/language/v1.7.x/import): `import` blocks from Terraform 1.5, and `for_each` on them first documented in 1.7.
- [Terraform: generating configuration](https://developer.hashicorp.com/terraform/language/import/generating-configuration) and [terraform plan](https://developer.hashicorp.com/terraform/cli/commands/plan): `-generate-config-out` from 1.5 and marked experimental, the path must be new, the wording of an import in the plan and its summary line, and the conflicting-arguments limit.
- [OpenTofu import](https://opentofu.org/docs/language/import/), its [1.6 version](https://opentofu.org/docs/v1.6/language/import/) and [What's new in OpenTofu 1.7](https://opentofu.org/docs/v1.7/intro/whats-new/): `import` blocks in the earliest OpenTofu documentation, `for_each` on them from 1.7, the `id` and `identity` arguments, that a block becomes inert after the import, and that generation is not possible with `for_each`.
- [OpenTofu: generating configuration](https://opentofu.org/docs/language/import/generating-configuration/) and [tofu plan](https://opentofu.org/docs/cli/commands/plan/): generation from OpenTofu 1.6 and marked experimental, the same plan wording and summary line, and the same conflicting-arguments limit.
- [terraform import](https://developer.hashicorp.com/terraform/cli/commands/import) and [tofu import](https://opentofu.org/docs/cli/commands/import/): the command's form, and the warning that an object must be bound to one resource address only.
- [Terraform JSON output format](https://developer.hashicorp.com/terraform/internals/json-format) and [OpenTofu JSON output format](https://opentofu.org/docs/internals/json-format/): the `importing` field of a change.
- [Terraform moved block reference](https://developer.hashicorp.com/terraform/language/block/moved) and [OpenTofu refactoring](https://opentofu.org/docs/language/modules/develop/refactoring/): a `moved` block for an object imported at the wrong address.
- [Terraform lifecycle](https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle) and [OpenTofu resource behavior](https://opentofu.org/docs/language/resources/behavior/): `ignore_changes`.

Where the engines differ, the skill says so: OpenTofu documents that generation is not possible with `for_each` on `import` blocks and Terraform's pages do not mention that limit; Terraform states that `id` must be known during planning.

Not verified, and worded accordingly: the form of any particular provider's import identifier (the skill sends the agent to the provider's documentation), the exact error text either engine prints for a missing resource block or an identifier that is not found, and the version in which each engine introduced the `identity` argument.

## Evidence

- The skill was not run against a model.
- `evals/terraform-import-resources/evals.json` holds 13 cases, two of them negative. None has been run.
- No engine was executed. The configuration in the example was not planned or applied, and the plan excerpts in the example and in the eval cases were written by hand to match the documented output format.
- Version floors were read from documentation, not tested against the binaries.

Bundled files: `LICENSE.txt`, `SKILL.md`, `SOURCE.md`, `references/import-procedure.md`.
