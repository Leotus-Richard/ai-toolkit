# Import procedure

Depth for the skill's steps: version floors, choosing a route, identifiers, cleaning generated configuration, reading the plan, and the cases that arrive as break-fix. Statements about engine behaviour were checked against the HashiCorp and OpenTofu documentation listed in `SOURCE.md`.

## Version floors and engine differences

| | Terraform | OpenTofu |
| --- | --- | --- |
| `import` block | 1.5 and later | Present in the 1.6 documentation, the earliest OpenTofu set |
| `for_each` on an `import` block | 1.7 and later | 1.7 and later |
| `count` on an `import` block | Not an argument of the block | Not an argument of the block |
| Generated configuration (`plan -generate-config-out=PATH`) | From 1.5, marked experimental | From 1.6, marked experimental. Not possible for blocks that use `for_each` |
| After the apply | The block can be removed or kept as a record | The same. The block is inert once the address is tracked |

On both engines the `id` is a string in whatever form the provider expects, and on Terraform it must be known during planning. The current documentation of both engines also describes an `identity` argument as an alternative to `id` for resource types that support it. Use it only when the pinned engine version and the provider's page for the resource both document it.

To import into a resource that uses `count`, write one block per instance with the index in `to`. OpenTofu's documentation also shows `for_each` on the block with the key converted to a number.

## Choosing a route

Raise the choice before writing anything. It belongs to the owner of the environment.

| Route | Fits | Cost |
| --- | --- | --- |
| Declarations and configuration written by hand | A handful of resources whose settings are understood | Slow per resource, and it forces a look at every setting |
| Declarations with generated configuration | Many resources, or one with a long schema nobody wants to transcribe | The generated file needs the clean-up below before it is fit to merge |
| A managed replacement built beside the old environment, then a cut-over | A hand-built environment whose history is unknown, where clean configuration matters more than keeping the same objects | A migration project with its own risk to production. It is outside this skill, which only names the option |

Third-party tools that export a whole account into configuration and state also exist. Treat their output like generated configuration, and check what they write to state before anyone runs them: a tool that writes state directly performs the import outside a plan.

## Identifiers

- Keep two things apart: the **address** is the resource's name in configuration (`aws_s3_bucket.adopted["exports"]`), and the **identifier** is what the platform or provider calls the object.
- The identifier's form depends on the provider and on the resource type: a short platform-assigned ID, a name, a full resource path, or several fields joined together. The provider's documentation for each resource type states it. A name shown in a console is often not it.
- The import runs through a provider configuration. If the object lives in another region, account, subscription or project than the default configuration, set `provider` on the `import` block.
- One object, one address. Both engines warn that importing the same object at two addresses leads to unwanted behaviour. Search the root's state listing and the other roots' configuration before importing something that may already be managed.

## Cleaning generated configuration

Both engines describe generated configuration as a best guess to start from, and the output path must be a file that does not exist yet. Before it is merged:

- **Resolve conflicts.** Generation can emit two arguments that cannot be set together. Both engines document this limit. Keep the one that matches intent.
- **Replace literals with references.** Identifiers of other resources arrive as copied strings. Where the other resource is in the same root, refer to it; where the value varies by environment, make it a variable.
- **Handle values the platform does not return.** Some values, such as passwords and keys, are not read back from the platform, so the plan cannot compare them. Decide with the owner whether the value is supplied from a secret store or left out of management with a stated `ignore_changes` entry. Never write the secret as a literal.
- **Drop noise.** Remove explicit dependencies that a reference already expresses, and arguments that only restate a default, when the plan stays import-only without them.
- **Leave restructuring for later.** Moving the new blocks into modules changes their addresses and needs `moved` blocks. Do it as a separate change after the import has been applied.

After every edit, plan again. The plan is the test.

## Reading the plan

- In the text plan each object appears with a line saying it will be imported, and the summary counts imports separately from adds, changes and destroys. Import-only means every other count is zero.
- In the JSON plan an imported object carries `change.importing`. Check that its `actions` hold no create, update or delete, and that no other resource has one.
- An import that also changes the object is two things at once. Separate them: the import first, with configuration that matches what exists, then the intended change, reviewed on its own.
- A data source read is not a change. Do not count it.
- If the plan cannot be made import-only, report each remaining difference with the attribute, both values and the reason. Do not describe the result as ready.

## Break-fix cases

- **An object left behind by a failed or timed-out apply.** The platform has the object and state does not. The owner chooses between removing the object and applying again, or importing it. If importing, the resource block already exists, so only the `import` block is new, and the plan should show one import and nothing else for that address.
- **An object created outside the engine,** by a person or by automation, that now belongs under management. The ordinary procedure applies.
- **An object imported at the wrong address** and already applied. Within one state, propose a `moved` block from the wrong address to the right one. Into another state, it is a `removed` block in this root and an `import` block in the other, which is a migration between states.
- **The `import` command.** It writes to state when it runs, with no plan to review first, and it takes one address and one identifier at a time. Both engines keep it. Propose it, for a person to run, only when the pinned engine is older than the floor for `import` blocks. This skill does not run it.
