'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { verify, parseBaseline, canonicalRelativePath, decodeGitPathBytes } = require('./vq-readonly-verifier-candidate-v2');

function repo() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'bt-vq-v2-'));
  spawnSync('git', ['init', '-q'], { cwd: root });
  fs.mkdirSync(path.join(root, 'sub'));
  fs.writeFileSync(path.join(root, 'sub', 'file.txt'), 'baseline\n');
  spawnSync('git', ['add', 'sub/file.txt'], { cwd: root });
  return root;
}
function baseline(root) {
  const b = fs.readFileSync(path.join(root, 'sub', 'file.txt'));
  return { files: [{ path: 'sub/file.txt', size_bytes: b.length, sha256: crypto.createHash('sha256').update(b).digest('hex') }] };
}
function clean(root) { fs.rmSync(root, { recursive: true, force: true }); }

test('rejects malformed UTF-8 raw Git path bytes', () => {
  assert.throws(() => decodeGitPathBytes(Buffer.from([0x62, 0x61, 0x64, 0xff])), { code: 'GIT_PATH_INVALID_UTF8' });
});
test('rejects Unicode paths explicitly instead of replacement decoding or normalization', () => {
  assert.throws(() => decodeGitPathBytes(Buffer.from('é.txt')), { code: 'GIT_PATH_NON_ASCII' });
});
test('rejects case-fold collisions in baseline', () => {
  const x = { size_bytes: 0, sha256: '0'.repeat(64) };
  assert.throws(() => parseBaseline({ files: [{ path: 'Case.txt', ...x }, { path: 'case.txt', ...x }] }), { code: 'BASELINE_CASE_COLLISION' });
});
test('rejects noncanonical and unsafe path segments', () => {
  for (const p of ['/etc/passwd', '../x', 'a/../x', './x', 'a//b', 'a\\b', 'dir name/x', 'a./b']) assert.throws(() => canonicalRelativePath(p));
});
test('positive control: unchanged nested tracked regular file verifies', () => {
  const root = repo();
  try { assert.equal(verify({ root, baseline: baseline(root) }).ok, true); }
  finally { clean(root); }
});
test('negative control: content mutation is detected', () => {
  const root = repo();
  try {
    const b = baseline(root);
    fs.writeFileSync(path.join(root, 'sub', 'file.txt'), 'mutated\n');
    const r = verify({ root, baseline: b });
    assert.equal(r.ok, false);
    assert.ok(r.findings.some(x => x.code === 'CONTENT_MISMATCH'));
  } finally { clean(root); }
});
test('rejects a symlink in a parent directory', { skip: process.platform !== 'linux' }, () => {
  const root = repo();
  try {
    const b = baseline(root);
    fs.renameSync(path.join(root, 'sub'), path.join(root, 'sub-real'));
    fs.symlinkSync('sub-real', path.join(root, 'sub'));
    const r = verify({ root, baseline: b });
    assert.equal(r.ok, false);
    assert.ok(r.findings.some(x => x.code === 'SYMLINK_OR_PARENT_REJECTED'));
  } finally { clean(root); }
});
test('explicitly fails closed on unsupported platforms', () => {
  if (process.platform === 'linux' && fs.existsSync('/proc/self/fd')) return;
  const r = verify({ root: '.', baseline: { files: [] } });
  assert.equal(r.ok, false);
  assert.equal(r.findings[0].code, 'PLATFORM_UNSUPPORTED_FAIL_CLOSED');
});
