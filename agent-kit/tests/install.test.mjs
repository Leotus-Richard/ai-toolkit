import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';
import { LEFT_TO_A_PERSON } from '../scripts/definitions.mjs';
import { describeLimits, parseArguments, planInstall, skillsCommand } from '../scripts/install.mjs';
import { applyWrites, mergeBlock, planWrites } from '../scripts/writer.mjs';
import { TARGETS } from '../targets/index.mjs';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const command = join(repoRoot, 'scripts', 'install.mjs');

function project(t) {
  const directory = mkdtempSync(join(tmpdir(), 'agents-install-'));
  t.after(() => {
    assert.equal(dirname(resolve(directory)), resolve(tmpdir()));
    rmSync(directory, { recursive: true, force: true });
  });
  return directory;
}

const agent = {
  name: 'sample-agent',
  description: 'Reviews a change: use "carefully" when asked.',
  version: '1.2.0',
  body: '# Sample\n\nUse the `alpha-skill` skill, then report.\nA path like C:\\temp and """quotes""" must survive.',
  skills: { source: 'Leotus-Richard/ai-toolkit', ref: 'v0.1.0', skills: ['alpha-skill'] },
  tools: ['read', 'search'],
  autonomy: 'inspect',
  network: 'none',
  boundaries: [
    { id: 'no-edits', rule: 'MUST NOT', action: 'edit a file', instead: 'describe the change in the report', enforcedBy: 'host', through: 'autonomy' },
    { id: 'no-downloads', rule: 'MUST NOT', action: 'download a package', instead: 'name the package in the report', enforcedBy: 'host', through: 'network' },
    { id: 'no-guessing', rule: 'MUST NOT', action: 'report a number you did not measure', instead: 'mark it unmeasured', enforcedBy: 'instruction' },
    { id: 'run-benchmarks', rule: 'MAY', action: 'run a read-only benchmark', enforcedBy: 'instruction' },
  ],
};
// The same agent with a shell, one that edits, and one that reads the network.
const profiler = { ...agent, tools: ['read', 'search', 'execute'] };
const fixer = { ...agent, tools: ['read', 'search', 'edit', 'execute'], autonomy: 'act', boundaries: agent.boundaries.slice(2) };
const researcher = { ...agent, autonomy: 'propose', network: 'fetch', boundaries: agent.boundaries.filter(entry => entry.through !== 'network') };
const frontmatter = content => parseYaml(/^---\n([\s\S]*?)\n---\n/.exec(content)[1]);

test('only the tools you name are installed for, and none is a default', () => {
  const options = parseArguments(['--agent', 'bug-fixer', '--target', 'claude', 'opencode', '--print']);
  assert.deepEqual(options.targets, ['claude', 'opencode']);
  const [install] = planInstall(options);
  assert.deepEqual(install.files.map(file => file.path), ['.claude/agents/bug-fixer.md', '.opencode/agents/bug-fixer.md']);
  assert.deepEqual(install.skillsCommand.slice(-5), ['--agent', 'claude-code', 'opencode', '--copy', '--yes']);

  assert.throws(() => planInstall(parseArguments(['--agent', 'bug-fixer'])), /Choose at least one tool with --target; nothing is installed for a tool you do not name/);
  assert.throws(() => planInstall(parseArguments(['--target', 'claude'])), /Choose at least one agent with --agent\. Available: .*bug-fixer/);
  assert.throws(() => planInstall(parseArguments(['--agent', 'bug-fixer', '--target', 'claude', 'vim'])), /Unknown target: vim\. Available: claude/);
  assert.throws(() => planInstall(parseArguments(['--agent', 'nope', '--target', 'claude'])), /Unknown agent: nope\. Available: .*bug-fixer/);
  assert.throws(() => parseArguments(['--target', '--print']), /--target needs at least one name/);
  assert.throws(() => parseArguments(['--everything']), /Unknown option: --everything/);
});

test('each tool gets the agent in its own format and location', () => {
  const rendered = Object.fromEntries(Object.values(TARGETS).map(target => [target.id, target.render(agent)]));
  assert.deepEqual(Object.fromEntries(Object.entries(rendered).map(([id, out]) => [id, out.map(file => file.path)])), {
    claude: ['.claude/agents/sample-agent.md'],
    openai: ['.codex/agents/sample-agent.toml'],
    copilot: ['.github/agents/sample-agent.agent.md'],
    gemini: ['.agents/agents/sample-agent.md'],
    opencode: ['.opencode/agents/sample-agent.md'],
    cursor: ['.cursor/agents/sample-agent.md'],
  });
  for (const [id, out] of Object.entries(rendered)) {
    const { content } = out[0];
    assert.ok(content.includes('installed from Leotus-Richard/ai-toolkit: sample-agent 1.2.0'), `${id} carries the marker`);
    assert.ok(content.includes('alpha-skill'), `${id} tells the agent which skill it uses`);
    assert.ok(content.includes('then report.'), `${id} carries the instructions`);
  }
  // Claude and Copilot can load skills by name; the others have no such field.
  assert.deepEqual(frontmatter(rendered.claude[0].content), { name: 'sample-agent', description: agent.description, tools: 'Read, Glob, Grep', skills: ['alpha-skill'] });
  assert.deepEqual(frontmatter(rendered.copilot[0].content), { name: 'sample-agent', description: agent.description, tools: ['read', 'search'], skills: ['alpha-skill'] });
  assert.deepEqual(frontmatter(rendered.cursor[0].content), { name: 'sample-agent', description: agent.description, readonly: true });
  assert.deepEqual(frontmatter(rendered.gemini[0].content), { name: 'sample-agent', description: agent.description });
  // OpenCode names the agent by its file and needs an explicit mode.
  assert.deepEqual(frontmatter(rendered.opencode[0].content), { description: agent.description, mode: 'all' });
});

test('a target says it enforces a field only when its file makes the host hold it', () => {
  const held = Object.fromEntries(Object.values(TARGETS).map(target => [target.id, [agent, profiler, fixer, researcher].map(sample => target.enforces(sample).join(' '))]));
  assert.deepEqual(held, {
    //        read and search            with a shell  edits     reads the network
    claude: ['tools autonomy network', 'tools', 'tools', 'tools autonomy'],
    openai: ['', '', '', ''],
    copilot: ['tools', 'tools', 'tools', 'tools'],
    gemini: ['', '', '', ''],
    opencode: ['', '', '', ''],
    cursor: ['autonomy', 'autonomy', '', 'autonomy'],
  });

  // Claude Code: the allowlist is the evidence. Read-only needs a list with nothing that
  // writes, and a shell writes; offline needs a list with no web tool and no shell.
  const claudeTools = sample => frontmatter(TARGETS.claude.render(sample)[0].content).tools.split(', ');
  assert.deepEqual(claudeTools(agent), ['Read', 'Glob', 'Grep']);
  assert.deepEqual(claudeTools(profiler), ['Read', 'Glob', 'Grep', 'Bash', 'PowerShell', 'Skill']);
  assert.deepEqual(claudeTools(fixer), ['Read', 'Glob', 'Grep', 'Edit', 'Write', 'NotebookEdit', 'Bash', 'PowerShell', 'Skill']);
  assert.deepEqual(claudeTools(researcher), ['Read', 'Glob', 'Grep', 'WebFetch', 'WebSearch']);
  const writers = ['Edit', 'Write', 'NotebookEdit', 'Bash', 'PowerShell', 'Skill'];
  const reachers = ['WebFetch', 'WebSearch', 'Bash', 'PowerShell', 'Skill'];
  for (const sample of [agent, profiler, fixer, researcher]) {
    const claims = TARGETS.claude.enforces(sample);
    if (claims.includes('autonomy')) assert.ok(!claudeTools(sample).some(tool => writers.includes(tool)));
    if (claims.includes('network')) assert.ok(!claudeTools(sample).some(tool => reachers.includes(tool)));
  }

  // Copilot: the list is the agent's capabilities, with `web` only when the network is allowed.
  const copilotTools = sample => frontmatter(TARGETS.copilot.render(sample)[0].content).tools;
  assert.deepEqual(copilotTools(profiler), ['read', 'search', 'execute']);
  assert.deepEqual(copilotTools(fixer), ['read', 'search', 'edit', 'execute']);
  assert.deepEqual(copilotTools(researcher), ['read', 'search', 'web']);

  // Cursor: the read-only flag is written exactly when the claim is made, and it has no tool list.
  for (const sample of [agent, profiler, fixer, researcher]) {
    const fields = frontmatter(TARGETS.cursor.render(sample)[0].content);
    assert.equal(fields.readonly, TARGETS.cursor.enforces(sample).includes('autonomy') ? true : undefined);
    assert.equal(fields.tools, undefined);
  }

  // A target that claims nothing writes no host setting that could be taken for one.
  assert.deepEqual(Object.keys(frontmatter(TARGETS.gemini.render(profiler)[0].content)), ['name', 'description']);
  assert.deepEqual(Object.keys(frontmatter(TARGETS.opencode.render(profiler)[0].content)), ['description', 'mode']);
  assert.deepEqual(TARGETS.openai.render(profiler)[0].content.split('\n').filter(line => /^[a-z_.]+ = /.test(line)).map(line => line.split(' = ')[0]),
    ['name', 'description', 'developer_instructions']);
});

test('every target gives the agent each rule with its alternative, and marks only what the host holds', () => {
  const text = (target, sample) => target.render(sample)[0].content.replaceAll('\\"', '"');
  for (const target of Object.values(TARGETS)) {
    for (const sample of [agent, profiler, fixer]) {
      const content = text(target, sample);
      const held = target.enforces(sample);
      assert.ok(content.includes(`- Tools: ${sample.tools.join(', ')}`), `${target.id} states the tools`);
      assert.ok(content.includes(`- Autonomy: ${sample.autonomy}. `) && content.includes('- Network: none. '), `${target.id} states autonomy and network`);
      for (const entry of [...sample.boundaries, ...LEFT_TO_A_PERSON]) {
        const line = content.split('\n').find(candidate => candidate.startsWith(`- ${entry.rule} ${entry.action}.`));
        assert.ok(line, `${target.id} carries ${entry.id}`);
        if (entry.rule === 'MUST NOT') assert.ok(line.includes(`Instead: ${entry.instead}.`), `${target.id} names the alternative to ${entry.id}`);
        const marked = entry.enforcedBy === 'host' && held.includes(entry.through);
        assert.equal(line.includes('This host enforces it'), marked, `${target.id} ${entry.id}`);
      }
      assert.equal(content.includes('This host gives you no others.'), held.includes('tools'), `${target.id} tools`);
      assert.equal(content.includes('This host blocks file edits and commands that change state.'), held.includes('autonomy'), `${target.id} autonomy`);
      assert.equal(content.includes('This host gives you no way to connect.'), held.includes('network'), `${target.id} network`);
    }
  }
  // The instruction text asks for a refusal that names the rule and the alternative.
  assert.match(text(TARGETS.gemini, agent), /When a rule below stops you, say which rule it is, do what it names instead, and carry on with the rest of the task\./);
});

test('the install plan lists the limits each chosen tool leaves to instruction', () => {
  const [install] = planInstall(parseArguments(['--agent', 'perf-review', '--target', 'cursor', 'claude', 'openai']));
  const open = Object.fromEntries(install.enforcement.map(entry => [entry.target, entry.limits.filter(limit => !limit.enforced).map(limit => limit.id)]));
  const shared = ['no-changelog', 'no-pull-request-comment', 'no-sending', 'no-work-item-sizing'];
  assert.deepEqual(open, {
    // Cursor's read-only flag holds the two read-only rules; nothing there holds the tool list or the network level.
    cursor: ['tools', 'network', 'no-chat-messages', ...shared],
    // Claude Code holds the tool list, but the agent keeps a shell, so the read-only rules rest on instruction.
    claude: ['autonomy', 'network', 'no-file-changes', 'no-state-changing-commands', 'no-chat-messages', ...shared],
    openai: ['tools', 'autonomy', 'network', 'no-file-changes', 'no-state-changing-commands', 'no-chat-messages', ...shared],
  });
  const lines = describeLimits(install.enforcement);
  assert.equal(lines[0], '  limits    enforced by the host: cursor: autonomy; claude: tools; openai: nothing');
  assert.equal(lines[1], '            resting on instruction alone:');
  assert.ok(lines.includes('              tools: read, search, execute and no others (cursor, openai)'));
  assert.ok(lines.includes('              MUST NOT edit, create or delete a file in the repository (claude, openai)'));
  assert.ok(lines.includes('              MUST NOT write a changelog (cursor, claude, openai)'));
  assert.equal(lines.length, 2 + 3 + 3 + shared.length);

  // Every MUST NOT rule of every agent appears for a host that enforces nothing.
  for (const name of ['bug-fixer', 'perf-optimize', 'perf-review']) {
    const [plan] = planInstall(parseArguments(['--agent', name, '--target', 'opencode']));
    const listed = plan.enforcement[0].limits.filter(limit => !limit.enforced).map(limit => limit.id);
    const rules = [...plan.agent.boundaries, ...LEFT_TO_A_PERSON].filter(entry => entry.rule === 'MUST NOT').map(entry => entry.id);
    assert.deepEqual(listed, ['tools', 'autonomy', 'network', ...rules], name);
  }
  assert.deepEqual(describeLimits([{ target: 'demo', held: ['tools'], limits: [{ id: 'tools', text: 'tools: read and no others', enforced: true }] }]),
    ['  limits    enforced by the host: demo: tools', '            every limit of this agent is enforced']);
});

test('the Codex file is valid TOML that keeps the instructions exactly', () => {
  const { content } = TARGETS.openai.render(agent)[0];
  assert.match(content, /^name = "sample-agent"\ndescription = "Reviews a change: use \\"carefully\\" when asked\."\ndeveloper_instructions = """\n/);
  // Undo the two escapes the writer applies and compare with the source text.
  const body = /developer_instructions = """\n([\s\S]*?)\n"""\n/.exec(content)[1].replaceAll('""\\"', '"""').replaceAll('\\\\', '\\');
  assert.ok(body.startsWith(agent.body));
  assert.ok(content.trimEnd().endsWith('# installed from Leotus-Richard/ai-toolkit: sample-agent 1.2.0'));
});

test('an install never replaces a file it did not write, and updates its own', t => {
  const directory = project(t);
  const rendered = TARGETS.claude.render(agent);
  assert.deepEqual(applyWrites(planWrites(directory, agent, rendered)).map(entry => entry.action), ['create']);
  assert.deepEqual(planWrites(directory, agent, rendered).map(entry => entry.action), ['unchanged']);
  const newer = { ...agent, version: '1.3.0', body: `${agent.body}\n\nNew step.` };
  assert.deepEqual(planWrites(directory, newer, TARGETS.claude.render(newer)).map(entry => entry.action), ['update'], 'our own file may be updated');

  const target = join(directory, '.claude', 'agents', 'sample-agent.md');
  writeFileSync(target, '---\nname: sample-agent\ndescription: Written by hand.\n---\n\nMine.\n');
  const plan = planWrites(directory, agent, rendered);
  assert.deepEqual(plan.map(entry => entry.action), ['conflict']);
  assert.throws(() => applyWrites(plan), /were not installed by this tool: \.claude\/agents\/sample-agent\.md.*--force/);
  assert.match(readFileSync(target, 'utf8'), /Mine\./, 'the hand-written file is untouched');
  assert.deepEqual(planWrites(directory, agent, rendered, { force: true }).map(entry => entry.action), ['update']);

  assert.throws(() => planWrites(directory, agent, [{ path: '../outside.md', mode: 'file', content: 'x' }]), /escapes the project/);
  assert.throws(() => planWrites(directory, agent, [{ path: '/etc/outside.md', mode: 'file', content: 'x' }]), /Unsafe path/);
});

test('a shared file gets one marked block per agent, replaced in place', () => {
  const first = mergeBlock('# Project notes\n\nKeep me.\n', 'sample-agent', 'Version one.');
  assert.match(first, /^# Project notes\n\nKeep me\.\n\n<!-- agent:sample-agent:start -->\nVersion one\.\n<!-- agent:sample-agent:end -->\n$/);
  const second = mergeBlock(first, 'sample-agent', 'Version two.');
  assert.ok(second.includes('Keep me.') && second.includes('Version two.') && !second.includes('Version one.'));
  assert.equal(mergeBlock(second, 'sample-agent', 'Version two.'), second, 'installing twice changes nothing');
  assert.equal(mergeBlock(null, 'sample-agent', 'Only.'), '<!-- agent:sample-agent:start -->\nOnly.\n<!-- agent:sample-agent:end -->\n');
  assert.throws(() => mergeBlock('<!-- agent:sample-agent:start -->\nhalf', 'sample-agent', 'x'), /markers for sample-agent are damaged/);
});

test('the skills command pins one ai-toolkit revision and refuses unsafe values', () => {
  assert.deepEqual(skillsCommand(agent, ['claude-code', 'cursor']), [
    'npx', '--yes', 'github:Leotus-Richard/ai-toolkit#v0.1.0', '--skill', 'alpha-skill', '--agent', 'claude-code', 'cursor', '--copy', '--yes',
  ]);
  for (const skills of [{ ...agent.skills, ref: 'v1; rm -rf x' }, { ...agent.skills, skills: ['a b'] }, { ...agent.skills, source: 'x/y && z' }]) {
    assert.throws(() => skillsCommand({ ...agent, skills }, ['claude-code']), /not safe to pass to a command/);
  }
});

test('the command installs the example agent for two tools and nothing for the others', t => {
  const directory = project(t);
  const run = args => spawnSync(process.execPath, [command, ...args], { encoding: 'utf8' });
  const preview = run(['--agent', 'bug-fixer', '--target', 'claude', 'openai', '--dir', directory, '--print']);
  assert.equal(preview.status, 0, preview.stderr);
  assert.match(preview.stdout, /create    \.claude\/agents\/bug-fixer\.md\n  create    \.codex\/agents\/bug-fixer\.toml\n  skills    npx --yes github:Leotus-Richard\/ai-toolkit#/);
  // The person is told which limits nothing but the instructions hold, before anything is written.
  assert.match(preview.stdout, /\n  limits    enforced by the host: claude: tools; openai: nothing\n            resting on instruction alone:\n              tools: read, search, edit, execute and no others \(openai\)\n/);
  assert.match(preview.stdout, /\n              MUST NOT commit, push or open a pull request unless the user asks \(claude, openai\)\n/);
  assert.match(preview.stdout, /\n              MUST NOT write a changelog \(claude, openai\)\n/);
  assert.deepEqual(readdirSync(directory), [], '--print changes nothing');

  const installed = run(['--agent', 'bug-fixer', '--target', 'claude', 'openai', '--dir', directory, '--no-skills']);
  assert.equal(installed.status, 0, installed.stderr);
  assert.deepEqual(readdirSync(directory).sort(), ['.claude', '.codex'], 'no file for a tool that was not named');
  assert.match(readFileSync(join(directory, '.claude', 'agents', 'bug-fixer.md'), 'utf8'), /^---\nname: bug-fixer\n/);
  assert.match(installed.stdout, /\n  limits    enforced by the host: claude: tools; openai: nothing\n/);
  assert.equal(run(['--agent', 'bug-fixer', '--dir', directory]).status, 1, 'no target is an error, not "all"');
  assert.equal(existsSync(join(directory, '.cursor')), false);
});

test('a file an earlier release installed is updated in place with the limits', t => {
  const directory = project(t);
  const run = args => spawnSync(process.execPath, [command, ...args], { encoding: 'utf8' });
  const target = join(directory, '.claude', 'agents', 'bug-fixer.md');
  mkdirSync(dirname(target), { recursive: true });
  // What 1.2.0 wrote: no tool list and a prose Boundaries section, with the marker of this installer.
  writeFileSync(target, '---\nname: bug-fixer\ndescription: An earlier release.\n---\n\n# Bug Fixer\n\n## Boundaries\n\n- Do not commit.\n\n<!-- installed from Leotus-Richard/ai-toolkit: bug-fixer 1.2.0 -->\n');
  const result = run(['--agent', 'bug-fixer', '--target', 'claude', '--dir', directory, '--no-skills']);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /update    \.claude\/agents\/bug-fixer\.md/);
  const content = readFileSync(target, 'utf8');
  assert.equal(frontmatter(content).tools, 'Read, Glob, Grep, Edit, Write, NotebookEdit, Bash, PowerShell, Skill');
  assert.equal(content.match(/^## Boundaries$/gm).length, 1);
  assert.match(content, /- MUST NOT commit, push or open a pull request unless the user asks\. Instead: /);
});

test('the command runs when npm starts it through its link', t => {
  const directory = project(t);
  const link = join(directory, 'node_modules', '.bin', 'agents');
  mkdirSync(dirname(link), { recursive: true });
  try { symlinkSync(command, link); }
  catch (error) { if (error.code !== 'EPERM') throw error; t.skip('no symlink privilege on this Windows runner'); return; }
  const result = spawnSync(process.execPath, [link, '--list'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Agents:\n  bug-fixer [\s\S]*Targets:\n  claude/);
});

test('the package npx fetches lists every file its command imports', () => {
  const manifest = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8'));
  const entry = manifest.bin.agents;
  assert.ok(readFileSync(join(repoRoot, entry), 'utf8').startsWith('#!/usr/bin/env node\n'));
  const covered = file => manifest.files.some(item => item === file || (item.endsWith('/') && file.startsWith(item)));
  const pending = [entry];
  for (const file of pending) {
    assert.ok(covered(file), `"files" leaves out ${file}`);
    for (const [, specifier] of readFileSync(join(repoRoot, file), 'utf8').matchAll(/from '(\.[^']+)'/g)) {
      const imported = join(dirname(file), specifier).replaceAll('\\', '/');
      if (!pending.includes(imported)) pending.push(imported);
    }
  }
  assert.ok(covered('agents/bug-fixer/AGENT.md') && covered('registry/agents.json'));
  // yaml is needed at run time, so it must be a dependency: npx does not install devDependencies.
  assert.ok(manifest.dependencies.yaml);
});
