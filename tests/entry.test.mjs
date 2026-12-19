import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const expected = 'Sorry I\'m late — my GPS said \'recalculating\' so often I pulled over to support it emotionally, and neither of us found the office.';
test('writes the exact entry within 140 characters', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir }, encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  assert.equal(readFileSync(join(outputDir, 'entry.txt'), 'utf8'), expected + '\n');
  assert.ok(expected.length <= 140, `${expected.length} chars`);
  assert.ok(!expected.includes('\n'), 'single line');
  for (const cue of ["Sorry I'm late", 'recalculating', 'emotionally']) assert.ok(expected.includes(cue), cue);
});
