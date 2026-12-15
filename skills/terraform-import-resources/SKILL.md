---
name: terraform-import-resources
description: "Bring existing cloud resources under Terraform or OpenTofu management with import blocks reviewed in a plan, stopping at a plan that shows only imports. Use for hand-made resources or ones left outside state. It proposes apply and state commands and never runs them."
metadata:
  version: "1.0.0"
  author: "Leotus-Richard"
  tags: [workflow]
---

# Terraform import resources

## Prerequisites

The resources to bring in, each with its resource type and the identifier its provider expects for an import. The root module that will manage them, with its engine (Terraform or OpenTofu), pinned version, backend and workspace. For a live plan, the root's CLI (`terraform` or `tofu`) and authorized read access to the backend and the platform. Without them, write the declarations, review a supplied plan if there is one, and say that no plan was observed.

Import blocks need Terraform 1.5 or OpenTofu 1.6. Check the pinned version before writing anything.

## Instructions

1. **Confirm scope and destination.** List each resource, the root it will live in and the address it will have there. Check that none is already managed, at another address or in another state: an object must be bound to one address only. Which state a group of resources belongs in is a layout question for `terraform-state-layout-review`. For a large or critical hand-built environment, raise the alternative of building a managed replacement and cutting over, and let the owner choose; see [import procedure](references/import-procedure.md).
2. **Write the import declarations.** Add one `import` block per object, with `to` set to the address and `id` set to the identifier as a string. For many objects of one type, put `for_each` on the block, over a map from the resource's own keys to identifiers (Terraform 1.7, OpenTofu 1.7). Take the form of each identifier from the provider's documentation for that resource type. Do not guess one from a display name.
3. **Write the resource configuration.** Write the resource block by hand when most of its arguments are known. Otherwise generate a starting point with `plan -generate-config-out=<new file>`, which both engines mark experimental, and clean it up using the reference. Generating writes a file in the working directory and changes no state.
4. **Plan and read the plan.** Run `plan` where authorized, or read the supplied plan. The target is a summary of the form `Plan: N to import, 0 to add, 0 to change, 0 to destroy`, where N is the number of objects and each one is listed as an import. Anything to add, change, replace or destroy means the work is not finished.
5. **Close each difference.** For every attribute the plan wants to change, decide with the owner which value is intended. If it is the live value, bring the configuration in line and plan again. If it is the configured value, that is a change to the resource: take it out of this work and raise it afterwards as a change of its own, reviewed with `terraform-changes`. A planned replacement of an imported object always stops the work.
6. **Hand over.** Return the declarations and configuration as a patch, the plan summary, where each identifier came from, the engine and version, and any difference that could not be closed, with its reason. Then propose the remaining steps for a person or an authorized pipeline: review and apply the plan (the apply performs the import), plan again and expect no changes, and remove the `import` blocks in a later change or keep them as a record.

This skill never runs a command that changes state or infrastructure: not `apply`, not the `import` command, not `state mv` and not `state rm`. Where one of them is the right next step, it is written out as a proposal. The work ends at a plan that shows only imports, or at a report of why that plan could not be reached.

## Examples

Input: two buckets made by hand, `team-payments-exports` and `team-payments-archive`, to be managed by the root `storage/` (Terraform 1.9).

Declarations and configuration:

```hcl
locals {
  adopted_buckets = {
    exports = "team-payments-exports"
    archive = "team-payments-archive"
  }
}

import {
  for_each = local.adopted_buckets
  to       = aws_s3_bucket.adopted[each.key]
  id       = each.value
}

resource "aws_s3_bucket" "adopted" {
  for_each = local.adopted_buckets
  bucket   = each.value
}
```

Expected result: the plan lists both buckets as imports and ends `Plan: 2 to import, 0 to add, 0 to change, 0 to destroy.` The hand-over proposes that the pipeline applies that plan and that a second plan then shows no changes.

If the plan instead ends `Plan: 2 to import, 0 to add, 2 to change, 0 to destroy.` because the live buckets carry tags the configuration lacks, the work is not finished. Add the tags to the configuration and plan again, or report that the owner wants them removed, which becomes a separate change after the import.

## Troubleshooting

| Symptom | Cause | Solution |
| --- | --- | --- |
| The plan imports and also changes the object | The configuration differs from the live object, often in arguments left at their defaults | Compare each changed attribute with the live value. Align the configuration, or move an intended change into a later change. Plan again. |
| The plan imports and then replaces the object | The configuration gives a different value for an attribute that cannot change in place | Stop. Set the attribute to its live value and plan again. Never hand over a plan that replaces what it imports. |
| The plan fails because the `to` address has no configuration | An `import` block with no matching resource block | Write the resource block, or generate one into a new file and review it. |
| The plan fails because the object cannot be found | The identifier has the wrong form, or the provider configuration points at another account, region or subscription | Take the identifier's form from the provider's documentation. Set `provider` on the `import` block when an aliased configuration owns the object. |
| Generation fails with conflicting arguments | The provider returned two attributes that cannot both be set, a documented limit of generation | Remove one of them in the generated file and plan again. |
| Generation is wanted for an `import` block that uses `for_each`, on OpenTofu | OpenTofu documents that generation is not possible with `for_each` on `import` blocks | Write the resource block by hand, or generate from individual `import` blocks and add `for_each` afterwards. |
| The pinned engine is older than the floor for `import` blocks | Terraform below 1.5 or OpenTofu below 1.6 | Propose the engine upgrade as its own change, or write out the `import` commands for a person to run. Do not run them. |
| The object is already in state somewhere | It is managed at another address or by another root | Do not import it a second time. A new address in the same state is a `moved` block; a move to another state is a layout question. |

## Left to a person

Some writing and some judgments belong to a person.

- Do not write a changelog or a comment on a pull request. They are written for people to understand the work, so refuse and leave them to the person.
- Emails and Teams chat messages are drafts only. Prepare the text and let the person send it.
- A work item can be written, but do not set or change its size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high). A person sets those.
- Wiki documentation and comments in code are fine.

This does not otherwise change the output this skill defines.
