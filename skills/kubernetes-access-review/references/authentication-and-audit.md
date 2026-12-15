# Authentication and audit

Checked on 15 December 2026 against the Kubernetes documentation, which then described v1.37. Managed clusters often hide these settings. When they are not supplied, list them as not assessed.

Kubernetes keeps no user or group objects. Each request carries a name and groups asserted by a certificate, a token or a proxy, and RBAC matches bindings against those strings. The review therefore asks two questions of every setting: who can obtain this identity, and can it be withdrawn.

## API-server settings to read

| Setting | What to check | Why |
| --- | --- | --- |
| `--anonymous-auth`, or `anonymous` in the authentication configuration file | Whether anonymous requests are accepted, and which bindings name `system:anonymous` or `system:unauthenticated` | Anonymous access is on by default unless the only authorization mode is `AlwaysAllow`. RBAC gives anonymous requests only what is bound to those two subjects. From v1.31 (stable in v1.34) the configuration file can limit anonymous access to listed paths |
| `--token-auth-file` | The user and groups on each line, and what they are bound to. Do not reproduce the token column | These tokens do not expire, and the file is read only when the API server starts |
| `--client-ca-file` | Who can obtain a certificate from that authority, and which names and organizations it will sign | The common name becomes the user and each organization a group. An issued certificate cannot be revoked and works until it expires. A certificate with the organization `system:masters` is unrestricted for its whole lifetime |
| `--oidc-*` flags, or `jwt` issuers in `--authentication-config` | The claim used as user name, the user-name and group prefixes, and how groups are filled | The default claim is `sub`. A claim that can change, such as an email address, breaks or misdirects bindings. Without a prefix flag, names from any claim other than `email` get the issuer URL and `#` in front. A group claim without a prefix can collide with built-in group names, so confirm the prefix in effect |
| `--authentication-config` | Each issuer's claim mappings and validation rules | Stable since v1.34, first available in v1.29. It cannot be combined with the `--oidc-*` flags |
| `--requestheader-*` | Which client certificates may act as the authenticating proxy (`--requestheader-client-ca-file`, `--requestheader-allowed-names`) | The API server takes user and groups from headers set by that client. Whoever holds an accepted certificate can assert any identity. With no allowed names, any certificate from that authority is accepted |
| `--authorization-mode`, or `--authorization-config` | The modes and their order | Modes are consulted in order, and the first one to allow or deny decides. `AlwaysAllow` anywhere in the list allows every request the others have no opinion on, which with RBAC means every request, because RBAC never denies |

## Service-account tokens

- A Secret of type `kubernetes.io/service-account-token` holds a token that does not expire. Report each one with the account it belongs to and that account's rights. The documented alternative is a time-limited token from the TokenRequest API, which is what pods receive through a projected volume.
- Since v1.24 the control plane no longer creates such Secrets on its own. From v1.29 it marks auto-generated ones invalid after a period without use (one year by default) and later removes them. The label `kubernetes.io/legacy-token-last-used` on the Secret shows the last use.
- A token issued through TokenRequest cannot be invalidated on its own. Removing the pod it is bound to ends it.
- A pod that never calls the API can set `automountServiceAccountToken: false`. A token mounted without need is readable by anyone who can run a command in the pod.
- For a service account used from outside the cluster, ask how the token reaches the caller, how long it lives and who else holds it. Rank the answer by the account's rights.

## People and automation

- A named person should sign in through a method that can be withdrawn and that carries current group membership. A client certificate fails both tests, so treat certificates issued to people, and the administrator identity created when the cluster was installed, as emergency identities that are kept sealed and whose use is logged.
- Temporary administrator rights are cleanest as time-limited membership of a bound group. Check that the token lifetime is shorter than the approved window.
- A pipeline is an API client like any other. Findings: a pipeline that runs on a person's account, a long-lived token kept in a repository or a variable, and one identity shared by several pipelines.
- A proxy that impersonates users holds `impersonate`. Rank it as an administrator unless `resourceNames` limits it. Ask whether it discards impersonation headers sent by its own callers or checks them with the API server, and whether the original caller appears in the audit log.

## Audit policy and backends

- Without `--audit-policy-file` the API server records no audit events.
- Rules are evaluated in order and the first match sets the level: `None`, `Metadata`, `Request` or `RequestResponse`. A broad rule placed early at `None` hides everything it matches from the rules below it.
- The log backend needs `--audit-log-path`. Rotation is set by `--audit-log-maxage` (days), `--audit-log-maxbackup` (files) and `--audit-log-maxsize` (megabytes). Ask whether the files leave the control-plane host before rotation removes them. The webhook backend is set by `--audit-webhook-config-file`.

## Reading an audit sample

Each line is one event at one stage of a request. Read these fields:

| Field | Use |
| --- | --- |
| `user.username`, `user.groups` | The authenticated identity. Match it to binding subjects, prefix included |
| `impersonatedUser` | Present when the request was made as someone else. `user` is then the impersonator |
| `verb`, `objectRef` | The action and its target: resource, subresource, namespace, name, API group |
| `responseStatus.code` | The outcome of the request |
| `annotations["authorization.k8s.io/decision"]` | `allow` or `forbid` |
| `annotations["authorization.k8s.io/reason"]` | The authorizer's explanation, when present |
| `sourceIPs`, `userAgent` | Where the request came from. The user agent is set by the client and proves nothing |

What a sample can support:

- a risky grant is in use, by which identity and against which objects;
- requests arrive as `system:anonymous`, or from a member of `system:masters`;
- impersonation is in use, by whom and as whom;
- a subject is being denied, which gives the verb and resource of a missing rule;
- on v1.36 and later, `authenticationMetadata.impersonationConstraint` shows that constrained impersonation authorized the request.

What it cannot support: that a grant is unused, when the sample is short or the policy does not record the request. State the time span and the policy level beside every statement drawn from the sample.
