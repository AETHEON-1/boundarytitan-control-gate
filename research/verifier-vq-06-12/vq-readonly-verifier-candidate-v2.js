#!/usr/bin/env node
'use strict';

// Corrective research candidate. Not production code.
// Linux-only descriptor-relative traversal; fails closed elsewhere.
// ASCII-only tracked-path policy: malformed UTF-8 and non-ASCII paths are rejected.

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');

function fail(code, message) { const e = new Error(message); e.code = code; throw e; }

function decodeGitPathBytes(bytes) {
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let value;
  try { value = decoder.decode(bytes); }
  catch { fail('GIT_PATH_INVALID_UTF8', 'tracked Git path is not valid UTF-8'); }
  if (!/^[\x20-\x7e]+$/.test(value)) fail('GIT_PATH_NON_ASCII', 'non-ASCII tracked paths are outside this portability contract');
  return canonicalRelativePath(value);
}

function canonicalRelativePath(value) {
  if (typeof value !== 'string' || !value.length) fail('PATH_INVALID', 'path must be non-empty');
  if (value.includes('\\') || value.startsWith('/') || /^[A-Za-z]:/.test(value)) fail('PATH_NONCANONICAL', 'absolute or backslash path rejected');
  const parts = value.split('/');
  if (parts.some(p => !p || p === '.' || p === '..' || !/^[A-Za-z0-9._-]+$/.test(p) || p.endsWith('.'))) fail('PATH_NONCANONICAL', 'path segment violates strict portable ASCII policy');
  if (path.posix.normalize(value) !== value) fail('PATH_NONCANONICAL', 'noncanonical path rejected');
  return value;
}

function parseBaseline(baseline) {
  if (!baseline || !Array.isArray(baseline.files)) fail('BASELINE_INVALID', 'baseline must contain files');
  const entries = new Map(), folded = new Map();
  for (const item of baseline.files) {
    if (!item || typeof item !== 'object') fail('ENTRY_INVALID', 'entry must be object');
    const p = canonicalRelativePath(item.path), key = p.toLowerCase();
    if (entries.has(p)) fail('BASELINE_DUPLICATE_PATH', 'duplicate path: ' + p);
    if (folded.has(key)) fail('BASELINE_CASE_COLLISION', 'case-fold collision: ' + folded.get(key) + ' / ' + p);
    if (!Number.isSafeInteger(item.size_bytes) || item.size_bytes < 0) fail('ENTRY_INVALID', 'invalid size: ' + p);
    if (typeof item.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(item.sha256)) fail('ENTRY_INVALID', 'invalid sha256: ' + p);
    entries.set(p, { size_bytes: item.size_bytes, sha256: item.sha256 }); folded.set(key, p);
  }
  return entries;
}

function gitTrackedPaths(rootFd) {
  const cwd = `/proc/self/fd/${rootFd}`;
  const r = spawnSync('git', ['ls-files', '-z', '--cached'], { cwd, encoding: 'buffer', maxBuffer: 32 * 1024 * 1024 });
  if (r.error || r.status !== 0) fail('GIT_INVENTORY_ERROR', r.error?.message || String(r.stderr || 'git ls-files failed'));
  const raw = r.stdout;
  if (!raw.length) return [];
  if (raw[raw.length - 1] !== 0) fail('GIT_INVENTORY_MALFORMED', 'NUL-terminated Git path list required');
  const paths = []; let start = 0;
  for (let i = 0; i < raw.length; i++) if (raw[i] === 0) {
    if (i === start) fail('GIT_INVENTORY_MALFORMED', 'empty Git path');
    paths.push(decodeGitPathBytes(raw.subarray(start, i))); start = i + 1;
  }
  const seen = new Map();
  for (const p of paths) {
    const k = p.toLowerCase();
    if (seen.has(k)) fail('GIT_PATH_COLLISION', `case-fold collision: ${seen.get(k)} / ${p}`);
    seen.set(k, p);
  }
  return paths;
}

function openPinned(rootFd, relativePath) {
  const parts = relativePath.split('/'); let parentFd = rootFd; const owned = [];
  try {
    for (let i = 0; i < parts.length - 1; i++) {
      const p = `/proc/self/fd/${parentFd}/${parts[i]}`;
      const fd = fs.openSync(p, fs.constants.O_RDONLY | fs.constants.O_DIRECTORY | fs.constants.O_NOFOLLOW);
      if (!fs.fstatSync(fd, { bigint: true }).isDirectory()) { fs.closeSync(fd); fail('PARENT_NOT_DIRECTORY', relativePath); }
      owned.push(fd); parentFd = fd;
    }
    const finalPath = `/proc/self/fd/${parentFd}/${parts[parts.length - 1]}`;
    return { fd: fs.openSync(finalPath, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW), owned };
  } catch (e) {
    for (const fd of owned.reverse()) { try { fs.closeSync(fd); } catch {} }
    if (e.code === 'ELOOP' || e.code === 'ENOTDIR') fail('SYMLINK_OR_PARENT_REJECTED', relativePath);
    throw e;
  }
}

function inspect(rootFd, relativePath) {
  const opened = openPinned(rootFd, relativePath);
  try {
    const before = fs.fstatSync(opened.fd, { bigint: true });
    if (!before.isFile()) fail('NONREGULAR_OBJECT', relativePath);
    const bytes = fs.readFileSync(opened.fd), after = fs.fstatSync(opened.fd, { bigint: true });
    if (after.dev !== before.dev || after.ino !== before.ino || after.size !== before.size ||
        after.mtimeNs !== before.mtimeNs || after.ctimeNs !== before.ctimeNs || BigInt(bytes.length) !== after.size) {
      fail('FILE_CHANGED_DURING_READ', relativePath);
    }
    return { size_bytes: bytes.length, sha256: crypto.createHash('sha256').update(bytes).digest('hex') };
  } finally {
    fs.closeSync(opened.fd);
    for (const fd of opened.owned.reverse()) { try { fs.closeSync(fd); } catch {} }
  }
}

function verify(options) {
  if (process.platform !== 'linux' || !fs.existsSync('/proc/self/fd')) {
    return { ok: false, scope: 'linux-procfd-descriptor-relative-ascii-only', writes_performed: false,
      findings: [{ code: 'PLATFORM_UNSUPPORTED_FAIL_CLOSED', message: 'Linux /proc/self/fd required; no portable race-safe fallback claimed' }] };
  }
  const rootReal = fs.realpathSync(options.root), rootFd = fs.openSync(rootReal, fs.constants.O_RDONLY | fs.constants.O_DIRECTORY);
  try {
    const expected = parseBaseline(options.baseline), trackedList = gitTrackedPaths(rootFd), tracked = new Set(trackedList), findings = [];
    for (const p of tracked) if (!expected.has(p)) findings.push({ code: 'BASELINE_MISSING_PATH', path: p });
    for (const p of expected.keys()) if (!tracked.has(p)) findings.push({ code: 'BASELINE_EXTRA_PATH', path: p });
    if (findings.length) return { ok: false, scope: 'linux-procfd-descriptor-relative-ascii-only', writes_performed: false, findings };
    for (const [p, entry] of expected) {
      try {
        const actual = inspect(rootFd, p);
        if (actual.size_bytes !== entry.size_bytes || actual.sha256 !== entry.sha256) findings.push({ code: 'CONTENT_MISMATCH', path: p, expected: entry, actual });
      } catch (e) { findings.push({ code: e.code || 'UNEXPECTED_ERROR', path: p, message: e.message }); }
    }
    return { ok: findings.length === 0, scope: 'linux-procfd-descriptor-relative-ascii-only', writes_performed: false, findings };
  } finally { fs.closeSync(rootFd); }
}
module.exports = { verify, parseBaseline, canonicalRelativePath, decodeGitPathBytes };
