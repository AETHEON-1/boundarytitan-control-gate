# EC-REPO-VERIFY-20261218-003 | VQ-01–VQ-05 Synthetic Self-Audit Results

**Date:** 2026-12-18 (America/Chicago)  
**Target:** `scripts/verify-repository-state.js` in `AETHEON-1/boundarytitan-control-gate`  
**Status:** FIVE TESTS EXECUTED; THREE CONTRADICTIONS; ONE SCOPE DISCREPANCY; ONE NARROW SUPPORT  
**Disposition:** YELLOW | DOCUMENTATION ONLY  
**Security classification:** Verifier integrity and repository-boundary weaknesses. No production compromise or secret disclosure established.

## 1. Continuity and scope

This is an append-only supplement to:
- [EC-REPO-INTEGRITY-20261218](2026-12-18-repository-integrity-failure-series-and-verifier-challenge.md)
- [EC-REPO-VERIFY-20261218-002](2026-12-18-verifier-duplicate-and-symlink-boundary-tests.md)

The earlier record already documents duplicate manifest paths and several symlink failures. This entry records additional VQ-01–VQ-05 execution, especially the self-regeneration counterexample. Overlapping symlink evidence is identified as corroboration, not claimed as a wholly new finding.

Tests ran in disposable synthetic Git repositories, not against production files or data. Independent observation paths included `sha256sum`, Python `lstat`/`realpath`, raw `git ls-files --stage`, and `git status --porcelain=v1 --ignored`. The inspected verifier enumerates with `git ls-files -z --cached --others --exclude-standard`, then uses `fs.statSync` and `fs.readFileSync`; both filesystem calls follow symlinks. Generator and verifier share `currentEntries()`.

**Environment:** Linux; Node.js v22.16.0. CI pins Node.js v24.22.1. Exact CI-runtime reproduction is NOT TESTED. Windows, case-insensitive paths, nested mounts, and submodules are NOT TESTED.

## 2. Matrix results

| Test | Result | Observation |
|---|---|---|
| VQ-01 symlink types | CONTRADICTED | Valid and external links are dereferenced and target bytes hashed; dangling and loop links cause unhandled errors. Git index mode for links is `120000`. |
| VQ-02 inventory scope | SUPPORTED WITH SCOPE DISCREPANCY | Tracked, staged-but-uncommitted, and non-ignored untracked paths are included; ignored paths excluded. Manifest says “tracked working tree.” |
| VQ-03 path containment | CONTRADICTED | External symlink target resolves outside synthetic repository root; target bytes are read and hashed. |
| VQ-04 self-exclusion | SUPPORTED NARROWLY | Exact manifest path excluded; similarly named decoy included. Normalization/case variants remain open. |
| VQ-05 independent oracle | CONTRADICTED | After mutating a tracked fixture, `--write` regenerated the manifest from mutated bytes and returned PASS; independent pre-mutation `sha256sum` reported FAILED. |

### VQ-01 and VQ-03: symlink object and containment

A valid relative link and an external-target link were dereferenced. The digest represented target bytes rather than symlink target text / Git link object. Git index mode was `120000`. A dangling link caused unhandled `ENOENT` at `fs.statSync`; a loop caused unhandled `ELOOP`. The external link's canonical target was outside the disposable repository. No sensitive host file was targeted.

These findings extend the earlier EC-REPO-VERIFY-20261218-002 symlink cases. No production secret disclosure, runner compromise, or complete exploit chain was established.

### VQ-02: scope contract

The observed behavior matches the Git command: tracked, staged, and non-ignored untracked paths are included; ignored paths are excluded. The “tracked working tree” label is ambiguous or inaccurate. This test does not determine which scope is the correct policy.

### VQ-04: exact exclusion

The exact current-manifest filename was excluded and a similarly named decoy included. This is narrow support only, not proof against alternate path spellings, normalization, case variants, or pattern collisions.

### VQ-05: self-regeneration is not independent integrity verification

An independent checksum checkpoint was taken, a tracked fixture was mutated, then `--write` regenerated the manifest from the mutated working tree. The verifier returned PASS because the new manifest described those mutated bytes. The independent checksum reported the file FAILED.

This proves that write-then-verify can establish self-consistency, not integrity against a trusted prior baseline. It does **not** prove that ordinary read-only CI accepts a mutation against an unchanged trusted manifest.

## 3. Classification

- **Confirmed weaknesses:** symlink dereference without repository-root containment; unhandled dangling/loop link errors; write-mode self-regeneration cannot serve as an independent baseline integrity check.
- **Contract discrepancy:** non-ignored untracked files are inventoried although scope says “tracked working tree.”
- **Narrowly supported:** exact self-manifest exclusion.
- **Not tested:** Windows, case-insensitive collisions, nested mounts, submodules, traversal/normalization, Node 24.22.1, VQ-06, independent human reproduction.
- **Not established:** production compromise, secret disclosure, malicious activity, or exploitability in a hosted runner.

## 4. Evidence custody

Separate local receipt archive:
- `BT-VQ-01-05-synthetic-test-receipt.txt`
- Receipt SHA-256: `3f26206337e55fc29af25c3e66add6d53d74d3c3c9e7e7a78ec05dc5c14bc5eb`
- Combined raw-log SHA-256 before summary metadata: `86fd6c01f00838e4dde38a9ef966cad06d663068f094af7374f9d4b406eb2906`

The receipt and hash sidecar are retained outside the repository in the originating work session. They are not claimed as repository-tracked files. The synthetic fixture directory was retained pending archive-integrity check; cleanup status is not claimed.

## 5. Correction candidates (not applied)

1. Use `lstat` to classify objects before reading.
2. Explicitly reject symlinks or record their link-object representation; do not silently hash dereferenced targets.
3. If following links is permitted, enforce canonical containment within repository root before reading.
4. Convert dangling, loop, directory, and unsupported-object cases into structured findings.
5. Define tracked-only versus tracked-plus-nonignored-untracked scope and align documentation, generator, verifier, and tests.
6. Separate manifest writing from independent verification; never overwrite the trusted expected baseline immediately before using it as the oracle.
7. Reproduce under Node.js v24.22.1 and obtain named independent human review.
8. Preserve original failures and fixtures after remediation.

No production code or CI workflow was changed by these tests. No remediation is applied or authorized by this record.

## 6. Governance reconciliation

**Governance warning:** The machine cannot be the final judge of the machine.

**Invariant kernel:** CAN ⊬ MAY.

A successful exit after self-regeneration is not proof of integrity. A digest is only as trustworthy as its baseline, object model, inventory scope, and custody. A negative test speaks only to its fixture and environment. A correction candidate is not permission to modify production machinery.

**Disposition:** YELLOW. VQ-01, VQ-03, VQ-05 CONTRADICTED; VQ-02 SUPPORTED WITH SCOPE DISCREPANCY; VQ-04 SUPPORTED NARROWLY. Independent human reproduction NOT PERFORMED. Node 24.22.1 NOT TESTED. Remediation NOT APPLIED.

The machine cannot be the final judge of the machine.  
CAN ⊬ MAY. ⚒️
