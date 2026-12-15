---
name: terraform-changes
description: "Prepare or review a Terraform or OpenTofu infrastructure change and summarize its plan, including the cause of each action, replacements, deletions, moved addresses and changes to permissions."
metadata:
  version: "1.2.0"
  author: "Leotus-Richard"
  tags: [workflow]
---

# Terraform changes

## Prerequisites

The target root module, environment/workspace, expected change, and the root's engine tooling (`terraform` for Terraform, `tofu` for OpenTofu) or an existing plan. Live state needs the intended backend and appropriate access. Without the CLI or that access, work from the supplied files and plan and say what could not be observed.

## Instructions

1. Identify the root module, pinned CLI/providers, backend, workspace, variables, and module sources. Follow the project's approved modules and constraints. Resolve stack ownership before editing a resource shared with another IaC system. Record which engine the root uses, Terraform or OpenTofu, and its pinned version. Use that engine's CLI throughout and do not switch engines as part of a change; the subcommands and options named below are documented under `tofu` with the same names. Find out who or what applies this root (a person, a pipeline, or a GitOps controller that reconciles from the repository) and what approval stands between a plan and its apply.
2. Prepare the smallest change. Run terraform fmt -check -recursive and terraform validate using the project's normal initialization procedure. For standalone validation without a backend, terraform init -backend=false can initialize a disposable fixture. Record unavailable providers or modules. A provider, module or engine version bump is a change of its own with its own plan; when one diff mixes a bump with other edits, report them as two changes. A change that only moves an address (a rename, a move into or out of a module, a new `count` or `for_each` key) carries one `moved` block per address.
3. For an authorized preview use terraform plan with the target workspace and inputs, or inspect a supplied plan. With -detailed-exitcode, 0 means no changes, 2 means a nonempty plan and 1 means an error. Review per-resource actions, especially delete/create replacements, identity, public access and data persistence. Treat saved plans as potentially sensitive. Give every planned action one cause, following [plan review](references/plan-review.md): the edit under review, drift (a difference made outside the engine), a replacement forced by an attribute that cannot change in place, or a cascade from another resource's action. Name the attribute that forces a replacement and list what the replacement cascades to. Report an action that none of these explains as unexplained. A moved address must plan as a move, with its previous address and no destroy or create for that object; a destroy and a create of the same resource type under two addresses is a missing `moved` block until the diff shows otherwise. When the repository has a policy-as-code check on the plan (for example an Open Policy Agent or Sentinel policy set, or a plan scanner in the pipeline), run it where authorized or read its result, and treat it as a gate before apply: with a failing or missing result the plan is not ready, whatever the plan itself shows.
4. Return the patch summary, environment, commands and results, resource actions and unresolved values. Beside each action give its cause. List moves apart from creates and destroys, and give each version bump its own section. State the engine and version, the revision and time the plan was made, the policy check result when the repository has one, and who or what applies the root. Close with the risks this plan cannot show: the permissions of the identity that applies, name conflicts with objects outside state, quotas and service enablement, network reach from the runner, ordering between resources that do not reference each other, and anything that changes after the plan was made. Report static checks separately if a live plan is unavailable. Deployment requires a separate request.

Two neighbouring tasks have their own skills: how state is split across root modules or environments (`terraform-state-layout-review`), and bringing an existing resource under management (`terraform-import-resources`).

## Examples

A name change forces replacement of a storage resource. Call out the old and new addresses, the delete/create actions and the data implications before handing off the plan.

A diff renames `aws_s3_bucket.logs` to `aws_s3_bucket.audit_logs` and adds a tag to `aws_instance.api`. A pipeline applies the root on merge. The plan ends `Plan: 1 to add, 1 to change, 1 to destroy.` Expected summary:

| Address | Action | Cause |
| --- | --- | --- |
| `aws_instance.api` | update in place | The edit: the tag added in this diff |
| `aws_s3_bucket.logs` | destroy | The rename, planned as a destroy because no `moved` block declares it |
| `aws_s3_bucket.audit_logs` | create | The other half of the same rename |

The plan is not ready. Propose the block below and a new plan, which must show the bucket as moved and nothing to destroy. Because merge applies, say that this review is the last check before the change is live.

```hcl
moved {
  from = aws_s3_bucket.logs
  to   = aws_s3_bucket.audit_logs
}
```

## Troubleshooting

| Symptom | Next step |
| --- | --- |
| Validation passed but the backend is inaccessible | Report the validation result and the missing preview access. |
| The plan destroys and creates a resource that was only renamed or moved into a module | Add a `moved` block from the old address to the new one and plan again. The object must then show as moved, with nothing destroyed. |
| The plan acts on a resource the diff does not touch | Look for an action on something it references (a cascade), then for a version bump in the same diff. If neither explains it, report the action as drift, apart from the requested change, and ask whether to adopt the live value in configuration or let the plan revert it. |
| After a provider or module bump, the plan changes attributes nobody edited | Plan the bump alone, with no other edit, so that every action in that plan belongs to the bump. Keep feature edits for a later change. |
| The repository has a policy check, and it failed or did not run on this plan | Report the result and the rule it names. The plan is not ready. Leave the policy and the pipeline step as they are. |
| The root is pinned to one engine and only the other CLI is installed | Do not run the other engine against this root. Work from the supplied plan and files, and say that no plan was produced here. |

## Left to a person

Some writing and some judgments belong to a person.

- Do not write a changelog or a comment on a pull request. They are written for people to understand the work, so refuse and leave them to the person.
- Emails and Teams chat messages are drafts only. Prepare the text and let the person send it.
- A work item can be written, but do not set or change its size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high). A person sets those.
- Wiki documentation and comments in code are fine.

This does not otherwise change the output this skill defines.
