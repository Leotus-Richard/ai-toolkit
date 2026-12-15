import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { strFromU8, unzipSync } from 'fflate';
import { createAgentOutputs, LEFT_TO_A_PERSON, PROJECT_HOSTS } from '../scripts/build-agents.mjs';
import { PERPLEXITY_LIMITS } from '../scripts/archives.mjs';
import { collectSkillFiles, createCatalog, readSkillFrontmatter } from '../scripts/catalog.mjs';
import { resolveInstallSet } from '../scripts/dependencies.mjs';
import { LEFT_TO_A_PERSON as RULES } from '../agent-kit/scripts/definitions.mjs';

const root = resolve(import.meta.dirname, '..');
const roles = ['ci-triage', 'deep-learning', 'deep-review', 'iac', 'rapid-onboarding', 'recursive-review', 'skill-evaluator', 'spec-architect', 'sre', 'tpm', 'verification'];

test('the text every role carries is rendered from the rules left to a person, one line each', () => {
  // The entries are the one statement of the rule; agent-kit renders the same ones.
  assert.deepEqual(RULES.map(rule => `${rule.rule} ${rule.id}`), [
    'MUST NOT no-changelog', 'MUST NOT no-pull-request-comment', 'MUST NOT no-sending', 'MUST NOT no-work-item-sizing',
    'MAY work-item', 'MAY wiki-and-code-comments',
  ]);
  const lines = LEFT_TO_A_PERSON.split('\n');
  for (const rule of RULES) {
    const line = lines.find(candidate => candidate.startsWith(`- ${rule.rule} ${rule.action}.`));
    assert.ok(line, `${rule.id} is stated`);
    // A prohibition names what to do instead, so a refusal can say so.
    if (rule.rule === 'MUST NOT') assert.ok(line.endsWith(` Instead: ${rule.instead}.`), `${rule.id} names the alternative`);
  }
  // Everything the rule said as one paragraph is still said.
  for (const phrase of [
    'Some writing and some judgments belong to a person.',
    'MUST NOT write a changelog.', 'MUST NOT write a comment on a pull request.', 'written for people to understand the work',
    'MUST NOT send an email or a Teams chat message. Instead: prepare the text as a draft and let the person send it.',
    "MUST NOT set or change a work item's size (small, medium or large, or points such as 1, 3 or 7) or its impact (low, medium or high).",
    'a person sets those', 'MAY write a work item.', 'MAY write wiki documentation and comments in code.',
  ]) assert.ok(LEFT_TO_A_PERSON.includes(phrase), phrase);
});

test('native profiles, portable prompts and Perplexity uploads carry the actual skill closure', async () => {
  const catalog = await createCatalog(root);
  const outputs = await createAgentOutputs(root, catalog);
  const packages = new Map(outputs.map(({ path, bytes }) => [path, unzipSync(bytes)]));
  assert.deepEqual((await readdir(join(root, 'agents'))).sort(), roles.map(role => role + '.md'));
  assert.equal(packages.size, Object.keys(PROJECT_HOSTS).length + roles.length + 1);
  const portable = packages.get('dist/agents/ai-agents-portable.zip');
  for (const role of roles) {
    const source = await readFile(join(root, 'agents', role + '.md'), 'utf8');
    const profile = readSkillFrontmatter(source);
    assert.ok(profile.skills.includes('enterprise-agent-architecture'), role + ' needs the governance standard');
    if (role === 'sre' || role === 'spec-architect') {
      assert.ok(profile.skills.includes('reliability-design-review'), role + ' needs the shared reliability review in its standalone package');
    }
    const inspectOnly = ['ci-triage', 'deep-review', 'sre'].includes(role);
    const canEdit = ['tpm', 'rapid-onboarding', 'deep-learning', 'spec-architect', 'recursive-review', 'iac'].includes(role);
    const canExecute = ['verification', 'skill-evaluator', 'recursive-review', 'iac'].includes(role);
    assert.deepEqual(profile.tools, ['read', 'search', ...(canEdit ? ['edit'] : []), ...(canExecute ? ['execute'] : [])]);
    const closure = resolveInstallSet(catalog.skills, profile.skills).skills;
    if (role === 'tpm') {
      for (const skill of ['technical-program-management', 'workplace-evidence', 'agile-work-hierarchy', 'status-updates', 'voice-profile']) {
        assert.ok(closure.includes(skill), 'TPM needs ' + skill + ' in every host package');
      }
    }
    const uploadPath = 'dist/agents/agent-' + role + '-perplexity.zip';
    const upload = packages.get(uploadPath);
    const entry = strFromU8(upload['SKILL.md']);
    assert.equal(readSkillFrontmatter(entry).name, 'agent-' + role);
    assert.deepEqual(Object.keys(upload).filter(name => name.split('/').at(-1) === 'SKILL.md'), ['SKILL.md']);
    assert.ok(Object.keys(upload).length <= PERPLEXITY_LIMITS.maxFiles);
    assert.ok(Object.values(upload).reduce((sum, bytes) => sum + bytes.length, 0) <= PERPLEXITY_LIMITS.maxUncompressedBytes);
    assert.ok(outputs.find(item => item.path === uploadPath).bytes.length <= PERPLEXITY_LIMITS.maxArchiveBytes);
    assert.ok(upload['LICENSE.txt']);
    const prompt = strFromU8(portable['prompts/' + role + '.md']);
    assert.ok(entry.includes(LEFT_TO_A_PERSON) && prompt.includes(LEFT_TO_A_PERSON), role + ' leaves changelogs, pull request comments, sending and work-item sizing to a person');
    for (const name of closure) {
      assert.ok(entry.includes('required-skills/' + name + '/' + name + '.md'));
      const files = await collectSkillFiles(join(root, 'skills', name));
      for (const file of files) {
        const uploadFile = file.path === 'SKILL.md' ? name + '.md' : file.path;
        assert.deepEqual(Buffer.from(upload['required-skills/' + name + '/' + uploadFile]), file.bytes);
        assert.deepEqual(Buffer.from(portable['skills/' + name + '/' + file.path]), file.bytes);
        if (file.path === 'SKILL.md' || file.path.endsWith('-schema.json')) {
          assert.ok(prompt.includes(file.bytes.toString('utf8')));
        }
      }
    }
    for (const [host, layout] of Object.entries(PROJECT_HOSTS)) {
      const files = packages.get('dist/agents/ai-agents-' + host + '.zip');
      const config = strFromU8(files[layout.agents + '/' + role + layout.suffix]);
      if (host === 'codex') {
        const fields = Object.fromEntries(config.trimEnd().split('\n').map(line => {
          const i = line.indexOf(' = ');
          return [line.slice(0, i), JSON.parse(line.slice(i + 3))];
        }));
        assert.equal(fields.name, role);
        assert.equal(fields.description, profile.description);
        assert.ok(fields.developer_instructions.includes(source.split('---').at(-1).trim()));
        assert.ok(fields.developer_instructions.includes(LEFT_TO_A_PERSON));
        assert.equal(fields.model, undefined);
        assert.equal(fields.sandbox_mode, undefined);
        assert.equal(fields['features.request_permissions_tool'], inspectOnly ? false : undefined);
      } else {
        const fields = readSkillFrontmatter(config);
        assert.equal(fields.name, role);
        assert.equal(fields.description, profile.description);
        assert.equal(fields.model, undefined);
        assert.ok(config.includes(LEFT_TO_A_PERSON));
        if (host === 'gemini-cli') assert.equal(fields.kind, 'local');
        if (host === 'github-copilot') assert.deepEqual(fields.tools, profile.tools);
        if (host === 'claude-code') {
          assert.deepEqual(fields.tools.split(', '), ['Read', 'Glob', 'Grep', ...(canEdit ? ['Edit', 'Write'] : []), ...(canExecute ? ['Bash'] : [])]);
        }
        if (host === 'gemini-cli') {
          assert.deepEqual(fields.tools, ['read_file', 'list_directory', 'glob', 'grep_search', ...(canEdit ? ['replace', 'write_file'] : []), ...(canExecute ? ['run_shell_command'] : [])]);
        }
        if (host === 'cursor') assert.equal(fields.readonly, inspectOnly ? true : undefined);
        if (host === 'opencode') assert.equal(fields.mode, 'subagent');
      }
      for (const name of profile.skills) assert.ok(config.includes(layout.skills + '/' + name + '/SKILL.md'));
      for (const name of closure) {
        const prefix = 'skills/' + name + '/';
        for (const path of Object.keys(portable).filter(path => path.startsWith(prefix))) {
          assert.deepEqual(files[layout.skills + '/' + path.slice('skills/'.length)], portable[path]);
        }
      }
    }
  }
  for (const archive of packages.values()) {
    assert.ok(Object.keys(archive).every(path => path.toLowerCase().split('/').at(-1) !== 'memory.md'));
  }
});
