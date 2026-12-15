---
name: kubernetes-access-review
description: "Review Kubernetes RBAC roles, bindings, service accounts and API-server authentication settings for privilege-escalation paths. Returns findings ranked by blast radius, each with the smallest fix and a read-only check. Use before granting access or when auditing who can do what in a cluster."
metadata:
  version: "1.0.0"
  author: "Leotus-Richard"
  tags: [workflow]
---

# Kubernetes access review

## Prerequisites

- **Inputs.** Role, ClusterRole, RoleBinding, ClusterRoleBinding and ServiceAccount objects, as manifests or as an export from the cluster, with their namespaces. Optional: the API server's authentication and authorization settings (flags or configuration files), pod templates that name a service account, and an audit-log sample with the audit policy that produced it.
- **Tools.** None are required. The review works from supplied files. With cluster access, use `kubectl` and an identity that may read RBAC objects. A check with `--as` also needs the right to impersonate, which is a privileged grant. When the reviewer does not hold it, read the objects and say the finding was not checked against the API server.
- **Limits.** This skill reads and reports. It leaves roles, bindings, service accounts and tokens as they are. Every command it gives uses `get`, `describe`, `auth can-i` or `auth whoami`. A fix is a proposal for the owner to apply. Refer to sensitive objects by name and field, and keep their values out of the report.

## Instructions

1. **Set the scope and list what is missing.** Record the objects received by kind and namespace, and the Kubernetes version when known. State what was not supplied: cluster-scoped bindings, other namespaces, the built-in roles as the cluster holds them, authentication settings, admission policy, an audit sample. Manifests show intended state and only the cluster shows what is bound now, so mark each finding `from manifests`, `read from cluster` or `seen in audit sample`.
2. **Resolve each binding to what it grants.** For each binding record the subject (kind, name, namespace), the role it references and the scope. A ClusterRoleBinding grants across the cluster. A RoleBinding grants only in its own namespace, also when it references a ClusterRole. Expand the role into API group, resource or subresource, verb and resource names. A subresource such as `pods/log` or `pods/exec` is granted only where it is written out. An aggregated ClusterRole takes its rules from every ClusterRole that carries a matching label, so collect those too. RBAC has no deny rule: a subject holds the union of everything granted to it and to its groups. Note the wide subjects: `system:authenticated`, `system:unauthenticated`, `system:serviceaccounts`, `system:serviceaccounts:<namespace>`, the `default` service account and `system:masters`.
3. **Look for escalation paths.** Compare each grant with [escalation paths](references/escalation-paths.md). Check at least these:
   - a wildcard in verbs, resources or API groups, and any binding to `cluster-admin`;
   - `get`, `list` or `watch` on Secrets. Each of the three returns the Secret's contents;
   - the right to create or change Pods or workload controllers in a namespace that also holds a more privileged service account, or Secrets the subject may not read;
   - `escalate` or `bind` on roles or cluster roles;
   - `impersonate` on users, groups or service accounts;
   - `create` on `serviceaccounts/token`, approval of certificate signing requests, any verb on `nodes/proxy`, creation of PersistentVolumes, write access to admission webhook configurations, `patch` on Namespaces.

   A path often needs two grants. Name both, and show that one subject holds both or reaches the second through the first.
4. **Review authentication and authorization settings when supplied.** Use [authentication and audit](references/authentication-and-audit.md): anonymous access, static token files, client certificates issued to people, how user names and groups are derived from an identity provider, the order of authorization modes, and service-account tokens stored in Secrets.
5. **Read the audit sample when supplied.** It shows use, not absence. Report which identities exercised a risky grant, requests made through impersonation, denied requests, and requests from `system:anonymous`. State the time span covered and the level the audit policy records. A short sample, or a policy rule at level `None`, hides activity.
6. **Rank by blast radius.** Use this order, and within a level put the wider subject first (a group before one account):
   1. cluster-wide control open to a broad group: `system:authenticated`, `system:unauthenticated`, all service accounts, or a group every user holds;
   2. cluster-wide control reachable by a named subject, held directly or through an escalation path;
   3. rights beyond the subject's own namespace that stop short of full control, such as Secrets in several namespaces. Move the finding to level 2 when one of those Secrets holds a credential with cluster-wide control;
   4. full control of one namespace, or exposure of its Secrets;
   5. hygiene: bindings to individual users, grants to a `default` service account, long-lived tokens with narrow rights, gaps in audit.
7. **Report.** Give one entry per finding:

   | Field | Content |
   | --- | --- |
   | Rank | Level from step 6 and position within it |
   | Subject | Kind, name and namespace |
   | Binding | Kind, name, namespace and the role it references |
   | Grant | Verbs, resources, API group and scope |
   | Escalation path | The steps from the grant to the wider right, naming each object involved |
   | Evidence | `from manifests`, `read from cluster` or `seen in audit sample` |
   | Smallest fix | The narrowest change that closes the path and keeps the stated need. When the need is unknown, the question to ask the owner |
   | Verification | A read-only command, with the answer expected before and after the fix |

   Close with two lists: what was reviewed with no finding, and what was not assessed and why. The bindings a cluster creates for itself, such as API discovery for `system:authenticated`, are not findings unless someone widened them.

   Verification commands take these forms:

   ```sh
   kubectl auth can-i create pods -n team-payments --as=system:serviceaccount:team-payments:ci-runner
   kubectl auth can-i list secrets --all-namespaces --as=review-probe --as-group=payments-developers
   kubectl auth can-i --list -n team-payments --as=system:serviceaccount:team-payments:ci-runner
   kubectl describe clusterrole release-admin
   kubectl get clusterrolebinding release-admin -o yaml
   ```

   `--as-group` works only together with `--as`, so pass a placeholder user that holds no grants. A user checked without its groups looks weaker than it is: add every group the identity provider would assert. `auth can-i` reports the authorization decision only. Admission policy may still reject the request.

## Examples

Input: three objects and the question "can our developers do anything beyond their namespace?"

```yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: workload-editor
  namespace: team-payments
rules:
- apiGroups: ["apps"]
  resources: ["deployments"]
  verbs: ["get", "list", "create", "update", "patch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: developers-workload-editor
  namespace: team-payments
subjects:
- kind: Group
  name: payments-developers
  apiGroup: rbac.authorization.k8s.io
roleRef:
  kind: Role
  name: workload-editor
  apiGroup: rbac.authorization.k8s.io
---
apiVersion: rbac.authorization.k8s.io/v1
kind: ClusterRoleBinding
metadata:
  name: release-bot-admin
subjects:
- kind: ServiceAccount
  name: release-bot
  namespace: team-payments
roleRef:
  kind: ClusterRole
  name: cluster-admin
  apiGroup: rbac.authorization.k8s.io
```

Expected result, in short:

- **Level 2, first finding.** Subject: group `payments-developers`. Binding: RoleBinding `developers-workload-editor` in `team-payments`, to Role `workload-editor`. Grant: create and change Deployments in `team-payments`. Path: a member sets `serviceAccountName: release-bot` in a Deployment's pod template; the pod receives that account's token; ClusterRoleBinding `release-bot-admin` gives the account `cluster-admin` across the cluster. Evidence: from manifests. Smallest fix: move `release-bot` to a namespace where developers hold no workload rights, and replace its `cluster-admin` binding with a role that lists what the release needs. Verification: `kubectl auth can-i '*' '*' --all-namespaces --as=system:serviceaccount:team-payments:release-bot` answers `yes` now and `no` after the fix; `kubectl auth can-i create deployments.apps -n team-payments --as=review-probe --as-group=payments-developers` stays `yes`.
- **Level 2, second finding.** Service account `release-bot` holds `cluster-admin` through ClusterRoleBinding `release-bot-admin`. It ranks below the first finding because one account is a narrower subject than a group. Ask what the release needs before proposing the replacement role.
- **Not assessed:** other namespaces, authentication settings, admission policy that could restrict which service account a pod may use, and whether these manifests match the cluster.

## Troubleshooting

| Symptom | Cause | Solution |
| --- | --- | --- |
| A check with `--as` fails with an impersonation error | The reviewer's identity may not impersonate | Do not ask for that right. Read the roles and bindings with `get` or `describe` and mark the finding as not checked against the API server |
| `auth can-i` answers `no`, but a supplied manifest grants the right | The manifest is not applied, the binding sits in another namespace, the subject's name differs (for example an identity-provider prefix), or its groups were not passed | Compare the manifest with `kubectl get ... -o yaml`, add `--as-group`, and confirm the name with `kubectl auth whoami` run by that subject |
| `auth can-i` answers `yes`, and no supplied binding explains it | The right comes through a group, an aggregated role, a binding that was not supplied, or an authorizer other than RBAC | Run `auth can-i --list`, ask for the cluster-scoped bindings and the authorization modes, and report the right as allowed with its source not identified |
| An aggregated ClusterRole has no rules in the manifest | The control plane fills its rules from labelled ClusterRoles | Collect every ClusterRole that carries the aggregation label and review their rules |
| User names in bindings do not match those in the audit sample | The API server adds a prefix to names from an identity provider, or uses a different claim | Ask for the user-name claim and prefix settings, then compare again |
| Only workload manifests were supplied | No RBAC objects are in scope | Say that access cannot be assessed from this input and list the objects needed |

## Left to a person

Some writing and some judgments belong to a person.

- Do not write a changelog or a comment on a pull request. They are written for people to understand the work, so refuse and leave them to the person.
- Emails and Teams chat messages are drafts only. Prepare the text and let the person send it.
- A work item can be written, but do not set or change its size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high). A person sets those.
- Wiki documentation and comments in code are fine.

This does not otherwise change the output this skill defines.
