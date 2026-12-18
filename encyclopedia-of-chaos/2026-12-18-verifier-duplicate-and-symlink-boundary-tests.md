# EC-REPO-VERIFY-20261218-002 | Duplicate Entries and Symlink Boundary Tests

**Date:** 2026-12-18 (America/Chicago)  
**Target:** `scripts/verify-repository-state.js` in `AETHEON-1/boundarytitan-control-gate`  
**Status:** TWO SYNTHETIC FINDINGS CONFIRMED; REMEDIATION NOT APPLIED  
**Disposition:** YELLOW  
**Security classification:** Verifier integrity/path-boundary weaknesses; no exploit or secret disclosure established.

## 1. Scope and method

Read-only source inspection plus isolated temporary Git repositories. The harness reproduced the relevant `repositoryFiles`, `currentEntries`, `Map` comparison and filesystem calls from the inspected verifier. It did not modify the live repository, access sensitive host files, or run against production data.

The local container used Node.js v22.16.0. The repository workflow pins Node.js v24.22.1. The behavior under test is standard JavaScript `Map` and Node filesystem behavior, but exact Node 24 CI reproduction remains pending.

## 2. Finding DUP-01 — duplicate manifest paths are not rejected

**Classification:** MANIFEST VALIDATION / AMBIGUOUS LEDGER RECORDS  
**Severity:** S2 — Moderate integrity weakness

The verifier constructs `actualByPath` with `new Map(actual.map((entry) => [entry.path, entry]))` and does not check whether a path appears more than once.

Synthetic test:
1. Generate a valid manifest for a fixture file.
2. Insert an earlier duplicate entry for the same path with an intentionally incorrect hash and size.
3. Retain the valid entry as the later duplicate.
4. Run the comparison logic.

**Observed:** exit code 0; verification passed. The map retained the later entry and the earlier contradictory record was ignored. The loop over actual entries checks only whether the path exists in the expected map, not uniqueness or every duplicate's metadata.

**Conclusion:** the verifier accepts an ambiguous manifest containing contradictory metadata. This is a confirmed validator defect. It does not demonstrate that an attacker changed a production artifact or bypassed an external independent custodian.

**Correction candidate:** reject duplicate paths before building maps; validate each entry's shape, path, byte count and digest; require canonical ordering; add a negative test with stale-first/valid-last and valid-first/stale-last duplicates.

## 3. Finding SYM-01 — filesystem hashing follows symlinks outside the repository

**Classification:** REPOSITORY PATH CONTAINMENT / UNTRUSTED CI INPUT  
**Severity:** S2 — Moderate boundary weakness; exploitability not established

The verifier enumerates paths using `git ls-files -z --cached --others --exclude-standard`, then uses `fs.statSync` and `fs.readFileSync` on `path.join(root, file)`. Those filesystem calls follow symbolic links. No `realpath` containment check or explicit symlink policy is present in the inspected implementation.

Synthetic test: a tracked symlink inside a disposable Git repository pointed to a temporary regular file outside that repository. The manifest generator followed the link and recorded the external target's byte size and SHA-256. The test used only synthetic content.

**Observed:** the repository inventory process read and hashed bytes outside the repository root.

**Not established:** secret disclosure, a usable hash oracle against a secret, runner compromise, credential access, or exploitability in the hosted workflow. The workflow has `contents: read`, uses `persist-credentials: false`, and does not invoke the manifest writer. The workflow does run on `pull_request`, so the path-boundary assumption deserves explicit treatment.

**Correction candidate:** use `lstat` to identify symlinks and choose a declared policy: reject them, or record/hash the link target text without following it. If following is required, resolve the real path and prove it remains inside the repository root before reading. Test links to files, directories, external targets and dangling targets.

## 4. Finding SYM-02 — symlink error paths are unhandled

**Classification:** ERROR HANDLING / DETERMINISTIC CI FAILURE

Two synthetic cases were tested:
- Symlink to an external directory: `fs.readFileSync` failed with unhandled `EISDIR`.
- Dangling symlink: `fs.statSync` failed with unhandled `ENOENT`.

Both exited nonzero, so the verifier failed closed in the narrow sense that it did not report a pass. However, the process emitted a raw Node stack trace rather than a controlled, path-specific verifier diagnostic. These are robustness and diagnosability defects, not evidence of data compromise.

**Correction candidate:** explicitly classify file types using `lstat`; return a structured verification error for unsupported, dangling or out-of-boundary links.

## 5. Related scope discrepancy

The manifest scope string says “tracked working tree,” while the Git command includes cached/tracked paths and non-ignored untracked paths (`--cached --others --exclude-standard`). This is a source-level semantic mismatch. It may be intentional to inventory both sets, but the declared contract, writer and verifier should agree. Ignored untracked paths are excluded.

## 6. Test status crosswalk

| Test | Status | Result |
|---|---|---|
| Duplicate path, stale entry before valid entry | EXECUTED | PASS incorrectly; ambiguity accepted |
| Symlink to external regular file | EXECUTED | External target read and hashed |
| Symlink to external directory | EXECUTED | Unhandled EISDIR; exit 1 |
| Dangling symlink | EXECUTED | Unhandled ENOENT; exit 1 |
| Tracked vs non-ignored untracked inventory | STATIC INSPECTION | Both included by Git command |
| Ignored untracked file | NOT EXECUTED | Excluded by `--exclude-standard` semantics |
| Path normalization / traversal | NOT EXECUTED | Open |
| Node 24.22.1 exact CI reproduction | NOT EXECUTED | Local harness used Node 22.16.0 |
| Independent Git-object oracle | NOT EXECUTED | Open |

## 7. Bounded remediation plan

1. Add duplicate-path rejection before map construction.
2. Define whether symlinks are prohibited or represented as link objects; do not follow external targets by default.
3. Add repository-root containment checks for any permitted path resolution.
4. Convert filesystem exceptions into explicit verifier findings with path and error code.
5. Correct the manifest scope text or change the Git enumeration to match the intended tracked-only contract.
6. Add isolated tests for duplicates, symlink types, ignored/untracked files, malformed entries and independent inventory comparison.
7. Re-run the exact CI workflow under its pinned Node 24.22.1 runtime.

No production code was modified. These corrections remain proposals pending review. No release, merge or deployment is authorized by this record.

## 8. Governance reconciliation

**Governance warning:** The machine cannot be the final judge of the machine.

**Invariant kernel:** CAN ⊬ MAY.

A passing verifier can still accept ambiguous input. A hash of an external symlink target is not proof of repository custody. A nonzero exit is not a complete diagnostic. A proposed fix is not permission to alter the production verifier. These findings require independent review and exact-version retesting.

**Disposition:** YELLOW. DUP-01, SYM-01 and SYM-02 documented. Remediation NOT APPLIED. Independent review NOT PERFORMED. CAN ⊬ MAY. ⚒️
