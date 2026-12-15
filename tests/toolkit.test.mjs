import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const installer = fileURLToPath(new URL('../scripts/install.mjs', import.meta.url));

test('the toolkit updates a legacy agent marker without replacing unrelated files', t => {
  const cwd = mkdtempSync(join(tmpdir(), 'toolkit-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const run = () => execFileSync(process.execPath, [
    installer, 'agents', '--agent', 'bug-fixer', '--target', 'openai', '--no-skills',
  ], { cwd, stdio: 'pipe' });
  run();
  const path = join(cwd, '.codex', 'agents', 'bug-fixer.toml');
  const expected = readFileSync(path, 'utf8');
  assert.match(expected, /installed from Leotus-Richard\/ai-toolkit:/);
  writeFileSync(path, '# installed from Leotus-Richard/agents: bug-fixer 1.1.0\n');
  run();
  assert.equal(readFileSync(path, 'utf8'), expected);
  writeFileSync(path, '# handwritten\n');
  assert.throws(run);
  assert.equal(readFileSync(path, 'utf8'), '# handwritten\n');
});
