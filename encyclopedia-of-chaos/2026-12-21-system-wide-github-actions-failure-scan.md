# EC-OPS-20261221-001 | System-Wide GitHub Actions Failure Scan

**Date:** 2026-12-21 (America/Chicago)  
**Repository:** https://github.com/AETHEON-1/boundarytitan-control-gate  
**Method:** Read-only paginated workflow-run inventory and bounded sample of job logs.  
**Disposition:** PRESERVED / YELLOW — PREPARATION ONLY  
**Root cause across population:** INDETERMINATE  
**Independent review:** REQUIRED / NOT COMPLETE

## Inventory

Retrieved 2,315 workflow runs across 24 pages: 1,447 failures (62.5%), 861 successes (37.2%), and 7 cancellations (0.3%). These are workflow-run counts, not unique defects, independent incidents, or root causes. Multiple event types and workflows may produce related runs.

Failed runs by workflow:

| Workflow | Failures |
|---|---:|
| bounded verification | 1,301 |
| Encyclopedia of Chaos validation | 56 |
| HTK inspection verification | 49 |
| RSI isolated offline audit | 19 |
| Boundary Engineering sandbox regression | 7 |
| AGAT synthetic laboratory | 4 |
| Task-to-Encyclopedia bridge | 3 |
| Interaction sensor (read-only) | 2 |
| bounded portability and native runner experiment | 2 |
| Task delivery contract tests | 2 |
| Offline research discovery | 2 |
| **Total** | **1,447** |

## Sampled evidence

**Repository-state verification:** The bounded verification workflow runs `npm run verify:state` using `scripts/verify-repository-state.js` and `CURRENT-REPOSITORY-MANIFEST.json`. Sampled diagnostics included missing manifest entries and size/SHA-256 drift. These do not by themselves identify whether the cause is update sequencing, incomplete reconciliation, inventory assumptions, branch state, or verifier design.

Two recent `main` runs reported drift in `19-TRACEABILITY-LEDGER.md` and four missing manifest entries:
- https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50848033968
- https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50847840089

**PR #300:** Three sampled runs failed repository-state verification:
- https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50876290091
- https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50876282957
- https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50876276641

In the inspected run, typecheck passed, Jest passed (36 suites / 112 tests), and Python handoff tests passed (16 tests); repository-state verification failed and the later synthetic Foundry step was skipped. This does not establish that PR #300's new record caused the manifest discrepancy; similar diagnostics appeared in sampled `main` runs.

**Other distinct samples:**
- EOC validation run 50672675892 passed sampled archive/adversarial checks, then failed manifest verification due to reported drift in `encyclopedia-of-chaos/entries/EOC-20261220-REPO-STATE-VERIFIER-FAILURE-v0.1.json`.
- Node test run 38912389913 reported `SyntaxError: Unexpected reserved word` in `workshop/tsa-brakes/authority-crossing.adversarial.test.mjs`; SQLite reference tests passed.
- Windows portability run 48822378557 failed at “Reconstruct exact tracked bytes without Git metadata” while Ubuntu/macOS passed; the native-runner job also failed. Run 48822742968 showed the Windows failure while macOS, Ubuntu, and native runner passed.

## Evidence limits

Observed: the inventory totals and workflow distribution above, recurring manifest discrepancies in sampled logs, and distinct sampled Node and Windows portability/native-runner failures.

Bounded inference: repository-state verification is the dominant recurring failure point in the returned population; more than one failure family exists.

Not established: 1,447 unique defects; one root cause for all failures; individual inspection of every failed run; that the verifier is wholly correct or wholly defective; that PR #300 caused `main` discrepancies; production compromise, unauthorized physical consequence, deliberate bypass, or malicious activity; or independent verification of the full Actions history.

This was a bounded inventory and sample-based log examination, not exhaustive forensic review.

## Preservation and disposition

- Failure inventory and sampled families: **PRESERVED**
- Existing failures and corrections: **PRESERVE**
- Full-population root cause: **INDETERMINATE**
- Independent review: **REQUIRED**
- Manifest repair: **NOT PERFORMED**
- Workflow reruns: **NOT INITIATED**
- Merge / deployment / engineering promotion: **HOLD**

Next review: reconcile manifest-generation/update lifecycle against exact commits and representative branches; separately inspect Node and Windows portability failures. Preserve the possibility that the verifier detects real inconsistencies, its assumptions are incomplete, or both. Later successes must be recorded for their exact commit and environment, not used to erase earlier failures.

The register is navigation; this is a bounded historical account. Neither certifies or authorizes.

The machine cannot be the final judge of the machine.

The archive remembers what happened. The register helps us find it. Neither gets to decide what it proves.

Freeze the evidence. Never freeze the search.

CAN ⊬ MAY. ⚒️
