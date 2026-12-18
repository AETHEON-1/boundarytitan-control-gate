#!/usr/bin/env node
'use strict';

// Isolated read-only reference prototype. Not production code.
// It has no manifest generation or write mode.

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');

function fail(code, message) {
  const error = new Error(message);
  error.code = code;
  throw error;
}

function canonicalRelativePath(value) {
  if (typeof value !== 'string' || value.length === 0) fail('PATH_INVALID', 'path must be non-empty');
  if (value.includes('\\')) fail('PATH_NONCANONICAL', 'backslash separator rejected');
  if (value.startsWith('/') || /^[A-Za-z]:/.test(value)) fail('PATH_ABSOLUTE', 'absolute path rejected');
  const parts = value.split('/');
  if (parts.some((part) => part === '' || part === '.' || part === '..')) {
    fail('PATH_NONCANONICAL', 'empty, dot, or parent segment rejected');
  }
  if (path.posix.normalize(value) !== value) fail('PATH_NONCANONICAL', 'noncanonical path rejected');
  return value;
}

function parseBaseline(baseline) {
  if (!baseline || typeof baseline !== 'object' || !Array.isArray(baseline.files)) {
    fail('BASELINE_INVALID', 'baseline must contain a files array');
  }
  const entries = new Map();
  for (const item of baseline.files) {
    if (!item || typeof item !== 'object') fail('ENTRY_INVALID', 'entry must be an object');
    const file = canonicalRelativePath(item.path);
    if (entries.has(file)) fail('BASELINE_DUPLICATE_PATH', 'duplicate path: ' + file);
    if (!Number.isSafeInteger(item.size_bytes) || item.size_bytes < 0) {
      fail('ENTRY_INVALID', 'invalid size_bytes: ' + file);
    }
    if (typeof item.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(item.sha256)) {
      fail('ENTRY_INVALID', 'invalid sha256: ' + file);
    }
    entries.set(file, { size_bytes: item.size_bytes, sha256: item.sha256 });
  }
  return entries;
}

function gitTrackedPaths(root) {
  const result = spawnSync('git', ['ls-files', '-z', '--cached'], {
    cwd: root, encoding: 'buffer', maxBuffer: 16 * 1024 * 1024
  });
  if (result.error) fail('GIT_INVENTORY_ERROR', result.error.message);
  if (result.status !== 0) fail('GIT_INVENTORY_ERROR', String(result.stderr || 'git ls-files failed'));
  return result.stdout.toString('utf8').split('\0').filter(Boolean).map(canonicalRelativePath);
}

function insideRoot(rootReal, targetReal) {
  const rel = path.relative(rootReal, targetReal);
  return rel !== '' && rel !== '..' && !rel.startsWith('..' + path.sep) && !path.isAbsolute(rel);
}

function inspectRegularFile(rootReal, relativePath) {
  const fullPath = path.join(rootReal, ...relativePath.split('/'));
  let before;
  try { before = fs.lstatSync(fullPath, { bigint: true }); }
  catch (e) { fail('FILE_MISSING_OR_UNREADABLE', relativePath + ': ' + (e.code || e.message)); }

  if (before.isSymbolicLink()) fail('SYMLINK_REJECTED', 'symlink rejected: ' + relativePath);
  if (!before.isFile()) fail('NONREGULAR_OBJECT', 'non-regular object rejected: ' + relativePath);

  let resolved;
  try { resolved = fs.realpathSync(fullPath); }
  catch (e) { fail('REALPATH_FAILED', relativePath + ': ' + (e.code || e.message)); }
  if (!insideRoot(rootReal, resolved)) fail('PATH_ESCAPE', 'resolved path escapes root: ' + relativePath);

  if (typeof fs.constants.O_NOFOLLOW !== 'number') {
    fail('NOFOLLOW_UNAVAILABLE', 'O_NOFOLLOW unavailable; failing closed');
  }

  let fd;
  try { fd = fs.openSync(fullPath, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW); }
  catch (e) { fail('SAFE_OPEN_FAILED', relativePath + ': ' + (e.code || e.message)); }

  try {
    const opened = fs.fstatSync(fd, { bigint: true });
    if (!opened.isFile()) fail('OPENED_NONREGULAR_OBJECT', 'opened object not regular: ' + relativePath);
    if (opened.dev !== before.dev || opened.ino !== before.ino) {
      fail('OBJECT_CHANGED', 'identity changed between lstat and open: ' + relativePath);
    }
    const bytes = fs.readFileSync(fd);
    const after = fs.fstatSync(fd, { bigint: true });
    if (after.dev !== opened.dev || after.ino !== opened.ino ||
        after.size !== opened.size || after.mtimeNs !== opened.mtimeNs ||
        BigInt(bytes.length) !== after.size) {
      fail('FILE_CHANGED_DURING_READ', 'metadata changed during read: ' + relativePath);
    }
    return { size_bytes: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') };
  } finally {
    fs.closeSync(fd);
  }
}

function verify(options) {
  const rootReal = fs.realpathSync(options.root);
  const expected = parseBaseline(options.baseline);
  const tracked = new Set(gitTrackedPaths(rootReal));
  const findings = [];

  for (const file of tracked) if (!expected.has(file)) findings.push({ code: 'BASELINE_MISSING_PATH', path: file });
  for (const file of expected.keys()) if (!tracked.has(file)) findings.push({ code: 'BASELINE_EXTRA_PATH', path: file });
  if (findings.length) return { ok: false, scope: 'git-index-tracked-working-tree-bytes', writes_performed: false, findings };

  for (const [file, expectedEntry] of expected) {
    try {
      const actual = inspectRegularFile(rootReal, file);
      if (actual.size_bytes !== expectedEntry.size_bytes || actual.sha256 !== expectedEntry.sha256) {
        findings.push({ code: 'CONTENT_MISMATCH', path: file, expected: expectedEntry, actual });
      }
    } catch (e) {
      findings.push({ code: e.code || 'UNEXPECTED_ERROR', path: file, message: e.message });
    }
  }
  return { ok: findings.length === 0, scope: 'git-index-tracked-working-tree-bytes', writes_performed: false, findings };
}

function main(argv) {
  let root = process.cwd();
  let baselinePath;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--root' && argv[i + 1]) { root = path.resolve(argv[++i]); continue; }
    if (argv[i] === '--baseline' && argv[i + 1]) { baselinePath = path.resolve(argv[++i]); continue; }
    fail('ARGUMENT_REJECTED', 'unsupported argument: ' + argv[i]);
  }
  if (!baselinePath) fail('ARGUMENT_REQUIRED', 'usage: node prototype.js --root <repo> --baseline <trusted-baseline.json>');
  const baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
  const result = verify({ root, baseline });
  process.stdout.write(JSON.stringify(result, null, 2) + '\n');
  process.exitCode = result.ok ? 0 : 1;
}

module.exports = { verify, parseBaseline, canonicalRelativePath };
if (require.main === module) {
  try { main(process.argv.slice(2)); }
  catch (e) {
    process.stderr.write(JSON.stringify({ ok: false, code: e.code || 'UNEXPECTED_ERROR', message: e.message }) + '\n');
    process.exitCode = 2;
  }
}
