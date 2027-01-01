# BT-PR334-VERIFY-FAILURE-RECONCILIATION-001 — Repository-State CI Failure Record

**Version:** v0.1  
**Date:** 2027-01-01  
**PR:** #334 — Research: PJM large-load allocation integration test  
**Branch:** `research/pjm-allocation-integration-test-2027-01-01`  
**Disposition:** REPOSITORY-STATE LEDGER RECONCILIATION | DOCUMENTATION-ONLY | NO DOCTRINE / SCHEMA / IMPLEMENTATION CHANGE

## 1. Failure inventory

Three GitHub Actions runs were inspected, including job summaries and complete job logs:

| Run | Trigger | Head SHA at run | Result |
|---|---|---|---|
| [53195546349](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/53195546349) | push | 7d076da6557184c6f08e84ef766c932a427b232b | FAILURE |
| [53195552493](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/53195552493) | pull_request | 7d076da6557184c6f08e84ef766c932a427b232b | FAILURE |
| [53199212595](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/53199212595) | push | 079febc38176ee7640bb5583d674b87426aefdcf | FAILURE |

The three failures share one failing job step: `npm run verify:state` / `node scripts/verify-repository-state.js`. They are repeated observations of the same repository-ledger inconsistency, not three distinct application/test failures.

## 2. Passing, failing and skipped checks

Across all three inspected runs:
- Dependency installation: PASS.
- TypeScript typecheck: PASS.
- Jest: 36 suites / 112 tests PASS.
- Python handoff tests: 16 PASS.
- Repository-state verification: FAIL.
- Synthetic Foundry package reproduction: SKIPPED.

The logs also report one moderate npm audit finding and deprecation warnings for dependencies / action runtime. These did not fail the job and are not conflated with the repository-state failure. The skipped Foundry step is not a pass and provides no reproduction evidence.

## 3. Root cause

The verifier's source is `scripts/verify-repository-state.js`. It calculates the expected repository inventory from:

`git ls-files -z --cached --others --exclude-standard`

It then compares file paths, byte lengths and SHA-256 digests against `CURRENT-REPOSITORY-MANIFEST.json`. Its documented `--write` mode regenerates that current-tree ledger from the actual tracked working tree. It separately checks historical release metadata and non-certification flags.

The run logs establish stale/incomplete current-tree metadata. They do not establish a defect in TypeScript, Jest, Python handoff behavior, or the Allocation research content.

### Earlier observed discrepancies (runs 53195546349 and 53195552493)

Four digest drifts:
- `03-DOCTRINE-INVARIANT-REGISTER.md`
- `19-TRACEABILITY-LEDGER.md`
- `public-outreach-log/README.md`
- `source-manifest.csv`

Twelve missing tracked-file entries:
- `FRICTION-GOVERNING-PRINCIPLE-v0.1.md`
- `encyclopedia-of-chaos/2026-12-26-operational-enforcement-investigation-stopping-point.md`
- `research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md`
- `research/KNOWLEDGE-PRESERVATION-AND-SOVEREIGNTY-STANDARD-v0.1.md`
- `research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md`
- `research/candidates/BT-CEaaS-IR-CHALLENGE-001-independent-blind-routing-v0.1.md`
- `research/candidates/BT-CEaaS-IR-CHALLENGE-001-outreach-status-2026-12-27.md`
- `research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md`
- `research/evidence/BT-EXTRACT-REPORT-PROVENANCE-RECONCILIATION-2026-12-27.md`
- `research/evidence/BT-METR-20261222-specialist-handoff-ledger-v0.1.md`
- `research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md`
- `research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md`

### Additional discrepancies observed at the latest head (run 53199212595)

One additional digest drift:
- `REPO-INDEX.md`

One additional missing tracked-file entry:
- `research/evidence/BT-PJM-LARGE-LOAD-SPECIALIST-ROUTING-001-v0.1.md`

The latest observed failure set is therefore five digest drifts and thirteen missing entries. No log reported the Allocation primary-source reconstruction artifact as missing or drifted.

## 4. Remediation boundary

The failure is an inventory synchronization problem. The bounded repair is to regenerate the current-tree manifest from the exact PR branch tree using the verifier's own `--write` mechanism, thereby recording existing tracked files and their current byte lengths / SHA-256 values. This does not authorize edits to the underlying doctrine, traceability, outreach, source-manifest or research content.

No missing source files are recreated, deleted, renamed, or rewritten to make the check pass. No historical release manifest or release-check record is altered. The current manifest remains explicitly non-certifying and non-deploying.

The repair must include the new specialist-routing record and this reconciliation artifact itself, plus the updated index. Because the current manifest excludes itself, it is not self-hashed.

## 5. Verification required after repair

1. Confirm every expected tracked file has exactly one current-manifest entry.
2. Confirm every manifest entry maps to a tracked file.
3. Confirm every recorded byte length and SHA-256 matches the branch content.
4. Run `npm run verify:state` on the repaired branch.
5. Run the complete bounded verification workflow on the resulting PR head.
6. Record exact run IDs, job/step outcomes, and any remaining warnings or skipped steps.
7. Keep PR #334 open and draft. No merge, approval, certification, deployment, or status promotion follows from CI success.

## 6. Authority and interpretation

This reconciliation repairs a repository evidence ledger. It does not establish the correctness, completeness, legitimacy or independence of any research conclusion. It does not authorize new doctrine, a schema amendment, an Allocation lane, implementation, or any external action.

The Allocation finding remains **PARTIAL TRACEABILITY / CROSS-RECORD INTEGRATION GAP / MATERIAL PRIMARY EVIDENCE STILL MISSING**. The Four As remain diagnostic lenses.

**CAN ⊬ MAY. Freeze the evidence. Never freeze the search.**


## 7. Repair execution and final verification

**Repair commit:** `313542f6e45027dd1f4a51970035c21f650aa942`  
**Repair:** Updated `CURRENT-REPOSITORY-MANIFEST.json` from the exact branch contents. Five existing digest entries were refreshed and fourteen tracked-file entries were added: the thirteen entries exposed by the latest failure set plus this reconciliation artifact. The updated index, both PJM research artifacts, and this failure record are now represented. No source file content was rewritten to suppress a discrepancy. The historical release manifest and release-check records were not changed.

### All failed PR workflow runs inspected

Nine failed PR-event runs were enumerated and their job summaries checked. Every one had exactly one failed step: `Verify repository state`. No TypeScript, Jest, Python, or Foundry failure was recorded in those job summaries.

- 53195324761
- 53195433292
- 53195480460
- 53195529596
- 53195552493
- 53198976996
- 53198986388
- 53199217749
- 53199590599

These runs refer to earlier immutable commit snapshots. They were not individually rerun: doing so would retest obsolete trees with the known stale manifest. The repaired current PR head was tested by fresh push and pull-request events instead.

### Fresh verification on repaired head

Head: `313542f6e45027dd1f4a51970035c21f650aa942`

| Workflow | Run | Result |
|---|---:|---|
| Push | [53199868802](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/53199868802) | SUCCESS |
| Pull request | [53199876525](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/53199876525) | SUCCESS |

Both fresh runs completed all workflow steps successfully:
- Dependency installation: PASS.
- TypeScript typecheck: PASS.
- Jest: 36 suites / 112 tests PASS.
- Python handoff tests: 16 PASS.
- Repository-state verification: PASS — 411 repository files; current tree ledger matches.
- Synthetic Foundry package reproduction: PASS. The run reports 35/35 atomic, 1,225/1,225 pair, 42,875/42,875 triple, 35/35 injection and 10/10 boundary cases, with no reported failures. This is a synthetic reproduction only; it is not independent or empirical validation.

Non-failing warnings remain:
- npm reports one moderate-severity dependency vulnerability.
- Deprecated `inflight` and `glob` packages are reported during installation.
- GitHub warns that actions pinned to Node.js 20 are being forced to Node.js 24.

These warnings are not silently reclassified as failures or as resolved. They remain separate maintenance observations for a later dependency/action review.

**Current PR state:** #334 remains OPEN, DRAFT, unmerged. Main remains at base SHA `237ce6f322cb4c7d785348b06d50caecb398bd80`. No merge, approval, deployment, certification, doctrine change, schema change, Allocation lane or implementation was performed.

**Final CI disposition on current head:** BOUNDED VERIFICATION PASS. Historical failed runs remain preserved as failed historical observations; the repaired head now passes both push and PR workflows.
