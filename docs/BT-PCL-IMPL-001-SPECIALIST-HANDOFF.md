# BT-PCL-IMPL-001 — Specialist Handoff Note

**Status:** YELLOW — ISOLATED IMPLEMENTATION / PREPARATION ONLY  
**Parent record:** [Issue #270 — Isolated Preflight & Custody Layer implementation](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/270)  
**Disposition:** Review and challenge only. No production integration or gate promotion.

## Assignment purpose

Independently examine whether the isolated Preflight & Custody Layer makes malformed, conflicting, excluded, or otherwise unaccounted-for evidence detectable, attributable, and reviewable.

The purpose is not to make malformed evidence disappear more cleanly. It is to make disappearance detectable, attributable, and reviewable.

**DISCOVERED ≠ ACCOUNTED ≠ VERIFIED.**

This handoff transfers a bounded review task. It does not transfer repository authority, policy ownership, approval authority, or permission to modify production systems.

## Artifact under review

The isolated implementation package is identified in parent issue #270:

- Package: `bt_pcl_separate_impl.zip`
- Package SHA-256: `5e720c3f7a3c0a2d6c619a10927acd978cbd77a74cad212fe01e1e501aca2a44`
- Implementation: `preflight-custody.js`
- Implementation SHA-256: `494cee7c3cb9bb7d0f3f41cf0add5d730d083a5ee83286ddcda332eba8352531`
- Test suite: `test/preflight-custody.test.js`
- Test SHA-256: `0c520e01fe37945414e6696d53a333b2fc5e71035661fc78a1879a87730d059b`
- Policy decisions: `policy-decisions.md`
- Policy SHA-256: `b65d47b8719893644d1d4eedd09db67f4a4ca7367bc9a03772b09fc6613cebd7`
- Test report: `TEST-RESULTS.md`
- Test report SHA-256: `690ff11cc80d045b17709dc4584f215e0433559e1c02b2a8d7b479e1739d583f`

The hashes above identify the package and files as recorded in issue #270. Reviewers should independently obtain the package from its retained source, recompute every hash, and record any mismatch. This repository note does not itself contain the implementation package.

## Specialist review lanes

### 1. Parser and language-runtime specialist

Review the strict JSON preflight scanner and its boundary with native parsing.

Required challenges:
- Full JSON grammar conformance, including malformed escapes, surrogate pairs, numbers, whitespace, nesting, and trailing data.
- Duplicate decoded keys at every object depth, including escaped-equivalent spellings.
- Correct object-scope handling so equal keys in separate objects are not false positives.
- UTF-8 decoding behavior, byte offsets versus character offsets, and location accuracy.
- Parser differential cases where the scanner and native parser might disagree.
- Resource-exhaustion behavior for deeply nested or extremely large inputs.

Deliverable: reproducible test vectors, observed results, minimized counterexamples, and an explicit list of untested grammar/runtime conditions.

### 2. Filesystem, path, and repository-inventory specialist

Review canonical path handling and collision accounting before map construction.

Required challenges:
- Duplicate raw paths and distinct raw paths that canonicalize to the same path.
- Unicode normalization, case sensitivity, separator handling, dot segments, absolute paths, drive/UNC forms, NULs, and platform-specific path semantics.
- Symlink and hard-link behavior, path traversal, race conditions, replacement between discovery and read, and root-boundary enforcement.
- Tracked, untracked, ignored, generated, missing, unreadable, outside-root, and not-scanned classifications.
- Whether an inventory exclusion can be mistaken for absence or successful accounting.

Deliverable: platform-specific adversarial fixtures and a path-classification matrix. Do not scan or alter systems outside an explicitly owned test fixture.

### 3. Evidence-custody and digital-forensics specialist

Review raw-byte retention, content addressing, ledger append behavior, and readback verification.

Required challenges:
- Raw bytes must be retained or custody must be explicitly marked incomplete. A digest alone is not raw evidence custody.
- Content-address collision assumptions and digest recomputation.
- Atomicity and crash consistency across raw-blob write, ledger append, and readback.
- Concurrent writers, lock loss, partial writes, disk-full conditions, permission failures, and recovery after interrupted writes.
- Ledger truncation, deletion, reordering, substitution, rollback, and forked histories.
- Whether a local hash chain is being overstated as immutable or independently authenticated custody.
- Independent checkpointing, backup, access control, retention, and evidence export.

Deliverable: fault-injection results, custody-state transitions, and a clear distinction between tamper evidence, immutability, authentication, and independent custody.

### 4. Independent test and assurance specialist

Reproduce the reported local test suite from the pinned artifact without relying on the implementation author’s assertions.

Required challenges:
- Recompute package and file hashes before execution.
- Run the existing tests unchanged, then add independent tests.
- Include negative controls and cases that should be accepted.
- Test failure paths, not only successful detection.
- Verify that a custody-sink failure cannot be reported as successful verification.
- Preserve exact environment, runtime, command, stdout/stderr, exit status, and artifact hashes.
- Report non-reproduction and contradictory outcomes without silently repairing the record.

Deliverable: independently held reproduction record, test inventory, environment manifest, raw outputs, and discrepancy report.

### 5. Governance, privacy, and policy specialist

Review the policy defaults without treating implementation defaults as approved repository policy.

Human decisions still required:
- Approved custody store, backup, access control, and retention destination.
- Whether ignored-path disclosure is path-level, aggregate-only, or restricted.
- Generated-file classification and treatment.
- Symlink policy.
- Exclusion severity: warning, hard failure, or context-dependent disposition.
- Independent signed checkpoint and external custody requirements.
- Data minimization, secrets exposure, privacy, and retention obligations.

Deliverable: decision table with options, consequences, reversibility, named decision owner, and unresolved objections. Specialists may recommend; they do not approve policy on behalf of the repository owner.

## Required review protocol

1. Preserve the artifact exactly as received. Verify its hashes before testing.
2. Record reviewer identity/role, environment, tool versions, test inputs, and custody location.
3. Separate **documented result**, **bounded inference**, and **open question**.
4. Preserve failures, contradictory outcomes, and uncertainty. Do not overwrite prior evidence.
5. For every claimed pass, identify the tested property and its limits.
6. For every claimed failure, retain the minimal reproducer and raw output where safe.
7. Distinguish discovery, accounting, verification, independent reproduction, and authorization.
8. Submit findings as append-only records linked to issue #270. Do not silently amend the implementation or production verifier during review.

## Acceptance questions

A review is not complete until it can answer, with evidence:

- Can duplicate JSON keys be detected before native parsing without scanner/parser disagreement?
- Can every path collision be preserved without selecting a winner?
- Can excluded and unscanned evidence be distinguished from absent evidence?
- Are original bytes retained and independently retrievable, or is custody explicitly incomplete?
- Can partial writes, concurrent writers, and ledger rollback be detected?
- Does any failure of custody recording prevent a successful verification disposition?
- Can an independent reviewer reproduce the results from the pinned artifact?
- Are policy defaults clearly separated from approved policy?

## Authority and stop conditions

- No specialist is assigned by this note. Routing is not ownership.
- No production verifier changes are authorized.
- No CI enforcement, merge, release, deployment, certification, or gate promotion is authorized.
- No access to unowned systems, secrets, credentials, or live evidence stores is authorized.
- No reviewer may self-certify the implementation or convert a local pass into production assurance.
- Any integration proposal must be separately scoped, reviewed, and approved by the human repository owner.

**Gate: YELLOW.** The isolated implementation remains preparation material pending independent review and human policy decisions.

**Freeze the evidence. Never freeze the search.**  
**The machine cannot be the final judge of the machine.**  
**CAN ⊬ MAY. ⚒️**
