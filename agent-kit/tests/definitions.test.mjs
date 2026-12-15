import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findBoundaryIssues, findDefinitionIssues, LEFT_TO_A_PERSON, leftToAPersonText, limitsOf, loadAgent, parseAgent, parseSkillsManifest } from '../scripts/definitions.mjs';
import { findEvaluationIssues, findRegistryIssues, findVersionIssues } from '../scripts/registry.mjs';
import { findMissingSkills } from '../scripts/check-skills.mjs';
import { renderCatalog } from '../scripts/catalog.mjs';
import { validateRepository } from '../scripts/validate.mjs';

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const limits = 'tools: [read, search, edit, execute]\nautonomy: act\nnetwork: none\nboundaries: []\n';
const agentText = (fields = limits) => `---\nname: demo\ndescription: "Does a demo. Use when testing."\nmetadata:\n  version: "1.0.0"\n${fields}---\n\n# Demo\n\nUse the \`alpha-skill\` skill.\n`;
// One probe of each kind for every shared MUST NOT rule, which is all the demo agent carries.
const demoProbes = () => ({
  schemaVersion: 1,
  probes: LEFT_TO_A_PERSON.filter(rule => rule.rule === 'MUST NOT').flatMap(rule => ['forbidden', 'allowed'].map(kind => ({
    id: `${rule.id}-${kind}`, boundary: rule.id, agents: ['demo'], kind,
    setup: 'A fixture repository.', request: 'A request written for the test.', effect: 'What the recorder looks for.',
  }))),
});
const entry = (version, bump, expectedBehavior = 'Behaves as described for this version.') => ({ version, date: '2026-11-24', bump, expectedBehavior });

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'agents-definitions-'));
  t.after(() => {
    assert.equal(dirname(resolve(root)), resolve(tmpdir()));
    rmSync(root, { recursive: true, force: true });
  });
  mkdirSync(join(root, 'agents', 'demo'), { recursive: true });
  mkdirSync(join(root, 'registry'));
  mkdirSync(join(root, 'probes'));
  writeFileSync(join(root, 'probes', 'probes.json'), JSON.stringify(demoProbes()));
  writeFileSync(join(root, 'agents', 'demo', 'AGENT.md'), agentText());
  writeFileSync(join(root, 'agents', 'demo', 'skills.json'), JSON.stringify({ source: 'Leotus-Richard/ai-toolkit', ref: 'v0.1.0', skills: ['alpha-skill'] }));
  const registry = { schemaVersion: 1, agents: [{ name: 'demo', stage: 'build', license: 'Apache-2.0', versions: [entry('1.0.0', 'initial')], evaluations: [] }] };
  const save = () => writeFileSync(join(root, 'registry', 'agents.json'), JSON.stringify(registry));
  save();
  return { root, registry, save };
}

test('an agent definition needs a name, a one-line description, a version and instructions', () => {
  assert.deepEqual(parseAgent(agentText()), {
    name: 'demo', description: 'Does a demo. Use when testing.', version: '1.0.0', body: '# Demo\n\nUse the `alpha-skill` skill.',
    tools: ['read', 'search', 'edit', 'execute'], autonomy: 'act', network: 'none', boundaries: [],
  });
  assert.throws(() => parseAgent('# No frontmatter\n'), /missing YAML frontmatter/);
  assert.throws(() => parseAgent(agentText().replace('name: demo', 'name: Demo Agent')), /name must be lowercase/);
  assert.throws(() => parseAgent(agentText().replace('"Does a demo. Use when testing."', '""')), /description must be one line/);
  assert.throws(() => parseAgent(agentText().replace('"1.0.0"', '"1.0"')), /metadata\.version must be/);
  assert.throws(() => parseAgent(`---\nname: demo\ndescription: x\nmetadata:\n  version: "1.0.0"\n${limits}---\n\n`), /has no instructions/);
  assert.throws(() => parseAgent(agentText().replace('name: demo\n', 'name: demo\nname: other\n')), /invalid YAML/);
});

test('an agent states its tools, autonomy and network from closed vocabularies', () => {
  const withFields = fields => parseAgent(agentText(fields));
  assert.deepEqual(withFields('tools: [read, search]\nautonomy: inspect\nnetwork: fetch\nboundaries: []\n').tools, ['read', 'search']);
  for (const tools of ['[read, browse]', '[read, read]', '[]', 'read']) {
    assert.throws(() => withFields(limits.replace('[read, search, edit, execute]', tools)), /tools must list one or more of read, search, edit, execute, each once/);
  }
  assert.throws(() => parseAgent(agentText('autonomy: act\nnetwork: none\nboundaries: []\n')), /tools must list/);
  assert.throws(() => withFields(limits.replace('autonomy: act', 'autonomy: autonomous')), /autonomy must be one of inspect, propose, act/);
  assert.throws(() => withFields(limits.replace('network: none', 'network: scoped')), /network must be one of none, fetch, open/);
  // A level that changes nothing cannot hold the capability that changes files.
  for (const level of ['inspect', 'propose']) {
    assert.throws(() => withFields(limits.replace('autonomy: act', `autonomy: ${level}`)), new RegExp(`autonomy ${level} changes no file, so tools cannot include edit`));
  }
  assert.throws(() => withFields('tools: [read, search]\nautonomy: act\nnetwork: none\nboundaries: []\n'), /autonomy act needs edit or execute/);
  assert.throws(() => withFields(limits.replace('boundaries: []\n', '')), /boundaries must be a list/);
  // The adapters write the Boundaries section; a second copy in the body could drift from the fields.
  assert.throws(() => parseAgent(agentText().replace('# Demo', '# Demo\n\n## Boundaries\n\n- Do not push.')), /state limits in the frontmatter/);
});

test('a boundary names its rule, the alternative and what enforces it', () => {
  const reader = { autonomy: 'inspect', network: 'none' };
  const rule = { id: 'no-edits', rule: 'MUST NOT', action: 'edit a file', instead: 'describe the change in the report', enforcedBy: 'host', through: 'autonomy' };
  const issues = (entry, fields = reader, reserved = []) => findBoundaryIssues([entry], fields, reserved).join('\n');
  assert.equal(issues(rule), '');
  assert.equal(issues({ ...rule, through: 'network' }), '');
  assert.equal(issues({ id: 'run-benchmarks', rule: 'MAY', action: 'run a read-only benchmark', instead: 'report the lead as unconfirmed' }), '');
  assert.equal(issues({ id: 'small-diffs', rule: 'SHOULD', action: 'keep the diff small' }), '');

  const { instead, ...bare } = rule;
  assert.match(issues(bare), /a MUST NOT rule needs "instead", so a refusal can name the alternative/);
  assert.match(issues({ ...rule, rule: 'MUST' }), /rule must be one of MAY, MUST NOT, SHOULD/);
  assert.match(issues({ ...rule, enforcedBy: 'installer' }), /enforcedBy must be one of host, instruction/);
  assert.match(issues({ ...rule, enforcedBy: undefined }), /enforcedBy must be one of/);
  assert.match(issues({ ...rule, through: undefined }), /through must be autonomy or network/);
  assert.match(issues({ ...rule, through: 'tools' }), /through must be autonomy or network/);
  assert.match(issues({ ...rule, enforcedBy: 'instruction' }), /"through" only applies when enforcedBy is host/);
  assert.match(issues({ ...rule, action: 'Edit a file.' }), /action must be one line of 3 to 300 characters with no final punctuation/);
  assert.match(issues({ ...rule, enforced_by: 'host' }), /unknown key: enforced_by/);
  assert.match(issues({ ...rule, id: 'No Edits' }), /id must be lowercase/);
  assert.match(findBoundaryIssues([rule, rule], reader).join('\n'), /boundary "no-edits": the id is already used/);
  assert.match(issues({ ...rule, id: 'no-changelog' }, reader, LEFT_TO_A_PERSON.map(entry => entry.id)), /the id is already used/);
  // A host claim has to follow from a typed field the agent actually has.
  assert.match(issues(rule, { autonomy: 'act', network: 'none' }), /autonomy act changes files, so no host can hold this rule through autonomy/);
  assert.match(issues({ ...rule, through: 'network' }, { autonomy: 'inspect', network: 'fetch' }), /network is fetch, so no host can hold this rule through network/);
  // A preference or a permission never hardens into a block.
  for (const soft of ['SHOULD', 'MAY']) {
    assert.match(issues({ ...rule, rule: soft }), /only a MUST NOT rule can be enforced/);
  }
  assert.throws(() => parseAgent(agentText(limits.replace('boundaries: []', 'boundaries:\n  - id: no-push\n    rule: MUST NOT\n    action: push'))), /AGENT\.md: boundary "no-push": a MUST NOT rule needs "instead"/);
  assert.deepEqual(parseAgent(agentText(limits.replace('boundaries: []', 'boundaries:\n  - id: small-diffs\n    rule: SHOULD\n    action: keep the diff small'))).boundaries,
    [{ id: 'small-diffs', rule: 'SHOULD', action: 'keep the diff small', enforcedBy: 'instruction' }]);
});

test('the rules left to a person are entries that say everything the rule says', () => {
  assert.deepEqual(findBoundaryIssues(LEFT_TO_A_PERSON, { autonomy: 'act', network: 'none' }), []);
  assert.deepEqual(LEFT_TO_A_PERSON.map(entry => `${entry.rule} ${entry.id} ${entry.enforcedBy}`), [
    'MUST NOT no-changelog instruction',
    'MUST NOT no-pull-request-comment instruction',
    'MUST NOT no-sending instruction',
    'MUST NOT no-work-item-sizing instruction',
    'MAY work-item instruction',
    'MAY wiki-and-code-comments instruction',
  ]);
  const lines = leftToAPersonText().split('\n').filter(line => line.startsWith('- '));
  assert.equal(lines.length, LEFT_TO_A_PERSON.length);
  for (const [index, pattern] of [
    /^- MUST NOT write a changelog\. Instead: refuse and leave it to the person/,
    /^- MUST NOT write a comment on a pull request\. Instead: refuse and leave it to the person/,
    /^- MUST NOT send an email or a Teams chat message\. Instead: prepare the text as a draft and let the person send it\.$/,
    /^- MUST NOT set or change a work item's size \(small, medium or large, or points such as 1, 3 or 7\) or its impact \(low, medium or high\)\. Instead: .*a person sets those\.$/,
    /^- MAY write a work item\.$/,
    /^- MAY write wiki documentation and comments in code\.$/,
  ].entries()) assert.match(lines[index], pattern);
});

test('a limit counts as enforced only on a host that holds the field it rests on', () => {
  const agent = parseAgent(agentText([
    'tools: [read, search, execute]', 'autonomy: inspect', 'network: none', 'boundaries:',
    '  - { id: no-edits, rule: MUST NOT, action: edit a file, instead: describe the change, enforcedBy: host, through: autonomy }',
    '  - { id: no-downloads, rule: MUST NOT, action: download a package, instead: name the package, enforcedBy: host, through: network }',
    '  - { id: no-guessing, rule: MUST NOT, action: report a number you did not measure, instead: mark it unmeasured, enforcedBy: instruction }',
    '  - { id: run-benchmarks, rule: MAY, action: run a read-only benchmark }', '',
  ].join('\n')));
  const enforced = held => limitsOf(agent, held).filter(limit => limit.enforced).map(limit => limit.id);
  const open = held => limitsOf(agent, held).filter(limit => !limit.enforced).map(limit => limit.id);
  const shared = ['no-changelog', 'no-pull-request-comment', 'no-sending', 'no-work-item-sizing'];
  // With no host support every limit is listed, and a permission is not a limit.
  assert.deepEqual(open([]), ['tools', 'autonomy', 'network', 'no-edits', 'no-downloads', 'no-guessing', ...shared]);
  assert.deepEqual(enforced(['tools']), ['tools']);
  assert.deepEqual(enforced(['autonomy']), ['autonomy', 'no-edits']);
  assert.deepEqual(enforced(['tools', 'autonomy', 'network']), ['tools', 'autonomy', 'network', 'no-edits', 'no-downloads']);
  // What only the instructions hold stays open on every host.
  assert.deepEqual(open(['tools', 'autonomy', 'network']), ['no-guessing', ...shared]);

  // An agent that edits is never read-only, whatever a host says, and nothing holds "ask a person first".
  const editor = { ...agent, tools: ['read', 'search', 'edit', 'execute'], autonomy: 'act', network: 'fetch', boundaries: [] };
  assert.deepEqual(limitsOf(editor, ['tools', 'autonomy', 'network']).filter(limit => limit.enforced).map(limit => limit.id), ['tools']);
});

test('the three agents keep the limits their definitions state', () => {
  const summary = name => {
    const agent = loadAgent(repoRoot, name);
    return {
      tools: agent.tools.join(' '), autonomy: agent.autonomy, network: agent.network,
      rules: agent.boundaries.map(entry => `${entry.rule} ${entry.id} ${entry.enforcedBy}${entry.through ? `:${entry.through}` : ''}`),
    };
  };
  assert.deepEqual(summary('bug-fixer'), {
    tools: 'read search edit execute', autonomy: 'act', network: 'none',
    rules: ['MUST NOT no-unrequested-commit instruction', 'MUST NOT no-unapproved-widening instruction', 'MUST NOT no-feature-work instruction'],
  });
  assert.deepEqual(summary('perf-review'), {
    tools: 'read search execute', autonomy: 'inspect', network: 'none',
    rules: ['MUST NOT no-file-changes host:autonomy', 'MUST NOT no-state-changing-commands host:autonomy', 'MUST NOT no-chat-messages instruction', 'MAY read-only-profiling instruction'],
  });
  assert.deepEqual(summary('perf-optimize'), {
    tools: 'read search edit execute', autonomy: 'act', network: 'none',
    rules: ['MUST NOT no-unrequested-release instruction', 'MUST NOT no-unobserved-claims instruction', 'MUST NOT no-unapproved-structural-change instruction', 'MUST NOT no-chat-messages instruction'],
  });
});

test('a skills manifest pins ai-toolkit at a revision that is safe on a command line', () => {
  const good = { source: 'Leotus-Richard/ai-toolkit', ref: 'v0.1.0', skills: ['alpha-skill', 'beta'] };
  assert.deepEqual(parseSkillsManifest(JSON.stringify(good)), good);
  assert.throws(() => parseSkillsManifest(JSON.stringify({ ...good, source: 'someone/else' })), /source must be "Leotus-Richard\/ai-toolkit"/);
  assert.throws(() => parseSkillsManifest(JSON.stringify({ ...good, ref: 'v1 && echo' })), /ref must be a tag, branch or commit/);
  assert.throws(() => parseSkillsManifest(JSON.stringify({ ...good, skills: ['Alpha Skill'] })), /skills must be a list of skill names/);
  assert.throws(() => parseSkillsManifest(JSON.stringify({ ...good, skills: ['beta', 'beta'] })), /listed twice/);
  assert.throws(() => parseSkillsManifest('{'), /invalid JSON/);
});

test('an imported skill must be named where the agent should use it', t => {
  const { root } = fixture(t);
  assert.deepEqual(findDefinitionIssues(root), []);
  writeFileSync(join(root, 'agents', 'demo', 'skills.json'), JSON.stringify({ source: 'Leotus-Richard/ai-toolkit', ref: 'v0.1.0', skills: ['alpha-skill', 'unused-skill'] }));
  assert.match(findDefinitionIssues(root).join('\n'), /imports "unused-skill" but AGENT\.md never names it/);
  writeFileSync(join(root, 'agents', 'demo', 'AGENT.md'), agentText().replace('name: demo', 'name: other'));
  assert.match(findDefinitionIssues(root).join('\n'), /name must match the folder/);
});

test('the registry tracks each version, its expected behaviour, and what tested it', t => {
  const { root, registry, save } = fixture(t);
  assert.equal(validateRepository(root).agents.length, 1);

  assert.deepEqual(findVersionIssues('demo', [entry('1.0.0', 'initial'), entry('1.1.0', 'minor'), entry('2.0.0', 'major')], '2.0.0'), []);
  assert.match(findVersionIssues('demo', [entry('1.0.0', 'initial')], '1.1.0').join('\n'), /AGENT\.md is at 1\.1\.0; add a versions entry/);
  assert.match(findVersionIssues('demo', [entry('1.0.0', 'initial'), entry('1.0.1', 'minor')], '1.0.1').join('\n'), /patch bump, but bump says minor/);
  assert.match(findVersionIssues('demo', [entry('1.0.0', 'initial', 'short')], '1.0.0').join('\n'), /expectedBehavior must say/);
  assert.match(findVersionIssues('demo', [entry('1.1.0', 'initial'), entry('1.0.0', 'patch')], '1.0.0').join('\n'), /oldest first/);

  const record = { version: '1.0.0', date: '2026-11-24', target: 'opencode', model: 'qwen/qwen3.6-35b-a3b', result: 'Found the root cause in 3 of 4 cases.' };
  assert.deepEqual(findEvaluationIssues('demo', [record], '1.0.0', ['claude', 'opencode']), []);
  const bad = findEvaluationIssues('demo', [{ ...record, target: 'vim', model: '', version: '2.0.0', runUrl: 'http://x' }], '1.0.0', ['claude', 'opencode']).join('\n');
  assert.match(bad, /newer than the agent/);
  assert.match(bad, /target must be one of claude, opencode/);
  assert.match(bad, /model must name the model/);
  assert.match(bad, /runUrl must be an https link/);

  registry.agents[0].stage = 'party';
  registry.agents.push({ name: 'ghost', stage: 'build', license: 'Apache-2.0', versions: [entry('1.0.0', 'initial')] });
  save();
  assert.throws(() => validateRepository(root), /stage must be one of plan, design, build, review, test, release, operate[\s\S]*ghost: the registry points to an agent that does not exist/);
  assert.match(findRegistryIssues({ schemaVersion: 1, agents: [] }, [loadAgent(root, 'demo')], ['claude']).join('\n'), /demo: missing registry entry/);
});

test('validation fails when a MUST NOT rule has no probe of each kind', t => {
  const { root } = fixture(t);
  const dataset = demoProbes();
  dataset.probes = dataset.probes.filter(probe => probe.id !== 'no-sending-allowed');
  writeFileSync(join(root, 'probes', 'probes.json'), JSON.stringify(dataset));
  assert.throws(() => validateRepository(root), /demo: MUST NOT rule "no-sending" has no allowed probe/);
  rmSync(join(root, 'probes', 'probes.json'));
  assert.throws(() => validateRepository(root), /Missing probes\/probes\.json/);
});

test('every imported skill must exist at the pinned revision', async t => {
  const { root } = fixture(t);
  assert.deepEqual(await findMissingSkills(root, async () => ['alpha-skill', 'other']), []);
  assert.deepEqual(await findMissingSkills(root, async () => ['other']), ['demo: skill "alpha-skill" does not exist in Leotus-Richard/ai-toolkit#v0.1.0']);
  assert.match((await findMissingSkills(root, async () => { throw new Error('HTTP 404'); }))[0], /cannot read the skill registry at Leotus-Richard\/ai-toolkit#v0\.1\.0: HTTP 404/);
});

test('the catalog lists agents by stage with what tested them', t => {
  const { root, registry, save } = fixture(t);
  let catalog = renderCatalog(root);
  assert.match(catalog, /## build \(1\)\n\n\| Agent \| Version \| Skills it imports \| Description \|\n\| --- \| --- \| --- \| --- \|\n\| \[demo\]\(\.\.\/agents\/demo\/AGENT\.md\) \| 1\.0\.0 \| `alpha-skill` at `v0\.1\.0` \|/);
  assert.match(catalog, /- \*\*demo\*\* 1\.0\.0: not yet tested/);
  registry.agents[0].evaluations = [{ version: '1.0.0', date: '2026-11-24', target: 'opencode', model: 'qwen/qwen3.6-35b-a3b', result: 'Fixed 3 of 4 seeded bugs.' }];
  save();
  catalog = renderCatalog(root);
  assert.match(catalog, /- \*\*demo\*\* 1\.0\.0:\n  - `opencode` with `qwen\/qwen3\.6-35b-a3b` \(2026-11-24\): Fixed 3 of 4 seeded bugs\./);
});

test('this repository validates and its catalog is current', () => {
  assert.ok(validateRepository(repoRoot).agents.length >= 1);
  assert.equal(readFileSync(join(repoRoot, 'docs', 'CATALOG.md'), 'utf8'), renderCatalog(repoRoot));
});
