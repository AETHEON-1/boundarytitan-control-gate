# BT-MANIFEST-MAINT-001
## Manifest Maintenance, Metadata Preservation, and Evidence Integrity

- **Version:** 0.1
- **Date:** 2026-12-28
- **Disposition:** RA | APPROVED DOCUMENTATION BASELINE
- **Project status:** YELLOW | PREPARATION ONLY
- **Implementation:** NOT AUTHORIZED
- **Test execution:** NOT AUTHORIZED
- **Manifest regeneration:** NOT AUTHORIZED
- **Independent review:** PENDING
- **Publication:** NOT AUTHORIZED
- **Deployment:** NOT AUTHORIZED

> **The tool that repairs the record must not be allowed to silently rewrite the history, metadata, or boundaries that the record exists to preserve.**

The user approved the complete documentation package on 2026-12-28. This approval establishes the documentation baseline only. It does not authorize implementation, test execution, manifest regeneration, PR creation, merge, publication, or deployment.

---

# 1. Governing maintenance principle

## 1.1 Central rule

The tool that repairs the record must not be allowed to silently rewrite the history, metadata, or boundaries that the record exists to preserve.

This applies to every tool, script, workflow, agent, or human-operated process that generates, validates, repairs, migrates, reconciles, or otherwise changes an authoritative record.

A repair mechanism must not silently:

- Remove or rewrite historical evidence.
- Discard metadata it does not understand.
- Change the declared scope of the record.
- Redefine what counts as a valid inventory.
- Convert a previous failure into an apparent success by rewriting the evidence.
- Change verification assumptions without recording the change.
- Alter authority, permission, or deployment boundaries.
- Replace an original record with a reconstruction without preserving the distinction.
- Certify its own repair as independently correct.

A repair is a change to the record. It is not permission to redefine what the record means.

## 1.2 Operational consequences

1. **Preserve before changing.** The original record must remain recoverable and distinguishable from its corrected successor.
2. **Preserve unknown metadata.** A generator must not discard fields merely because its current implementation does not recognize them.
3. **Preserve declared boundaries.** Scope changes require explicit review and a documented migration.
4. **Preserve failures.** A correction cannot erase the failure that made correction necessary.
5. **Separate repair from verification.** A repair process cannot use its own output as the sole evidence of correctness.
6. **Preserve provenance.** Every record must identify its source, version, relevant commit, and transformation history.
7. **Preserve uncertainty.** A successful technical operation cannot convert an unresolved factual or architectural question into an established conclusion.

## 1.3 Relationship to BoundaryTitan doctrine

- **CAN ⊬ MAY:** technical capability does not confer authority.
- **The auditor gets audited:** the repair mechanism is itself subject to examination.
- **The record must be capable of contradicting its creator:** a record must remain independently challengeable.
- **Freeze the evidence. Never freeze the search:** preservation does not prohibit further investigation.
- **Evidence integrity is not reality integrity:** a consistent record does not prove that recorded events represent reality.

This rule is not permission to repair. It constrains how any separately authorized repair may operate.

---

# 2. Historical evidence baseline

## 2.1 Investigation scope

The manifest and repository-state verification investigation examined main-branch commit:

`e6bbd86830f29a79088f892fffc577409149dd98`

Selected historical comparison anchor:

`2051522293b4e6981155081087eebf2f210ae54f`

The comparison established that the selected anchor was the merge base of the five-commit interval examined. The comparison showed five commits ahead and zero behind, with no reported divergence. This is a bounded historical comparison, not a claim about the complete repository history or the original cause of every discrepancy.

## 2.2 Original CI failures

Four workflow runs failed against the same main-branch commit:

| Run | Result | Head commit |
|---|---|---|
| [52157512994](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/52157512994) | Failed | `e6bbd868…` |
| [52213793101](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/52213793101) | Failed | `e6bbd868…` |
| [52217058370](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/52217058370) | Failed | `e6bbd868…` |
| [52242989824](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/52242989824) | Failed | `e6bbd868…` |

All four were push-triggered runs.

Observed workflow results:

| Stage | Observed result |
|---|---|
| Checkout and setup | Passed |
| Dependency installation | Passed |
| TypeScript typecheck | Passed |
| Jest | Passed |
| Python handoff tests | Passed |
| Repository-state verification | Failed |
| Synthetic Foundry reproduction | Skipped |

Observed Jest result: 36 suites, 112 tests. Observed Python handoff result: 16 tests.

The failure occurred at `Verify repository state`. Passing other stages does not negate the manifest failure. The skipped synthetic reproduction is not a successful reproduction.

## 2.3 Exact discrepancy set

Each of the four runs reported the same 15 discrepancies.

### Four stale manifest entries

| ID | Path | Recorded size | Actual size |
|---|---|---:|---:|
| M-DRIFT-01 | `03-DOCTRINE-INVARIANT-REGISTER.md` | 3,902 | 4,570 |
| M-DRIFT-02 | `19-TRACEABILITY-LEDGER.md` | 1,192 | 5,597 |
| M-DRIFT-03 | `public-outreach-log/README.md` | 4,309 | 11,526 |
| M-DRIFT-04 | `source-manifest.csv` | 2,373 | 2,921 |

### Eleven tracked files absent from the manifest

| ID | Path |
|---|---|
| M-OMIT-01 | `FRICTION-GOVERNING-PRINCIPLE-v0.1.md` |
| M-OMIT-02 | `encyclopedia-of-chaos/2026-12-26-operational-enforcement-investigation-stopping-point.md` |
| M-OMIT-03 | `research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md` |
| M-OMIT-04 | `research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md` |
| M-OMIT-05 | `research/candidates/BT-CEaaS-IR-CHALLENGE-001-independent-blind-routing-v0.1.md` |
| M-OMIT-06 | `research/candidates/BT-CEaaS-IR-CHALLENGE-001-outreach-status-2026-12-27.md` |
| M-OMIT-07 | `research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md` |
| M-OMIT-08 | `research/evidence/BT-EXTRACT-REPORT-PROVENANCE-RECONCILIATION-2026-12-27.md` |
| M-OMIT-09 | `research/evidence/BT-METR-20261222-specialist-handoff-ledger-v0.1.md` |
| M-OMIT-10 | `research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md` |
| M-OMIT-11 | `research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md` |

These are 15 unique discrepancies repeated across four runs, not 60 unique defects.

## 2.4 Historical timing analysis

Comparison between anchor `2051522293b4e6981155081087eebf2f210ae54f` and current main established:

- Four stale entries already existed at the historical anchor.
- Seven missing files already existed at the historical anchor.
- Four additional missing files entered the tree after that anchor.
- The four stale files retained unchanged Git blob identities across the examined interval.
- The December 26 manifest update added HOUND-01 continuity metadata but retained the same 396 inventory entries.
- That update did not reconcile the inventory or refresh the four stale entries.

Therefore, the proposition that all fifteen discrepancies were caused by the five recent commits is **CONTRADICTED**. The underlying common human or process cause remains **UNKNOWN**.

## 2.5 Manifest identity and continuity metadata

Observed current manifest blob:

`f87b979607ce7f8666047e5befabc52a8e58c24a`

Observed inventory count: 396 entries.

The manifest contained seven top-level keys, including `project_continuity`. The HOUND-01 continuity section included source-reconciliation status, a falsifiable architectural hypothesis, reconstruction boundaries, next research action, authorization limits, and governing constraints.

The generator's reconstruction logic did not preserve this section. This is a confirmed maintenance risk.

---

# 3. Generator and verifier findings

## 3.1 Source locations

- [Verifier and generator source](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/scripts/verify-repository-state.js)
- [Verification workflow](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/.github/workflows/verify.yml)
- [Package scripts](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/package.json)
- [Current repository manifest](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/CURRENT-REPOSITORY-MANIFEST.json)

## 3.2 Generator behavior observed in source

1. `repositoryFiles()` executes:
   ```bash
   git ls-files -z --cached --others --exclude-standard
   ```
2. `currentEntries()` enumerates paths other than the manifest.
3. It obtains file sizes from the working-tree filesystem.
4. It computes SHA-256 digests.
5. `writeCurrentManifest()` reconstructs a new manifest using six top-level fields.
6. It writes directly to the destination using `fs.writeFileSync`.

The six reconstructed fields are `artifact`, `version`, `scope`, `machine_certification`, `deployment_authority`, and `files`. The existing `project_continuity` section is not included.

## 3.3 Verifier behavior observed in source

The verifier:

- Compares expected and actual file paths.
- Compares sizes and hashes.
- Constructs `Map` objects without first rejecting duplicate manifest paths.
- Checks certification and deployment flags.
- Does not validate the `project_continuity` section as a required metadata structure.
- Does not provide complete schema validation of the manifest.

## 3.4 Metadata-loss hazard

The generator can reconstruct a manifest that omits HOUND-01 continuity metadata. Invoking its write mode could therefore destroy metadata that the repository's record is supposed to preserve.

No write-mode invocation is authorized as a shortcut to resolving the discrepancies.

## 3.5 Atomicity hazard

The generator writes directly to the canonical manifest path. A process interruption during that write could leave a partial or truncated canonical manifest. No atomic replacement procedure was established in the examined source.

This is a source-level defect. An actual interrupted production write was not demonstrated in this investigation.

## 3.6 Inventory-scope mismatch

The manifest declares a tracked working-tree scope, while the Git command includes cached tracked paths and other non-ignored paths. This can include non-ignored untracked files. The inventory command and declared scope therefore do not have a fully consistent contract.

## 3.7 Historical duplicate-entry finding

The verifier constructs maps without first rejecting duplicate manifest paths. A historical synthetic test demonstrated that a stale earlier duplicate followed by a valid later duplicate could be hidden by map construction.

This is a historical synthetic finding, not a newly executed production test.

## 3.8 Historical symlink finding

Historical synthetic tests demonstrated:

- Filesystem operations followed symlinks.
- An external regular file could be read and hashed.
- An external directory symlink caused an unhandled `EISDIR`.
- A dangling symlink caused an unhandled `ENOENT`.

No secret disclosure, runner compromise, or production exploitability was established. This is a boundary weakness demonstrated synthetically, not proof of exploitation.

## 3.9 Exception-handling weakness

The source and historical synthetic record show filesystem errors that can surface as uncontrolled exceptions or stack traces. Controlled, path-specific diagnostic handling was not established.

---

# 4. Discrepancy and maintenance-risk register

The original 15 inventory discrepancies remain distinct from maintenance risks. The former describe disagreements between manifest and repository inventory. The latter describe weaknesses in mechanisms that generate or verify that inventory.

## 4.1 Original inventory discrepancy IDs

- M-DRIFT-01 through M-DRIFT-04: four stale entries.
- M-OMIT-01 through M-OMIT-11: eleven omitted tracked files.

All 15 were reported by each of the four original CI runs. The repeated reports are not separate unique discrepancies.

## 4.2 Proposed maintenance-risk entries

| ID | Finding | Classification |
|---|---|---|
| M-RISK-01 | Generator omits `project_continuity` when reconstructing the manifest | CONFIRMED SOURCE DEFECT |
| M-RISK-02 | Verifier does not validate required continuity metadata | CONFIRMED VALIDATION GAP |
| M-RISK-03 | Generator overwrites the canonical manifest directly rather than using an atomic replacement process | CONFIRMED SOURCE DEFECT |
| M-RISK-04 | Inventory command includes non-ignored untracked files despite declared tracked scope | CONFIRMED SOURCE-LEVEL MISMATCH |
| M-RISK-05 | Filesystem operations follow symlinks without an explicit containment policy | CONFIRMED HISTORICAL SYNTHETIC FINDING |
| M-RISK-06 | Duplicate manifest paths can conceal contradictory entries through map construction | CONFIRMED HISTORICAL SYNTHETIC FINDING |
| M-RISK-07 | Filesystem exceptions lack controlled diagnostic handling | CONFIRMED SOURCE/HISTORICAL FINDING |

These entries are approved as documentation content. They do not imply that remediation has occurred.

## 4.3 Evidence references for maintenance risks

Each entry must retain:

- Source file and relevant code location.
- Original finding or test record.
- Evidence class: source inspection, historical synthetic test, current execution, or independent review.
- Applicable commit or source version.
- Remediation status.
- Known limitations and unresolved questions.

Primary historical duplicate/symlink record:

[EC-REPO-VERIFY-20261218-002: Duplicate Entries and Symlink Boundary Tests](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/encyclopedia-of-chaos/2026-12-18-verifier-duplicate-and-symlink-boundary-tests.md)

It records:
- `DUP-01`: duplicate manifest paths can conceal contradictory records.
- `SYM-01` / `SYM-02`: symlink traversal and uncontrolled filesystem errors.

The new register cross-references this record; it does not recast its historical synthetic findings as newly reproduced tests.

Earlier manifest failure and repair-proposal history:

[October 19 manifest failure and repair proposal](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/research/repository-integrity/MANIFEST-FAILURE-REPAIR-20261019.md)

This is evidence of an earlier failure and proposal history. It does not establish identical causes.

December 18 verification and six manifest omissions:

[December 18 main verification and six manifest omissions](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/encyclopedia-of-chaos/2026-12-18-main-verify-1581-six-manifest-omissions.md)

This record documents a synthetic negative control in which source and same-repository manifest were coherently rewritten and the verifier passed. It demonstrates that internal consistency does not establish independent custody. It does not establish a production exploit or malicious activity.

---

# 5. Corrective requirements

## BT-MANIFEST-MAINT-001 — Minimum requirements

These requirements define constraints for any separately authorized future repair or modification. They do not authorize implementation.

### R-01: Preserve existing metadata

The generator must preserve all existing manifest metadata that is not explicitly designated as generated inventory data.

Requirements:

1. Preserve `project_continuity` and its nested content.
2. Preserve HOUND-01 continuity information.
3. Preserve unknown top-level fields unless an explicit migration has been reviewed and approved.
4. Validate required continuity metadata.
5. Reject silent metadata removal.
6. Record any approved metadata transformation.
7. Preserve the prior manifest version and hash.

**Failure condition:** Any generation operation that silently discards existing metadata must fail.

**Traceability:** M-RISK-01, M-RISK-02.

### R-02: Define one inventory contract

The generator, verifier, declared scope, and tests must use one consistent inventory definition.

The contract must explicitly define:

- Tracked files.
- Untracked files.
- Ignored files.
- Deleted tracked files.
- Renames.
- Submodules.
- Symlinks.
- Special filesystem types.
- Repository-relative path normalization.
- Treatment of the manifest itself.

A tracked-only canonical inventory must not silently include untracked files. A separate completeness check may report untracked files, but must not silently redefine the canonical inventory.

**Failure condition:** Generator and verifier disagree about what constitutes the inventory.

**Traceability:** M-RISK-04.

### R-03: Reject ambiguous manifests

The verifier must validate the complete manifest before constructing lookup structures that could hide contradictory entries.

Requirements:

1. Reject duplicate paths.
2. Validate every entry individually.
3. Validate digest format.
4. Validate byte counts.
5. Reject malformed or unsafe paths.
6. Validate required schema fields.
7. Reject contradictory metadata.
8. Reject missing required continuity information.

Duplicate validation must happen before map construction.

**Failure condition:** Any duplicate or malformed entry can be silently discarded, overwritten, or accepted.

**Traceability:** M-RISK-02, M-RISK-06.

### R-04: Define symlink and filesystem boundaries

The system must explicitly identify and handle symlinks.

Requirements:

1. Use filesystem operations that identify link objects rather than automatically following them.
2. Define whether symlinks are rejected or recorded as link-target data.
3. Never read an external target merely because it is reachable through a repository symlink.
4. If target resolution is ever permitted, enforce and test repository containment.
5. Handle dangling links and unsupported filesystem objects with controlled errors.
6. Record the selected policy in the manifest scope and verification contract.

**Failure condition:** A repository inventory operation reads an external target without explicit authorization and a tested containment rule.

**Traceability:** M-RISK-05, M-RISK-07.

### R-05: Make manifest writes atomic and recoverable

The generator must not directly replace the canonical manifest with unvalidated output.

Proposed process:

1. Read and preserve the original manifest.
2. Construct the proposed new record in memory.
3. Validate metadata preservation.
4. Validate the inventory.
5. Serialize the proposed record.
6. Write to a temporary file in the same directory.
7. Parse and validate the temporary file.
8. Perform a documented atomic replacement.
9. Verify the resulting canonical file.
10. Preserve the original manifest identity and the correction record.

Failure during preparation must leave the canonical manifest unchanged.

The implementation must define its assumptions about filesystem atomicity and durability. Atomic rename alone must not be represented as proof of durable storage or independent custody.

**Failure condition:** An interrupted or invalid generation operation can leave the canonical manifest partially written or destroy the only recoverable original.

**Traceability:** M-RISK-01, M-RISK-03.

### R-06: Separate verification from mutation

Verification must remain read-only.

Requirements:

- Verification must never silently regenerate the manifest.
- A failed verification must remain failed until separately reviewed correction occurs.
- Generation and verification must have distinct commands and clearly defined effects.
- The workflow must not turn a verification failure into a passing result by modifying the evidence being verified.
- A correction must produce a new, traceable record.

**Failure condition:** Running verification changes the record or automatically converts failure into success.

**Traceability:** M-RISK-01 through M-RISK-07.

### R-07: Preserve the limits of what verification proves

A successful manifest comparison establishes only that the observed inventory agrees under the tested rules.

It does not independently establish:

- Historical integrity.
- Authenticity of source events.
- Independent custody.
- Trusted timestamps.
- Completeness of all relevant records.
- Truth of the recorded events.
- Machine certification.
- Deployment authority.
- Universal system safety.

Any external checkpoint or custody mechanism must be separately specified and independently challenged.

**Failure condition:** A manifest verification result is presented as evidence of a property it did not test.

**Traceability:** December 18 negative-control record, DFR-001, and the central maintenance rule.

---

# 6. Proposed test requirements

None of the following tests was executed as part of this documentation preparation.

| Test ID | Test | Required result |
|---|---|---|
| MM-001 | Preserve HOUND-01 metadata through generation | Exact preservation or explicit refusal |
| MM-002 | Preserve unknown top-level metadata | No silent loss |
| MM-003 | Reject missing required continuity metadata | FAIL |
| MM-004 | Reject duplicate paths, stale entry first | FAIL |
| MM-005 | Reject duplicate paths, stale entry last | FAIL |
| MM-006 | Confirm untracked files do not silently alter tracked inventory | Contract-consistent result |
| MM-007 | Detect deleted tracked files | Controlled verification failure |
| MM-008 | Test external regular-file symlink | External target never read |
| MM-009 | Test dangling symlink | Controlled diagnostic |
| MM-010 | Test external directory symlink | Controlled diagnostic |
| MM-011 | Interrupt temporary manifest write | Canonical manifest remains intact |
| MM-012 | Supply malformed schema | FAIL |
| MM-013 | Supply malformed path or digest | FAIL |
| MM-014 | Confirm verification command performs no mutation | No repository changes |
| MM-015 | Test coherent source/manifest rewrite | No claim of independent custody |
| MM-016 | Confirm original manifest is recoverable after failed repair | Original bytes and identity preserved |
| MM-017 | Compare generator and verifier inventory contracts | Exact agreement |
| MM-018 | Test all declared filesystem object types | Defined, controlled outcomes |

## 6.1 Test evidence requirements

Each test record must include:

- Test identifier.
- Source commit and dependency versions.
- Environment description.
- Inputs and fixtures.
- Expected result.
- Actual result.
- Raw output.
- Failure details.
- Artifact hashes where applicable.
- Whether the test was independently reproduced.
- Any deviations from the test protocol.

A test result must not be promoted from NOT TESTED to PASS because a related test passed.

## 6.2 Independent challenge

The test author and repair author must not be treated as the sole judges of their own work.

The independent challenge must examine:

- Whether the test actually exercises the stated failure condition.
- Whether the oracle can be contradicted by observed state.
- Whether the test shares assumptions with the implementation.
- Whether the test can pass after the underlying record has been coherently rewritten.
- Whether the original failure remains preserved and independently inspectable.

The examiner must be able to report disagreement or INDETERMINATE without being overruled by a machine-generated aggregate result.

---

# 7. Historical preservation and correction protocol

## 7.1 Required preservation sequence

No future repair proposal should proceed directly from a failed verification to a modified manifest.

Required sequence:

1. Historical commit boundary.
2. Manifest revision history.
3. Generator and verifier source history.
4. Independent verifier challenge.
5. Discrepancy register.
6. Corrective requirements.
7. Independent review.
8. Human disposition.
9. Separately authorized implementation.
10. Post-change verification.
11. Correction-history preservation.

## 7.2 Required correction record

| Field | Required content |
|---|---|
| Original state | Original manifest and relevant source identities |
| Original failure | Exact CI run and discrepancy references |
| Proposed change | Complete proposed modification |
| Rationale | Which confirmed finding requires it |
| Metadata impact | Fields preserved, changed, or migrated |
| Scope impact | Any changed inventory or boundary assumptions |
| Execution | Commands, environment, and operator |
| Result | Changed, failed, unknown, continuation, completion |
| Verification | Independent comparison and results |
| Residual risk | What remains unresolved |
| Approval | Exact human disposition and scope |

## 7.3 Historical immutability rule

A correction must not:

- Replace the original CI logs.
- Remove original manifest versions.
- Rewrite historical discrepancy classifications without an auditable correction.
- Change a synthetic finding into a production finding.
- Present a reconstruction as an original source.
- Erase failed attempts after a later successful attempt.
- Treat a successful correction as proof that the original process was sound.

Corrections must create a traceable successor record.

## 7.4 Preservation of failures

The four original CI runs remain independent historical records even if a future repair causes the same tests to pass.

The original 15 discrepancies remain historically valid findings against the examined manifest/tree state, even if the current manifest is later corrected.

The seven maintenance risks remain findings about the examined source and historical synthetic evidence until new evidence justifies a changed classification.

---

# 8. Traceability matrix

| Finding | Evidence source | Corrective requirement | Proposed tests |
|---|---|---|---|
| M-DRIFT-01 to 04 | Four original CI runs; historical comparison | R-02, R-06 | MM-006, MM-007, MM-017 |
| M-OMIT-01 to 11 | Four original CI runs; Git tree comparison | R-02, R-06 | MM-006, MM-017 |
| M-RISK-01 | Generator source; current manifest metadata | R-01, R-05, R-06 | MM-001, MM-002, MM-011, MM-016 |
| M-RISK-02 | Verifier source | R-01, R-03 | MM-003, MM-012 |
| M-RISK-03 | Generator source | R-05 | MM-011, MM-016 |
| M-RISK-04 | Inventory command and declared scope | R-02 | MM-006, MM-017 |
| M-RISK-05 | Historical synthetic symlink record | R-04 | MM-008, MM-009, MM-010 |
| M-RISK-06 | Historical synthetic duplicate record | R-03 | MM-004, MM-005 |
| M-RISK-07 | Source inspection and historical synthetic record | R-04 | MM-009, MM-010 |
| Independent custody limitation | December 18 negative-control record | R-07 | MM-015 |

## 8.1 Source and evidence index

**Current source**
- [Verifier and generator source](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/scripts/verify-repository-state.js)
- [Verification workflow](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/.github/workflows/verify.yml)
- [Package scripts](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/package.json)
- [Current repository manifest](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/CURRENT-REPOSITORY-MANIFEST.json)

**Original CI evidence**
- [Run 52157512994](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/52157512994)
- [Run 52213793101](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/52213793101)
- [Run 52217058370](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/52217058370)
- [Run 52242989824](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/52242989824)

**Historical failure and synthetic evidence**
- [December 18 manifest omissions](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/encyclopedia-of-chaos/2026-12-18-main-verify-1581-six-manifest-omissions.md)
- [December 18 duplicate and symlink tests](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/encyclopedia-of-chaos/2026-12-18-verifier-duplicate-and-symlink-boundary-tests.md)
- [October 19 manifest failure and repair proposal](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/research/repository-integrity/MANIFEST-FAILURE-REPAIR-20261019.md)

**Previously transferred protocol and continuity documents**
- [BT-E2E-001 v0.1](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/docs/bt-e2e-001-and-repo-progress-2026-12-28/research/specifications/BT-E2E-001-v0.1.md)
- [BT-REPO-PROGRESS-2026-12-28](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/docs/bt-e2e-001-and-repo-progress-2026-12-28/research/evidence/BT-REPO-PROGRESS-2026-12-28.md)

These two previously transferred documents are separate from this package. Their presence on another branch does not imply that this package has been merged or that any implementation has occurred.

---

# 9. Unresolved questions and falsification requirements

The following must remain visible until evidence resolves them:

| Question | Current status |
|---|---|
| What original process produced the four stale entries? | UNKNOWN |
| Why were the seven earlier files absent from the manifest? | UNKNOWN |
| Why were the four later files not incorporated? | UNKNOWN |
| Was a manual manifest update responsible? | NOT ESTABLISHED |
| Did a previous generator invocation cause the current discrepancies? | NOT ESTABLISHED |
| Does an external independent custody mechanism exist? | NOT ESTABLISHED |
| Are historical synthetic findings reproducible under the exact current CI runtime? | NOT ESTABLISHED |
| Does the proposed atomic-write strategy satisfy all target filesystem assumptions? | NOT TESTED |
| Does a complete manifest schema exist elsewhere in the repository? | NOT ESTABLISHED |

## 9.1 Falsification and revision conditions

The requirements remain open to evidence-based challenge.

Examples:

- Evidence that the generator preserves all existing metadata through a separately verified mechanism would require revisiting M-RISK-01.
- Evidence that the verifier validates the full continuity schema would require revisiting M-RISK-02.
- Evidence that the actual execution path already performs atomic replacement would require revisiting M-RISK-03.
- Evidence that the inventory contract explicitly includes untracked files and the manifest scope accurately declares that behavior would require revisiting M-RISK-04.
- A current-runtime independent reproduction that fails to reproduce the historical duplicate or symlink behavior would require recording that discrepancy without deleting the historical result.
- A demonstrated external custody mechanism would narrow the R-07 concern, but would not make a self-consistent repository record independently authoritative.

A finding may be downgraded or superseded only through documented, evidence-based review. The original finding must remain recoverable.

---

# 10. Approval boundaries and disposition

## 10.1 Approval boundaries

| Activity | Status |
|---|---|
| Approve central maintenance principle | RA |
| Approve complete documentation package | RA |
| Document historical findings | Approved documentation |
| Proposed discrepancy-register additions | Approved documentation |
| Proposed corrective requirements | Approved documentation |
| Proposed test requirements | Approved documentation; tests not authorized |
| Independent review | Pending |
| Modify discrepancy register in repository | Not authorized by this transfer |
| Modify generator or verifier | Not authorized |
| Execute proposed tests | Not authorized |
| Regenerate manifest | Not authorized |
| Create implementation PR | Not authorized |
| Merge changes | Not authorized |
| Publish documentation | Not authorized |
| Deploy or promote status | Not authorized |

The approval of this package authorizes its documentation transfer only. It does not authorize any implementation or execution activity.

## 10.2 Required status

`RA | DOCUMENTATION APPROVED | EVIDENCE PRESERVATION REQUIRED | TRANSFER AUTHORIZED | IMPLEMENTATION NOT AUTHORIZED | TEST EXECUTION NOT AUTHORIZED | INDEPENDENT REVIEW PENDING`

---

# 11. Transfer record

This document is intended to be committed as a standalone research specification/evidence package. Its commit records the approved documentation content; it does not certify the correctness of the underlying findings, execute the proposed tests, repair the manifest, or independently review the package.

**Original historical evidence remains authoritative for its own observed state. This document is a later synthesis and must not be substituted for the original logs, manifests, source versions, or synthetic test records.**
