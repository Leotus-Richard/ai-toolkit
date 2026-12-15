# Split and migration

Depth for step 6 of the skill: where to draw a boundary, and how to describe a migration that destroys nothing. Everything here is written as a proposal. The review does not run any of it.

## Where to draw a boundary

Propose a boundary only when it resolves a finding, and name that finding. Useful lines to cut along:

| Line | Split when | Leave together when |
| --- | --- | --- |
| Environment | Production shares a state object, or write access to one, with any other environment | The environments are short-lived copies with no production among them |
| Access and ownership | Different teams apply to one state, or one team can change what another owns | One team owns and applies everything in the state |
| Rate of change | Rarely changed foundations (network, identity) share a state with resources that change daily | The parts always change in the same reviews |
| Data-holding against replaceable | Databases and stores share a state with compute that is often rebuilt | The state is small and plans are quick |
| Region | An outage in one region must not block planning or applying in another | Regions are always changed together and that risk is accepted |

Plan duration is a symptom, not a boundary. A slow plan says a state holds too much; the lines above say where to cut it.

Every boundary has a cost: another state to protect and operate, another pipeline, and a reference from one state to the other in place of a direct one. Say so in the proposal. Do not propose a state per resource.

## Migration without destroying anything

Moving a resource between two states means it leaves one and enters the other. Both engines have a declaration for each half, reviewed in a plan before anything happens.

| Half | Declaration | Floor |
| --- | --- | --- |
| Leave the source state, keep the object | `removed` block with `lifecycle { destroy = false }` | Terraform 1.7, OpenTofu 1.7 |
| Enter the destination state | `import` block beside the resource block | Terraform 1.5, OpenTofu 1.6 |
| Rename inside one state | `moved` block | Terraform 1.1, OpenTofu 1.6 |

Write `lifecycle { destroy = false }` explicitly on both engines. Terraform requires the `lifecycle` block. OpenTofu's 1.7 to 1.9 documentation shows a bare `removed` block that keeps the object, and from 1.10 it recommends the explicit form and warns when the `lifecycle` block is missing. A `removed` block names a resource or a module without instance keys.

HashiCorp's documentation gives this pair of blocks as its recommended way to move resources between states. OpenTofu documents both blocks, but a page that describes the combined procedure was not found in its documentation, so for an OpenTofu root propose a rehearsal on a non-production state first.

### Steps to hand over

Each step names what a person or an authorized pipeline does and what its plan must show.

1. **Prepare.** Agree a window with no other applies to either root. Take a backup of the source state, stored as carefully as the state itself. Record, for every resource that will move, the identifier its provider needs for an import.
2. **Ready the destination.** The destination root exists with its own backend location, locking and access rules, and those have been reviewed under step 4 of the skill.
3. **Leave the source.** Replace each resource block with a `removed` block. The source plan must show those objects leaving management, nothing destroyed, and no other action. Then the plan is applied.
4. **Enter the destination.** Add the resource blocks and an `import` block for each. The destination plan must show only imports: nothing to add, change or destroy. Then the plan is applied.
5. **Verify.** Plan both roots again; each must show no changes. Update every root that referred to the moved resources and plan those too.
6. **Tidy.** The `removed` and `import` blocks can be deleted in a later change or kept as a record. Both engines allow either.

Between steps 3 and 4 the resources are managed by neither root. Keep that window short. Do not reverse the order to close it: importing first would bind one object to two states at once, and both engines warn that an object must be bound to one address only.

If a plan in step 3 shows anything to destroy, or a plan in step 4 shows anything other than imports, stop there. The step is not ready.

### When the engine is older than the blocks

The older route moves entries with `state mv` between downloaded copies of the two states and pushes them back. HashiCorp's documentation calls it a legacy route with some risk of corrupting remote state. Propose upgrading the engine first, as its own change. Offer the older route only when an upgrade is not possible, with the backup and the verification plans from the steps above.

## Moving a whole state to another location

Changing where a state is stored, without splitting it, is a backend change. Both engines copy the existing state to the new backend during `init -migrate-state`, and both recommend backing the state up first. This is still a step that changes state: propose it with the backup, the command and the plan that must follow (no changes), and leave it to a person.

## What a finished proposal contains

- The inventory before and after: one row per state.
- For each boundary, the finding it resolves and its cost.
- For each resource that moves: source address, destination address, import identifier or where to find it.
- The ordered steps, each with the plan it must show.
- What could not be observed, and what would confirm it.
