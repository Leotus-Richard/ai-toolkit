# Layout checks

Depth for steps 3 to 5 of the skill. Statements about engine and backend behaviour were checked against the HashiCorp and OpenTofu documentation listed in `SOURCE.md`. Backends differ, so confirm each point on the page for the backend in use and for the root's pinned engine version.

## Finding the state object

A state object is identified by the backend's location settings together with the selected workspace. Two roots, or two pipeline runs of one root, share a state exactly when both resolve to the same object.

- **Location in code.** The `backend` block holds the bucket, container or path and usually a key.
- **Location at init.** With a partial configuration the block is empty or incomplete, and the rest comes from `-backend-config` arguments or a backend configuration file. The pipeline is then the evidence.
- **Workspace.** A non-default workspace changes the object in a backend-specific way. The S3 backend, for example, documents `<workspace_key_prefix>/<workspace>/<key>`, with `env:` as the default prefix. If no step selects a workspace, the run uses `default`.

## Environment patterns

| Pattern | What separates environments | What to check |
| --- | --- | --- |
| A root folder per environment | Separate code, backend settings and versions | Differences nobody intended: engine, provider and module versions, and resources present in one folder only. Ask which differences are deliberate |
| One root, a variable file per environment | A backend key supplied at `init`, or a workspace selected before `plan` | That the pipeline sets the key or workspace for every run, that the variable file and the state selection cannot be mismatched, and that a run with nothing selected fails instead of writing to `default` |
| One root that declares several environments | Nothing: every environment is in one state | This is a shared state. Report it under step 2 |

Both engines document CLI workspaces as a way to keep several instances of one configuration in one backend, and both say they are not a suitable isolation mechanism when deployments need different credentials and access controls, because every workspace of a working directory uses the same backend. A layout that relies on workspaces to keep developers away from production state is a finding unless the backend adds its own per-object access rules, and those rules are then the thing to review.

A mixed layout with no stated rule (some environments as folders, others as workspaces) is a finding in itself: nobody can say where a new environment should go.

## Backend protection

| Check | Finding when | Notes |
| --- | --- | --- |
| Who can read the state store | People or workloads that have no need to apply can read it | Both engines document that state can hold sensitive data and give the initial password of a database as an example. Read access to state is read access to that data |
| Who can write | Anyone outside the applying pipeline or team can write, or development identities can write production state | Review the store's own access policy, per object where the backend allows it. If the policy is not available, say so |
| Local backend | A long-lived environment keeps state on a laptop, a runner's disk or in the repository | `local` is the default backend, and local state is a plain-text file |
| Locking | The backend does not support it, it is not switched on, or a pipeline passes `-lock=false` | Both engines lock automatically when the backend supports it, and not every backend does. See S3 below |
| Lock release in scripts | A pipeline or runbook calls `force-unlock` routinely | Both engines document it for releasing your own lock after automatic unlocking failed. Used on someone else's lock it allows two writers |
| Recovery | An overwritten or lost state object cannot be restored | Look for object versioning on the store; the S3 backend pages of both engines recommend it. Ask whether a restore has ever been tried |
| Encryption at rest | State is stored unencrypted, or nobody knows who holds the key | See encryption below |
| Placement | Administrators of the workload can read or change the state that describes it | Keeping the state store in a separate account, subscription or project from the workload is the usual separation. Record where it is and who administers that place |
| Secrets in backend settings | Access keys are hard-coded in the block or passed with `-backend-config` | Both engines document that such values are written to the `.terraform` directory and into plan files |
| Manual state edits | A script or runbook edits a state file, or runs `state push`, `state mv` or `state rm` as routine | Record the step and what it was working around. The declarative blocks in the split and migration reference usually replace it |

### S3 locking

Locking is opt-in on the S3 backend in both engines, so a block with no locking argument has no lock.

| | Terraform | OpenTofu |
| --- | --- | --- |
| Native lock file (`use_lockfile = true`) | Introduced in 1.10 as experimental, generally available from 1.11 | From 1.10 |
| DynamoDB table (`dynamodb_table`) | Deprecated from 1.11 in favour of the lock file | Supported, with no deprecation planned |

Both document running the two mechanisms together while migrating from one to the other. The lock file is an extra object stored beside the state object, so access rules written per object must cover it; Terraform's S3 backend page lists the permissions.

### Encryption

- **By the backend.** Both engines leave encryption at rest to the store when a remote backend is used, and the options depend on the backend (the S3 backend's `encrypt` and key arguments, for example).
- **By the engine.** OpenTofu, from 1.7, can also encrypt state and plan files itself, configured in an `encryption` block. Its documentation is explicit about the limits: the state cannot be read without the key, encryption does not protect against loss of the state or against the person who runs the engine, and an existing unencrypted state needs a documented migration. The Terraform pages checked describe encryption by the backend only.

Record which of the two is in use and who can use the key. Do not recommend engine-side encryption for a Terraform root.

## Cross-state references

| Mechanism | What the reader needs | Finding when |
| --- | --- | --- |
| Remote state data source (`terraform_remote_state`) | Read access to the whole state snapshot of the source, although only root outputs are exposed | The source state holds sensitive values, or the reader is a less trusted team or environment |
| Provider data source | Read access to the platform object | Rarely; the lookup must select the right object, so check the filter |
| Published value (a parameter store, a DNS record, a configuration object) | Read access to that value only | The value is published by hand and can go stale |
| Identifier copied into a variable file | Nothing | Always: nothing updates it when the source changes |

Both engines recommend publishing values to a separate location, where possible, in place of reading another configuration's state, so that shared values and state snapshots can have different access controls.

Draw the references as a graph of states. An edge from A to B means A reads B. A cycle means neither root can be planned from nothing, and usually marks a resource that sits on the wrong side of a boundary.
