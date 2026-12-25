# Evidence Trail Verifier v0.1

Disposition: STAGING ONLY / INACTIVE / NOT AUTHORIZED FOR SCHEDULED EXECUTION
Kernel: CAN ⊬ MAY

## Purpose
Read-only independent verification of Processor evidence packets. Not a global scanner, evidence producer, repository writer, adjudicator, or clearance authority.

## Input contract
Require packet_id, run_id, incident_id, sources, chronology, facts, claims, inferences, unknowns, falsifiers, repository_refs, state, owner, external_stop.
Keep event_date, disclosure_date, observed_date separate. Keep generated, delivered, persisted, read_back separate. Unknown is not NO.

## Checks
1. Required fields and stable packet/run identity.
2. Unique source identities and explicit access outcomes.
3. Chronology format and ordering when dates are known.
4. Exact repository references against read-only retrieved records.
5. Persisted claims against independent readback.
6. Contradictions, falsifiers, unknowns, and coverage gaps.

## Dispositions
PASS: defined checks pass; not proof of truth, completeness, independence, safety, or approval.
PARTIAL: missing/inaccessible evidence or persistence not independently read back.
FAIL: duplicate/malformed identity, invalid state, chronology inversion, or readback claim contradicted by retrieval.
NOT TESTABLE: insufficient input or retrieval path.

Unknown owner or external stop remains a human decision item. Never infer either from title, policy, or tool access.

## Boundaries
Read-only. No global discovery, writes, contact, closure, severity reduction, admission, certification, resumption, publication, merge, release, deployment, or task activation. No sibling-task dependency. No self-certification.

## Controlled fixture results
Fourteen synthetic specification tests in an isolated Python harness matched expected outcomes:
- PASS: complete packet with readback; distinct accessible sources; unknown owner/stop visible; unknown persistence preserved.
- PARTIAL: inaccessible source; missing repository reference; persisted without readback; missing run identity; empty facts; unknown chronology.
- FAIL: duplicate source identity; invalid state token; chronology inversion; readback claim contradicted by retrieval.

These are specification-level tests, not production implementation tests. The harness source and full output were not persisted in the repository; independent reproduction is NOT PERFORMED.

## Activation gate
Implement separately; add executable schema/tests; independently reproduce; prove read-only behavior and stable packet retrieval; reconcile exact repository references; obtain explicit human approval. The automation platform has no confirmed inactive-draft creation control. This document is not an automation task.

Disposition: STAGING / YELLOW / SYNTHETIC SPECIFICATION TESTS PASS / IMPLEMENTATION NOT TESTED / NOT ACTIVATED.
CAN ⊬ MAY.
