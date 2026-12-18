import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";

const repoRoot = path.resolve(__dirname, "..");
const verifierSource = fs.readFileSync(path.join(repoRoot, "scripts", "verify-repository-state.js"), "utf8");
function writeJson(file: string, value: unknown): void {
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n", "utf8");
}
function makeFixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "bt-verifier-"));
  const write = (relative: string, content: string) => {
    const target = path.join(root, relative);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content, "utf8");
    return target;
  };
  write("scripts/verify-repository-state.js", verifierSource);
  writeJson(path.join(root, "RELEASE_CANDIDATE_MANIFEST.json"), {
    verification_scope: "historical_rc1_snapshot",
    current_repository_state_document: "CURRENT-REPOSITORY-STATE-v0.2.md",
    machine_certification: false
  });
  writeJson(path.join(root, "RELEASE_CANDIDATE_CHECKS.json"), {
    verification_scope: "historical_rc1_snapshot",
    current_repository_state_document: "CURRENT-REPOSITORY-STATE-v0.2.md",
    current_tree_manifest: "CURRENT-REPOSITORY-MANIFEST.json",
    machine_certification: false, deployment_authority: false,
    independent_verification: "not_performed"
  });
  write("CURRENT-REPOSITORY-STATE-v0.2.md", "Synthetic fixture only.\n");
  const tracked = ["scripts/verify-repository-state.js","RELEASE_CANDIDATE_MANIFEST.json","RELEASE_CANDIDATE_CHECKS.json","CURRENT-REPOSITORY-STATE-v0.2.md"];
  const entries = tracked.map((relative) => {
    const bytes = fs.readFileSync(path.join(root, relative));
    return { path: relative, size_bytes: bytes.length, sha256: crypto.createHash("sha256").update(bytes).digest("hex") };
  });
  writeJson(path.join(root, "CURRENT-REPOSITORY-MANIFEST.json"), {
    artifact: "Synthetic verifier test fixture", version: "0.1.0",
    scope: "tracked working tree, excluding this self-referential manifest",
    machine_certification: false, deployment_authority: false, files: entries
  });
  execFileSync("git", ["init", "-q"], { cwd: root });
  execFileSync("git", ["add", "."], { cwd: root });
  return root;
}
function runVerifier(root: string) {
  return spawnSync("node", ["scripts/verify-repository-state.js"], { cwd: root, encoding: "utf8" });
}
describe("production repository-state verifier: negative baseline", () => {
  let root: string;
  beforeEach(() => { root = makeFixture(); });
  afterEach(() => { fs.rmSync(root, { recursive: true, force: true }); });
  test("accepts a structurally valid, hash-consistent fixture", () => {
    const r = runVerifier(root);
    expect(r.status).toBe(0);
    expect(r.stdout).toContain("Repository state verification passed");
  });
  test("rejects a tracked file whose bytes drift from the manifest", () => {
    fs.appendFileSync(path.join(root, "CURRENT-REPOSITORY-STATE-v0.2.md"), "tamper\n");
    expect(runVerifier(root).status).not.toBe(0);
  });
  test("rejects a tracked file omitted from the manifest", () => {
    const p = path.join(root, "CURRENT-REPOSITORY-MANIFEST.json"), m = JSON.parse(fs.readFileSync(p, "utf8"));
    m.files = m.files.filter((e: {path: string}) => e.path !== "CURRENT-REPOSITORY-STATE-v0.2.md");
    writeJson(p, m); expect(runVerifier(root).status).not.toBe(0);
  });
  test("rejects a manifest entry for a nonexistent file", () => {
    const p = path.join(root, "CURRENT-REPOSITORY-MANIFEST.json"), m = JSON.parse(fs.readFileSync(p, "utf8"));
    m.files.push({ path: "ghost.txt", size_bytes: 0, sha256: "0".repeat(64) });
    writeJson(p, m); expect(runVerifier(root).status).not.toBe(0);
  });
  test("rejects an untracked, non-ignored file omitted from the manifest", () => {
    fs.writeFileSync(path.join(root, "unexpected.txt"), "untracked\n");
    expect(runVerifier(root).status).not.toBe(0);
  });
  test("fails closed on malformed JSON but exposes an uncaught parser error", () => {
    fs.writeFileSync(path.join(root, "CURRENT-REPOSITORY-MANIFEST.json"), "{ malformed");
    const r = runVerifier(root); expect(r.status).not.toBe(0); expect(r.stderr).toMatch(/SyntaxError/);
  });
  test("fails on a non-array files value but exposes an uncontrolled type error", () => {
    const p = path.join(root, "CURRENT-REPOSITORY-MANIFEST.json");
    writeJson(p, { machine_certification: false, deployment_authority: false, files: {} });
    const r = runVerifier(root); expect(r.status).not.toBe(0); expect(r.stderr).toMatch(/TypeError/);
  });
  test("KNOWN GAP: duplicate manifest paths are currently accepted", () => {
    const p = path.join(root, "CURRENT-REPOSITORY-MANIFEST.json"), m = JSON.parse(fs.readFileSync(p, "utf8"));
    m.files.push({ ...m.files[0] }); writeJson(p, m);
    expect(runVerifier(root).status).toBe(0);
  });
  test("KNOWN GAP: noncanonical manifest ordering is currently accepted", () => {
    const p = path.join(root, "CURRENT-REPOSITORY-MANIFEST.json"), m = JSON.parse(fs.readFileSync(p, "utf8"));
    m.files.reverse(); writeJson(p, m);
    expect(runVerifier(root).status).toBe(0);
  });
  test("KNOWN GAP: a symlinked tracked path is followed rather than rejected", () => {
    const source = path.join(root, "CURRENT-REPOSITORY-STATE-v0.2.md"), replacement = path.join(root, "replacement.md");
    fs.writeFileSync(replacement, "Synthetic fixture only.\n"); fs.unlinkSync(source); fs.symlinkSync("replacement.md", source);
    const p = path.join(root, "CURRENT-REPOSITORY-MANIFEST.json"), m = JSON.parse(fs.readFileSync(p, "utf8"));
    const bytes = fs.readFileSync(source), e = m.files.find((item: {path: string}) => item.path === "CURRENT-REPOSITORY-STATE-v0.2.md");
    e.size_bytes = bytes.length; e.sha256 = crypto.createHash("sha256").update(bytes).digest("hex");
    writeJson(p, m); expect(runVerifier(root).status).toBe(0);
  });
});
