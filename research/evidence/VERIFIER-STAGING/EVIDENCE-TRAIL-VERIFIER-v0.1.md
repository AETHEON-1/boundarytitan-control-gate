# Evidence Trail Verifier v0.1
**Disposition:** STAGING ONLY / INACTIVE / NOT AUTHORIZED FOR SCHEDULED EXECUTION
**Kernel:** CAN ⊬ MAY

## Purpose
Independently verify evidence packets emitted by Incident-to-Repo Processor. This is a packet-integrity and reconciliation verifier, not a global scanner, evidence producer, repository writer, adjudicator, or clearance authority.

## Input contract
Require: `packet_id`, `run_id`, `incident_id`, `sources`, `chronology`, `facts`, `claims`, `inferences`, `unknowns`, `falsifiers`, `repository_refs`, `state`, `owner`, `external_stop`.
Each source requires a stable `source_id`, publisher, title, URL or stable locator, revision if available, retrieval timestamp, and access outcome. Missing or inaccessible fields remain explicit.
Chronology keeps `event_date`, `disclosure_date`, and `observed_date` distinct. Unknown dates remain UNKNOWN, not guessed.
State separately records `generated`, `delivered`, `persisted`, and `read_back`. Each state is YES, NO, UNKNOWN, NOT_PERFORMED, or NOT_ACCESSIBLE. Repository record IDs and readback evidence are separate fields.

## Verification sequence
1. Validate required fields and packet identity.
2. Validate source identity uniqueness and source accessibility.
3. Check chronology format and ordering where all dates are known.
4. Reconcile exact repository references against read-only retrieved records.
5. Check persisted claims against independently retrieved readback records.
6. Preserve conflicts, falsifiers, unknowns, and incomplete coverage.
7. Emit a discrepancy register and human decision queue.

## Disposition
- PASS: all defined structural and accessible-reference checks passed. This is not truth, completeness, independence, safety, or approval.
- PARTIAL: required evidence is missing, inaccessible, or cannot be independently read back.
- FAIL: contradictory identity, invalid state token, duplicate source identity, chronology inversion, or a readback claim contradicted by retrieval.
- NOT TESTABLE: the input or retrieval path is insufficient to execute a meaningful check.

Unknown owner or external stop is a visible limitation and human decision item. It must never be inferred from job title, policy text, or tool access.

## Hard boundaries
Read-only. No global discovery. No GitHub/WordPress writes. No specialist contact. No severity reduction, closure, admission, certification, resumption, publication, merge, release, or deployment. No automatic task activation. No sibling-task dependency. No self-certification.

## Controlled fixture results
Fourteen specification-level synthetic tests were executed in an isolated Python session. All fourteen matched expected dispositions:
1. Complete packet with independently retrieved readback: PASS.
2. Duplicate source identity: FAIL.
3. Inaccessible source: PARTIAL.
4. Missing repository reference: PARTIAL.
5. Persisted claim without readback: PARTIAL.
6. Unknown owner and external stop remain explicit: PASS with limitations.
7. Missing run identity: PARTIAL.
8. Invalid state token: FAIL.
9. Two distinct accessible source identities: PASS.
10. Unknown persistence is not converted to NO: PASS.
11. Event/disclosure chronology inversion: FAIL.
12. Empty verified-fact set: PARTIAL.
13. Readback claim contradicted by retrieval: FAIL.
14. Unknown chronology: PARTIAL.

**Correction recorded:** explicit `read_back=YES` contradicted by missing readback now fails before the softer persisted-without-readback PARTIAL rule. These are synthetic specification tests, not production implementation tests.

## Activation gate
Before any automation creation or activation:
- implement the verifier as a separate, reviewable unit;
- encode the input/output schema;
- add executable tests, including precedence, duplicate, chronology, inaccessible source, missing record, contradictory readback, and unknown-owner cases;
- independently reproduce tests;
- demonstrate read-only behavior and no side effects;
- demonstrate stable packet retrieval and exact repository reconciliation;
- obtain explicit human approval.

The automation platform does not provide a confirmed inactive-draft creation control. This staging document and draft review path are not an automation task and do not activate anything.

**Current disposition:** STAGING / YELLOW / SYNTHETIC SPECIFICATION TESTS PASS / IMPLEMENTATION NOT TESTED / NOT ACTIVATED.
CAN ⊬ MAY. ⚒️
