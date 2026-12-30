# Failure-Routing Acceptance Correction Proposal

**Document ID:** BT-FR-ACCEPTANCE-CORRECTION-001 | **Version:** 0.1 | **Date:** 2026-12-30  
**Status:** PROPOSAL ONLY | YELLOW | DESIGN REVIEW REQUIRED  
**Anchor:** PR #321 head `11d66a9ed2920b3dfad54daf6ffca550422ca13a`  
**Acceptance source:** Issue #320  
**Implementation/tests/workflow dispatch:** NOT AUTHORIZED BY THIS PROPOSAL  
**Independent review:** NOT ESTABLISHED

> Detection, classification, testing, evidence custody, and routing are separate operations. A class match is not a causal finding. A test result is not permission to repair. A routing packet is not authority.

## 1. Purpose and boundary

This is a separate correction proposal. It does not modify PR #321, its commits, workflow history, failures, tests, or draft status. It does not patch code, amend Issue #320, execute tests, dispatch workflows, create external custody, or authorize merge.

Five subjects: (A) FT-00 / INDETERMINATE, (B) scoped evidence completeness, (C) source-qualified timestamps, (D) paired positive/negative controls, and (E) temporary artifacts versus durable custody.

## 2. Inspected source facts

Read-only source inspection at PR #321 head covered:
- `.github/scripts/prepare-failure-routing.cjs`
- `.github/workflows/failure-routing.yml`
- `src/types/failure-event-contracts.ts`
- `src/workflows/failure-routing.ts`
- `src/tests/failure-routing.test.ts`

Observed:
1. The script maps exact step label `Verify repository state` to FT-01 / CANDIDATE without retrieving logs or establishing the failure mechanism.
2. It sets `evidence.completeness: COMPLETE` while stating only run/job/step metadata was retrieved and logs/root cause were not.
3. `occurred_at` uses workflow-run `updated_at` or `created_at`, not the failed step's `completed_at`.
4. Current Jest tests cover explicit-hint classification, partial-evidence FT-00, deterministic packet construction, missing-owner/stop-path holds, and malformed-event rejection. They do not demonstrate a paired detector-positive failure and matched negative control through the workflow path.
5. The workflow uploads a GitHub Actions artifact with 30-day retention. That alone does not establish durable append-only custody.
6. Missing-owner and missing-external-stop-path holds are conservative and must not be weakened.

These are source-inspection findings, not evidence that the new `workflow_run` failure-routing path completed an end-to-end failure event.

## 3. Correction A — FT-00 / INDETERMINATE under insufficient evidence

A failed job/step name is an observed label, not a cause. Workflow name, job name, step name, exit code, or producer-supplied taxonomy hint cannot alone establish a failure class.

When logs are unavailable, the trigger is unclassified, evidence is partial/contradictory/stale, or the applicable class-specific evidence profile is unmet:
- `class_id = FT-00`
- `status = UNCLASSIFIED`
- `root_cause = UNKNOWN`
- `test_disposition = TEST_INDETERMINATE` if a test was attempted but evidence cannot establish outcome; otherwise `TEST_NOT_RUN`
- route remains human review / lane selection required
- no owner, authority, remediation, or closure is inferred.

This implements Issue #320's explicit rule: if logs are unavailable or the trigger cannot be classified, route to FT-00 / INDETERMINATE.

Retain the exact step name as observed metadata (e.g. `observed_step_name`). Do not use it as a hidden class lookup key. A taxonomy class may be CANDIDATE only when a declared, versioned evidence profile is met. Candidate is not a causal finding; causal attribution requires separate review with supporting evidence and counterevidence.

Do not convert a known step name into a known mechanism, a workflow conclusion into root cause, a synthetic replay into proof about a historical failure, a missing log into proof no cause exists, or a producer hint into independent confirmation.

## 4. Correction B — completeness must name evidence scope

The scalar `evidence.completeness` conflates complete metadata retrieval with complete failure evidence. Replace it with explicit per-scope states and a named, versioned required-scope profile.

Illustrative schema only, not an approved contract:

```json
{
  "evidence_state": "PARTIAL",
  "scope_profile": "failure-routing-observation-v1",
  "scopes": {
    "workflow_run_metadata": {"state": "PRESENT", "source_ref": "run:123"},
    "job_metadata": {"state": "PRESENT", "source_ref": "job:456"},
    "step_metadata": {"state": "PRESENT", "source_ref": "step:8"},
    "step_logs": {"state": "UNAVAILABLE", "reason": "NOT_RETRIEVED"},
    "failure_artifact": {"state": "NOT_REQUESTED"}
  },
  "root_cause": "UNKNOWN"
}
```

Per-scope states distinguish at least `PRESENT`, `PARTIAL`, `UNAVAILABLE`, `NOT_REQUESTED`, `NOT_APPLICABLE`, and `CONTRADICTORY`.

Overall `COMPLETE` is valid only relative to the named profile, when every required scope is present, linked to its source, and integrity-checked to the extent that profile requires. A metadata-only profile must be named as such and must not be described as complete failure evidence. Derive the overall state; do not manually assert it.

For every retrieved object record, where available: provider/API and retrieval method; source run/job/step/artifact IDs; retrieval time and clock source; exact retained byte length and digest; content type/encoding; pagination/truncation/access-denial/parser state; original source timestamps separately from retrieval time; parser/transform version and output reference. A digest establishes byte identity relative to the hashed bytes, not source truth, authenticity, completeness, or custody. Empty arrays and absent fields must not silently mean successful retrieval.

## 5. Correction C — timestamps must describe the event named

Do not overload `occurred_at`. Workflow-run `created_at` and `updated_at` describe the run record, not the instant a particular step failed.

| Field | Meaning | Permitted source |
|---|---|---|
| `workflow_run_created_at` | Run record creation | Workflow-run API |
| `workflow_run_updated_at` | Run record last update | Workflow-run API |
| `job_started_at` / `job_completed_at` | Job lifecycle | Job API |
| `step_started_at` / `step_completed_at` | Step lifecycle | Step metadata |
| `observed_at` | Time this workflow retrieved/observed the signal | Retrieval clock with source/uncertainty |
| `occurred_at` | Reserved for source-defined event time | Only a source field whose semantics denote that event |

For a failed step, `step_completed_at` can be recorded as its observed completion time. It does not establish when the underlying defect began. If absent, preserve `UNKNOWN`; never substitute a workflow timestamp. Preserve raw timestamp string, offset, precision, source field/system, retrieval time and clock uncertainty. Parse timestamps canonically; do not rely on lexical comparison.

## 6. Correction D — paired positive and negative controls

For each detector, define a pair before execution:

- **Positive control:** deterministic synthetic fixture contains the target injected condition. Expected: detector fires and emits the expected bounded signal.
- **Matched negative control:** same declared fixture dimensions, except the target fault is absent. Expected: detector does not fire for that condition.

Record fixture IDs/digests, source commit, harness and detector versions, controlled variable, matched dimensions, expected/observed results, exact commands/workflow path, raw logs/receipt refs, limitations, and contamination checks.

A positive control that does not fire invalidates the detector test. A negative control that fires indicates a false positive or uncontrolled confounder. Neither may be hidden by retries or replaced by a later green result.

At minimum, paired cases cover: intended trigger and matched no-failure control; absent/inaccessible logs; partial and contradictory metadata; duplicate/replayed deliveries; stale source data; workflow/job/step failure distinctions; detector timeout and API retrieval failure.

Issue #320's broader requirements remain in force: missing, duplicate, stale, malformed and contradictory evidence; revocation, restart, stale cache, retry, timeout, dependency outage and recovery; and routing cases including missing owner/stop path.

Unit tests of pure classification functions are necessary but insufficient. Acceptance must show the actual configured workflow path receiving a controlled synthetic failure and matched control inside the authorized repository CI boundary, without production credentials, external mutation, deployment, merge, or operational side effects. If safely exercising the trigger is not possible, record NOT TESTED and the exact blocker. Do not infer workflow acceptance from unit tests or an unrelated passing bounded-verification run.

Each attempt receives a unique receipt identity. Retries/corrections create linked records; they do not overwrite the original. Preserve negative controls, failed positive controls, harness failures, skipped steps and invalid runs with explicit dispositions.

## 7. Correction E — temporary artifacts are not durable custody

A GitHub Actions artifact with 30-day retention is temporary transport/inspection, not by itself an append-only durable custody record.

Disclose configured retention/expiry, artifact ID and source run, whether bytes were retrieved and independently rehashed, current availability, existence of a separate durable destination, and access/deletion/expiration limitations.

Proposed custody dispositions:
- `TEMPORARY_ARTIFACT_ONLY`
- `DURABLE_CUSTODY_NOT_ESTABLISHED`
- `DURABLE_CUSTODY_PENDING_HUMAN_DESTINATION`
- `DURABLE_CUSTODY_VERIFIED_WITHIN_DECLARED_SCOPE`

Do not use `PRESERVED`, `IMMUTABLE`, or `APPEND_ONLY` unless the actual destination's retention, access control, deletion resistance, versioning, audit history and independent retrieval have been tested and documented. If no separately authorized destination exists, retain run/artifact references and say durable custody is NOT ESTABLISHED. Do not silently copy evidence to a new external service or repository.

If later authorized, a custody receipt binds source event/run/job/step IDs, tested commit, fixture/harness digests, exact retained bytes and digest, acquisition/transfer timestamps, source/destination identity, retention and access controls, retrieval/re-hash result, custodian, independent verifier, and all limitations/failures.

## 8. Routing and authority invariants

Retain current conservative holds:
- multiple candidate lanes require human lane selection;
- missing owner remains a hold;
- missing external stop path remains a hold;
- no lane match remains visible;
- no automatic assignment, permission creation, remediation, merge, deployment, publication or closure;
- route status never implies authorization;
- `authority_transferred`, `owner_assigned`, `remediation_authorized`, and `closure_authorized` remain false in machine-prepared packets.

Detection, classification, test execution, custody, lane selection, remediation and closure are distinct transitions, each requiring its own evidence and authority basis.

## 9. Proposed acceptance matrix

| ID | Claim | Required evidence | Failure disposition |
|---|---|---|---|
| FR-C01 | Unknown trigger maps to FT-00 / UNCLASSIFIED | Unit + workflow fixtures with absent/unavailable logs | INDETERMINATE |
| FR-C02 | Step label alone cannot select FT-01 | `Verify repository state` counterexample without causal evidence | FT-00 |
| FR-C03 | Completeness is scope-qualified | Tests for present/partial/unavailable/not-requested/contradictory | Reject or PARTIAL |
| FR-C04 | COMPLETE is profile-relative | Required-scope profile and missing-scope tests | Not COMPLETE |
| FR-C05 | Failure and observation timestamps differ | Run/job/step fixtures incl. missing/invalid/offset cases | UNKNOWN where absent |
| FR-C06 | Positive control fires | Workflow-level synthetic detector receipt | TEST_FAILED / INVALID |
| FR-C07 | Matched negative control stays quiet | Paired receipt with matched dimensions | TEST_FAILED / INVALID |
| FR-C08 | Duplicate delivery is traceable | Replayed event with stable dedupe key and separate delivery receipts | Preserve both |
| FR-C09 | Temporary retention is disclosed | Artifact metadata, expiry, retrieval and rehash receipt | TEMPORARY_ARTIFACT_ONLY |
| FR-C10 | Durable custody is not self-asserted | Independent retrieval + tested retention/access controls | NOT ESTABLISHED |
| FR-C11 | Owner/stop holds remain | Missing-owner and missing-stop-path tests | HUMAN_LANE_SELECTION_REQUIRED |
| FR-C12 | No authority is transferred | Invariant tests and workflow permission review | Hard failure |

## 10. Proposed implementation sequence

1. Human review of this proposal and reconciliation against Issue #320.
2. Independent challenge of evidence-scope and event-time semantics.
3. Schema amendment proposal with migration/backward-compatibility analysis.
4. Pure classifier/packet-builder changes on a new implementation branch, not PR #321.
5. Paired deterministic fixtures and negative controls.
6. Workflow-level test design within permitted CI.
7. Retention/custody design review; no external destination until separately authorized.
8. Preserve every run/correction as linked evidence.
9. Independent review of source, tests, workflow, permissions and receipts.
10. Human disposition before merge or consequential progression.

## 11. Open questions

- What evidence profile by class supports a candidate classification without implying cause?
- Should `occurred_at` be removed in favor of named lifecycle timestamps?
- What timestamp precision and clock provenance are available from each provider?
- How are incomplete pagination and partially retrieved logs represented?
- What is the deduplication scope for re-delivery versus reruns?
- What destination, if any, is authorized and suitable for durable custody?
- How will custodian independence and deletion authority be challenged?
- Which Issue #320 runtime failure classes receive paired fixtures first, and why?

## 12. Disposition

- Source inspection: COMPLETE for the five files in Section 2.
- Issue #320 acceptance comparison: COMPLETE for the five proposal subjects.
- Proposed semantics: DOCUMENTED; NOT APPROVED.
- Code/test changes or execution: NONE.
- Workflow dispatch: NONE.
- Durable external custody: NOT ESTABLISHED.
- Independent review: NOT ESTABLISHED.
- PR #321: PRESERVED UNCHANGED.
- Merge/deployment/publication authority: NOT GRANTED.

**YELLOW | DESIGN PROPOSAL ONLY.**

CAN ⊬ MAY.  
The machine cannot be the final judge of the machine.  
Freeze the evidence. Never freeze the search.
