#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const childProcess = require('child_process');

const root = path.resolve(__dirname, '..');
const currentManifestName = 'CURRENT-REPOSITORY-MANIFEST.json';
const currentManifestPath = path.join(root, currentManifestName);
const releaseManifestPath = path.join(root, 'RELEASE_CANDIDATE_MANIFEST.json');
const releaseChecksPath = path.join(root, 'RELEASE_CANDIDATE_CHECKS.json');

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

const args = process.argv.slice(2);
const offline = args.includes('--offline');

function archiveFiles(dir = root, prefix = '') {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const relative = prefix + entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...archiveFiles(full, relative + '/'));
    else if (entry.isFile()) files.push(relative);
    else throw new Error('unsupported archive entry: ' + relative);
  }
  return files;
}

function repositoryFiles() {
  if (offline) return archiveFiles().sort();
  const output = childProcess.execFileSync(
    'git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'],
    { cwd: root }
  );
  return [...new Set(output.toString('utf8').split('\0').filter(Boolean))].sort();
}

function digest(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function currentEntries() {
  return repositoryFiles()
    .filter((file) => file !== currentManifestName)
    .map((file) => {
      const filePath = path.join(root, file);
      const stat = fs.lstatSync(filePath);
      if (!stat.isFile() || fs.realpathSync(filePath) !== filePath) {
        throw new Error('non-regular or redirected file: ' + file);
      }
      return {
        path: file,
        size_bytes: stat.size,
        sha256: digest(filePath),
      };
    });
}

function writeCurrentManifest() {
  const manifest = {
    artifact: 'BoundaryTitan current repository tree',
    version: '0.1.0',
    scope: 'tracked working tree, excluding this self-referential manifest',
    machine_certification: false,
    deployment_authority: false,
    files: currentEntries(),
  };
  // Same-directory atomic replacement. Preserve the old ledger on pre-rename failure.
  if (fs.existsSync(currentManifestPath) && !fs.lstatSync(currentManifestPath).isFile()) {
    throw new Error('manifest target is not a regular file');
  }
  const temp = currentManifestPath + '.tmp-' + crypto.randomBytes(12).toString('hex');
  let fd;
  let created = false;
  try {
    fd = fs.openSync(temp, 'wx', 0o644);
    created = true;
    fs.writeFileSync(fd, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
    fs.fsyncSync(fd);
    fs.closeSync(fd);
    fd = undefined;
    fs.renameSync(temp, currentManifestPath);
    created = false;
  } finally {
    if (fd !== undefined) fs.closeSync(fd);
    if (created) fs.unlinkSync(temp);
  }
}

function verifyCurrentManifest(errors) {
  if (!fs.existsSync(currentManifestPath)) {
    errors.push(`${currentManifestName} is missing; run with --write to create it`);
    return;
  }

  const raw = fs.readFileSync(currentManifestPath, 'utf8');
  const manifest = JSON.parse(raw);
  if (raw !== JSON.stringify(manifest, null, 2) + '\n') {
    errors.push('current manifest is not in generator format (possible ambiguous JSON members)');
    return;
  }
  if (manifest.machine_certification !== false || manifest.deployment_authority !== false) {
    errors.push(`${currentManifestName} must not claim certification or deployment authority`);
  }

  const expected = currentEntries();
  if (!Array.isArray(manifest.files)) {
    errors.push('manifest files must be an array');
    return;
  }
  const actual = [];
  const seen = new Set();
  for (const entry of manifest.files) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry) ||
        Object.keys(entry).sort().join(',') !== 'path,sha256,size_bytes' ||
        typeof entry.path !== 'string' || !entry.path ||
        entry.path.includes('\\') || entry.path.includes('\0') ||
        entry.path.split('/').some(part => !part || part === '.' || part === '..') ||
        /^[A-Za-z]:/.test(entry.path) ||
        !Number.isSafeInteger(entry.size_bytes) || entry.size_bytes < 0 ||
        typeof entry.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(entry.sha256)) {
      errors.push('malformed manifest entry');
      continue;
    }
    if (seen.has(entry.path)) {
      errors.push('duplicate manifest path: ' + entry.path);
      continue;
    }
    seen.add(entry.path);
    actual.push(entry);
  }
  const expectedByPath = new Map(expected.map((entry) => [entry.path, entry]));
  const actualByPath = new Map(actual.map((entry) => [entry.path, entry]));

  for (const entry of expected) {
    const recorded = actualByPath.get(entry.path);
    if (!recorded) {
      errors.push(`current manifest is missing tracked file: ${entry.path}`);
      continue;
    }
    if (recorded.size_bytes !== entry.size_bytes || recorded.sha256 !== entry.sha256) {
      errors.push(`current manifest drift: ${entry.path}`);
    }
  }
  for (const entry of actual) {
    if (!expectedByPath.has(entry.path)) {
      errors.push(`current manifest lists untracked or missing file: ${entry.path}`);
    }
  }
}

function verifyStateMetadata(errors) {
  const release = readJson(releaseManifestPath);
  if (release.verification_scope !== 'historical_rc1_snapshot') {
    errors.push('release candidate manifest must identify itself as a historical snapshot');
  }
  if (release.current_repository_state_document !== 'CURRENT-REPOSITORY-STATE-v0.2.md') {
    errors.push('release candidate manifest must point to the current state document');
  }
  if (release.machine_certification !== false) {
    errors.push('release candidate manifest must keep machine_certification=false');
  }

  const checks = readJson(releaseChecksPath);
  if (checks.verification_scope !== 'historical_rc1_snapshot') {
    errors.push('release checks must identify their scope as historical_rc1_snapshot');
  }
  if (checks.current_repository_state_document !== 'CURRENT-REPOSITORY-STATE-v0.2.md') {
    errors.push('release checks must point to the current state document');
  }
  if (checks.current_tree_manifest !== currentManifestName) {
    errors.push(`release checks must point to ${currentManifestName}`);
  }
  if (checks.machine_certification !== false || checks.deployment_authority !== false) {
    errors.push('release checks must not claim certification or deployment authority');
  }
  if (checks.independent_verification !== 'not_performed') {
    errors.push('release checks must preserve independent_verification=not_performed');
  }
}

const errors = [];
try {
  if (args.some(arg => !['--write', '--offline'].includes(arg)) ||
      (offline && args.includes('--write'))) throw new Error('invalid verifier arguments; offline mode is read-only');
  verifyStateMetadata(errors);
  if (args.includes('--write') && errors.length === 0) writeCurrentManifest();
  verifyCurrentManifest(errors);
} catch (error) {
  errors.push(String(error));
}

if (errors.length) {
  console.error('Repository state verification FAILED');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  const count = currentEntries().length;
  console.log(`Repository state verification passed: ${count} repository files; current tree ledger matches.`);
}
