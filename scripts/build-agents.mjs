import { lstat, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { collectSkillFiles, readSkillFrontmatter } from './catalog.mjs';
import { createUploadArchive, deterministicZip } from './archives.mjs';
import { resolveInstallSet } from './dependencies.mjs';
import { leftToAPersonText } from '../agent-kit/scripts/definitions.mjs';

// Project layouts read by the native hosts. The skills directories match Skills CLI 1.7.4.
export const PROJECT_HOSTS = {
  codex:          { agents: '.codex/agents',    skills: '.agents/skills', suffix: '.toml' },
  'claude-code':  { agents: '.claude/agents',   skills: '.claude/skills', suffix: '.md' },
  'gemini-cli':   { agents: '.gemini/agents',   skills: '.agents/skills', suffix: '.md' },
  cursor:         { agents: '.cursor/agents',   skills: '.agents/skills', suffix: '.md' },
  'github-copilot': { agents: '.github/agents', skills: '.agents/skills', suffix: '.agent.md' },
  opencode:       { agents: '.opencode/agents', skills: '.agents/skills', suffix: '.md' },
};

// The host must still enforce identity, target, intent and command-level policies.
const TOOL_NAMES = {
  'claude-code': { read: ['Read'], search: ['Glob', 'Grep'], edit: ['Edit', 'Write'], execute: ['Bash'] },
  'gemini-cli': { read: ['read_file'], search: ['list_directory', 'glob', 'grep_search'], edit: ['replace', 'write_file'], execute: ['run_shell_command'] },
  'github-copilot': { read: ['read'], search: ['search'], edit: ['edit'], execute: ['execute'] },
};

const file = (path, text) => ({ path, bytes: Buffer.from(text) });

async function readProfiles(root, skills) {
  const directory = join(root, 'agents');
  try {
    await lstat(directory);
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const profiles = [];
  for (const source of await collectSkillFiles(directory)) {
    const text = source.bytes.toString('utf8');
    const spec = readSkillFrontmatter(text, source.path);
    if (source.path !== spec.name + '.md' || !Array.isArray(spec.skills) || !spec.skills.includes('enterprise-agent-architecture') ||
        new Set(spec.skills).size !== spec.skills.length || spec.skills.some(name => !skills.some(skill => skill.name === name))) {
      throw new Error(`Invalid agent name or skills in ${source.path}`);
    }
    if (!Array.isArray(spec.tools) || !spec.tools.length || new Set(spec.tools).size !== spec.tools.length ||
        spec.tools.some(tool => typeof tool !== 'string' || !Object.hasOwn(TOOL_NAMES['github-copilot'], tool))) {
      throw new Error(`Invalid project tool scope in ${source.path}`);
    }
    const body = text.replace(/^(?:\uFEFF)?---\r?\n[\s\S]*?\r?\n---\r?\n/u, '').trim();
    if (!body) throw new Error(`Empty agent instructions in ${source.path}`);
    profiles.push({ ...spec, body, bundled: resolveInstallSet(skills, spec.skills).skills });
  }
  return profiles;
}

// Every packaged role carries this, the same boundary as the "Left to a person" section in each skill.
// The rules are entries in agent-kit/scripts/definitions.mjs, which the agent-kit adapters render too.
export const LEFT_TO_A_PERSON = leftToAPersonText();

function roleInstructions(profile) {
  const scope = `Project tool capabilities: ${profile.tools.join(', ')}. Use the subset authorized for the current intent and target. If the host cannot enforce that scope, work from supplied evidence and return any change as a proposal.`;
  return [profile.body, scope, LEFT_TO_A_PERSON, 'Apply the working-agent rules in enterprise-agent-architecture. Keep the deliverable and output format defined by this role.'].join('\n\n');
}

function nativeProfile(host, profile) {
  const layout = PROJECT_HOSTS[host];
  const procedures = profile.skills.map(name => `- ${name}: ${layout.skills}/${name}/SKILL.md`);
  const instructions = [roleInstructions(profile), 'Read the applicable project skills. Resolve their references and scripts relative to each skill directory.', procedures.join('\n')].join('\n\n');
  const name = JSON.stringify(profile.name);
  const description = JSON.stringify(profile.description);
  const inspectOnly = !profile.tools.includes('edit') && !profile.tools.includes('execute');
  if (host === 'codex') {
    // The parent session owns its filesystem sandbox and MCP permissions.
    const restrictions = inspectOnly ? 'features.request_permissions_tool = false\n' : '';
    return `name = ${name}\ndescription = ${description}\n${restrictions}developer_instructions = ${JSON.stringify(instructions)}\n`;
  }
  const fields = [`name: ${name}`, `description: ${description}`];
  const vocabulary = TOOL_NAMES[host];
  if (vocabulary) {
    const tools = profile.tools.flatMap(tool => vocabulary[tool]);
    fields.push('tools: ' + (host === 'claude-code' ? tools.join(', ') : JSON.stringify(tools)));
  }
  if (host === 'gemini-cli') fields.push('kind: local');
  if (host === 'opencode') fields.push('mode: subagent');
  if (host === 'cursor' && inspectOnly) fields.push('readonly: true');
  return ['---', ...fields, '---', '', instructions, ''].join('\n');
}

export async function createAgentOutputs(root, catalog) {
  const profiles = await readProfiles(root, catalog.skills);
  if (!profiles.length) return [];
  const license = await readFile(join(root, 'LICENSE'));
  const outputs = [];
  const sources = new Map();
  for (const name of new Set(profiles.flatMap(profile => profile.bundled))) {
    sources.set(name, await collectSkillFiles(join(root, 'skills', name)));
  }
  function skillFiles(folder) {
    return [...sources].flatMap(([name, entries]) =>
      entries.map(entry => ({ path: `${folder}/${name}/${entry.path}`, bytes: entry.bytes })));
  }
  for (const [host, layout] of Object.entries(PROJECT_HOSTS)) {
    const entries = profiles.map(profile =>
      file(`${layout.agents}/${profile.name}${layout.suffix}`, nativeProfile(host, profile)));
    entries.push(file(`${layout.agents}/LICENSE.txt`, license), ...skillFiles(layout.skills));
    outputs.push(file(`dist/agents/ai-agents-${host}.zip`, deterministicZip(entries)));
  }
  const portable = [file('LICENSE.txt', license), ...skillFiles('skills')];
  for (const profile of profiles) {
    // A bare API caller can send this as instructions even without a native skill loader.
    const sections = [roleInstructions(profile), 'Use only tools the caller actually provides. Resource paths below are relative to their skill directory.'];
    for (const name of profile.bundled) {
      for (const entry of sources.get(name)) {
        if (entry.path === 'SKILL.md' || entry.path.endsWith('-schema.json')) {
          sections.push(`## skills/${name}/${entry.path}\n\n${entry.bytes.toString('utf8')}`);
        }
      }
    }
    portable.push(file(`prompts/${profile.name}.md`, sections.join('\n\n') + '\n'));

    const uploadName = 'agent-' + profile.name;
    const entrypoint = ['---', `name: ${uploadName}`, `description: ${JSON.stringify(profile.description)}`, '---', '', roleInstructions(profile), ''].join('\n');
    const requires = profile.bundled.map(name => ({ name, directory: join(root, 'skills', name) }));
    const upload = await createUploadArchive([file('SKILL.md', entrypoint), file('LICENSE.txt', license)], uploadName, { requires });
    outputs.push(file(`dist/agents/${uploadName}-perplexity.zip`, upload.archive));
  }
  outputs.push(file('dist/agents/ai-agents-portable.zip', deterministicZip(portable)));
  return outputs;
}
