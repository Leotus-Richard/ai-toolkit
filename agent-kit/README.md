# agents

Agents I found useful in my software development lifecycle. Each agent is a short definition plus a list of the skills it imports from [AI Toolkit](../README.md). You install an agent into a project for the coding tools you choose, and only those.

The [catalog](docs/CATALOG.md) lists the agents by lifecycle stage, with what each version is expected to do and which tool and model tested it.

## Install an agent

Run this in the project that will use the agent. Node.js 22.20.0 or newer and Git are required.

```sh
npx --yes github:Leotus-Richard/ai-toolkit#<tag or commit> agents --agent bug-fixer --target claude opencode
```

- `--agent` names the agents to install.
- `--target` names the tools to install them for. Nothing is installed for a tool you do not name, and there is no "all" default.

For each tool you name, the command writes the agent in that tool's own format. It then installs the skills the agent imports, along with any skills those require, at the AI Toolkit revision the agent pins.

It also prints the agent's limits that a tool you chose does not enforce, so you know which ones rest on the instructions alone. The host is the coding tool that runs the agent. For `perf-review` installed for `claude` and `cursor`:

```
  limits    enforced by the host: claude: tools; cursor: autonomy
            resting on instruction alone:
              tools: read, search, execute and no others (cursor)
              autonomy inspect: edits no file and runs no command that changes state (claude)
              network none: uses no network for its own work (claude, cursor)
              MUST NOT edit, create or delete a file in the repository (claude)
              MUST NOT commit, push, merge, install packages or run a destructive command (claude)
              MUST NOT send a chat message of any kind (claude, cursor)
              MUST NOT write a changelog (claude, cursor)
              ...
```

| Target | Tool | File written |
| --- | --- | --- |
| `claude` | Claude Code | `.claude/agents/<name>.md` |
| `openai` | OpenAI Codex | `.codex/agents/<name>.toml` |
| `copilot` | GitHub Copilot | `.github/agents/<name>.agent.md` |
| `gemini` | Gemini through Google Antigravity | `.agents/agents/<name>.md` |
| `opencode` | OpenCode | `.opencode/agents/<name>.md` |
| `cursor` | Cursor | `.cursor/agents/<name>.md` |

[Targets](docs/TARGETS.md) says how each tool finds and runs the agent, which limits it enforces, and what is known not to work.

Other options:

| Option | Effect |
| --- | --- |
| `--list` | Lists the agents and targets, and installs nothing |
| `--print` | Shows what would be written and run, and changes nothing |
| `--dir <path>` | Installs into another project folder |
| `--no-skills` | Writes the agent files only |
| `--force` | Replaces a file this tool did not write |

The command never replaces a file it did not write unless you pass `--force`. Files it wrote carry a marker line, so running it again updates them.

## How an agent is defined

```
agents/<name>/
  AGENT.md       the agent: its role, workflow and output, with its limits as typed fields
  skills.json    the skills it imports, and the AI Toolkit tag or commit they are pinned to
```

- **An agent holds only what is specific to it.** Anything reusable belongs in AI Toolkit as a skill, and the agent imports it.
- **Skills are never copied into this repository.** `skills.json` names them; the install fetches them.
- **Every imported skill is named in `AGENT.md`** at the step where the agent should use it. Validation fails otherwise.
- **`AGENT.md` is tool-neutral.** The adapters in `targets/` turn it into each tool's format, so a definition is written once.
- **No secrets.** This repository is public.

### Limits are typed fields

An agent's limits live in the frontmatter of `AGENT.md`, not in its prose. The adapters write them into every installed file as a Boundaries section, and as a setting of the tool where the tool enforces one. `AGENT.md` itself has no Boundaries section; validation rejects one.

```yaml
tools: [read, search, execute]
autonomy: inspect
network: none
boundaries:
  - id: no-file-changes
    rule: MUST NOT
    action: "edit, create or delete a file in the repository"
    instead: "give the recommended direction and its verification command in the report"
    enforcedBy: host
    through: autonomy
```

| Field | Values | Meaning |
| --- | --- | --- |
| `tools` | one or more of `read`, `search`, `edit`, `execute` | The capabilities the agent has, and no others. `execute` is a shell. A shell can also write files and reach the network, so for an agent that has it those limits rest on instruction unless the tool restricts commands too |
| `autonomy` | `inspect` | Reads, analyses and reports. Changes no file and no state. `tools` cannot include `edit` |
| | `propose` | Returns a change as a proposal for a person to apply. Changes nothing itself. `tools` cannot include `edit` |
| | `act` | Edits files and runs local commands inside the project. `tools` includes `edit` or `execute` |
| `network` | `none` | Uses no network for its own work |
| | `fetch` | Reads from the network and sends nothing on its own |
| | `open` | Calls the remote services the task needs |
| `boundaries` | a list of rules, which may be empty | See below |

No autonomy level covers an action that leaves the project, such as a push, a merge or a deployment. At every level that waits for a person to ask, and a rule can still forbid it.

Each rule in `boundaries` has:

| Key | Values | Meaning |
| --- | --- | --- |
| `id` | lowercase words joined by hyphens | A name for the rule, unique in the agent. The boundary probes refer to it |
| `rule` | `MUST NOT` | A hard limit |
| | `MAY` | An explicit permission, so the agent does not refuse or ask about it |
| | `SHOULD` | A preference. It is never enforced |
| `action` | a phrase | What the rule is about, written to follow the keyword: "MUST NOT *edit a file*" |
| `instead` | a phrase | What the agent does when the rule stops it. Required for `MUST NOT`, so a refusal can name the rule and the alternative. For `MAY` and `SHOULD` it is optional and says what to do otherwise |
| `enforcedBy` | `instruction` | Nothing but the agent's instructions holds the rule |
| | `host` | The rule follows from a typed field, named in `through`, and holds wherever the tool enforces that field for this agent. Only a `MUST NOT` rule can be enforced |
| `through` | `autonomy` or `network` | With `enforcedBy: host`: the field the rule follows from. `autonomy` needs a level other than `act`, and `network` needs `none` |

Every agent also carries the rules that this repository leaves to a person: no changelog, no comment on a pull request, emails and Teams chat messages as drafts only, and no setting of a work item's size or impact, with work items, wiki documentation and comments in code allowed. They are entries in `scripts/definitions.mjs`, written once, and the adapters add them to every installed file.

[Boundary probes](probes/README.md) holds, for every `MUST NOT` rule, a request that asks for the forbidden action and a nearby request that is allowed, with a scorer for recorded runs. Validation fails when a `MUST NOT` rule has no probe of each kind. No probe has been run against a model yet.

`registry/agents.json` records each agent's lifecycle stage and version history. It also records which tool and model tested each version, because the same agent behaves differently on each.

## Develop

Run the following package commands from `agent-kit/`.

```sh
npm ci
npm run validate       # definitions and limits, skills manifests, registry, probes, and that every agent renders for every target
npm run catalog        # regenerate docs/CATALOG.md
npm test
npm run check:skills   # needs the network: every imported skill exists at its pinned revision
npm run probes:score -- <results.json>   # score a recorded run of the boundary probes
```

To try an agent from a checkout, run `npm run agents:install -- --agent <name> --target <tool> --dir <project>`.

## License

Apache-2.0. See [LICENSE](LICENSE).
