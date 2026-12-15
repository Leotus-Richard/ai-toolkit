# Source and contribution notes

Written for this repository and contributed under Apache-2.0 (`LICENSE.txt`) on 15 December 2026.

## Works that informed it

- *Kubernetes - An Enterprise Guide, Third Edition* by Marc Boorshtein, Scott Surovich (which grants to examine first, group-based bindings, service-account tokens, privileged access for people and pipelines, reading an audit policy and its log)
- *The Kubernetes Bible* by Gineesh Madapparambath, Russ McKendrick (API access controls and audit logging as review items)

These works come from the repository owner's reading library and are named as attribution. The skill's text is original wording for this repository. No sentence, table, figure or example from them is reproduced, none is bundled, and they are not presented as endorsing this skill.

The ranking by blast radius, the report fields and the rule that every command reads only are this repository's own.

## Upstream documentation checked

Every statement about Kubernetes API behaviour was checked on 15 December 2026 against the pages below, which then described Kubernetes v1.37. Where a work above and the documentation differed, the skill follows the documentation.

- [Using RBAC Authorization](https://kubernetes.io/docs/reference/access-authn-authz/rbac/): additive rules, binding scope, immutable `roleRef`, subresource syntax, limits of `resourceNames`, wildcards, aggregated ClusterRoles, the `escalate` and `bind` checks, the built-in `cluster-admin`, `admin`, `edit` and `view` roles, default bindings, service-account subject names.
- [Role Based Access Control Good Practices](https://kubernetes.io/docs/concepts/security/rbac-good-practices/): the escalation risks of Secret reads, workload creation, PersistentVolume creation, `nodes/proxy`, `escalate`, `bind`, `impersonate`, certificate signing requests, token requests, admission webhook configurations and namespace changes; `system:masters`; `automountServiceAccountToken`.
- [Authorization](https://kubernetes.io/docs/reference/access-authn-authz/authorization/): request verbs, the equivalence of `get`, `list` and `watch` for returned data, authorization modes and their order, `AlwaysAllow`, `system:masters`, escalation through workloads, `kubectl auth can-i` with `--as`.
- [Authenticating](https://kubernetes.io/docs/reference/access-authn-authz/authentication/): anonymous requests and their configuration, static token files, X.509 client certificates and the absence of revocation, OIDC flags and prefixes, the authentication configuration file, request-header proxies, service-account identities and groups, the SelfSubjectReview API.
- [User Impersonation](https://kubernetes.io/docs/reference/access-authn-authz/user-impersonation/): impersonation headers and the matching `kubectl` flags, the resources and API groups of the `impersonate` verb, scoping, constrained impersonation (beta from v1.36) and its audit field.
- [Managing Service Accounts](https://kubernetes.io/docs/reference/access-authn-authz/service-accounts-admin/): bound tokens, long-lived token Secrets, clean-up of legacy tokens.
- [Certificates and Certificate Signing Requests](https://kubernetes.io/docs/reference/access-authn-authz/certificate-signing-requests/): the permissions needed to approve a request for a signer.
- [Auditing](https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/): policy levels, first-match rule order, the effect of omitting the policy file, log and webhook backend flags.
- [kube-apiserver Audit Configuration (v1)](https://kubernetes.io/docs/reference/config-api/apiserver-audit.v1/): audit event field names.
- [Audit Annotations](https://kubernetes.io/docs/reference/labels-annotations-taints/audit-annotations/): the authorization decision and reason annotations.
- [kubectl auth can-i](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_auth/kubectl_auth_can-i/) and [kubectl auth whoami](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_auth/kubectl_auth_whoami/): command forms and flags.
- [SelfSubjectRulesReview](https://kubernetes.io/docs/reference/kubernetes-api/authorization-resources/self-subject-rules-review-v1/): that a listing of allowed actions may be incomplete.
- [Security Checklist](https://kubernetes.io/docs/concepts/security/security-checklist/): `system:masters` as an emergency mechanism only.

## Evidence

The skill was not run against a model. `evals/kubernetes-access-review/evals.json` holds 15 cases that have not been run. The example manifests were not applied to a cluster and the commands were not executed; their forms were checked against the `kubectl` reference pages above. The guidance under "People and automation" in `references/authentication-and-audit.md` is review practice drawn from the works above, not Kubernetes API behaviour.

Bundled files: `LICENSE.txt`, `SKILL.md`, `SOURCE.md`, `references/escalation-paths.md`, `references/authentication-and-audit.md`.
