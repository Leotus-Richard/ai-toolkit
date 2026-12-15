// Helpers shared by the target adapters.
import { stringify } from 'yaml';
import { AUTONOMY, LEFT_TO_A_PERSON, LEFT_TO_A_PERSON_INTRO, NETWORK, REFUSAL_NOTE, SCOPE_NOTE, TOOLS, ruleLines } from '../scripts/definitions.mjs';
import { withMarker } from '../scripts/writer.mjs';

// A Markdown file with YAML frontmatter, ending in the marker that lets a later
// install recognise the file as one it wrote.
export function markdownAgent(agent, frontmatter, body = agent.body) {
  const yaml = stringify(frontmatter, { lineWidth: 0 }).trimEnd();
  return withMarker(`---\n${yaml}\n---\n\n${body}`, agent);
}

// For a tool with no way to attach skills to an agent: say which skills the
// instructions rely on, so the agent loads them by name.
export function skillsNote(agent) {
  if (!agent.skills.skills.length) return '';
  const names = agent.skills.skills.map(name => `\`${name}\``).join(', ');
  return `\n\n## Skills\n\nThis agent uses these installed skills: ${names}. Load each one when a step above names it.`;
}

// The agent's limits as instruction text: its typed fields, its own rules, then the rules
// every agent shares. Every target carries this section. `held` lists the typed fields the
// target also writes as a host setting; the text says so, because a limit the host holds
// is one the agent need not check or ask about.
export function boundariesNote(agent, held = []) {
  const missing = TOOLS.filter(tool => !agent.tools.includes(tool));
  const fields = [
    `- Tools: ${agent.tools.join(', ')}${missing.length ? `, not ${missing.join(' or ')}` : ''}.${held.includes('tools') ? ' This host gives you no others.' : ''}`,
    `- Autonomy: ${agent.autonomy}. ${AUTONOMY[agent.autonomy]}${agent.autonomy !== 'act' && held.includes('autonomy') ? ' This host blocks file edits and commands that change state.' : ''}`,
    `- Network: ${agent.network}. ${NETWORK[agent.network]}${agent.network === 'none' && held.includes('network') ? ' This host gives you no way to connect.' : ''}`,
  ];
  const sections = ['## Boundaries', fields.join('\n'), REFUSAL_NOTE];
  if (agent.boundaries.length) sections.push(ruleLines(agent.boundaries, held));
  sections.push(LEFT_TO_A_PERSON_INTRO, ruleLines(LEFT_TO_A_PERSON, held), SCOPE_NOTE);
  return `\n\n${sections.join('\n\n')}`;
}
