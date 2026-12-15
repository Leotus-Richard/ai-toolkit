# Targets

How each supported tool stores an agent, finds its skills, runs it and holds it to its limits. Every fact here was read from the tool's own documentation on 24 November 2026; the links are in each section. What each tool can enforce was read on 15 December 2026, and the **Limits** line in each section says what was found and where. These formats change, so recheck the documentation before changing an adapter in `targets/`.

One `AGENT.md` produces all six files. Where a tool has a field that loads skills into an agent by name, the adapter uses it. Where it has none, the adapter adds a short Skills section to the instructions that names the skills, and the agent loads them from the project's skills folder.

| Target | Agent file | Skills folder | Skills attached by |
| --- | --- | --- | --- |
| `claude` | `.claude/agents/<name>.md` | `.claude/skills/` | `skills` field, which preloads them |
| `openai` | `.codex/agents/<name>.toml` | `.agents/skills/` | named in the instructions |
| `copilot` | `.github/agents/<name>.agent.md` | `.agents/skills/` | `skills` field, and named in the instructions |
| `gemini` | `.agents/agents/<name>.md` | `.agents/skills/` | named in the instructions |
| `opencode` | `.opencode/agents/<name>.md` | `.agents/skills/` | named in the instructions |
| `cursor` | `.cursor/agents/<name>.md` | `.agents/skills/` | named in the instructions |

Five of the six tools share `.agents/skills/`, so installing for several of them does not multiply the skill copies.

## What each tool enforces

An agent's limits are typed fields in `AGENT.md`: `tools`, `autonomy`, `network` and `boundaries`. Every target writes all of them into the agent's instructions. A target also writes a limit as a setting of the tool itself where the tool's documentation says the setting is enforced. The install command prints every limit that a chosen tool leaves to the instructions.

| Target | Setting written | What the tool then holds | What rests on instruction |
| --- | --- | --- | --- |
| `claude` | `tools`, an allowlist | The tool list. For an agent without `execute`, also autonomy `inspect` or `propose` (it has no tool that edits a file or runs a command) and network `none` (it has no web tool and no shell) | For an agent with `execute`: every limit on files, state and the network, because a shell can write and connect |
| `copilot` | `tools`, a list that filters the available tools | The tool list | Autonomy and network |
| `cursor` | `readonly: true`, for autonomy `inspect` and `propose` | Autonomy: no file edits and no state-changing shell commands | The tool list and network |
| `openai` | None | Nothing | Every limit |
| `gemini` | None | Nothing | Every limit |
| `opencode` | None | Nothing | Every limit |

A rule marked `enforcedBy: instruction` rests on instruction for every target. That includes the four rules every agent shares: no changelog, no comment on a pull request, no sending of an email or a Teams chat message, and no setting of a work item's size or impact. No tool can tell a changelog from another file.

A rule marked `enforcedBy: host` names the typed field it follows from in `through`. It is held only where the table says the tool holds that field for that agent. `perf-review` has a shell, so its two read-only rules are held by Cursor and rest on instruction for the other five.

`enforces(agent)` in each adapter returns the fields the tool holds, and `tests/install.test.mjs` checks each claim against the file the adapter writes. None of this was observed in a running tool: the claims rest on the documentation, and the [boundary probes](../probes/README.md) are how to test them.

## claude: Claude Code

- **File:** Markdown with YAML frontmatter. `name` and `description` are the only required fields.
- **Skills:** the `skills` field preloads the named skills when the agent starts. An agent whose tool list has `Skill` can also find and invoke other project skills.
- **Run it:** Claude Code delegates to the agent by its description, or `claude --agent <name>` runs it as the main agent.
- **Limits:** with `tools` set, the agent gets the listed tools, and the main thread takes on the same restriction under `claude --agent`. An MCP server's tools are given by listing them, which the adapter does not do. (The `memory` field would add file tools; the adapter does not set it.) The page states that an agent whose list keeps Bash can still change files through it. The adapter therefore treats the list as making an agent read-only or offline only when it has no shell. The names it writes are `Read`; `Glob` and `Grep`; `Edit`, `Write` and `NotebookEdit`; `Bash` and `PowerShell`; `WebFetch` and `WebSearch` unless network is `none`. On macOS, Linux and WSL, `Glob` and `Grep` are provided to an agent that lists them without `Bash`, and an agent with `Bash` searches through it. An agent with `execute` also keeps `Skill`, so it can invoke project skills as before; one without it gets a closed list, and its imported skills still arrive through `skills`. The page documents no field that limits network access.
- **Source:** <https://code.claude.com/docs/en/sub-agents>, <https://code.claude.com/docs/en/tools-reference>

## openai: OpenAI Codex

- **File:** TOML, with `name`, `description` and `developer_instructions` required. The agent's identity comes from `name`, not the filename.
- **Skills:** an agent inherits its parent's skills. It has no field to attach or preload particular ones.
- **Run it:** name the agent in your prompt. Codex has no flag that selects an agent.
- **Not documented:** which characters a name may use. The documentation's examples use underscores; these agents use hyphens.
- **Limits:** none are written. A custom agent inherits the parent session's sandbox and approval settings, and the page says a custom agent file cannot replace them and that instructions do not create a separate read-only sandbox. To hold an agent that does not edit to that limit, start the Codex session in a read-only sandbox. The file format can switch off some features, such as the shell tool, but the page does not say what an agent can still do without them, so the adapter does not use them.
- **Source:** <https://learn.chatgpt.com/docs/agent-configuration/subagents>, <https://learn.chatgpt.com/docs/build-skills>

## copilot: GitHub Copilot

- **File:** Markdown with YAML frontmatter. `description` is required, and the body may be at most 30,000 characters.
- **Read by:** the Copilot CLI, VS Code, and the cloud agent on github.com. The cloud agent reads the file only once it is on the default branch.
- **Skills:** the `skills` field loads the named skills. It is documented for VS Code and the CLI, not for the cloud agent, so the instructions name the skills too.
- **Known gap:** the Copilot CLI and the cloud agent read `.agents/skills/`. VS Code's Copilot harness documents only `.github/skills/`, so skills installed here may not be visible there.
- **Run it:** pick the agent in the agent menu, or `copilot --agent <name> --prompt "..."`.
- **Limits:** `tools` filters the tools made available to the agent, and a list enables only the tools it names; left out, every tool is available. Copilot's aliases for the four capabilities are `read`, `search`, `edit` and `execute`, and `web` covers fetching and searching. The adapter writes the agent's capabilities, and `web` unless network is `none`. It claims the tool list and nothing further: the VS Code reference says that tool names and aliases depend on the harness, and it lists a `strict-tools-list` field for leaving out standard required tools that it does not name. GitHub's page also says the `web` alias does not apply to the cloud agent. Neither page documents a field that limits network access.
- **Source:** <https://docs.github.com/en/copilot/reference/custom-agents-configuration>, <https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference>, <https://docs.github.com/en/copilot/concepts/agents/about-agent-skills>

## gemini: Gemini through Google Antigravity

- **File:** Markdown with YAML frontmatter, for the Antigravity app and the `agy` CLI. `name` and `description` are required.
- **Skills:** an agent sees the project's skills by default. Its `skills` field takes paths, and on 24 November the documentation did not say what they are relative to, so the adapter leaves the field out.
- **Run it:** `agy --agent <name>`, the agent menu in the app, or delegation by description.
- **Not targeted:** the older Gemini CLI, which reads `.gemini/agents/` instead.
- **Limits:** none are written. The format has a `tools` field, a list of the tools permitted for the agent, but the page gives only examples of tool names (`read_file`, `edit_file`, `write_file`, `run_command` and `send_message`), none of them for searching, and warns that an unknown name can make the agent hang. A list built from those names would leave an agent unable to search, so the adapter writes none. An agent inherits its parent's command, directory and sandbox settings.
- **Changed since 24 November:** on 15 December 2026 the page did say how `skills` paths resolve: from the folder of the agent file, or from the repository root when they start with `//`. The adapter still leaves the field out; using it is a separate change.
- **Source:** <https://antigravity.google/docs/subagents>, <https://antigravity.google/docs/skills>

## opencode: OpenCode

- **File:** Markdown with YAML frontmatter. The filename is the agent's name; a `name` field is ignored.
- **Mode:** the adapter always writes `mode: all`, so the agent can be the main agent or a subagent. The default differs between OpenCode 1 and OpenCode 2, so it is never left out.
- **Skills:** no field attaches skills to an agent.
- **Run it:** `opencode run --agent <name>`, switch to the agent in the TUI, or delegation by description.
- **Limits:** none are written, because the two major versions spell them differently. OpenCode 1 takes a `permission` map with keys such as `edit`, `bash` and `webfetch`, each `allow`, `ask` or `deny`. OpenCode 2 takes a `permissions` list of rules with `action`, `resource` and `effect`, where the last matching rule wins and the actions include `edit`, `shell`, `webfetch` and `websearch`. OpenCode 2 reads a file with a version 2 key as version 2 and ignores its version 1 fields, and OpenCode 1 passes options it does not know to the model provider, so one file cannot safely carry both. OpenCode 2 says it translates version 1 frontmatter but does not say how a `permission` map is translated. To hold an agent to its limits, set the permissions for your OpenCode version in the project that uses it.
- **Source:** <https://opencode.ai/docs/agents/>, <https://opencode.ai/v1/docs/agents/>, <https://opencode.ai/docs/migrate-v1>, <https://opencode.ai/docs/skills/>

## cursor: Cursor

- **File:** Markdown with YAML frontmatter, read by the editor, the CLI and cloud agents. The documented fields are `name`, `description`, `model`, `readonly` and `is_background`.
- **Skills:** no field attaches skills to a subagent, and a subagent inherits its parent's tools.
- **Run it:** type `/<name>` in the prompt, ask for the agent by name, or let Cursor delegate by description. The CLI has no flag that selects a subagent.
- **Limits:** `readonly: true` is documented as running the subagent with restricted write permissions: no file edits and no state-changing shell commands. The adapter writes it for autonomy `inspect` and `propose`. A subagent inherits every tool of its parent, MCP tools included, and no field lists tools or limits the network, so those two rest on instruction. The page does not say that `readonly` covers a tool that comes from an MCP server; what such a tool can change falls under the agent's tool list, which Cursor does not hold.
- **Changed since 24 November:** on 15 December 2026 <https://cursor.com/docs/subagents> answered with a permanent redirect to <https://docs.grok.com/build/agents-window/subagents>. That page belongs to the Grok Build documentation, is titled "Agents Window subagents", documents the same five fields, and still reads `.cursor/agents/`. The facts above were read there.
- **Source:** <https://cursor.com/docs/subagents>, <https://cursor.com/docs/skills>

## Adding a target

Add one file in `targets/` that exports `id`, `label`, `skillsAgents` (the tool's name in the Skills CLI), `docs`, `use`, a `render(agent)` function returning the files to write, and an `enforces(agent)` function returning which of `tools`, `autonomy` and `network` the tool holds for that agent. Return a field only when the tool's documentation says the setting you write is enforced; otherwise return an empty list and let the instructions carry the limit. Put `boundariesNote(agent, enforces(agent))` from `targets/shared.mjs` into the instructions. Register the adapter in `targets/index.mjs`, add its rows here, and add its expected path and its claims to the tests in `tests/install.test.mjs`.
