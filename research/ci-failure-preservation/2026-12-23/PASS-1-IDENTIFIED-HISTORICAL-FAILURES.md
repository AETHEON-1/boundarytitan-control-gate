# CI Failure Preservation Pass 1 — Identified Historical Events

**Prepared:** 2026-12-23  
**Scope:** Immediate preservation pass for previously identified and investigated GitHub Actions failures. Not a repository-wide historical inventory.  
**Disposition:** YELLOW | PREPARATION ONLY

## 1. Scope and limitations

This register consolidates 11 failure runs inspected in GitHub Actions metadata, job records, and logs. It also links related PR-level repair and preservation context where only PR descriptions or continuity records were available. It does not claim every failed run has been enumerated, every historical log reviewed, or any universal root cause established.

The repository exposed 2,533 Actions runs in the listing inspected on 2026-12-23. The first page contained 100 runs. This pass is not a complete history inventory.

## 2. Run register

| Run | Run # | Date UTC | Workflow / event | Branch | Job | Observed failure |
|---|---:|---|---|---|---:|---|
| [39038065304](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/39038065304) | 526 | Oct 17 | bounded verification / pull_request | feature/interaction-sensor | 117411796324 | Repository-state verifier reported five tracked files absent from current manifest. |
| [39038239661](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/39038239661) | 1 | Oct 17 | Interaction sensor / workflow_dispatch | main | 117412300963 | Read-only interaction evidence collection returned HTTP 403 Forbidden. |
| [39038448692](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/39038448692) | 2 | Oct 17 | Interaction sensor / workflow_dispatch | main | 117412900174 | Read-only interaction evidence collection again returned HTTP 403. |
| [39067351266](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/39067351266) | 560 | Oct 17 | bounded verification / push | experiment/agat-isolated-lab-v0 | 117497651394 | Manifest omissions reported for AGAT and interaction-sensor files. |
| [39067554556](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/39067554556) | 562 | Oct 17 | bounded verification / push | experiment/agat-isolated-lab-v0 | 117498248128 | Manifest omissions persisted/expanded; npm and Python test commands ran before repository-state verification failed. |
| [39067707605](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/39067707605) | 564 | Oct 17 | bounded verification / push | experiment/agat-isolated-lab-v0 | 117498700434 | Manifest omissions persisted/expanded, including AGAT experiment and handoff files. |
| [39067711676](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/39067711676) | 565 | Oct 17 | bounded verification / pull_request | experiment/agat-isolated-lab-v0 | 117498711139 | Same commit as run 39067707605; manifest omissions remained. A schema-alignment test passed before repository-state verification failed. |
| [39171137224](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/39171137224) | 603 | Oct 18 | bounded verification / pull_request | eoc/bt-004-disconnected-brake-20261018 | 117804253471 | Manifest omissions across interaction-sensor and BT-HC-004 proposal/evidence files. |
| [39266576760](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/39266576760) | 607 | Oct 19 | bounded verification / push | main | 118107600115 | Six tracked files absent from manifest: interaction-sensor workflow/docs/script/test, RB-001 benchmark, and Quora reconciliation. |
| [39506204036](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/39506204036) | 700 | Oct 20 | bounded verification / pull_request | intake/boundary-atlas-928-page-source-20261020 | 118915632644 | Three research/intake files absent from manifest. |
| [39531227883](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/39531227883) | 706 | Oct 21 | bounded verification / push | archive/sensor-correction-specialist-handoffs-20261020 | 118997324738 | Verifier terminated with `SyntaxError: Unexpected end of JSON input`; cause not established. |

GitHub metadata inspected for all listed runs reported conclusion `failure`. Each listed job had a failed verification/collection step.

## 3. Failure families

### Repository-state / manifest omissions
Runs 39038065304, 39067351266, 39067554556, 39067707605, 39067711676, 39171137224, 39266576760, and 39506204036 reported tracked files missing from the current manifest. The missing-path lists varied by commit and branch. These are observed verifier outputs, not proof of a single shared root cause. Some functional/schema checks passed before final manifest verification failed; those passes do not cancel the overall run failure.

### Interaction sensor HTTP 403
Runs 39038239661 and 39038448692 returned HTTP 403 Forbidden during read-only evidence collection. This establishes request denial at the HTTP layer for those executions. It does not establish whether the cause was permission, authentication, endpoint policy, rate limiting, or another access-control condition. Do not infer an external service defect.

### Incomplete JSON input
Run 39531227883 emitted `SyntaxError: Unexpected end of JSON input`. The log establishes a parse failure only. The producer, input bytes, truncation mechanism, and cause remain UNKNOWN.

## 4. Related repair and preservation lineage

These are related context, not additional run IDs in the 11-run register:

- [PR #93](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/93): AGAT isolated synthetic lab. Runs 39067351266, 39067554556, 39067707605, and 39067711676 are associated with its branch/PR. Synthetic fixtures are not an independent brake or certification.
- [PR #96](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/96): BT-HC-004 disconnected-brake proposal; run 39171137224 is associated with it.
- [PR #98](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/98): describes reconciliation of six tracked files absent from the main manifest at commit `035f631d579446ad57f9eea9a29c05aa3204f963`; explicitly preserves run 39266576760 and job 118107600115. Local inventory/readback claims do not substitute for separate CI, review, or merge evidence.
- [PR #99](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/99): separate preventive branch-enforcement proposal; not evidence that branch protections were applied.
- [PR #104](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/104): Boundary Atlas intake branch associated with run 39506204036.
- [PR #106](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/106): records an earlier preparation failure where a generator exited 0 but wrote an empty manifest; readback caught it before PR creation. Exact cause remained unestablished. Run 39531227883 is associated with this branch and separately failed JSON parsing.
- [PR #95](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/95) and [PR #103](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/103): related cross-domain and RSI preparation/CI context. Their complete run-to-failure mappings were not enumerated here.
- PRs #86, #92, and #100 are known historical failure-preservation references, but their full run-to-receipt mappings were not reopened and reconciled in this pass. They remain follow-up targets, not silently verified entries.

## 5. Unresolved questions

- Whether all relevant failures for PRs #86, #92, #95, #100, #103 and related work have been enumerated.
- Whether manifest omissions share a root cause.
- Why the sensor requests received HTTP 403.
- Why JSON input was incomplete in run 39531227883.
- Whether repairs have independent reproductions or only local/CI validation.
- Whether any passing checks establish runtime or operational effectiveness.

## 6. Separate repository-wide inventory

A later, separately scoped pass must enumerate all Actions runs across all pages; preserve run ID, attempt, run number, workflow, event, branch, SHA, timestamps, conclusion, PR association, jobs, failed/cancelled steps, and log retrieval status; distinguish failure/cancelled/skipped/neutral/timeout/infrastructure outcomes; retrieve and hash available logs where permitted; record expired/unavailable logs; deduplicate by run ID while preserving reruns; link contemporaneous receipts and repair evidence; and report pagination coverage before claiming completeness.

## 7. Governance

Evidence-preservation documentation only. No workflow, permission, branch protection, runtime code, credentials, or deployment changed. No tests were run as part of this documentation action.

**YELLOW | PREPARATION ONLY**  
The machine investigates; evidence constrains; independent review challenges; human authority decides.  
**CAN ⊬ MAY. Freeze the evidence. Never freeze the search.**
