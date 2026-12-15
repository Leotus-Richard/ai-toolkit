// OpenCode: an agent at .opencode/agents/<name>.md. The filename is the agent's name;
// a `name` field is ignored. `mode` is always written because its default differs
// between OpenCode 1 (all) and OpenCode 2 (primary). There is no field for skills,
// so the instructions name them.
//
// No limit is written as a host setting. OpenCode can deny edits, shell commands and web
// tools per agent, but OpenCode 1 writes that as a `permission` map and OpenCode 2 as a
// `permissions` list, and one file cannot carry both: OpenCode 2 reads a file with a
// version 2 key as version 2, and OpenCode 1 passes keys it does not know to the model
// provider. Every limit is instruction text; docs/TARGETS.md names both forms.
import { boundariesNote, markdownAgent, skillsNote } from './shared.mjs';

export default {
  id: 'opencode',
  label: 'OpenCode',
  skillsAgents: ['opencode'],
  docs: [
    { url: 'https://opencode.ai/docs/agents/', checked: '2026-12-15' },
    { url: 'https://opencode.ai/v1/docs/agents/', checked: '2026-12-15' },
    { url: 'https://opencode.ai/docs/migrate-v1', checked: '2026-12-15' },
    { url: 'https://opencode.ai/docs/skills/', checked: '2026-11-24' },
  ],
  use: 'Run `opencode run --agent <name>`, switch to the agent in the TUI, or let OpenCode delegate to it by its description.',
  enforces: () => [],
  render(agent) {
    // `all` lets the agent be chosen as the main agent and delegated to as a subagent.
    const frontmatter = { description: agent.description, mode: 'all' };
    return [{
      path: `.opencode/agents/${agent.name}.md`,
      mode: 'file',
      content: markdownAgent(agent, frontmatter, `${agent.body}${boundariesNote(agent)}${skillsNote(agent)}`),
    }];
  },
};
