# Source and contribution notes

Written for this repository and contributed under Apache-2.0 (`LICENSE.txt`) on 15 December 2026.

## Works that informed it

- *Mastering Terraform* by Mark Tinderholt (how environments are laid out as root modules, what a shared state costs, how a state store is protected, and operating models by owning team)

This work comes from the repository owner's reading library and is named as attribution. The skill's text is original wording for this repository. No sentence, table, figure or example from it is reproduced, none is bundled, and it is not presented as endorsing this skill.

The book does not cover state locking, engine-side encryption or OpenTofu. Everything the skill says on those points, and every version number, comes from the documentation below.

## Upstream documentation checked

All pages were read on 15 December 2026. The Terraform pages were the v1.17 documentation and the OpenTofu pages the current (1.13) documentation, plus the older versions named.

- [Terraform backend configuration](https://developer.hashicorp.com/terraform/language/backend) and [OpenTofu backend configuration](https://opentofu.org/docs/language/settings/backends/configuration/): `local` is the default backend, partial configuration supplied at `init`, values passed with `-backend-config` are written to `.terraform` and plan files, and the advice to back up state before changing backends.
- [terraform init](https://developer.hashicorp.com/terraform/cli/commands/init) and [tofu init](https://opentofu.org/docs/cli/commands/init/): `-migrate-state` copies existing state to a new backend.
- [Terraform state locking](https://developer.hashicorp.com/terraform/language/state/locking) and [OpenTofu state locking](https://opentofu.org/docs/language/state/locking/): locking is automatic where the backend supports it, not every backend does, and `force-unlock` is for a run's own lock.
- [Terraform S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3), the [Terraform 1.10](https://developer.hashicorp.com/terraform/language/v1.10.x/upgrade-guides) and [1.11](https://developer.hashicorp.com/terraform/language/v1.11.x/upgrade-guides) upgrade guides, the [OpenTofu S3 backend](https://opentofu.org/docs/language/settings/backends/s3/) and [What's new in OpenTofu 1.10](https://opentofu.org/docs/v1.10/intro/whats-new/): S3 locking is opt-in, `use_lockfile` and its versions, the state path of a non-default workspace, the recommendation of bucket versioning, and per-object access rules. The engines differ on DynamoDB locking: Terraform deprecates it from 1.11, and OpenTofu states it has no plan to.
- [Terraform workspaces](https://developer.hashicorp.com/terraform/language/state/workspaces), [Terraform CLI workspaces](https://developer.hashicorp.com/terraform/cli/workspaces), [OpenTofu workspaces](https://opentofu.org/docs/language/state/workspaces/) and [OpenTofu CLI workspaces](https://opentofu.org/docs/cli/workspaces/): workspaces of one working directory share a backend and are not an isolation mechanism where credentials and access controls must differ.
- [Terraform: manage sensitive data](https://developer.hashicorp.com/terraform/language/manage-sensitive-data) and [OpenTofu: sensitive data in state](https://opentofu.org/docs/language/state/sensitive-data/): state can hold sensitive values, local state is plain text, and encryption at rest depends on the backend.
- [OpenTofu state and plan encryption](https://opentofu.org/docs/language/state/encryption/) and [What's new in OpenTofu 1.7](https://opentofu.org/docs/v1.7/intro/whats-new/): engine-side encryption from 1.7 and its stated limits. The Terraform pages checked describe encryption by the backend only, so the skill presents this as an OpenTofu feature.
- [Terraform remote state data source](https://developer.hashicorp.com/terraform/language/state/remote-state-data) and [OpenTofu remote state data source](https://opentofu.org/docs/language/state/remote-state-data/): a reader needs access to the whole state snapshot, and the recommendation to publish shared values elsewhere.
- [Refactor Terraform state](https://developer.hashicorp.com/terraform/language/state/refactor): criteria for grouping resources, the `removed` and `import` route between states with its order of steps and its Terraform 1.7 requirement, and the description of `state mv` between state files as a legacy route.
- [Terraform removed block reference](https://developer.hashicorp.com/terraform/language/block/removed), [Remove a resource from state](https://developer.hashicorp.com/terraform/language/state/remove), [OpenTofu resource syntax](https://opentofu.org/docs/language/resources/syntax/) and its [1.9 version](https://opentofu.org/docs/v1.9/language/resources/syntax/): the `removed` block and how the two engines differ on its `lifecycle` block.
- [Terraform import block reference](https://developer.hashicorp.com/terraform/language/block/import), [Terraform import 1.5](https://developer.hashicorp.com/terraform/language/v1.5.x/import), [OpenTofu import](https://opentofu.org/docs/language/import/) and its [1.6 version](https://opentofu.org/docs/v1.6/language/import/): `import` blocks and their first documented versions.
- [terraform import](https://developer.hashicorp.com/terraform/cli/commands/import) and [tofu import](https://opentofu.org/docs/cli/commands/import/): the warning that a remote object must be bound to one resource address only.
- [Terraform refactoring 1.1](https://developer.hashicorp.com/terraform/language/v1.1.x/modules/develop/refactoring) and [OpenTofu refactoring 1.6](https://opentofu.org/docs/v1.6/language/modules/develop/refactoring/): `moved` blocks and their first documented versions.

Not verified, and worded accordingly in the skill: OpenTofu has no page that describes moving resources between two states with `removed` and `import` together, so the skill proposes a rehearsal for OpenTofu roots. Backends other than S3 were not checked in detail; the skill tells the agent to confirm each point on the page for the backend in use.

## Evidence

- The skill was not run against a model.
- `evals/terraform-state-layout-review/evals.json` holds 13 cases, two of them negative. None has been run.
- No engine was executed and no backend was contacted. The directory layouts, backend blocks and pipeline excerpts in the example and in the eval cases are invented.
- Version floors were read from documentation, not tested against the binaries.
- The migration steps were not rehearsed on a real state.

Bundled files: `LICENSE.txt`, `SKILL.md`, `SOURCE.md`, `references/layout-checks.md`, `references/split-migration.md`.
