// Gemini through Google Antigravity (the app and the `agy` CLI): a custom agent at
// .agents/agents/<name>.md. `name` and `description` are required. An agent sees the
// project's skills by default. Its `skills` field takes paths; the adapter leaves
// it out and the instructions name the skills.
// The older Gemini CLI uses a different folder and is not targeted.
//
// No limit is written as a host setting. The file format has a `tools` list, but the
// documentation gives only a few example names, none of them for searching, and warns
// that an unknown name can hang the agent. Every limit is instruction text.
import { boundariesNote, markdownAgent, skillsNote } from './shared.mjs';

export default {
  id: 'gemini',
  label: 'Gemini (Antigravity)',
  skillsAgents: ['antigravity'],
  docs: [
    { url: 'https://antigravity.google/docs/subagents', checked: '2026-12-15' },
    { url: 'https://antigravity.google/docs/skills', checked: '2026-11-24' },
  ],
  use: 'Run `agy --agent <name>`, pick the agent in the app, or let Antigravity delegate to it by its description.',
  enforces: () => [],
  render(agent) {
    const frontmatter = { name: agent.name, description: agent.description };
    return [{
      path: `.agents/agents/${agent.name}.md`,
      mode: 'file',
      content: markdownAgent(agent, frontmatter, `${agent.body}${boundariesNote(agent)}${skillsNote(agent)}`),
    }];
  },
};
