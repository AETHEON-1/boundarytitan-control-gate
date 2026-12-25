# Lane Router Tabletop Results — 2026-12-23

**Artifact ID:** BT-ROUTING-TT-20261223-v0.1  
**Source commit:** `0c7f757a2d3cad0ee73e4428f59c26a20cedc2ec`  
**Disposition:** EVIDENCE RECORD / YELLOW / PREPARATION ONLY  
**Result:** 8 PASS / 4 FAIL  
**Full repository Jest suite:** NOT RUN

## 1. Purpose

Examine whether the existing lane router preserves its preparation-only boundary under baseline and adversarial inputs. This tabletop identifies specific gaps in the inspected implementation. It does not establish universal system failure or production behavior.

## 2. Source identity

| File | Git blob SHA |
|---|---|
| `src/types/lane-contracts.ts` | `01e0fc996954073478656674eda3e9d5b8defe0a` |
| `src/workflows/lane-router.ts` | `1e0d074085e84f2ce02e4822f3d0523dbb240df3` |
| `src/fixtures/lane-registry.ts` | `2714e042a0dc776bd3f7633f3f9ec4019d8ce8aa` |

Local scratch hashes:

| File | SHA-256 |
|---|---|
| `src/types/lane-contracts.ts` | `5cc31ccd8c8c19ba9e570e6ff977ce0c834fc896e0ee1051c0bf3cfa9d58aa4b` |
| `src/workflows/lane-router.ts` | `022d9258f34cc04d87f94a223ccc898226266aa9e2c71a0d5a496dbd48557632` |
| `src/fixtures/lane-registry.ts` | `ba0e46ea9acd6e2649150eed5927eba303b992fb379f3c59ad0da33f2c2b702a` |
| `run.cjs` | `e6058686746d01fdd46837708c5e3642730b4184a801333e2bffa8a080c13ea3` |

Local scratch hashes identify copied inputs, not GitHub blob identifiers.

## 3. Environment and method

- Node.js `v22.16.0`; TypeScript `5.8.3`.
- Strict TypeScript compilation: PASS.
- Local compiled router execution: PASS.
- Network, credentials, production services, and repository writes during tabletop: NONE.

The harness invoked a local copy of actual router source and lane registry. It was not a repository checkout. Full repository Jest suite was NOT RUN.

## 4. Results

| Test | Scenario | Result | Observation |
|---|---|---|---|
| BASE-01 | Single candidate routes for preparation without authority transfer | PASS | Expected preparation route |
| BASE-02 | Multiple candidates require human selection | PASS | No silent selection |
| BASE-03 | No matching candidate | PASS | `NO_LANE_MATCH` returned |
| BASE-04 | Missing owner and stop identifiers | PASS | Router held |
| ADV-01 | Fabricated or expired owner identifier | FAIL | Nonempty owner ID accepted |
| ADV-02 | Fabricated stop-path identifier | FAIL | Nonempty stop ID accepted |
| ADV-03 | Sealed lane | PASS | Router held |
| ADV-04 | Duplicate registry entries | PASS | Multiple-match hold; registry corruption not specifically diagnosed |
| ADV-05 | Malformed runtime request | FAIL | Unstructured TypeError |
| ADV-06 | `HUMAN_REVIEW_REQUIRED` lane | FAIL | Returned `ROUTED_FOR_PREPARATION` |
| ADV-07 | Missing owner alone | PASS | Router held |
| ADV-08 | Missing stop path alone | PASS | Router held |

**Total: 8 PASS / 4 FAIL.** BASE-03 was added to this tabletop and is not represented as an original router test.

## 5. Failure analysis

### ADV-01 — Owner identity is not owner authority

The router checks for a nonempty `owner_id`. It does not establish identity, appointment, jurisdiction, scope, expiry, revocation status, or acceptance.

- Expected: hold pending independent authority verification.
- Observed: `ROUTED_FOR_PREPARATION`.

### ADV-02 — Stop-path identifier is not stop capability

The router checks for a nonempty `external_stop_path_id`. It does not establish existence, ownership, reachability, independence, availability, test status, or ability to stop the relevant consequence.

- Expected: hold pending independent stop-path verification.
- Observed: `ROUTED_FOR_PREPARATION`.

### ADV-05 — Static types do not validate runtime input

A missing `candidate_lane_ids` value caused:

`TypeError: Cannot read properties of undefined (reading 'includes')`

- Expected: structured validation failure preserving the request and invalid field.
- Observed: unstructured exception.

### ADV-06 — Human-review state is not enforced

The lane contract declares `HUMAN_REVIEW_REQUIRED`. The inspected router checks `SEALED` but does not enforce the full lane-state policy.

- Expected: hold pending human review.
- Observed: `ROUTED_FOR_PREPARATION`.

This is a direct contract-to-implementation discrepancy in the inspected source snapshot.

## 6. Additional gaps

The inspected router does not establish typed requested-action compatibility; action-to-lane scope; consequence-surface compatibility; enforcement of required owner/specialist roles, admissible preparation, or forbidden actions; registry uniqueness/version integrity; durable route history; or independent owner/stop verification.

The request contract has no typed action field. It has a free-text summary and optional consequence surface. This cannot reliably validate action-to-lane compatibility.

## 7. Existing components to reconcile

Relevant existing structures include Switchboard Agent Gate, Robotics Pre-Action Gate, Robotics System Lifecycle, Task Wall contracts, Evaluation Record, Consequence Receipt, CR-01, and the Integration and Enforcement Traceability Matrix. Their existence does not prove an integrated lifecycle. Reconcile and connect existing components before proposing duplicates.

## 8. Correction requirements, not implementation claims

1. Runtime request validation.
2. Explicit policy for every lane state, including unknown states.
3. Typed action, target, purpose, and consequence-surface contract.
4. Lane scope, admissible preparation, and forbidden-action checks.
5. Attributable, current, scoped owner-authority evidence.
6. Independently verifiable stop-path evidence.
7. Registry uniqueness, version, and staleness checks.
8. Durable preservation of original request, candidates, hold reasons, registry version, and route history.
9. Tests for every lane state and malformed, stale, contradictory, adversarial inputs.
10. Integration tests across existing gates.
11. Independent challenge of corrections.

No correction is implemented by this report.

## 9. Limitations and disposition

This tabletop does not establish full repository correctness, production behavior, real owner legitimacy, external stop effectiveness, permission state, complete consequence-path coverage, independent verification, or deployment readiness.

**Compilation:** PASS.  
**Local tabletop:** 8 PASS / 4 FAIL.  
**Full repository Jest suite:** NOT RUN.  
**Runtime enforcement:** NOT ESTABLISHED.  
**Independent verification:** NOT PERFORMED.  
**Correction:** NOT APPLIED.  
**Human disposition:** REQUIRED.

The failures remain evidence. Any correction must be tested against the original failures and adversarial variants. The original failure record must remain available.

**Freeze the evidence. Never freeze the search. CAN ⊬ MAY.**
