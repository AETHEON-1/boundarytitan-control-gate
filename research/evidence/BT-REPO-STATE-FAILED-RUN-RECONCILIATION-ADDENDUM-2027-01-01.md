# BT-REPO-STATE-FAILED-RUN-RECONCILIATION-ADDENDUM-2027-01-01

**Repository:** AETHEON-1/boundarytitan-control-gate  
**Date:** 2027-01-01  
**Status:** YELLOW | HISTORICAL FAILURES RECONSTRUCTED | REPAIR NOT AUTHORIZED  
**Scope:** Four repository-state verification failures retrieved from GitHub Actions  
**Related record:** `research/evidence/BT-REPO-PROGRESS-2026-12-28.md`  
**Historical anchor:** `2051522293b4e6981155081087eebf2f210ae54f`  
**Failed-run commit:** `e6bbd86830f29a79088f892fffc577409149dd98`

## 1. Purpose and limits

This addendum processes the four previously recorded failed runs before further BT-DIGITAL-INTEGRITY-001 source work. It preserves the original failures, reconstructs the repeated discrepancy set, and tests the manifest history against the earlier commit anchor.

This is a read-only source review. No workflow was rerun. No manifest was regenerated. No file was repaired. No code or workflow was modified. No merge, deployment, external contact, or implementation was performed.

The findings below are bounded to the retrieved GitHub Actions logs, the two compared commits, the manifest contents, and the verifier source at the failed-run commit. They do not establish malicious modification, data loss, unauthorized action, or the reason the manifest was not updated.

## 2. Run identity and checkout evidence

| Run | UTC timestamp | Workflow branch label | Job ID | Checked-out commit | Result |
|---|---|---|---:|---|---|
| [52157512994](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/52157512994) | 2026-12-27 19:09 | `main` | 161282512524 | `e6bbd86830f29a79088f892fffc577409149dd98` | FAILED |
| [52213793101](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/52213793101) | 2026-12-28 03:02 | `docs/bt-specialist-handoff-addendum-001r1-2026-12-27` | 161463574953 | `e6bbd86830f29a79088f892fffc577409149dd98` | FAILED |
| [52217058370](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/52217058370) | 2026-12-28 03:28 | `docs/bt-universal-boundary-dfr-001-review-addendum-2026-12-27` | 161474031175 | `e6bbd86830f29a79088f892fffc577409149dd98` | FAILED |
| [52242989824](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/52242989824) | 2026-12-28 06:52 | `research/om-pae-002-epistemic-preservation-v0.1` | 161556529017 | `e6bbd86830f29a79088f892fffc577409149dd98` | FAILED |

The logs show each workflow fetching its named branch ref at the same commit SHA. These four events therefore do not establish four distinct source snapshots. They are four workflow events against one identical source commit, notwithstanding the different branch labels.

## 3. Workflow stage outcomes

The retrieved job logs show:

**Completed successfully**
- Checkout.
- Node.js setup.
- Dependency installation (`npm ci`).
- TypeScript typecheck.
- Jest test suite.
- Python handoff tests.

**Failed**
- `npm run verify:state`, with exit code 1.

**Skipped**
- Pinned Foundry package reproduction and its synthetic checks. The workflow did not proceed past the failed repository-state verification step.

Consequently, these runs do not establish a Foundry reproduction result, an integrated end-to-end result, or a successful repository-state verification.

## 4. Exact repeated discrepancy set

All four runs emitted the same fifteen discrepancies.

### 4.1 Four manifest-drift entries

1. `03-DOCTRINE-INVARIANT-REGISTER.md`
2. `19-TRACEABILITY-LEDGER.md`
3. `public-outreach-log/README.md`
4. `source-manifest.csv`

### 4.2 Eleven tracked paths missing from the manifest

1. `FRICTION-GOVERNING-PRINCIPLE-v0.1.md`
2. `encyclopedia-of-chaos/2026-12-26-operational-enforcement-investigation-stopping-point.md`
3. `research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md`
4. `research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md`
5. `research/candidates/BT-CEaaS-IR-CHALLENGE-001-independent-blind-routing-v0.1.md`
6. `research/candidates/BT-CEaaS-IR-CHALLENGE-001-outreach-status-2026-12-27.md`
7. `research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md`
8. `research/evidence/BT-EXTRACT-REPORT-PROVENANCE-RECONCILIATION-2026-12-27.md`
9. `research/evidence/BT-METR-20261222-specialist-handoff-ledger-v0.1.md`
10. `research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md`
11. `research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md`

The fifteen-item discrepancy set is one repeated set, not sixty independent defects. The four workflow events do not provide four independent root-cause determinations.

## 5. Historical boundary comparison

The repository comparison between the selected anchor and the failed-run commit establishes:

- Anchor: `2051522293b4e6981155081087eebf2f210ae54f`.
- Failed-run commit: `e6bbd86830f29a79088f892fffc577409149dd98`.
- Five commits ahead; zero behind.
- Four files added in the interval and the current-tree manifest file modified.
- The four added files are the encyclopedia stopping-point record, the two CEaaS candidate/outreach records, and the BT-EXTRACT provenance reconciliation.

The parsed `CURRENT-REPOSITORY-MANIFEST.json` at both endpoints contains 396 entries. The entry sets and recorded path/size/hash values are identical across the anchor and failed-run commit, although the manifest file's Git blob changed in the interval.

### 5.1 Seven omissions predate the selected anchor

The following seven paths were fetched successfully at the anchor commit itself. They were therefore already present in the repository at the selected historical boundary, but were absent from the 396-entry manifest at the failed-run commit:

- `FRICTION-GOVERNING-PRINCIPLE-v0.1.md`
- `research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md`
- `research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md`
- `research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md`
- `research/evidence/BT-METR-20261222-specialist-handoff-ledger-v0.1.md`
- `research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md`
- `research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md`

This is direct evidence that seven of the eleven missing manifest paths were not introduced by the five-commit interval. Their omission was already present at the historical anchor.

### 5.2 Four omissions were introduced after the anchor

The other four missing paths are exactly the four files added in the five-commit interval:

- `encyclopedia-of-chaos/2026-12-26-operational-enforcement-investigation-stopping-point.md`
- `research/candidates/BT-CEaaS-IR-CHALLENGE-001-independent-blind-routing-v0.1.md`
- `research/candidates/BT-CEaaS-IR-CHALLENGE-001-outreach-status-2026-12-27.md`
- `research/evidence/BT-EXTRACT-REPORT-PROVENANCE-RECONCILIATION-2026-12-27.md`

These additions explain four of the eleven missing entries, but not the seven pre-existing omissions.

### 5.3 Four drifted files were unchanged across the interval

The Git blob identifiers for each of the four drifted files are identical at the anchor and failed-run commit. The manifest entries are also identical at both endpoints. Therefore, the four manifest-drift conditions were already present at the anchor boundary; they were not caused by modifications to those four files during the five-commit interval.

**Bounded historical finding:** The fifteen discrepancies comprise four pre-existing stale metadata entries, seven pre-existing manifest omissions, and four later additions not added to the manifest. The failure was not created solely by the four later additions.

The reason the original manifest omitted the seven older files, and why the four stale entries were not regenerated earlier, remains unknown.

## 6. Verifier implementation review

The inspected file is `scripts/verify-repository-state.js` at the failed-run commit.

The relevant behavior is:

1. `repositoryFiles()` invokes `git ls-files -z --cached --others --exclude-standard`.
2. `currentEntries()` enumerates those paths and computes each file's byte size and SHA-256.
3. `writeCurrentManifest()` writes a new `CURRENT-REPOSITORY-MANIFEST.json` using `currentEntries()`.
4. `verifyCurrentManifest()` independently reads the existing manifest, but recomputes the expected entries using that same `currentEntries()` function.

This creates two important limitations:

- **Inventory scope mismatch:** The manifest declares its scope as `tracked working tree`, while the Git command includes both cached/tracked paths and untracked, non-ignored paths. The declared scope and implementation are not identical.
- **Shared inventory logic:** Manifest generation and manifest verification use the same inventory function. A passing result after regeneration would show that the manifest agrees with that function's output; it would not independently establish that the function selected the correct universe of files.

A further untested code-path risk is visible: `git ls-files --cached` can list a tracked path that is deleted from the working tree. The implementation then calls `fs.statSync` on that path. The behavior for this condition was not tested in the retrieved runs and is not asserted as a cause of these failures.

The `--write` mode overwrites the current manifest using the same inventory function. It was not invoked. No regenerated manifest exists as a result of this review.

## 7. Root-cause disposition

**Established**
- Four distinct workflow events were retrieved.
- All four used the same commit SHA.
- All four reproduced the same fifteen discrepancies.
- Seven missing paths existed at the earlier anchor.
- Four additional missing paths were added after that anchor.
- Four drifted files were byte-identical at the two commit endpoints by Git blob identity.
- The manifest entry set and recorded values were unchanged across the endpoints.
- The verifier shares its inventory function between generation and checking.
- The declared manifest scope differs from the actual Git path-selection command.

**Not established**
- Why the original manifest omitted the seven pre-existing paths.
- Why the four metadata entries became stale.
- Whether any omission was intentional.
- Whether a source file was lost or altered outside the compared commit interval.
- Whether the manifest generator's selected universe is the correct authoritative inventory.
- Whether the current verifier is independently adequate.
- Whether the pinned Foundry package reproduces successfully at the failed-run commit.
- Whether any external consequence oracle or independent reviewer has validated repository state.

No malicious cause, data loss, or authority breach is inferred from a manifest discrepancy alone.

## 8. Required next sequence

1. Preserve the four original workflow runs and their logs without rewriting their results.
2. Preserve the anchor and failed-run manifest versions and the exact file/path comparison.
3. Reconstruct manifest revision history and identify the last known independently reviewed inventory.
4. Specify the intended manifest scope: tracked-only, tracked plus untracked, or another explicit set.
5. Build an independently implemented inventory challenge that does not reuse `currentEntries()`.
6. Challenge path selection, deleted-file handling, symlinks, ignored files, untracked files, staged/unstaged changes, and path collisions.
7. Compare independent inventory output against the historical manifest and verifier output.
8. Record the complete discrepancy register and an independent reviewer disposition.
9. Only then prepare a bounded repair proposal. Any write-mode execution or regeneration requires separate authorization and must preserve the pre-repair manifest and failure evidence.

## 9. Disposition

**YELLOW | FOUR HISTORICAL FAILURES PROCESSED | ROOT CAUSE BOUNDED | REPAIR NOT AUTHORIZED**

- Original run identities retained.
- Fifteen repeated discrepancies reconstructed.
- Historical boundary comparison completed.
- Seven pre-anchor omissions distinguished from four later additions.
- Four stale entries traced to the earlier boundary.
- Shared generator/verifier inventory logic identified.
- No repair, rerun, write-mode operation, merge, or deployment performed.
- Independent challenge remains open.

The record must be capable of contradicting its creator.

**Freeze the evidence. Never freeze the search.**
