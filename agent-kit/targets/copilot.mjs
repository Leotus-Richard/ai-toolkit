// GitHub Copilot: a custom agent at .github/agents/<name>.agent.md, read by the
// Copilot CLI, VS Code and the cloud agent on github.com (there, only once the file
// is on the default branch). `description` is required. `skills` loads the named
// skills into the agent's context; it is documented for VS Code and the CLI, not for
// the cloud agent, so the instructions name the skills as well.
//
// `tools` filters the tools made available to the agent; a list enables only the tools
// it names. Copilot's aliases for the four capabilities are the same four words, and
// `web` covers fetching and searching. The adapter claims the list and nothing more:
// VS Code's reference mentions standard tools that stay available unless another field
// is set and does not name them, so a list without edit and execute is not taken as
// proof that the agent is read-only.
import { boundariesNote, markdownAgent, skillsNote } from './shared.mjs';

const allowlist = agent => [...agent.tools, ...(agent.network === 'none' ? [] : ['web'])];
const enforces = () => ['tools'];

export default {
  id: 'copilot',
  label: 'GitHub Copilot',
  skillsAgents: ['github-copilot'],
  docs: [
    { url: 'https://docs.github.com/en/copilot/reference/custom-agents-configuration', checked: '2026-12-15' },
    { url: 'https://code.visualstudio.com/docs/agents/reference/custom-agent-file-reference', checked: '2026-12-15' },
    { url: 'https://docs.github.com/en/copilot/concepts/agents/about-agent-skills', checked: '2026-11-24' },
  ],
  use: 'Pick the agent in the agent menu, or run `copilot --agent <name> --prompt "..."` in the CLI.',
  enforces,
  render(agent) {
    const frontmatter = { name: agent.name, description: agent.description, tools: allowlist(agent) };
    if (agent.skills.skills.length) frontmatter.skills = agent.skills.skills;
    return [{
      path: `.github/agents/${agent.name}.agent.md`,
      mode: 'file',
      content: markdownAgent(agent, frontmatter, `${agent.body}${boundariesNote(agent, enforces(agent))}${skillsNote(agent)}`),
    }];
  },
};
