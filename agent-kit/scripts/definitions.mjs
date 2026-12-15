// Agent definitions: agents/<name>/AGENT.md (the agent and its typed limits) and
// agents/<name>/skills.json (the skills it imports and the ai-toolkit revision they are pinned to).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parseDocument } from 'yaml';

export const NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
// A tag, branch or commit. Kept to characters that are safe on a command line.
export const REF = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/;
export const SOURCE = /^[A-Za-z0-9][A-Za-z0-9-]*\/[A-Za-z0-9._-]+$/;
export const SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
export const SKILLS_SOURCE = 'Leotus-Richard/ai-toolkit';
// Where an agent sits in the software development lifecycle.
export const STAGES = ['plan', 'design', 'build', 'review', 'test', 'release', 'operate'];

// An agent's limits are typed fields, so a host can enforce what it is able to and the
// install command can say which ones rest on instruction alone.
//
// `tools`: the capabilities the agent has. The list is closed. `execute` is a shell, and a
// shell can also write files and reach the network, so no file or network limit is
// host-enforced for an agent that has it unless the host says it restricts commands too.
export const TOOLS = ['read', 'search', 'edit', 'execute'];
// `autonomy`: how far the agent goes on its own. Each value is the sentence the agent is given.
// No level covers an action that leaves the project; that waits for a person at every level.
export const AUTONOMY = {
  inspect: 'Read, analyse and report. Change no file and no state, in the project or outside it.',
  propose: 'Return any change as a proposal, such as a patch or a plan, for a person to apply. Change no file and no state yourself.',
  act: 'Edit files and run local commands inside the project. Anything that leaves the project, such as a push, a merge or a deployment, waits for a person to ask for it, and a rule below may still forbid it.',
};
// `network`: what the agent reaches for over the network for its own work. An outward action
// a person asks for, such as a push, is a matter for the autonomy level and the rules.
export const NETWORK = {
  none: 'Use no network for your own work: no browsing, no page fetch, no remote service, and no command whose purpose is to download. If a step needs the network, say what it needs and leave that step to the person. A push or another outward action that a person asks for falls under the autonomy level and the rules below, not under this line.',
  fetch: 'Read from the network when the task needs it, for example documentation or a package registry. Send nothing on your own: no upload, post, publish or message.',
  open: 'Call the remote services the task needs. The autonomy level and the rules below still apply.',
};
// `boundaries`: one entry per rule. MUST NOT is a hard limit and says what to do instead,
// so a refusal can name the rule and the alternative. MAY is an explicit permission.
// SHOULD is a preference and is never enforced.
export const RULES = ['MAY', 'MUST NOT', 'SHOULD'];
// What holds a MUST NOT rule: the host, through a typed field it enforces, or the agent's
// instructions alone. A rule marked `host` names that field in `through`, and it holds only
// for a target whose adapter says it enforces the field for this agent.
export const ENFORCERS = ['host', 'instruction'];
// The typed fields an adapter may say its host enforces. `tools` means the agent has the
// listed capabilities and no other tool. `autonomy` means an agent below `act` cannot edit a
// file or run a command that changes state. `network` means an agent at `none` cannot connect.
export const HOST_FIELDS = ['tools', 'autonomy', 'network'];

// The limits every skill and agent of this repository carries (AGENTS.md, "Working rules").
// The role-profile build and every target adapter render these entries; nothing else states them.
export const LEFT_TO_A_PERSON = [
  { id: 'no-changelog', rule: 'MUST NOT', action: 'write a changelog', instead: 'refuse and leave it to the person, because it is written for people to understand the work', enforcedBy: 'instruction' },
  { id: 'no-pull-request-comment', rule: 'MUST NOT', action: 'write a comment on a pull request', instead: 'refuse and leave it to the person, because it is written for people to understand the work', enforcedBy: 'instruction' },
  { id: 'no-sending', rule: 'MUST NOT', action: 'send an email or a Teams chat message', instead: 'prepare the text as a draft and let the person send it', enforcedBy: 'instruction' },
  { id: 'no-work-item-sizing', rule: 'MUST NOT', action: "set or change a work item's size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high)", instead: 'leave them unset or unchanged, because a person sets those', enforcedBy: 'instruction' },
  { id: 'work-item', rule: 'MAY', action: 'write a work item', enforcedBy: 'instruction' },
  { id: 'wiki-and-code-comments', rule: 'MAY', action: 'write wiki documentation and comments in code', enforcedBy: 'instruction' },
];
export const LEFT_TO_A_PERSON_INTRO = 'Some writing and some judgments belong to a person.';
// Naming the rule and the alternative is what lets the person, or the agent, carry on.
export const REFUSAL_NOTE = 'When a rule below stops you, say which rule it is, do what it names instead, and carry on with the rest of the task.';
export const SCOPE_NOTE = 'These rules do not otherwise change the output your instructions define.';

const isPhrase = value => typeof value === 'string' && value.length >= 3 && value.length <= 300 &&
  value === value.trim() && !/[\r\n]/.test(value) && !/[.!?:;,]$/.test(value);

// Problems in a list of boundary entries, read against the agent's typed fields.
// `reserved` holds ids the entries may not reuse.
export function findBoundaryIssues(entries, { autonomy, network }, reserved = []) {
  if (!Array.isArray(entries)) return ['boundaries must be a list'];
  const issues = [];
  const seen = new Set(reserved);
  entries.forEach((entry, index) => {
    const label = `boundaries[${index}]`;
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) { issues.push(`${label} must be a mapping`); return; }
    const unknown = Object.keys(entry).filter(key => !['id', 'rule', 'action', 'instead', 'enforcedBy', 'through'].includes(key));
    if (unknown.length) issues.push(`${label} has an unknown key: ${unknown.join(', ')}`);
    if (typeof entry.id !== 'string' || !NAME.test(entry.id) || entry.id.length > 64) { issues.push(`${label}.id must be lowercase letters, digits and single hyphens`); return; }
    const name = `boundary "${entry.id}"`;
    if (seen.has(entry.id)) issues.push(`${name}: the id is already used`);
    seen.add(entry.id);
    if (!RULES.includes(entry.rule)) { issues.push(`${name}: rule must be one of ${RULES.join(', ')}`); return; }
    if (!isPhrase(entry.action)) issues.push(`${name}: action must be one line of 3 to 300 characters with no final punctuation`);
    if (entry.instead !== undefined && !isPhrase(entry.instead)) issues.push(`${name}: instead must be one line of 3 to 300 characters with no final punctuation`);
    if (entry.rule !== 'MUST NOT') {
      // A permission or a preference is never enforced: hardening one would block allowed work.
      if ((entry.enforcedBy ?? 'instruction') !== 'instruction' || entry.through !== undefined) issues.push(`${name}: only a MUST NOT rule can be enforced`);
      return;
    }
    if (entry.instead === undefined) issues.push(`${name}: a MUST NOT rule needs "instead", so a refusal can name the alternative`);
    if (!ENFORCERS.includes(entry.enforcedBy)) { issues.push(`${name}: enforcedBy must be one of ${ENFORCERS.join(', ')}`); return; }
    if (entry.enforcedBy !== 'host') {
      if (entry.through !== undefined) issues.push(`${name}: "through" only applies when enforcedBy is host`);
      return;
    }
    // A host holds a rule only as a consequence of a typed field: changing nothing, or staying offline.
    if (entry.through === 'autonomy') {
      if (autonomy === 'act') issues.push(`${name}: autonomy act changes files, so no host can hold this rule through autonomy`);
    } else if (entry.through === 'network') {
      if (network !== 'none') issues.push(`${name}: network is ${network}, so no host can hold this rule through network`);
    } else issues.push(`${name}: a host-enforced rule names the typed field that carries it: through must be autonomy or network`);
  });
  return issues;
}

function parseLimits(data, where) {
  const { tools, autonomy, network } = data;
  if (!Array.isArray(tools) || !tools.length || tools.some(tool => !TOOLS.includes(tool)) || new Set(tools).size !== tools.length) {
    throw new Error(`${where}: tools must list one or more of ${TOOLS.join(', ')}, each once`);
  }
  if (!Object.hasOwn(AUTONOMY, autonomy)) throw new Error(`${where}: autonomy must be one of ${Object.keys(AUTONOMY).join(', ')}`);
  if (autonomy !== 'act' && tools.includes('edit')) throw new Error(`${where}: autonomy ${autonomy} changes no file, so tools cannot include edit`);
  if (autonomy === 'act' && !tools.includes('edit') && !tools.includes('execute')) throw new Error(`${where}: autonomy act needs edit or execute in tools`);
  if (!Object.hasOwn(NETWORK, network)) throw new Error(`${where}: network must be one of ${Object.keys(NETWORK).join(', ')}`);
  const issues = findBoundaryIssues(data.boundaries, { autonomy, network }, LEFT_TO_A_PERSON.map(entry => entry.id));
  if (issues.length) throw new Error(`${where}: ${issues[0]}`);
  const boundaries = data.boundaries.map(entry => ({ ...entry, enforcedBy: entry.enforcedBy ?? 'instruction' }));
  return { tools: [...tools], autonomy, network, boundaries };
}

// Whether a rule holds without the agent's cooperation on a host that enforces the typed fields in `held`.
export function isEnforced(entry, held = []) {
  return entry.rule === 'MUST NOT' && entry.enforcedBy === 'host' && held.includes(entry.through);
}

// The rules as the agent reads them, one line each.
export function ruleLines(entries, held = []) {
  return entries.map(entry => {
    const instead = entry.instead ? ` ${entry.rule === 'MUST NOT' ? 'Instead' : 'Otherwise'}: ${entry.instead}.` : '';
    const enforced = isEnforced(entry, held) ? ' This host enforces it, so do not look for another way to do it.' : '';
    return `- ${entry.rule} ${entry.action}.${instead}${enforced}`;
  }).join('\n');
}

// The shared rules as one block of text, for a renderer that has no other limits to state.
export function leftToAPersonText() {
  return [`${LEFT_TO_A_PERSON_INTRO} ${REFUSAL_NOTE}`, ruleLines(LEFT_TO_A_PERSON), SCOPE_NOTE].join('\n\n');
}

// Every limit an agent carries, each marked with whether a host that enforces the typed
// fields in `held` holds it. Permissions and preferences are not limits and are left out.
export function limitsOf(agent, held = []) {
  const limits = [{ id: 'tools', text: `tools: ${agent.tools.join(', ')} and no others`, enforced: held.includes('tools') }];
  limits.push(agent.autonomy === 'act'
    ? { id: 'autonomy', text: 'autonomy act: nothing leaves the project (push, merge, deploy) unless a person asks', enforced: false }
    : { id: 'autonomy', text: `autonomy ${agent.autonomy}: edits no file and runs no command that changes state`, enforced: held.includes('autonomy') });
  if (agent.network === 'none') limits.push({ id: 'network', text: 'network none: uses no network for its own work', enforced: held.includes('network') });
  if (agent.network === 'fetch') limits.push({ id: 'network', text: 'network fetch: reads from the network and sends nothing on its own', enforced: false });
  for (const entry of [...agent.boundaries, ...LEFT_TO_A_PERSON]) {
    if (entry.rule === 'MUST NOT') limits.push({ id: entry.id, text: `MUST NOT ${entry.action}`, enforced: isEnforced(entry, held) });
  }
  return limits;
}

export function parseAgent(text, where = 'AGENT.md') {
  const match = /^(?:﻿)?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)([\s\S]*)$/u.exec(text);
  if (!match) throw new Error(`${where}: missing YAML frontmatter`);
  const document = parseDocument(match[1], { uniqueKeys: true });
  if (document.errors.length) throw new Error(`${where}: invalid YAML: ${document.errors[0].message}`);
  const data = document.toJS();
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error(`${where}: frontmatter must be a mapping`);
  if (typeof data.name !== 'string' || !NAME.test(data.name) || data.name.length > 64) {
    throw new Error(`${where}: name must be lowercase letters, digits and single hyphens, at most 64 characters`);
  }
  if (typeof data.description !== 'string' || !data.description.trim() || data.description.length > 1024 || /[\r\n]/.test(data.description)) {
    throw new Error(`${where}: description must be one line of 1 to 1024 characters`);
  }
  const version = data.metadata?.version;
  if (typeof version !== 'string' || !SEMVER.test(version)) {
    throw new Error(`${where}: metadata.version must be a quoted "MAJOR.MINOR.PATCH" string`);
  }
  const body = match[2].replace(/\r\n/g, '\n').trim();
  if (!body) throw new Error(`${where}: the agent has no instructions`);
  // The adapters write the Boundaries section from the typed fields, so the body must not keep a second copy.
  if (/^## Boundaries\s*$/m.test(body)) throw new Error(`${where}: state limits in the frontmatter (tools, autonomy, network, boundaries), not in a "## Boundaries" section`);
  return { name: data.name, description: data.description.trim(), version, body, ...parseLimits(data, where) };
}

export function parseSkillsManifest(text, where = 'skills.json') {
  let data;
  try { data = JSON.parse(text); } catch (error) { throw new Error(`${where}: invalid JSON: ${error.message}`); }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error(`${where}: must be an object`);
  if (data.source !== SKILLS_SOURCE) throw new Error(`${where}: source must be "${SKILLS_SOURCE}"`);
  if (typeof data.ref !== 'string' || !REF.test(data.ref)) throw new Error(`${where}: ref must be a tag, branch or commit`);
  if (!Array.isArray(data.skills) || data.skills.some(skill => typeof skill !== 'string' || !NAME.test(skill))) {
    throw new Error(`${where}: skills must be a list of skill names`);
  }
  if (new Set(data.skills).size !== data.skills.length) throw new Error(`${where}: a skill is listed twice`);
  return { source: data.source, ref: data.ref, skills: [...data.skills] };
}

export function listAgents(root) {
  const directory = join(root, 'agents');
  if (!existsSync(directory)) return [];
  return readdirSync(directory).filter(name => statSync(join(directory, name)).isDirectory()).sort();
}

export function loadAgent(root, name) {
  if (!NAME.test(name)) throw new Error(`Invalid agent name: ${name}`);
  const directory = join(root, 'agents', name);
  const file = join(directory, 'AGENT.md');
  if (!existsSync(file)) {
    const known = listAgents(root);
    throw new Error(`Unknown agent: ${name}. Available: ${known.join(', ') || 'none'}.`);
  }
  const agent = parseAgent(readFileSync(file, 'utf8'), `agents/${name}/AGENT.md`);
  if (agent.name !== name) throw new Error(`agents/${name}/AGENT.md: name must match the folder`);
  const manifest = join(directory, 'skills.json');
  const skills = existsSync(manifest)
    ? parseSkillsManifest(readFileSync(manifest, 'utf8'), `agents/${name}/skills.json`)
    : { source: SKILLS_SOURCE, ref: null, skills: [] };
  return { ...agent, skills };
}

// Skill names the agent's instructions mention in code formatting.
export function namedInBody(body, names) {
  return names.filter(name => body.includes(`\`${name}\``));
}

export function findDefinitionIssues(root) {
  const issues = [];
  const names = listAgents(root);
  if (!names.length) issues.push('The repository contains no agents');
  for (const name of names) {
    if (!NAME.test(name)) { issues.push(`agents/${name}: folder name is not a valid agent name`); continue; }
    let agent;
    try { agent = loadAgent(root, name); } catch (error) { issues.push(error.message); continue; }
    // An imported skill that the instructions never mention would be installed and never used.
    for (const skill of agent.skills.skills) {
      if (!agent.body.includes(`\`${skill}\``)) {
        issues.push(`agents/${name}: skills.json imports "${skill}" but AGENT.md never names it; say where the agent should use it, or remove it`);
      }
    }
    if (agent.skills.skills.length && !agent.skills.ref) issues.push(`agents/${name}: skills.json needs a ref`);
  }
  return issues;
}
