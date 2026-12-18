# EC-REPO-VERIFY-20261218-003 | VQ-01–VQ-05 Synthetic Self-Audit Results

**Date:** 2026-12-18 (America/Chicago)  
**Target:** `scripts/verify-repository-state.js` in `AETHEON-1/boundarytitan-control-gate`  
**Status:** FIVE-TEST MATRIX EXECUTED; THREE CONTRADICTIONS CONFIRMED; ONE SCOPE DISCREPANCY; ONE NARROW SUPPORT  
**Disposition:** YELLOW | PREPARATION / DOCUMENTATION ONLY  
**Security classification:** Verifier integrity and repository-boundary weaknesses. No production compromise or secret disclosure established.

## 1. Why this record exists

The repository's own verifier is part of the system under examination. It is not exempt from the Encyclopedia's failure-preservation rule. This record adds execution evidence to the earlier source-inspection and synthetic findings in:

- [EC-REPO-INTEGRITY-20261218](2026-12-18-repository-integrity-failure-series-and-verifier-challenge.md)
- [EC-REPO-VERIFY-20261218-002](2026-12-18-verifier-duplicate-and-symlink-boundary-tests.md)

The earlier record already documented duplicate manifest paths and several symlink behaviors. This entry does not relabel those as new discoveries. It records the additional VQ-01–VQ-05 matrix execution, including the verifier's self-validation failure.

## 2. Scope and execution method

The inspected implementation was exercised in disposable synthetic Git repositories. No production repository files, manifests, workflows, branches, or data were used as test fixtures. The tests used independent observation paths rather than relying solely on the manifest helper:

- `sha256sum` for independent byte-digest checkpoints;
- Python `lstat` and `realpath` for filesystem object and containment observations;
- raw `git ls-files --stage` output for Git index modes;
- `git status --porcelain=v1 --ignored` for inventory state.

The verifier source uses `git ls-files -z --cached --others --exclude-standard`, then `fs.statSync` and `fs.readFileSync`. The latter follow symlinks. The manifest generator and verifier share the same `currentEntries()` inventory function.

**Environment:** Linux container; Node.js v22.16.0. The repository CI workflow pins Node.js v24.22.1. Exact CI-runtime reproduction remains NOT TESTED. Windows, case-insensitive filesystem behavior, nested mounts, and submodule boundary behavior remain NOT TESTED.

## 3. Results

| Test | Result | Evidence-based interpretation |
|---|---|---|
| VQ-01 symlink types | CONTRADICTED | Dangling and loop links cause unhandled filesystem errors; valid and external links are dereferenced and target bytes are hashed rather than preserving Git's symlink object representation. |
| VQ-02 tracked/untracked scope | SUPPORTED WITH SCOPE DISCREPANCY | Tracked, staged-but-uncommitted, and non-ignored untracked paths are included; ignored paths are excluded. This differs from the manifest description “tracked working tree.” |
| VQ-03 path containment | CONTRADICTED | An external-target symlink resolves outside the synthetic repository root and its target bytes are read and hashed. |
| VQ-04 manifest self-exclusion | SUPPORTED NARROWLY | The exact manifest path is excluded; a similarly named decoy manifest is included. Broader normalization and pattern behavior remain open. |
| VQ-05 shared assumptions / independent oracle | CONTRADICTED | After a tracked file was mutated, running the verifier in write mode regenerated the manifest from the mutated working tree and returned PASS; an independent pre-mutation checksum reported the file FAILED. |

### VQ-01 — symlink representation and error handling

**Observed:**
- A valid relative symlink and an external-target symlink were dereferenced; the manifest digest represented target bytes, not the symlink target text / Git link object.
- Git index entries for symlinks reported mode `120000`.
- A dangling symlink caused an unhandled `ENOENT` failure at `fs.statSync`.
- A symlink loop caused an unhandled `ELOOP` failure.
- The dedicated external-link fixture resolved to a path outside the synthetic repository root.

**Finding:** the current byte-inventory implementation does not define or preserve symlink object semantics. Error handling for dangling and loop links is not structured.

This supplements, rather than replaces, the earlier EC-REPO-VERIFY-20261218-002 observations for external-file and external-directory symlinks.

### VQ-02 — inventory scope

**Observed:** tracked files, staged-but-uncommitted files, and non-ignored untracked files were included. Ignored untracked files were excluded by `--exclude-standard`.

**Finding:** implementation behavior is consistent with the Git command, but the declared scope string “tracked working tree” is ambiguous or inaccurate. The intended inventory contract must be chosen explicitly. This is a scope/contract discrepancy, not proof that one particular scope is correct.

### VQ-03 — path containment

**Observed:** an in-repository symlink pointed to a synthetic file outside the disposable repository. The verifier read and hashed the target bytes. Independent `realpath` observation confirmed that the resolved target was outside the repository root.

**Finding:** the verifier does not enforce a repository-root boundary before following symlinks. No sensitive host file was targeted. No production secret disclosure, hosted-runner compromise, or exploitability was established.

### VQ-04 — manifest self-exclusion

**Observed:** the exact current-manifest filename was excluded from its own inventory; a similarly named decoy file was included.

**Finding:** exact-name exclusion behaved narrowly as expected in this fixture. This does not close tests for path normalization, alternate spellings, case variants, or exclusion-pattern collisions.

### VQ-05 — self-regeneration is not independent integrity verification

**Observed sequence:**
1. An independent pre-mutation `sha256sum` checkpoint was created for synthetic source files.
2. A tracked fixture file was mutated.
3. The verifier was run with `--write`, regenerating the manifest from the current working tree.
4. The verifier returned PASS because the new manifest described the already-mutated bytes.
5. The independent checksum check reported the mutated file as FAILED.

**Finding:** the verifier can establish consistency between a newly generated manifest and the same current working tree. That is not an independent integrity check against a trusted prior state. The generator and verifier share inventory assumptions, and write mode can replace the expected baseline before verification.

**Boundary:** this test does not show that ordinary read-only CI silently accepts a changed file when compared with an unchanged trusted manifest. It shows that self-regeneration plus self-verification cannot serve as proof that the working tree remained unchanged.

## 4. Classification and status

- **Confirmed implementation weaknesses:** symlink dereference and missing repository-root containment; unhandled dangling/loop symlink errors; self-regeneration presented as a consistency pass rather than independent baseline integrity.
- **Contract discrepancy:** inventory includes non-ignored untracked files while the scope label says “tracked working tree.”
- **Narrowly supported behavior:** exact manifest self-exclusion and inclusion of a similarly named decoy.
- **Not tested:** Windows behavior; case-insensitive path collisions; nested mounts; submodules; traversal and normalization edge cases; Node.js 24.22.1 reproduction; VQ-06; independent human reproduction.
- **Not established:** production compromise, secret disclosure, malicious activity, or a complete security exploit chain.

The VQ-01 and VQ-03 results overlap with the previously recorded symlink findings. The new contribution is the expanded link-type/error-path coverage and the VQ-05 self-regeneration counterexample.

## 5. Evidence custody

A separate local receipt archive was created outside the repository:

- Receipt: `BT-VQ-01-05-synthetic-test-receipt.txt`
- Receipt SHA-256: `3f26206337e55fc29af25c3e66add6d53d74d3c3c9e7e7a78ec05dc5c14bc5eb`
- Combined raw-log SHA-256 before summary metadata: `86fd6c01f00838e4dde38a9ef966cad06d663068f094af7374f9d4b406eb2906`

The receipt file and hash sidecar are retained as separate downloadable artifacts in the originating work session. They are not represented as repository-tracked files by this record. The synthetic fixture directory was retained pending the archive-integrity check; cleanup status is not claimed here.

## 6. Correction candidates (not applied)

1. Use `lstat` to classify file objects before reading.
2. Define whether symlinks are rejected or represented as symlink objects; do not silently hash dereferenced target bytes.
3. If any symlink target is followed, resolve it and enforce containment within the intended repository root before reading.
4. Convert dangling, loop, directory, and unsupported-object cases into structured verifier findings with path and error code.
5. Define inventory scope explicitly: tracked-only or tracked plus non-ignored untracked; align description, generator, verifier, and tests.
6. Separate manifest generation from independent verification. A writer must not overwrite the trusted expected baseline immediately before using it as its own oracle.
7. Pin and reproduce the test matrix under Node.js v24.22.1 and obtain a named independent human reproduction.
8. Preserve the original verifier and these failing fixtures as historical evidence; do not rewrite failures as passes after remediation.

No production code or CI workflow was changed by these tests. No remediation is applied or approved by this record.

## 7. Governance reconciliation

**Governance warning:** The machine cannot be the final judge of the machine.

**Invariant kernel:** CAN ⊬ MAY.

The verifier's successful exit after self-regeneration is not proof of integrity. A digest is only as trustworthy as its baseline, object model, inventory scope, and custody. A negative test is evidence about the tested fixture and environment, not a universal claim. A documented correction candidate is not authorization to modify production machinery.

**Disposition:** YELLOW. VQ-01, VQ-03, and VQ-05 CONTRADICTED; VQ-02 SUPPORTED WITH SCOPE DISCREPANCY; VQ-04 SUPPORTED NARROWLY. Independent human reproduction NOT PERFORMED. Node 24.22.1 reproduction NOT TESTED. Remediation NOT APPLIED.

The machine cannot be the final judge of the machine.  
CAN ⊬ MAY. ⚒️
