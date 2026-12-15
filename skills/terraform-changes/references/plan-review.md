# Plan review

Depth for steps 3 and 4 of the skill: assigning a cause, reading a move, handling a version bump, naming who applies, the policy gate, and what a plan cannot show.

Statements about engine behaviour were checked against the HashiCorp and OpenTofu documentation listed in `SOURCE.md`. Features have version floors, so compare them with the root's pinned engine version before relying on one.

## Engine and version

Terraform and OpenTofu are separate engines with their own version numbers. Record which one the root uses and read its plan with that engine's documentation. A file ending `.tofu` is read by OpenTofu; the pipeline's CLI and the version pin settle the rest.

| Feature | Terraform | OpenTofu |
| --- | --- | --- |
| `moved` block | 1.1 and later | Present in the 1.6 documentation, the earliest OpenTofu set |
| `import` block | 1.5 and later | Present in the 1.6 documentation |
| `removed` block | 1.7 and later. The `lifecycle` block is required, and `destroy = false` keeps the object | 1.7 and later. The 1.7 to 1.9 documentation shows a bare block that keeps the object. From 1.10 it recommends `lifecycle { destroy = false }` and warns when the `lifecycle` block is missing |
| Narrowing a plan | `-target` | `-target`, and `-exclude` from 1.9 |
| JSON plan from `show -json <planfile>` | `action_reason`, `previous_address`, `resource_drift`, `change.replace_paths`, `change.importing` | The same fields, a longer documented list of reasons and a `forget` action |

Both engines describe `action_reason` values as display hints whose set can change. Treat a value you do not recognise as no stated reason.

## Assigning a cause

Give each resource action one of four causes and cite the evidence. When none fits, write "unexplained" and ask; do not pick the nearest one.

| Cause | How it shows | Evidence to cite |
| --- | --- | --- |
| The edit under review | The resource, or a value it reads, changes in the diff | The file and line of the diff |
| Drift | The diff does not touch the resource, yet the plan updates a setting back to its configured value, or creates an object that state still lists and the platform no longer has | The attribute with both values. In the JSON plan, the entry under `resource_drift` |
| Forced replacement | A replace action (`-/+` in the text plan) with an attribute marked `# forces replacement` | That attribute. In JSON, `replace_paths` and the reason `replace_because_cannot_update` |
| Cascade | The only changed inputs come from another resource's action in the same plan, often shown as known after apply | The chain back to the first action, and that action's own cause |

Notes on the table:

- **Drift is reported apart from the requested change.** Ask whether the live value should be adopted into configuration or whether the plan should put the configured value back. A change that reverts someone's manual fix without saying so is the failure this rule prevents.
- **A replace has other documented reasons** besides an attribute that cannot change in place: the object was marked tainted (`replace_because_tainted`), or the plan was made with `-replace` (`replace_by_request`). Name whichever applies.
- **A replace is two actions on one object.** For anything that holds data, say what the new object starts with and what happens to the old one's contents. The plan shows the replacement; it does not show what is lost.
- **Follow a replacement outwards.** List every resource whose action exists only because it refers to the replaced one.
- **A destroy needs its reason too.** The plan output annotates a destroy whose resource block is gone ("not in configuration"; in JSON `delete_because_no_resource_config`). Other documented reasons are a removed module call (`delete_because_no_module`) and an instance key that `count` or `for_each` no longer produces (`delete_because_count_index`, `delete_because_each_key`). A destroy the diff did not intend is usually an address that moved without a `moved` block.
- **`prevent_destroy` does not cover a removed block.** Both engines document that the guard must be present in configuration to act, so deleting the resource block deletes the guard with it.
- **Reads are not changes.** A data source read deferred to apply is not an infrastructure action; leave it out of the action count and mention it only if a value the review depends on stays unknown.

A provider, module or engine upgrade can also produce actions on resources nobody edited. Those belong to the version bump, which is reported as its own change (below), not to drift.

## Moves

A change that only gives an object a new address should destroy nothing.

- In Terraform's text plan a pure move shows the resource as moved from its previous address to its new one, and the summary counts nothing to add or destroy for it. A move combined with an edit shows as an update that notes the previous address. On both engines the JSON plan carries `previous_address` for a moved resource, and the summary counts are the test either way.
- One `moved` block is needed per address that changed: a renamed resource, a resource moved into or out of a module, a renamed module call, or an instance whose `count` index or `for_each` key changed.
- Prefer the `moved` block to a state command. The block is reviewed with the change and appears in the plan; `state mv` rewrites state outside review, and both engines' documentation warns that a plan made between the code change and the command can destroy the object.
- For a module other people consume, both engines advise keeping historical `moved` blocks, because removing one makes a caller on the old address plan a destroy.
- A `moved` block renames within one state. Taking an object out of this root's state without destroying it is a `removed` block (table above), and placing it in another root's state is an `import` block there. That is a migration between states, not a change to one root.

## Version bumps

Three things carry a version: the engine constraint (`required_version`, in the root and in every module it calls), each provider constraint together with the provider selections in `.terraform.lock.hcl`, and each module (`version` for a registry module, `?ref=` for a Git source).

- Report a bump as its own change even when it arrives inside a feature diff. Ask for it to be planned alone, so that every action in that plan is attributable to the bump.
- The lock file records provider selections only. Both engines document that module versions are not remembered there, so a module pinned to a branch, or a Git source with no `ref` (which uses the default branch), can change between two plans of the same commit. Flag it.
- When planning a provider upgrade, do not disable refresh. Both engines document that `-refresh=false` can give an incomplete or incorrect plan, and Terraform's documentation advises against it, and against its `-minimal-refresh` option, during provider upgrades.
- If the plan after a provider bump changes attributes nobody edited, one resolution is to set those attributes in configuration to their live values until the bump's plan is empty. Whether to keep the live value is the owner's decision. Feature edits follow in a separate change.
- When a provider bump and a module bump arrive together, a plan is weak evidence for the pair. Ask for a trial apply in a non-production environment.

## Who applies

The same plan carries different risk depending on what happens after review. Record:

- **The applier:** a person at a terminal, a pipeline job, or a controller that reconciles the root from the repository on a schedule or on each commit.
- **What is applied:** the saved plan file that was reviewed, or a fresh plan made at apply time. Both engines document that applying a saved plan file runs it without a further prompt, and that a plan made for review can differ from the final one because the target system may change in between. State the revision and time of the plan that was read.
- **What stands between plan and apply:** a person's sign-off, a protected environment, or nothing. Where merging the change leads straight to apply, say plainly that this review is the last check.
- **The workspace and inputs:** confirm the selected workspace and the variable file belong to the same environment.

If the applier cannot be determined from the repository, say so and ask. Do not assume a person will look at the plan again.

## Policy gate

Some repositories check each plan against written policy before apply: a policy set evaluated on the plan's JSON form, or a scanner step in the pipeline. Open Policy Agent and Sentinel are examples of policy engines used this way; the repository's own pipeline definition says what actually runs.

- Find out whether such a check exists by reading the pipeline definition and the repository's policy folder. If none exists, say "no policy check found" and move on. Do not introduce one as part of a change.
- If one exists, its result is part of the evidence. Run it only where that is an authorized, read-only step; otherwise read the pipeline's result for the same plan.
- A failing result, or a check that did not run on this plan, means the plan is not ready. Report the rule that failed as the tool names it.
- Changing a policy, or the step that runs it, to make a plan pass is a separate change for the policy's owner.

## What the plan cannot show

A plan compares configuration with state and with what the provider can read. List these under their own heading in the summary, each marked as checked, not checked or not applicable:

- **Permissions of the applier.** The identity that planned needed to read; the identity that applies needs to write, and may be a different one.
- **Conflicts with objects outside state.** A new resource whose name must be unique in its scope can collide with an object made by hand or by another root. A plan can propose the create all the same; both engines' documentation notes that such a create may fail when the name or identifier is already taken.
- **Quotas, limits and service enablement** in the target account, subscription or project.
- **Network reach.** Whether the runner can reach a service endpoint that the change makes private.
- **Ordering without a reference.** Two resources that depend on each other in the platform, with no reference between them in configuration, may be applied in the wrong order.
- **Timeouts and partial applies.** If an apply fails or times out midway, an object may exist on the platform without being recorded, and the next plan would try to create it again.
- **Values known only after apply,** and anything derived from them.
- **Change after the plan.** The plan is a snapshot of one moment and one revision.

Narrowing a plan with `-target` (or OpenTofu's `-exclude`) does not belong in routine use. Both engines document these options for exceptional circumstances and warn that routine use can lead to undetected drift. If a root is too large to review whole, that is a question about how its state is split.
