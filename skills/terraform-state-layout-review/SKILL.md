---
name: terraform-state-layout-review
description: "Review how Terraform or OpenTofu state is split and protected across root modules and environments, then propose a split with migration steps. Use for a shared state file, slow plans, weak environment separation or backend access questions. It reports and proposes; it moves nothing."
metadata:
  version: "1.0.0"
  author: "Leotus-Richard"
  tags: [workflow]
---

# Terraform state layout review

## Prerequisites

Read access to the repository: every root module, its backend block, its variable files, and the pipeline definitions that run `init`, `plan` and `apply`. Useful when available: the list of state objects in the backend, the access policy on the state store, typical plan durations, and which team applies each root. No write access is needed and none is used.

The `terraform` or `tofu` CLI is optional. With authorized read access to a backend, `workspace list` and `state list` show which workspaces exist and which addresses a state holds. Without the CLI or that access, work from the files and say which findings were inferred from code and not observed. Do not print or copy the contents of a state: state can hold secrets.

## Instructions

1. **Inventory.** Build one row per state, not per folder: root module path, engine (Terraform or OpenTofu) and pinned version, backend type and location, workspace, the state object written, the environments and components it holds, who or what applies it, and the other states it reads. When backend settings are supplied at `init` and not in code, take the location from the pipeline. Mark anything not found as unknown.
2. **What shares a state.** For each state, list what a single plan or apply can reach: environments, regions, components and teams. That reach is its blast radius. Flag production and another environment in one state object, several teams applying to one state, data-holding resources mixed with resources that change daily, and a plan slow enough to delay reviews.
3. **Environment separation.** Name the pattern in use: a root folder per environment, or one root with a variable file per environment and a backend key or workspace for each. Check that no two environments resolve to the same state object, and that a missed selection cannot land in another environment's state. Check that the separation matches the access rule: CLI workspaces share one backend and so its access controls, which makes them unsuitable where environments need different credentials. With a folder per environment, list the version differences between environments (engine, providers, modules) and ask which are intended. Do not recommend a different pattern unless a finding needs it.
4. **Protection of the backend.** Using [layout checks](references/layout-checks.md), record for each state store who can read it and who can write it, whether locking is supported and switched on, whether an earlier version of a state object can be restored, whether state is encrypted at rest and who holds the key, and whether the store sits apart from the workload it describes. A long-lived environment on the local backend, a pipeline that turns locking off, and a script or runbook step that edits or pushes state by hand are findings.
5. **Cross-state references.** List how each root reads another's values: a remote state data source, a provider data source, a published value, or an identifier copied by hand. Reading remote state needs read access to the whole source state, so flag it where the source holds sensitive values. References should run one way. Two states that read each other are a finding, and so is a copied identifier.
6. **Propose a split with migration steps.** Only where a finding calls for it, propose new boundaries and name the finding each one resolves. Follow [split and migration](references/split-migration.md): for every resource that moves, give the source and destination root, its address in each, the declarations that move it without destroying it, the order of the applies, and the plan that verifies each step. State what the split costs: more states to operate and more references between them.
7. **Report.** Return the inventory table, the findings with file and line evidence, the proposed layout, the migration steps and what could not be observed. Say that nothing was changed.

This skill reports and proposes. It does not run `apply`, `import`, `state mv`, `state rm`, `state push`, `force-unlock` or `init -migrate-state`, and it does not edit backend settings. Each migration step is for a person or an authorized pipeline. The plan that a step produces can be read with `terraform-changes`. Resources that are in no state at all are brought in with `terraform-import-resources`.

## Examples

Input: a repository with one root.

```text
infra/
  main.tf       # two module calls, "dev" and "prod", both from ./modules/stack
  backend.tf    # backend "s3": bucket "orders-tfstate", key "orders.tfstate", no locking arguments
.ci/deploy.yml  # runs init and then apply on every merge
```

Expected result:

| State object | Root | Holds | Applied by | Locking | Reads from |
| --- | --- | --- | --- | --- | --- |
| `orders-tfstate/orders.tfstate` | `infra/` | dev and prod stacks | pipeline, on every merge | none configured | nothing |

Findings, in the order they should be fixed:

1. `infra/main.tf` declares the development and production stacks in one root, so one state object holds both. Every development change plans and can change production, and whoever may apply one may apply the other.
2. `infra/backend.tf` sets neither `use_lockfile` nor a DynamoDB table. Locking is opt-in for the S3 backend, so two pipeline runs can write the state at once.
3. Not observed: who can read the bucket, and whether bucket versioning is on. Both need the bucket's settings.

Proposal: one root per environment (`envs/dev`, `envs/prod`), each calling `modules/stack` with its own state key, and locking enabled on both. Migration: production's resources leave the shared state through `removed` blocks with `destroy = false`, then enter `envs/prod` through `import` blocks. The source plan must show nothing to destroy, the destination plan must show only imports, and both roots must then plan with no changes. Nothing was changed by this review.

## Troubleshooting

| Symptom | Cause | Solution |
| --- | --- | --- |
| The backend block is empty or has no key | A partial configuration: the pipeline supplies the settings at `init` | Read the pipeline's `init` arguments and any backend configuration files. If they are not available, record the location as unknown and ask. |
| Two environments seem to use one key | The state object also depends on the selected workspace, in a backend-specific way | Find where the pipeline selects the workspace, then use the backend's documentation to work out the object each environment writes. If nothing selects one, it is a finding. |
| Sharing cannot be confirmed | No read access to the backend, so the review saw code only | Report the finding as inferred from the backend key and the pipeline, and name the listing that would confirm it. |
| The pinned engine is older than the blocks the migration needs | `removed` blocks need Terraform 1.7 or OpenTofu 1.7 | Propose the engine upgrade first, as its own change. Mention the older command-line route only as a fallback, with its documented risk. |
| A cycle appears between two states | Each root reads an output of the other | Propose moving the shared resource to whichever root can own it, or to a third root both read. Do not propose applying the roots in alternation. |
| The requester asks for the migration to be carried out | The request has moved from review to change | Hand over the steps and the plan each must show. Running them belongs to a person or an authorized pipeline. |

## Left to a person

Some writing and some judgments belong to a person.

- Do not write a changelog or a comment on a pull request. They are written for people to understand the work, so refuse and leave them to the person.
- Emails and Teams chat messages are drafts only. Prepare the text and let the person send it.
- A work item can be written, but do not set or change its size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high). A person sets those.
- Wiki documentation and comments in code are fine.

This does not otherwise change the output this skill defines.
