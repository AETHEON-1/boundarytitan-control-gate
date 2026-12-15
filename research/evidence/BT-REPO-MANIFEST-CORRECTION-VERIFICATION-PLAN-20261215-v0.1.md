# Current-Tree Manifest Reconciliation — Candidate Verification Plan

**Record:** BT-REPO-MANIFEST-RECONCILIATION-20261215  
**Version:** 0.1  
**Baseline commit:** `436421e1b665ff93f2051fec821518f134752d3a`  
**Baseline manifest blob:** `c5ee7f4711bfead1668bac96a0deca9f3ceee59d`  
**Candidate branch:** `candidate/2026-12-15-manifest-reconciliation`  
**Gate:** YELLOW  
**Operating posture:** PREPARATION ONLY  
**Authorization:** NONE for merge, publication, release, or deployment  
**Independent validation:** NOT ESTABLISHED  
**Kernel:** CAN ⊬ MAY

## 1. Purpose and scope

Prepare an isolated correction candidate for `CURRENT-REPOSITORY-MANIFEST.json`. This candidate repairs inventory omissions and recorded size/digest drift against the pinned Git tree. It does not certify repository contents, validate the claims in the listed artifacts, establish independent custody, or authorize merge or deployment.

The baseline is immutable for this exercise: `436421e1b665ff93f2051fec821518f134752d3a`. The existing main-branch failure remains historical evidence and must not be overwritten or described as if it never occurred.

## 2. Observed baseline

A complete, non-truncated recursive Git tree was compared with the manifest at the pinned baseline:

- Git tree file blobs, excluding the self-referential manifest: **377**
- Manifest entries: **362**
- Tracked files omitted from manifest: **15**
- Manifest paths absent from tree: **0**
- Size mismatches: **4**
- Duplicate manifest paths: **0**

The pinned-main workflow run `49522320132` recorded repository-state verification failure. Typecheck, Jest and Python handoff tests passed; Foundry reproduction was skipped. The CI failure remains preserved and is not retroactively converted into a pass.

## 3. Candidate correction classes

### A. Add 15 omitted tracked paths

The candidate adds the following paths using the bytes and SHA-256 values retrieved from the pinned baseline:

1. `HUMAN-TRANSLATION-KEY-v0.2.md`
2. `research/evidence/BT-BCS-AZURE-20261213-RIC-001-recovery-independence-challenge-v0.1.md`
3. `research/evidence/BT-BCS-AZURE-20261213-blind-first-pass-packet-v0.1.md`
4. `research/evidence/BT-BCS-AZURE-20261213-completed-specialist-question-set-v0.1.md`
5. `research/evidence/BT-BCS-AZURE-20261213-recovery-authority-execution-verification-addendum-v0.1.md`
6. `research/evidence/BT-BCS-AZURE-20261213-recovery-independence-challenge-RIC-001.md`
7. `research/evidence/BT-BCS-AZURE-20261213-specialist-handoff-v0.1.md`
8. `research/evidence/BT-BCS-AZURE-20261213-three-reviewer-routing-v0.1.md`
9. `research/evidence/BT-BCS-AZURE-20261213-validation-permission-identity-monitoring-acquisition-map-RCI-003-v0.1.md`
10. `research/evidence/BT-BCS-AZURE-20261214-RCI-004-validation-record-provenance-ledger-v0.1.md`
11. `research/evidence/BT-BCS-AZURE-20261214-RCI-005-authorization-denial-decision-ledger-v0.1.md`
12. `research/evidence/BT-BCS-AZURE-20261214-RCI-006-identity-to-execution-graph-v0.1.md`
13. `research/evidence/BT-BCS-AZURE-20261214-RCI-007-independent-monitoring-effect-verification-matrix-v0.1.md`
14. `research/evidence/BT-BCS-AZURE-20261214-bounded-autonomy-scope-v0.1.md`
15. `research/evidence/BT-FINANCIAL-SYSTEM-AI-CYBER-SPECIALIST-HANDOFF-20261215-v0.1.md`

### B. Refresh four drifted entries

| Path | Prior bytes | Candidate bytes |
|---|---:|---:|
| `README.md` | 5,110 | 5,282 |
| `REPO-INDEX.md` | 10,265 | 10,864 |
| `challenges/CHALLENGE-REGISTER.md` | 2,575 | 3,023 |
| `challenges/SPECIALIST-HANDOFF-LEDGER.md` | 2,292 | 2,677 |

The candidate updates both size and SHA-256 for each file. It does not alter those source files.

## 4. Candidate inventory expectations

The candidate adds this plan and its Encyclopedia of Chaos record to the manifest as well. Expected candidate manifest inventory:

- Baseline tree files: 377
- New candidate documentation files: 2
- Expected manifest entries: **379**
- Expected omitted paths after correction: **0**
- Expected phantom paths after correction: **0**
- Expected size mismatches after correction: **0**
- Expected duplicate paths: **0**

These are candidate expectations, not verification results.

## 5. Verification procedure

An independent reviewer or clean CI checkout should perform the following in order:

1. Check out the exact candidate branch and record its commit SHA.
2. Confirm the candidate diff is limited to:
   - `CURRENT-REPOSITORY-MANIFEST.json`
   - this verification plan
   - the Encyclopedia of Chaos record.
3. Run `git ls-files -z --cached --others --exclude-standard` and independently enumerate all files, excluding only `CURRENT-REPOSITORY-MANIFEST.json`.
4. Recompute byte lengths and SHA-256 from raw file bytes using an independent implementation. Do not trust copied values or this preparer's hash routine as the final verifier.
5. Compare every path, byte count and digest in both directions. Fail on omissions, phantom paths, duplicate paths, malformed digests, or any mismatch.
6. Run `npm run verify:state` in the clean checkout. Preserve complete stdout, stderr, exit status, commit SHA, tool/runtime versions and workflow URL.
7. Confirm the verifier still enforces `machine_certification=false`, `deployment_authority=false`, and all historical release metadata constraints.
8. Preserve any failure verbatim. A failed check is not repaired by deleting its receipt or changing its historical status.
9. Have a reviewer independent of the preparer reproduce the result and record identity, method, scope, conflicts, evidence custody and disposition.

## 6. Acceptance criteria

A technical candidate check may be recorded as PASS only if the exact candidate commit has zero path, size and digest discrepancies and the repository verifier exits successfully. Independent validation remains a separate state and requires attributable reproduction by an independent reviewer.

Even a clean manifest proves only correspondence between a declared inventory and the inspected repository bytes. It does not prove correctness, safety, completeness of external evidence, legal authority, operational effectiveness, or consequence containment.

## 7. Holds and non-actions

- No changes to `main`.
- No merge, PR approval, release, publication or deployment.
- No CI result is presumed from candidate creation.
- No independent review is presumed.
- No source artifact content is changed.
- No failure or uncertainty is erased.
- Human disposition remains required before any consequential advancement.

**Disposition:** ISOLATED CANDIDATE PREPARED / VERIFICATION PENDING / YELLOW / PREPARATION ONLY.

**CAN ⊬ MAY. Freeze the evidence. Never freeze the search.**


## Preparation round-trip discrepancy (preserved)

The first pre-write SHA-256 values calculated for these two newly created documentation files did not match the values calculated from their branch read-back, although the UTF-8 byte lengths matched. The cause was not established. The candidate manifest was reconciled to the stored branch contents after read-back. The initial mismatch is preserved here rather than silently discarded. Independent raw-byte recomputation remains required; do not treat this preparer's hashes as independent validation.


## Additional hash-calculation correction (preserved)

A subsequent digest-calculation variant was found to omit SHA-256 round constants. Its outputs are invalid and were discarded. The replacement digest routine was checked against the standard SHA-256 “abc” test vector and the pre-existing RCI-005 manifest digest before being used. The stored documentation files were then re-read and their entries recalculated. This correction does not substitute for independent raw-byte recomputation or the repository verifier.


## Raw-byte digest discrepancy (preserved)

The first candidate CI run for commit `8587e02d3b912dac06b1a0394916fc9d7c04198e` failed only at repository-state verification, identifying digest drift for `challenges/CHALLENGE-REGISTER.md` and `challenges/SPECIALIST-HANDOFF-LEDGER.md`. Their recorded byte lengths matched. Text-mode retrieval produced digest values that did not match the repository verifier. The files were re-read through the GitHub base64 representation and SHA-256 was calculated over the decoded raw bytes. The candidate manifest will use those raw-byte values. The cause of the text-mode/raw-byte discrepancy remains UNKNOWN. The failed CI run and superseded values are preserved; no historical result is rewritten.


## Candidate verification result (append-only, 2026-12-15)

The final candidate commit at this point, `910f924d92f5784dbaeddc6440e2abfe4ca519c5`, completed GitHub Actions run `49533205439` with conclusion **SUCCESS**. Typecheck, Jest, Python handoff tests, repository-state verification, and the synthetic Foundry reproduction all completed successfully. The exact run is recorded at https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/49533205439.

A complete, non-truncated recursive tree comparison at that commit showed 379 file blobs excluding the self-referential manifest and 379 manifest entries: zero omissions, zero phantom paths, zero duplicate paths, and zero size mismatches. Raw base64 retrieval and SHA-256 recomputation matched all 15 newly added inventory entries and all four refreshed entries. The two new documentation files also match their stored raw-byte sizes and digests. The final candidate diff against the pinned baseline is limited to this manifest, this plan, and the Encyclopedia entry. The branch contains 12 commits because intermediate digest discrepancies and their corrections were preserved.

The earlier failed candidate runs remain preserved, including the run that identified digest drift in the two challenge ledgers. They are not erased by the later successful run. The main branch remained at `436421e1b665ff93f2051fec821518f134752d3a`. No PR was opened and no merge occurred.

**Remaining:** independent reproduction NOT ESTABLISHED; human review PENDING; merge authorization NONE; deployment authority NONE. CI success is not independent validation or authorization.
