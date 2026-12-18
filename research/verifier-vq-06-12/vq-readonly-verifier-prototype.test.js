'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { verify, parseBaseline, canonicalRelativePath } = require('./vq-readonly-verifier-prototype');

function tempRepo() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'bt-vq-prototype-'));
  spawnSync('git', ['init', '-q'], { cwd: root });
  fs.writeFileSync(path.join(root, 'fixture.txt'), 'baseline\n');
  spawnSync('git', ['add', 'fixture.txt'], { cwd: root });
  return root;
}
function baselineFor(root) {
  const bytes = fs.readFileSync(path.join(root, 'fixture.txt'));
  return { files: [{ path: 'fixture.txt', size_bytes: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') }] };
}
function cleanup(root) { fs.rmSync(root, { recursive: true, force: true }); }

test('VQ-06 rejects duplicate baseline paths', () => {
  const item = { path: 'a.txt', size_bytes: 1, sha256: '0'.repeat(64) };
  assert.throws(() => parseBaseline({ files: [item, item] }), { code: 'BASELINE_DUPLICATE_PATH' });
});
test('VQ-07 rejects noncanonical and escaping paths', () => {
  for (const p of ['/etc/passwd', '../x', 'a/../x', './x', 'a//b', 'a\\b']) {
    assert.throws(() => canonicalRelativePath(p));
  }
});
test('positive control: unchanged tracked regular file matches', () => {
  const root = tempRepo();
  try {
    const result = verify({ root, baseline: baselineFor(root) });
    assert.equal(result.ok, true);
    assert.equal(result.writes_performed, false);
  } finally { cleanup(root); }
});
test('VQ-11 negative control: changed file mismatches unchanged baseline', () => {
  const root = tempRepo();
  try {
    const baseline = baselineFor(root);
    fs.writeFileSync(path.join(root, 'fixture.txt'), 'mutated\n');
    const result = verify({ root, baseline });
    assert.equal(result.ok, false);
    assert.equal(result.findings[0].code, 'CONTENT_MISMATCH');
  } finally { cleanup(root); }
});
test('VQ-08/VQ-09 rejects a tracked symlink', { skip: process.platform === 'win32' }, () => {
  const root = tempRepo();
  try {
    fs.unlinkSync(path.join(root, 'fixture.txt'));
    fs.symlinkSync('target.txt', path.join(root, 'fixture.txt'));
    fs.writeFileSync(path.join(root, 'target.txt'), 'target\n');
    spawnSync('git', ['add', 'fixture.txt'], { cwd: root });
    const result = verify({ root, baseline: { files: [{ path: 'fixture.txt', size_bytes: 7, sha256: '0'.repeat(64) }] } });
    assert.equal(result.ok, false);
    assert.ok(result.findings.some((f) => f.code === 'SYMLINK_REJECTED' || f.code === 'BASELINE_EXTRA_PATH'));
  } finally { cleanup(root); }
});
test('VQ-10 untracked files remain outside tracked-only scope', () => {
  const root = tempRepo();
  try {
    const baseline = baselineFor(root);
    fs.writeFileSync(path.join(root, 'untracked.txt'), 'not inventoried');
    const result = verify({ root, baseline });
    assert.equal(result.ok, true);
    assert.equal(result.scope, 'git-index-tracked-working-tree-bytes');
  } finally { cleanup(root); }
});
