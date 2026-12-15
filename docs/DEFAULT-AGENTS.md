# Use the default agents

Choose the role by the result you want. Each profile packages its named skills, their required dependencies, scripts, references and notices. Profiles use the model selected in the host. A host supplies any repository access, connectors, tools and permissions the task needs.

| Ask for | Agent | Example request |
| --- | --- | --- |
| A service reliability decision | `sre` | “Checkout errors rose after a rollout. Who is affected, how fast are we spending the error budget, and what observation would establish recovery?” |
| A project plan or cross-team delivery decision | `tpm` | “Use the wiki, tracker and release records to brief leadership on the migration. Which milestone is verified, which KPI is at risk, and who owns the next decision?” |
| A first-week brief | `rapid-onboarding` | “Using the billing repo, team chat and the accessible meeting recording, explain who owns retries and suggest a first task to shadow. Cite the decisions.” |
| A project guide and standards register | `deep-learning` | “Trace the duplicate-payment goal through a PR, code and tests. Which rules are enforced, which have exceptions, and which are suggestions?” |
| Findings on a proposed change | `deep-review` | “Review this diff and follow affected callers outside the changed files. Give a triggering case for each finding.” |
| Fixes for review findings | `recursive-review` | “Resolve each substantive finding, including low-severity defects. Skip nits and informational notes. Re-review the complete revised diff and show the verification.” |
| A Terraform or Bicep change and preview, a Terraform state layout review or an import plan | `iac` | “Prepare the staging change. Explain Terraform replacements and Bicep what-if permission changes for the stacks that own them.” |
| A specification | `spec-architect` | “Turn these confirmed decisions into requirements and observable acceptance criteria. Preserve the 48-hour limit and manual-replay exception.” |
| Evidence that a change is ready | `verification` | “Check the required jobs for the current PR revision. Is the green integration result from this head?” |
| A CI diagnosis | `ci-triage` | “Diagnose this failed or queued GitHub Actions, GitLab CI/CD or Azure Pipelines job. Return its JSON report.” |
| Evidence of a skill’s effect | `skill-evaluator` | “Compare this skill against a baseline using matched positive, near-miss and held-out cases. Report misses and paired outcomes.” |

For an outage, start with `sre`. It can follow the investigation from the first alert to a recovery decision. A CI failure on its own goes to `ci-triage`. When a service needs a change, the on-call owner receives the proposed mitigation and recovery check. A separate authorized workflow executes it. For the underlying practices, see [Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/) and [Incident response](https://sre.google/workbook/incident-response/).

For a design that changes availability or disaster recovery, start with `spec-architect`. Give `sre` the candidate designs, revision, critical user journeys, approved targets and available drill or telemetry evidence. SRE compares options and returns gaps. The architect turns them into design decisions and acceptance criteria, and the service owner uses the same measures after rollout. A single-role host can carry the SRE assessment between invocations or have the architect apply the shared procedure directly. [Reliability design review](../skills/reliability-design-review/SKILL.md)

For a first-week brief, `rapid-onboarding` locates the project’s important measures and next milestone. For a delivery decision, `tpm` follows the same evidence into forecasts, risk responses and decisions across projects. It adapts the TPM plugin’s five stages and packages the existing evidence, work-hierarchy and status-writing procedures. [Technical program management](../skills/technical-program-management/SKILL.md)

The learning agents can use Work IQ, Glean, direct mail and IM connectors, PRs, trackers, transcripts, recordings and supplied exports. They work from whichever sources the requester can provide. Choose a project, consuming repository or personal destination during memory setup. The agent reads and preserves existing notes before proposing or making updates. [Memory setup](INSTALLATION.md#set-up-memory-where-you-use-the-skills)

## Evidence and action boundaries

Every role includes the same [enterprise architecture skill](../skills/enterprise-agent-architecture/SKILL.md). Its Domain Knowledge Plane ranks accessible evidence by purpose, authority and freshness. Its Agent Capability Plane defines the actions the role can take. For example, a CI job’s current result answers “what ran?” while approved branch policy answers “what must pass?” A green result for a different revision leaves verification open.

| Roles | Local tool capabilities | Boundary for a task |
| --- | --- | --- |
| SRE | Read and search | Inspect scoped telemetry, changes and objectives. Give the on-call owner incident findings and the architect evidence on availability, recovery and KPI risks. |
| CI triage, deep review | Read and search | Inspect logs, revisions and callers. Return the diagnosis or findings. |
| Rapid onboarding, deep learning, spec architect, TPM | Read, search and edit | Start with reads. Enable a scoped writer for the requested consumer memory or draft file only when the task calls for saving it. |
| Verification, skill evaluator | Read, search and execute | Use an isolated, constrained test runner or supplied run evidence. Record checks that could not run. |
| IaC, recursive review | Read, search, edit and execute | Limit edits and checks to the requested checkout, target and approved preview or test commands. Hand off High changes at the plan checkpoint. |

Every role leaves some writing and some judgments to a person. It refuses to write a changelog or a comment on a pull request, prepares emails and Teams chat messages as drafts for the person to send, and does not set or change a work item's size or impact. Wiki documentation and comments in code are allowed.

Configure identities, tenant ACLs, method and path restrictions, and audit export in the consuming host. A native tool list sets an upper bound on tool families. For example, a general shell still needs a sandbox and a command policy for a preview. Scope the host to the current intent before invoking a mixed-mode role. If a required boundary or Medium/High execution trace is unavailable, provide the scoped evidence to the agent and request a proposed change. The library ships role definitions. Approval persistence, identity checks and OpenTelemetry collection run in the consuming environment.

- Claude Code, Gemini CLI and GitHub Copilot exports declare local tool lists. For connected evidence, allowlist specific read methods on the consuming profile or pass scoped exports. Verify that out-of-scope tools are unavailable with the intended principal. [Claude Code](https://code.claude.com/docs/en/sub-agents) · [Gemini CLI](https://geminicli.com/docs/core/subagents/) · [GitHub Copilot](https://docs.github.com/en/copilot/reference/custom-agents-configuration)
- Cursor sets its read-only flag for SRE, CI triage and deep review. Codex inherits sandbox and MCP policy from the parent session. Start these read-only Codex roles in a read-only parent with read-scoped connectors. Their profiles also disable permission escalation requests. [Cursor](https://cursor.com/docs/context/subagents) · [Codex](https://learn.chatgpt.com/docs/agent-configuration/subagents)
- Configure OpenCode permissions in the consuming project for its installed major version. For Perplexity Computer, scope connectors and actions in the workspace or supply exports. The text API runner exposes no tools. [OpenCode v1](https://opencode.ai/v1/docs/agents/) · [OpenCode v2](https://opencode.ai/docs/agents/)

## Install the profiles in a project

From a checkout of the library, with Node.js 22.20.0 or newer, build the packages and select the ZIP for your host. For example, to install the profiles in a project that uses Cursor:

```sh
npm ci
npm run build
unzip -n dist/agents/ai-agents-cursor.zip -d /path/to/your/project
```

Open a new host session in that project. The archive includes hidden project directories. On Windows, extract it with a ZIP tool that preserves the folder structure. The example preserves existing files. For an update, extract to a temporary directory, compare the project files, and apply the changes you want. The CI validation artifact also contains the built archives in its `agents/` directory.

| Host ZIP suffix | Profiles in the consuming project | Invoke a role |
| --- | --- | --- |
| `codex` | `.codex/agents/*.toml` | Ask Codex to delegate to the named subagent, for example “Use the ci-triage subagent on this log.” [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) |
| `claude-code` | `.claude/agents/*.md` | Start `claude --agent deep-review` in the project, or request the subagent by name. [Claude Code subagents](https://code.claude.com/docs/en/sub-agents) |
| `gemini-cli` | `.gemini/agents/*.md` | Use `/agents` in a trusted workspace to see available agents, then ask Gemini to use the named agent. [Gemini CLI subagents](https://geminicli.com/docs/core/subagents/) |
| `cursor` | `.cursor/agents/*.md` | Ask the editor’s Agent to delegate to the named project subagent. [Cursor subagents](https://cursor.com/docs/context/subagents) |
| `github-copilot` | `.github/agents/*.agent.md` | Select the custom agent in Copilot’s agent picker or use `copilot --agent=ci-triage` from the project. Commit the files to the consuming repo for GitHub-hosted use. [Copilot custom agents](https://docs.github.com/en/copilot/reference/custom-agents-configuration) |
| `opencode` | `.opencode/agents/*.md` | Use `opencode agent list` for discovery and mention `@deep-review` in the session. [OpenCode agents](https://opencode.ai/docs/agents/) |

For a single skill, the project installer accepts the six host identifiers in the table. For example, install `recursive-review` and its required review skill for Copilot by passing `--skill recursive-review --agent github-copilot`. [Installation commands](INSTALLATION.md#install-for-an-agent)

## Perplexity Computer

Upload **one role ZIP** from `dist/agents/`, for example `agent-deep-learning-perplexity.zip`, via **Plugins → Add custom → Upload plugin or skill**. Confirm the installed name, such as `agent-deep-learning`, and ask Computer to use it on a project. Each role is a custom skill with one root entry point and its own bundled procedures. To upload an individual library skill instead, choose its ZIP in `dist/perplexity/`. Workspace plan and upload permissions apply. [Perplexity Computer skills](https://www.perplexity.ai/help-center/en/articles/13914413-how-to-use-computer-skills)

## Call a model API

From the built checkout, pass a task with its evidence on standard input. Select exactly one role with `--agent` or one catalog skill with `--skill`. A model ID comes from your provider account. For example, with a Perplexity API key and model ID set in your environment:

```sh
npm run --silent agents:run -- --provider perplexity --model "$MODEL_ID" --agent ci-triage < job-evidence.txt
```

| Provider flag | API | Environment |
| --- | --- | --- |
| `openai` | [OpenAI Responses](https://platform.openai.com/docs/api-reference/responses/create) | `OPENAI_API_KEY` |
| `anthropic` | [Anthropic Messages](https://platform.claude.com/docs/en/api/messages/create) | `ANTHROPIC_API_KEY` |
| `gemini` | [Gemini generateContent](https://ai.google.dev/api/generate-content) | `GEMINI_API_KEY`. Supply the model ID without the `models/` prefix. |
| `perplexity` | [Perplexity Agent API](https://docs.perplexity.ai/docs/agent-api/quickstart) | `PERPLEXITY_API_KEY` |
| `openai-compatible` | Chat Completions on a compatible server, including local LM Studio | `OPENAI_COMPATIBLE_BASE_URL` including the API prefix, for example `http://127.0.0.1:1234/v1`. Use `OPENAI_COMPATIBLE_API_KEY` if the server requires it. |

The runner sends the task text, role or skill instructions, bundled dependency instructions and packaged output schemas. Its stdout is the model’s answer. Supply relevant reference excerpts or log evidence along with the task. Use a tool-enabled host for repository edits, running checks, reading workplace connectors or saving memory. In an existing integration, extract `ai-agents-portable.zip`, pass `prompts/<role>.md` as instructions and expose the enclosed `skills/` files to your own agent tools.

For other hosted base models, select `openai-compatible`, set the model ID and supply that provider’s key as `OPENAI_COMPATIBLE_API_KEY`. Examples of published base URLs include `https://api.deepseek.com` for DeepSeek, `https://api.mistral.ai/openai/v1` for Mistral’s compatibility preview and `https://api.x.ai/v1` for xAI models with Chat Completions support. These routes use the same adapter exercised against LM Studio. [DeepSeek API](https://api-docs.deepseek.com/) · [Mistral Chat Completions](https://docs.mistral.ai/inference/conversations/chat-completion) · [xAI endpoints](https://docs.x.ai/developers/pricing)

OpenCode also supports selecting providers such as Azure OpenAI, Amazon Bedrock and Google Vertex AI with its own authentication and model selector. These integrations run through OpenCode. Provider availability, model IDs, context limits and tools depend on the account and host. [OpenCode providers](https://opencode.ai/docs/providers/)

## Check an installation

Ask `ci-triage` to diagnose a GitLab job named `unit` in `acme/billing` where `npm ci` reports `ERESOLVE unable to resolve dependency tree`. Look for the seven-field report, the category `dependency-resolution` and the key `gitlab:acme/billing:unit:dependency-resolution`.

To check `sre`, supply a recovery policy requiring two five-minute windows at normal volume with at least 99.9% success. Give it two consecutive 10,000-request windows ending at 13:05 and 13:10 UTC, each with ten failures. Expect policy recovery at 13:10. The counts alone cannot establish when the last user failure occurred or what caused it.

Library CI checks the six host layouts and installed skill bytes, ZIP contents and limits, and request and response fixtures for the five API modes. Those checks run without cloud accounts. For live evaluation of particular skill versions and models, consult the catalog records and evaluation workflow. [Skill evaluation](SKILL-EVALUATION.md) · [Skill catalog](CATALOG.md)
