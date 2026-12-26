# EC-REPO-ACTIONS-20261226-001 | December 23–26 Actions Failure Census and Manifest-Verification Recurrence

**Date:** 2026-12-26 (America/Chicago)  
**Repository:** \`AETHEON-1/boundarytitan-control-gate\`  
**Status:** OPEN — FAILURE CENSUS RECORDED; JOB-LOG RECONCILIATION INCOMPLETE  
**Disposition:** YELLOW — PREPARATION ONLY  
**Classification:** Run-level workflow failures; sampled repository-state manifest discrepancies  
**Root cause:** UNKNOWN  
**Proposed taxonomy mapping:** FT-01 — Repository State and Artifact-Integrity Failure  
**Taxonomy authority:** CANDIDATE ONLY. The referenced Failure Taxonomy Index remains an unmerged proposal.

## 1. Executive finding

A follow-up GitHub Actions metadata census identified 107 run records added since the repository-wide census preserved in draft PR #316.

The current Actions API reported 2,643 total runs. The previous census recorded 2,536. The 107-record difference reconciles exactly to the newly observed records.

| Outcome | Count |
|---|---:|
| Failure | 80 |
| Success | 27 |
| Cancelled | 0 |
| **Total** | **107** |

All 80 failed runs belong to the \`bounded verification\` workflow. The 27 successful runs comprise 24 \`bounded verification\` runs and three scheduled \`Interaction sensor (read-only)\` runs.

The 80 failed run records group into 57 distinct workflow/branch/head-SHA combinations. Push and pull-request events against the same commit remain separate run records. This grouping is a deduplication aid, not a count of unique causes or incidents.

Representative job logs establish repeated repository-state verification failures involving missing manifest entries and size/digest drift. They do not establish that all 80 failures share one root cause.

The latest failure, run #2194, occurred on the evidence-transfer commit \`4ccc2432196cb378a5176284fb66b9f814fd4c18\`. Its parent commit had already failed with the same 11 verifier diagnostics. The transfer commit therefore did not introduce the observed baseline discrepancy.

## 2. Census scope and provenance

Repository: \`AETHEON-1/boundarytitan-control-gate\`

Primary source: GitHub Actions workflow-run listing.

API listing reported:

- Current \`total_count\`: 2,643.
- Previous census total in PR #316: 2,536.
- New run records: 107.
- Newest run: \`51989225985\`, created \`2026-12-26T18:22:45Z\`.
- Oldest new run: \`51431612661\`, created \`2026-12-23T20:32:11Z\`.
- Previous census boundary: run \`51430678852\`.

The 107 new records were obtained from the first 100 records of the current listing and the seven immediately following records needed to reach the previous census boundary.

The count reconciles:

\`2,536 + 107 = 2,643\`

### 2.1 Workflow and event outcomes

| Workflow / event | Total | Failure | Success |
|---|---:|---:|---:|
| bounded verification | 104 | 80 | 24 |
| Interaction sensor (read-only) | 3 | 0 | 3 |
| Push | 69 | 57 | 12 |
| Pull request | 35 | 23 | 12 |
| Schedule | 3 | 0 | 3 |

The event rows are a separate cross-section of the workflow totals.

### 2.2 Branch-level outcome census

| Branch | Total | Failure | Success |
|---|---:|---:|---:|
| \`hound-01-reconstructed-working-package-2026-12-25\` | 58 | 38 | 20 |
| \`failure-routing-runtime-2026-12-25\` | 14 | 12 | 2 |
| \`research/failure-taxonomy-index-2026-12-25\` | 10 | 10 | 0 |
| \`research/bt-pangram-averi-closure-2026-12-24\` | 8 | 6 | 2 |
| \`main\` | 6 | 3 | 3 |
| \`research/active-epistemic-challenge-2026-12-25\` | 3 | 3 | 0 |
| \`research/actions-inventory-and-pr315-review-2026-12-23\` | 3 | 3 | 0 |
| \`ugsp-contract-request-progress-2026-12-25\` | 2 | 2 | 0 |
| \`r25-organizational-integrity-approved-2026-12-24\` | 2 | 2 | 0 |
| \`docs/ec-task-boundary-20261226-001\` | 1 | 1 | 0 |
| **Total** | **107** | **80** | **27** |

These counts describe workflow-run outcomes. They do not establish that every run reached the same job step or experienced the same underlying defect.

## 3. Run-level failure register

The following are the 80 failed run IDs in the new census, grouped by branch. Run IDs are preserved individually. Where push and pull-request runs share a commit SHA, they remain separate records.

| Branch | Failed run IDs |
|---|---|
| \`docs/ec-task-boundary-20261226-001\` | \`51989225985\` |
| \`hound-01-reconstructed-working-package-2026-12-25\` | \`51892717537\`, \`51892713079\`, \`51892618638\`, \`51892613810\`, \`51891946537\`, \`51891939729\`, \`51891929268\`, \`51891922099\`, \`51891845054\`, \`51891838171\`, \`51891826640\`, \`51891820217\`, \`51891775713\`, \`51891769482\`, \`51891746127\`, \`51891744114\`, \`51891740381\`, \`51891728726\`, \`51891722658\`, \`51891666242\`, \`51891662732\`, \`51891577436\`, \`51891572590\`, \`51891550316\`, \`51891545757\`, \`51891522798\`, \`51891520665\`, \`51891517747\`, \`51891055782\`, \`51891027682\`, \`51891003598\`, \`51890947973\`, \`51890944657\`, \`51890941958\`, \`51890885560\`, \`51890852606\`, \`51890849426\`, \`51890814490\` |
| \`failure-routing-runtime-2026-12-25\` | \`51811336292\`, \`51811321213\`, \`51811317067\`, \`51811276086\`, \`51811254474\`, \`51811250061\`, \`51811210515\`, \`51811206118\`, \`51811164791\`, \`51811158948\`, \`51811155307\`, \`51811119035\` |
| \`research/failure-taxonomy-index-2026-12-25\` | \`51810666217\`, \`51810661157\`, \`51810583570\`, \`51810579167\`, \`51810537356\`, \`51810531479\`, \`51810505808\`, \`51810482172\`, \`51810462915\`, \`51810344615\` |
| \`research/active-epistemic-challenge-2026-12-25\` | \`51809778760\`, \`51809763617\`, \`51809733328\` |
| \`ugsp-contract-request-progress-2026-12-25\` | \`51803148391\`, \`51803145015\` |
| \`main\` | \`51890671473\`, \`51703499359\`, \`51703245094\` |
| \`r25-organizational-integrity-approved-2026-12-24\` | \`51635707535\`, \`51635679038\` |
| \`research/bt-pangram-averi-closure-2026-12-24\` | \`51547113723\`, \`51547111211\`, \`51547105567\`, \`51546475968\`, \`51546454319\`, \`51546400297\` |
| \`research/actions-inventory-and-pr315-review-2026-12-23\` | \`51431804849\`, \`51431777312\`, \`51431612661\` |

The run metadata, workflow event, branch and head SHA are retained in the Actions listing. This register does not replace individual run records or job logs.

## 4. Directly inspected failure evidence

Job logs were retrieved for representative runs from the current evidence-transfer branch, main, HOUND, failure-routing, failure-taxonomy, and Pangram/AVERI work.

The following observations are directly supported by those logs.

### 4.1 Current evidence-transfer commit

Run: [#2194](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51989225985)  
Job: \`160743331399\`  
Commit: \`4ccc2432196cb378a5176284fb66b9f814fd4c18\`  
Workflow: \`.github/workflows/verify.yml\`

Earlier steps passed:

- Dependency installation.
- TypeScript typecheck.
- Jest: 36 suites and 112 tests passed.
- Python handoff tests: 16 tests passed.

The \`Verify repository state\` step failed with 11 diagnostics.

**Manifest digest/size drift:**

1. \`03-DOCTRINE-INVARIANT-REGISTER.md\`
2. \`19-TRACEABILITY-LEDGER.md\`
3. \`public-outreach-log/README.md\`
4. \`source-manifest.csv\`

**Tracked files missing from the manifest:**

1. \`FRICTION-GOVERNING-PRINCIPLE-v0.1.md\`
2. \`research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md\`
3. \`research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md\`
4. \`research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md\`
5. \`research/evidence/BT-METR-20261222-specialist-handoff-ledger-v0.1.md\`
6. \`research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md\`
7. \`research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md\`

The verifier exited with code 1.

### 4.2 Parent-commit comparison

Run: [#2135](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51890671473)  
Job: \`160431131308\`  
Commit: \`ee637f2e01d6cf0e97aa78ee37710ddf887dd364\`

This run occurred on \`main\` before the evidence-transfer commit existed.

Its verifier emitted the same 11 diagnostics listed in Section 4.1.

The current documentation commit therefore inherited an already-failing repository state. The added Encyclopedia record is not among the missing paths. The new manifest contains 397 entries compared with 396 on the parent/main manifest.

**Bounded conclusion:** the failure on run #2194 is not evidence that the new evidence record or its atomic manifest entry caused the observed 11 discrepancies.

This does not establish why the parent repository state was inconsistent.

### 4.3 Previously preserved failure-routing run

Run: [#2121](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51811119035)  
Original job: \`160176144707\`  
Rerun job: \`160235168896\`

The inspected rerun log also reports the same 11 manifest diagnostics.

The original run and rerun remain separate historical execution evidence. A rerun does not erase the original failure.

### 4.4 Failure-taxonomy branch

Run: [#2111](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51810344615)  
Job: \`160173659840\`

The inspected log reports the same 11 diagnostics.

This is relevant because the branch contains the proposed Failure Taxonomy Index. Its own failed verification history must remain part of the record. The existence of a proposed taxonomy does not imply that the index is canonical or that its classification has been independently reviewed.

### 4.5 HOUND branch

Run: [#2173](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51892717537)  
Job: \`160437664503\`

The inspected log reports a narrower set of four manifest-drift findings:

- \`03-DOCTRINE-INVARIANT-REGISTER.md\`
- \`19-TRACEABILITY-LEDGER.md\`
- \`public-outreach-log/README.md\`
- \`source-manifest.csv\`

This is not the same diagnostic set as the 11-item failure in Section 4.1.

The branch has 38 failed run records across 24 distinct head SHAs. Those runs are not presumed to share one root cause merely because they occurred on the same branch.

### 4.6 Pangram/AVERI branch

Run: [#2099](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51547113723)  
Job: \`159309873597\`

The inspected log reports manifest drift and missing tracked files, including the Pangram/AVERI research record and two files under:

\`research/verification-failures/2026-12-24-run-51546475968/\`

The latter include a README and a preserved job log.

This is an important preservation interaction: a failure-evidence package can itself create new manifest obligations. The log supports the omission finding; it does not independently establish why the manifest was not reconciled.

## 5. Failure classification

### 5.1 Observed failure mode

The sampled \`bounded verification\` failures reached the repository-state verification step and failed because the manifest did not match the enumerated repository file state.

Observed forms include:

- Tracked files absent from the manifest.
- Existing manifest entries with stale byte-size or SHA-256 values.
- Different diagnostic sets across branches and commits.

### 5.2 Suspected mechanism

Repeated manifest maintenance divergence is a plausible mechanism.

The existing December 18 records document earlier cases where separate documentation and manifest commits exposed an inconsistent intermediate tree to CI.

That historical process contributor must not automatically be assigned as the cause of every December 23–26 failure. Each commit's tree, manifest, file history and job log must be reconciled independently.

### 5.3 Root cause

**UNKNOWN.**

The observed verifier output establishes the immediate mismatch at the tested commits. It does not establish the exact sequence, actor, process or condition responsible for each mismatch.

No deliberate bypass, malicious modification, data loss, production runtime compromise or unauthorized consequential action is established by this census.

### 5.4 Taxonomy mapping

The proposed Failure Taxonomy Index v0.1 defines:

- **FT-01:** Repository state and artifact-integrity failure.
- **FT-07:** Evaluation and verification failure.
- **FT-09:** Correction, recovery and regression failure.

The sampled manifest mismatches are a defensible **candidate mapping to FT-01**.

FT-07 is not assigned merely because a verifier step failed. In the sampled cases, the verifier appears to have detected the mismatch rather than incorrectly passing it.

FT-09 is not assigned to every repeated run. A failed repair or repair-induced regression requires its own event-level evidence.

The taxonomy index remains a proposed, unmerged artifact. This record does not create a canonical class assignment.

## 6. Relationship to existing repository evidence

This record supplements, and does not replace:

- [PR #315 — Identified historical CI failures](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/315)
- [PR #316 — Repository-wide Actions metadata census](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/316)
- [EC-REPO-VERIFY-20261218-1581 — Main-branch manifest omission failure](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/encyclopedia-of-chaos/2026-12-18-main-verify-1581-six-manifest-omissions.md)
- [EC-REPO-INTEGRITY-20261218 — Manifest failure series and verifier challenge](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/encyclopedia-of-chaos/2026-12-18-repository-integrity-failure-series-and-verifier-challenge.md)
- Proposed \`FAILURE-TAXONOMY-INDEX-v0.1.md\` on branch \`research/failure-taxonomy-index-2026-12-25\`.

PR #315 preserves an 11-run immediate historical failure pass. PR #316 preserves the earlier 2,536-run pagination census and explicitly states that its per-job log audit is incomplete.

The present 107-run delta must be added as a distinct census period. It must not be silently inserted into the original 11-run preservation pass or counted as though it were already part of the December 23 census.

## 7. What would falsify or materially change this finding?

The following evidence would materially change the current classification:

1. A complete read-back of the exact commits and manifest bytes showing that the reported missing entries or digest drift were not present at the tested revision.
2. Original job logs demonstrating that a sampled run failed at a different step or for a different reason than the retrieved log indicates.
3. Exact branch/commit comparisons establishing that some run records were attributed to the wrong head SHA or branch.
4. A complete per-job audit establishing that additional failure families exist within the 80 failed run records.
5. Evidence showing that the manifest verifier itself produced an incorrect result for the exact tested tree and manifest.
6. A verified correction and later run demonstrating that the same diagnostic set no longer occurs on a specifically identified commit.

A later successful run would establish only the checks performed against that later commit. It would not erase these original failures or prove the verifier complete.

## 8. Evidence limitations and continuation

The run-metadata census for the 107-record delta is reconciled.

The job-log audit is incomplete. Representative logs were retrieved for seven distinct run IDs, with an additional rerun-attempt log inspected for run #2121.

The remaining 73 failed run records have not all received individual job-log review in this pass. Their detailed failure steps and causes remain unclassified unless supported by separate existing evidence.

Required continuation:

- Enumerate jobs for each remaining failed run.
- Preserve each run ID, run attempt, job ID, event, branch and head SHA.
- Retrieve logs where available.
- Classify log retrieval outcomes separately: retrieved, expired/410, not found/404, denied, transient failure, or not attempted.
- Preserve exact diagnostics rather than normalizing distinct failures into one label.
- Reconcile the 57 branch/commit groups against the relevant PRs and existing failure registers.
- Compare any claimed repair against its exact commit and subsequent verification evidence.
- Update the proposed taxonomy crosswalk only with source pointers and explicit classification status.

No run was rerun as part of this investigation. No workflow, permission, branch protection, verifier code, manifest, task, deployment or external system was changed.

## 9. Evidence-cycle record

**CHANGED**

- Current Actions total reconciled from 2,536 to 2,643.
- 107 new run records identified.
- 80 failed and 27 successful outcomes recorded.
- 57 workflow/branch/head-SHA failure groups identified.
- The latest evidence-transfer commit's failure was compared with its already-failing parent commit.
- A distinction was preserved between run-level failure outcomes and verified job-level causes.

**FAILED**

- 80 bounded-verification runs ended with failure conclusions.
- Sampled logs show repository-state verification failures.
- The available review did not retrieve and inspect every failed job log.

**UNKNOWN**

- Root cause for each distinct failure group.
- Detailed failure step for every failed run not individually inspected.
- Whether all reported failures share any common process contributor.
- Whether any uninspected failure family exists in the remaining job logs.
- Whether the manifest mismatch has since been corrected on a later commit.

**CONTINUATION**

A bounded per-job log and commit reconciliation remains justified. Do not rerun workflows merely to replace historical failures with later results.

**COMPLETION**

The 107-record metadata delta is reconciled against the previous 2,536-run census. The job-level failure audit and causal reconstruction are not complete.

## 10. Governance and disposition

The verifier's failure is a detection signal. It is not proof that the verifier is complete, independently controlled or immune to omission.

A passing typecheck, test suite or later workflow does not cancel an earlier failed run.

A manifest digest is not independent custody. A correction is not proof of historical integrity. A run conclusion is not a root-cause finding.

No production verifier, authorization boundary, runtime, policy, release or deployment state was changed by this investigation.

**Disposition:**

YELLOW | 107 NEW RUN RECORDS RECONCILED | 80 FAILED | 27 SUCCEEDED | 57 BRANCH/COMMIT FAILURE GROUPS | MANIFEST MISMATCH OBSERVED IN SAMPLED LOGS | ROOT CAUSE UNKNOWN | PER-JOB AUDIT INCOMPLETE | NO RERUN OR REPAIR AUTHORIZED

The machine cannot be the final judge of the machine.

CAN ⊬ MAY. ⚒️
