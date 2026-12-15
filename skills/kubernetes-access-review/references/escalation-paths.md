# Escalation paths

Checked on 15 December 2026 against the Kubernetes documentation, which then described v1.37. Lines that depend on a version say so. Confirm them for the cluster under review.

## Reading a rule

- **Scope.** A Role, and a ClusterRole referenced by a RoleBinding, apply inside one namespace. A ClusterRole referenced by a ClusterRoleBinding applies in every namespace and to cluster-scoped resources. `cluster-admin` referenced by a RoleBinding gives full control of that namespace, the namespace object included.
- **Additive only.** There is no deny rule, so "everything except X" cannot be written. The choice is to list what is allowed, or to add an admission policy for the exception.
- **`resourceNames`.** It limits a rule to named objects. It cannot limit `create` or `deletecollection` on a top-level resource. A `list` or `watch` limited by name matches only a request that selects that name through a `metadata.name` field selector. An empty list means every object.
- **Subresources.** `pods/log`, `pods/exec`, `serviceaccounts/token` and the like are separate entries. A rule on `pods` does not include them. `resourceNames` works on subresources, also for `create`.
- **Escalation prevention.** The API refuses a role that carries a right its author does not hold at the same scope, and a binding to a role whose rights its author does not hold. `escalate` lifts the first check and `bind` lifts the second. Write access to roles and bindings without those verbs passes on only what the subject already has.
- **`roleRef` is fixed.** A binding cannot be pointed at another role. A fix that changes the role is a new binding that replaces the old one, so check every subject of the old binding against the new role.

## Grants to look for

| Grant | Where it leads | Smallest fix |
| --- | --- | --- |
| `*` in `verbs`, `resources` or `apiGroups` | Every matching resource, subresource and verb, including types an extension adds later | List the resources and verbs in use |
| Binding to `cluster-admin` | Through a ClusterRoleBinding: every resource in every namespace. Through a RoleBinding: everything in that namespace | A role that lists the need, bound per namespace where cluster scope is not required |
| Membership of the group `system:masters` | The API server skips authorization for this group, RBAC and webhook alike. Removing bindings does not take the access away | Keep it for a sealed emergency identity. Give administrators `cluster-admin` through a binding to a group that can be withdrawn |
| `get`, `list` or `watch` on `secrets` | All three return Secret data. A Secret may hold a service-account token or another key, so the reader can act as its owner | Remove the rule, or keep `get` with `resourceNames` for the Secrets needed |
| `create`, `update` or `patch` on `pods`, or on a controller with a pod template (Deployment, StatefulSet, DaemonSet, Job, CronJob, ReplicaSet) | A pod may mount any Secret, ConfigMap or volume claim in its namespace and may run as any service account there. The subject gains the API rights of the most privileged service account in that namespace. Where no pod-security control applies, a privileged pod also reaches the node | Keep privileged service accounts and their Secrets in a namespace of their own, narrow the account's binding, and enforce the Baseline or Restricted pod security standard |
| `escalate` on `roles` or `clusterroles`, with write access to them | A role containing rights the subject does not hold, at the scope of the roles it may write: one namespace for a Role, the cluster for a ClusterRole | Remove `escalate` |
| `bind` on `roles` or `clusterroles`, with write access to bindings | A binding to a role whose rights the subject does not hold, `cluster-admin` included, at the scope of the bindings it may write | Limit `bind` with `resourceNames` to the roles that may be handed out, and allow RoleBindings only |
| `impersonate` on `users`, `groups` or `serviceaccounts` (core group), or on `userextras` and `uids` (`authentication.k8s.io`) | Requests are authorized as the impersonated identity. Without `resourceNames` that is any identity, including the group `system:masters`. For users and groups the grant cannot be confined to a namespace. For service accounts it is namespaced, but the impersonated account may hold rights elsewhere | `resourceNames` for the identities needed, in separate rules for users and for groups, because one rule over both lets a listed name be used as either |
| `create` on `serviceaccounts/token` | A fresh token for any service account the rule covers, then requests as that account | `resourceNames` for the accounts needed, or remove |
| `create` on `certificatesigningrequests`, with `update` on `certificatesigningrequests/approval` and `approve` on the signer `kubernetes.io/kube-apiserver-client` | A client certificate under any name, a system component's included. The API server does not check revocation, so the certificate works until it expires | Keep requesting and approving with different subjects |
| Any verb on `nodes/proxy`, `get` included | The kubelet API of those nodes: commands in every pod on them, outside audit logging and admission control | Remove unless the subject is a cluster component, and ask what the tool reads |
| `create` on `persistentvolumes` | A `hostPath` volume gives a pod the node's filesystem | Leave volume creation to the storage provisioner. Users request storage through claims |
| Write access to `validatingwebhookconfigurations` or `mutatingwebhookconfigurations` | A webhook receives every object admitted to the cluster, and a mutating one can change it | Restrict to the controller that owns the webhook |
| `patch` or `update` on `namespaces` | New labels on a namespace can relax Pod Security admission or match a broader network policy selector | Remove, and label namespaces through the platform's own provisioning |
| A rule on `pods/exec` | Commands inside running containers, with the files mounted there, the service-account token included | `resourceNames` for the pods needed, or remove |

Constrained impersonation is beta and on by default from v1.36. It adds the verbs `impersonate:user-info`, `impersonate:serviceaccount`, `impersonate:arbitrary-node` and `impersonate:associated-node`, each paired with `impersonate-on:<mode>:<verb>`, all in the `authentication.k8s.io` API group. Rules that use the older `impersonate` verb keep working. Search for both forms and state the cluster version.

## Built-in roles

- `admin` in a namespace: read and write on most resources there, including roles and bindings, within escalation prevention. It cannot write resource quotas or the namespace object.
- `edit`: no access to roles or bindings, but it reads Secrets and runs pods as any service account in the namespace, so it reaches the rights of every service account there.
- `view`: read-only. It leaves out Secrets, roles and bindings.
- A ClusterRole labelled `rbac.authorization.k8s.io/aggregate-to-admin`, `aggregate-to-edit` or `aggregate-to-view` with the value `"true"` adds its rules to that built-in role for every subject bound to it. A labelled role that reads Secrets widens `view` everywhere `view` is bound. Rank it by the subjects bound to the built-in role, not by the labelled role's own bindings.

## Subjects

- `system:authenticated`: every request that authenticates, whatever the method.
- `system:unauthenticated`: anonymous requests. While anonymous access is on, anyone who can reach the API server is in this group.
- `system:serviceaccounts`: every service account in the cluster. `system:serviceaccounts:<namespace>`: every service account in that namespace. A service account authenticates with these two groups and its own name, `system:serviceaccount:<namespace>:<name>`.
- The `default` service account of a namespace is used by every pod there that names none.
- Outside `kube-system`, service accounts start with no rights beyond API discovery.
- Cluster defaults: `system:basic-user` and `system:discovery` are bound to `system:authenticated`, `system:public-info-viewer` to both groups above, and `cluster-admin` to `system:masters`. These objects carry the label `kubernetes.io/bootstrapping=rbac-defaults`. Report them only when they were widened.

## Choosing the smallest fix

1. Narrow the scope before the verbs: replace a ClusterRoleBinding with RoleBindings to the same ClusterRole in the namespaces that need it.
2. Replace wildcards with the resources and verbs in use. When the need is not known, ask the owner. A denied request in an audit sample gives the verb and the `objectRef` of the rule that is missing.
3. Add `resourceNames` where the rule concerns a few known objects, within the limits above.
4. Move a privileged service account out of a namespace where other subjects create workloads.
5. Prefer a group from the identity provider to a list of individual users. Listing what one person can do otherwise means reading every binding, and a user name that carries an issuer prefix changes when the issuer URL changes.

## Verification commands

All of these read. None changes the cluster.

```sh
# One action, as a service account
kubectl auth can-i list secrets -n team-payments --as=system:serviceaccount:team-payments:ci-runner

# One action, as a member of a group
kubectl auth can-i create rolebindings.rbac.authorization.k8s.io -n team-payments --as=review-probe --as-group=payments-developers

# A subresource
kubectl auth can-i get pods --subresource=log -n team-payments --as=system:serviceaccount:team-payments:ci-runner

# Everything, everywhere
kubectl auth can-i '*' '*' --all-namespaces --as=system:serviceaccount:team-payments:ci-runner

# The actions allowed in one namespace
kubectl auth can-i --list -n team-payments --as=system:serviceaccount:team-payments:ci-runner

# The objects themselves
kubectl get rolebindings -n team-payments -o yaml
kubectl describe clusterrole pod-log-reader

# The identity the API server sees for the current login
kubectl auth whoami
```

- `--as` and `--as-group` use impersonation. The reviewer needs that right, and the API server evaluates exactly the user and groups passed.
- `--list` can be incomplete, depending on the authorization modes in use. Confirm a single action with a direct `can-i`.
- `auth can-i` works with any authorization mode and does not cover admission control.
- `auth whoami` relies on the SelfSubjectReview API, stable since v1.28.
