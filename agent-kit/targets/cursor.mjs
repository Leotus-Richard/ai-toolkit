// Cursor: a project subagent at .cursor/agents/<name>.md, read by the editor, the
// CLI and cloud agents. The documented frontmatter fields are name, description,
// model, readonly and is_background; there is no field for tools or skills, so the
// instructions name the skills. Subagents inherit the parent's tools.
//
// `readonly: true` is documented as restricted write permissions: no file edits and no
// state-changing shell commands. That is the one limit this host holds, for an agent
// whose autonomy is inspect or propose. The tool list and the network level rest on instruction.
import { boundariesNote, markdownAgent, skillsNote } from './shared.mjs';

const enforces = agent => (agent.autonomy === 'act' ? [] : ['autonomy']);

export default {
  id: 'cursor',
  label: 'Cursor',
  skillsAgents: ['cursor'],
  docs: [
    // On that date the address redirected to https://docs.grok.com/build/agents-window/subagents.
    { url: 'https://cursor.com/docs/subagents', checked: '2026-12-15' },
    { url: 'https://cursor.com/docs/skills', checked: '2026-11-24' },
  ],
  use: 'Type `/<name>` in the prompt, ask for the agent by name, or let Cursor delegate to it by its description.',
  enforces,
  render(agent) {
    const frontmatter = { name: agent.name, description: agent.description };
    if (agent.autonomy !== 'act') frontmatter.readonly = true;
    return [{
      path: `.cursor/agents/${agent.name}.md`,
      mode: 'file',
      content: markdownAgent(agent, frontmatter, `${agent.body}${boundariesNote(agent, enforces(agent))}${skillsNote(agent)}`),
    }];
  },
};
