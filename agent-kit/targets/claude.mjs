// Claude Code: a project subagent at .claude/agents/<name>.md.
// `name` and `description` are the only required fields. `skills` preloads the
// named skills' content when the agent starts; an agent whose tool list has `Skill`
// can also find and invoke other project skills. The same file runs as the main agent
// with `claude --agent <name>`, and the main thread then takes on the same tool list.
//
// `tools` is an allowlist: the agent gets the listed tools. An MCP server's tools would
// have to be listed too, and none is. The documentation says a list that keeps Bash still
// lets the agent change files, so only a list without a shell makes the agent read-only
// or keeps it offline.
import { boundariesNote, markdownAgent } from './shared.mjs';

const TOOL_NAMES = { read: ['Read'], search: ['Glob', 'Grep'], edit: ['Edit', 'Write', 'NotebookEdit'], execute: ['Bash', 'PowerShell'] };

function allowlist(agent) {
  const tools = agent.tools.flatMap(tool => TOOL_NAMES[tool]);
  if (agent.network !== 'none') tools.push('WebFetch', 'WebSearch');
  // With a shell nothing is sealed, so the agent keeps the Skill tool and can invoke
  // project skills as before. Without one the list stays closed; the imported skills
  // still arrive through `skills`.
  if (agent.tools.includes('execute')) tools.push('Skill');
  return tools;
}

function enforces(agent) {
  const held = ['tools'];
  if (agent.tools.includes('execute')) return held;
  if (agent.autonomy !== 'act') held.push('autonomy');
  if (agent.network === 'none') held.push('network');
  return held;
}

export default {
  id: 'claude',
  label: 'Claude Code',
  skillsAgents: ['claude-code'],
  docs: [
    { url: 'https://code.claude.com/docs/en/sub-agents', checked: '2026-12-15' },
    { url: 'https://code.claude.com/docs/en/tools-reference', checked: '2026-12-15' },
  ],
  use: 'Delegated to automatically by its description, or run as the main agent with `claude --agent <name>`.',
  enforces,
  render(agent) {
    const frontmatter = { name: agent.name, description: agent.description, tools: allowlist(agent).join(', ') };
    if (agent.skills.skills.length) frontmatter.skills = agent.skills.skills;
    const body = `${agent.body}${boundariesNote(agent, enforces(agent))}`;
    return [{ path: `.claude/agents/${agent.name}.md`, mode: 'file', content: markdownAgent(agent, frontmatter, body) }];
  },
};
