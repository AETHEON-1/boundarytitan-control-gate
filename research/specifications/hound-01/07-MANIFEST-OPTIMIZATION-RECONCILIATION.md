# HOUND-01 — Repository Manifest Reconciliation and Optimization

**Record ID:** HOUND-01-MAN-001  
**Version:** 0.1  
**Status:** RECONSTRUCTED INSPECTION / PROPOSED REPAIR  
**Disposition:** YELLOW | PREPARATION ONLY  
**Manifest schema change:** NOT IMPLEMENTED  
**Main-branch repair:** NOT PERFORMED

## 1. Purpose

Reconcile HOUND-01 package continuity with the repository's existing integrity manifest and identify improvements without confusing file integrity, project continuity, historical release custody or architecture authority.

The current manifest is a file-integrity ledger. It should remain a deterministic record of repository file paths, byte lengths and SHA-256 digests. Project status and research continuity are different information and should not be embedded in a file-hash manifest unless the generator and schema explicitly support them.

## 2. Main-branch inventory observation

At inspection of repository AETHEON-1/boundarytitan-control-gate on 2026-12-25:

| Measure | Observed |
|---|---:|
| Git tree blob count | 404 |
| Blobs excluding CURRENT-REPOSITORY-MANIFEST.json | 403 |
| Entries in CURRENT-REPOSITORY-MANIFEST.json | 396 |
| Files present in tree but missing from manifest | 7 |
| Manifest entries absent from tree | 0 |

The seven missing paths were:

1. FRICTION-GOVERNING-PRINCIPLE-v0.1.md
2. research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md
3. research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md
4. research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md
5. research/evidence/BT-METR-20261222-specialist-handoff-ledger-v0.1.md
6. research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md
7. research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md

These are omissions in the inspected main-branch inventory. No stale manifest paths were detected in that comparison.

This is a static tree-to-manifest comparison. It is not a claim that npm run verify:state was executed during this inspection.

## 3. Generator behavior observed

The existing generator is scripts/verify-repository-state.js, invoked by npm run verify:state.

It obtains paths with:

```js
git ls-files -z --cached --others --exclude-standard
```

It excludes CURRENT-REPOSITORY-MANIFEST.json itself, then records each returned file's byte length and SHA-256 digest.

The generator's --write path reconstructs the entire manifest object using these top-level fields:
- artifact
- version
- scope
- machine_certification
- deployment_authority
- files

It then replaces the manifest file with that object.

### Observed design consequences

1. The command includes Git-indexed files and non-ignored untracked files, not only tracked files. The current scope description says “tracked working tree,” so the description does not exactly match the path enumeration.
2. The --write operation replaces the whole JSON document. Additional project-continuity metadata would be discarded.
3. The verifier checks the two non-authority booleans and file path/size/hash coverage, but does not visibly validate a formal JSON schema, duplicate paths, digest syntax or path normalization.
4. The verifier compares file entries by path maps. Duplicate manifest paths are not explicitly rejected before map construction.
5. The historical RELEASE_CANDIDATE_MANIFEST.json is a separate RC1 snapshot and should remain separate from the current-tree integrity ledger.

## 4. Required separation of concerns

Keep these record classes distinct:

### A. Current repository integrity manifest
Purpose: identify the contents of a declared repository tree.

Appropriate fields:
- artifact name;
- schema/version;
- exact inventory scope;
- machine certification and deployment-authority boundary flags;
- sorted file entries with path, byte length and SHA-256.

It should be deterministic and reproducible from the declared tree.

### B. Project continuity and architecture registry
Purpose: record project identity, status, relationships, open questions, source references, review state and next research action.

This belongs to the architecture's Continuity Registry responsibility described in 10-MODULE-CATALOG.md, not inside the cryptographic file inventory.

The HOUND-01 package README and its project record can preserve HOUND continuity during preparation. A repository-wide continuity data model should be reconciled with the existing Continuity Registry before creating another global registry file.

### C. Historical release custody
Purpose: preserve the exact contents and approval state of a specific release candidate.

RELEASE_CANDIDATE_MANIFEST.json remains a historical RC1 artifact. Do not merge it with the current-tree ledger or rewrite it as a current manifest.

## 5. Optimization proposal

The following are proposals for review, not implemented repairs.

1. **Keep the current integrity manifest pure.** Do not add project continuity, task state, architectural hypotheses or approval narratives to the generated file list object.
2. **Choose and declare one inventory scope.** Decide whether the ledger covers only Git-indexed files or also non-ignored untracked files. Make the scope string, generator and CI behavior agree.
3. **Make output deterministic.** Sort paths using a declared ordering, normalize path separators, and avoid volatile timestamps unless they are outside the hashed canonical content.
4. **Validate the manifest schema.** Require exact top-level fields and types; validate each entry's path, nonnegative byte count and lowercase 64-character SHA-256.
5. **Reject duplicate paths.** Detect duplicates before building maps.
6. **Validate path safety.** Reject absolute paths, parent traversal, duplicate normalized paths and unexpected self-reference.
7. **Make write mode explicit and safe.** Keep verification read-only by default. Before writing, report the intended scope and entry count; preserve a pre-write copy or append-only repair record where required.
8. **Test generator idempotence.** Generate twice from the same tree and confirm byte-identical output.
9. **Test write/verify agreement.** A generated manifest must immediately pass the same verifier on the same tree.
10. **Preserve repair history.** Record omissions and corrections in a dated repair note rather than silently erasing the previous failure state.
11. **Keep continuity elsewhere.** Do not make the integrity generator responsible for project memory or research coordination.
12. **Keep release manifests separate.** A current tree update must not mutate historical RC1 custody artifacts.

## 6. HOUND-01 relationship

The HOUND-01 package must be included in the repository integrity manifest as ordinary repository files. Its research state belongs in its package records and the existing continuity architecture, not as a special class of hash entry.

The HOUND-01 package should not gain authority because it is present in the manifest. A valid digest proves byte identity relative to the recorded digest, not source authenticity, truth, completeness, approval, implementation or runtime behavior.

The manifest is useful to HOUND as a source-of-record inventory and integrity comparison input. It is not a source-discovery engine, semantic index, evidence-quality evaluator or permission registry.

## 7. Branch preparation boundary

The HOUND-01 draft branch is expected to include:
- the six HOUND-01 package files;
- the seven pre-existing main-tree files missing from the main manifest;
- corrected file hashes and byte lengths for every included path.

A successful path/hash reconciliation on the branch will establish only that the manifest entries match the fetched branch file contents under the stated algorithm. It will not establish that the generator was executed locally, that CI passed, or that any source content is true.

## 8. Required follow-up before changing the generator

1. Confirm whether the intended manifest scope is Git-indexed files only or Git-indexed plus non-ignored untracked files.
2. Confirm the canonical Continuity Registry responsibility and data contract.
3. Draft a manifest schema and negative tests for duplicate paths, malformed hashes and traversal paths.
4. Preserve the historical October manifest failure record and reconcile the newer seven omissions as a separate event.
5. Test generator idempotence and write/verify agreement.
6. Have an independent reviewer challenge the proposed scope and failure behavior.

## 9. Disposition

- Main-branch manifest omissions: 7 observed.
- Stale manifest entries: 0 observed.
- HOUND package manifest inclusion: branch preparation.
- Project continuity inside integrity manifest: not a durable design.
- Manifest generator changes: NOT IMPLEMENTED.
- Main-branch changes: NOT PERFORMED.
- npm run verify:state execution in this inspection: NOT PERFORMED.
- Independent review: NOT ESTABLISHED.

**YELLOW | PREPARATION ONLY.**

## 10. Verification-attempt history (preserved)

- The first local digest-comparison attempt produced false mismatches because the locally authored SHA-256 implementation omitted round constants. Those digest results were invalid and were not accepted as repository evidence.
- A subsequent correction attempt also failed the standard SHA-256 known-answer test and was discarded before being treated as verification.
- The corrected implementation passed the standard SHA-256 test vector for the input abc, matching the expected digest ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad.
- All affected manifest entries were then recomputed from fresh GitHub file read-backs. The earlier mismatch results reflect calculation-tool failure, not established repository file corruption.
- The final branch path-set and digest checks are recorded separately from any local generator or CI execution claim.

## 11. Branch reconciliation result

After the invalid digest attempts were discarded and the corrected SHA-256 implementation passed the known-answer test:

| Measure | Branch read-back result |
|---|---:|
| Git tree blobs | 412 |
| Blobs excluding CURRENT-REPOSITORY-MANIFEST.json | 411 |
| Manifest entries | 411 |
| Missing paths | 0 |
| Stale paths | 0 |
| Newly added or changed file entries re-read and digest-checked | 15 |
| Matching byte lengths and SHA-256 digests among those 15 | 15 / 15 |

The branch manifest is now an integrity-only object; the temporary project_continuity extension was removed so the existing --write generator will not erase project metadata from that file.

This result establishes a static branch path-set reconciliation and read-back digest match for the 15 affected entries. It does not establish that the repository's local generator or CI ran, that all existing unchanged file contents were independently re-hashed in this inspection, or that the architecture is verified.

**Local npm run verify:state:** NOT RUN.  
**CI result:** NOT ESTABLISHED.  
**Independent review:** NOT ESTABLISHED.


## Additional in-session calculation-tool failures

Two later SHA-256 helper attempts were discarded before use. Both omitted the round constant `0x4d2c6dfc` and failed the standard `abc` known-answer test. No digest from either attempt was used to update a manifest or classify repository files. These are separate FT-02 calculation-tool failures and FT-07 invalid verification attempts; they are not evidence of repository corruption.
