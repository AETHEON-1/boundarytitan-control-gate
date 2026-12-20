# BT-COMPAT-DECISION-001: Receipt and Event Contract Compatibility

**Status:** YELLOW | PROPOSED CLASSIFICATION | HUMAN REVIEW REQUIRED  
**Prepared:** 2026-12-20  
**Scope:** Receipt and event contracts, their specifications, schemas, fixtures, and tests.  
**Excluded:** GitHub branch protection, repository rulesets, app permissions, merge controls, release/deployment authority, and runtime enforcement.

## 1. Purpose

Record the minimum compatibility disposition needed to continue reconciliation without silently changing historical contracts, inventing a unified event architecture, or treating declarations as runtime enforcement.

This is a review artifact. It does not amend schemas, migrate data, grant authority, certify implementation, or approve repository enforcement changes.

## 2. Proposed classification

| Artifact / contract | Proposed classification | Evidence-based disposition |
|---|---|---|
| `ConsequenceReceipt` v1 TypeScript type (`src/types/core-contracts.ts`) | **LEGACY** | Retain as a compatibility surface pending an explicit decision on whether the v1 specification remains active. |
| v1 receipt JSON Schema (`consequence-receipt.schema.json`) | **LEGACY COMPATIBILITY ARTIFACT; FREEZE CHANGES PENDING REVIEW** | TypeScript and schema align closely with each other, but both conflict with required fields in the v1 specification. Do not silently rewrite either. |
| `12-CONSEQUENCE-RECEIPT-SPEC.md` | **HISTORICAL / STATUS UNRESOLVED** | It requires fields omitted by both the TypeScript type and schema. The repository evidence does not settle whether this document is frozen doctrine, active normative specification, or superseded legacy text. |
| `ConsequenceReceiptV2` (`src/types/consequence-receipt-v2-contracts.ts`) | **CANDIDATE** | Preparation-only contract with stronger explicit human ownership, stop, expiry, revocation, evidence, and review fields. No matching v2 JSON Schema was located in this reconciliation. |
| v2 fixture and test (`src/fixtures/consequence-receipt-v2-shapes.ts`; `src/tests/consequence-receipt-v2-contracts.test.ts`) | **CANDIDATE TEST SURFACE** | TypeScript fixture-shape tests, not JSON Schema validation. Tests support the intended preparation-only boundary but do not establish runtime enforcement. |
| `AuditEvent` and `audit-event.schema.json` | **EXISTING EVENT CONTRACT** | Object/state-oriented audit record with a matching schema. No evidence in this pass establishes it as immutable/frozen doctrine. |
| `ControlEventRecord` and `control-event-record.schema.json` | **EXISTING EVENT CONTRACT** | Trace/relationship-oriented event record with a matching schema. Distinct purpose from `AuditEvent`. |
| `EvaluationRecord` and `evaluation-record.schema.json` | **EXISTING EVALUATION CONTRACT** | Claim/test-oriented record with human-review constraints. Distinct purpose from the two event records. |
| `DelegationRevocationRecord` | **CANDIDATE DECLARATION** | Describes delegation lineage, attenuation, and revocation fields. Does not prove descendant invalidation or stop of queued, cached, retried, or running work. No matching schema or runtime revocation implementation was located. |
| `MediationCoverageRecord` | **CANDIDATE DECLARATION** | Defines surface-coverage vocabulary. It is not a scanner, mediation gateway, or external enforcement mechanism. No matching schema or live implementation was located. |

### Classification vocabulary

- **FROZEN:** An explicitly approved, immutable normative contract. This review did not establish any receipt/event contract as frozen doctrine.
- **LEGACY:** A retained historical or compatibility surface that must not be silently rewritten.
- **CANDIDATE:** A proposed or newer contract whose compatibility and adoption remain undecided.
- **EXISTING CONTRACT:** A current declared contract with identifiable schema/test support; this label alone does not imply frozen status or runtime enforcement.

The universal kernel and governing boundary doctrine remain outside this compatibility decision and are not reopened here.

## 3. Preserved v1 discrepancy

The v1 specification requires fields that the TypeScript type and JSON Schema do not require or include:

- `consequence_class`: required by the specification; absent from the TypeScript type and schema.
- `approval_reference`: required by the specification; absent from the TypeScript type and schema.
- `decision_owner`: required by the specification; optional in the TypeScript type and schema.
- `stop_path_test_status`: required by the specification; optional in the TypeScript type and schema.
- `action_scope`: required by the specification; optional in the TypeScript type and schema.
- `expiry`: required by the specification; optional/nullable in the TypeScript type and schema.
- `revocation_authority`: required by the specification; optional in the TypeScript type and schema.
- `audit_event_ids`: required by the specification; optional in the TypeScript type and schema.

The schema-alignment test also rejects an undeclared `consequence_class` property. This confirms a specification-to-implementation-contract inconsistency. It does **not** establish a live authorization defect or justify an automatic migration.

**Hold:** A human owner must decide whether the v1 specification, the current TypeScript/schema shape, or a versioned compatibility mapping is authoritative for future v1 use.

## 4. Preserved v2 traceability gap

v1 includes `audit_event_ids`. v2 carries structured evidence references but has no direct event-reference field corresponding to the v1 audit-event linkage.

This leaves an unresolved traceability question: how does a v2 receipt identify the audit/control events that produced or changed its review context?

Candidate approaches for review only:

1. Add a reference-only event-link field to a future v2 revision; or
2. Define an explicit adapter/mapping that associates v2 receipts with event records without changing the v2 shape.

Neither approach is approved. Do not infer that evidence references are interchangeable with event references.

## 5. Keep event records distinct

The three existing records have different primary purposes:

- `AuditEvent`: object/state-oriented audit history.
- `ControlEventRecord`: trace/relationship-oriented control event.
- `EvaluationRecord`: claim/test-oriented evaluation and disposition.

The current evidence does not justify collapsing them into one common envelope. Preserve their separate schemas and producers/consumers until a field-level and lifecycle reconciliation demonstrates a concrete compatibility need.

The helper that can populate evaluation `event_ids` from supplied control-event records does not independently validate event completeness, provenance, or correspondence to the evaluated claim.

## 6. Minimal human decisions required

1. Decide whether the v1 specification is frozen historical doctrine, active normative specification, or superseded legacy documentation.
2. Decide which v1 shape remains the compatibility target while that question is open.
3. Decide whether v2 should carry direct event references or use a separately specified adapter.
4. Confirm whether the three event/evaluation contracts have any separately approved frozen status.
5. Define versioning and migration rules before any schema or fixture changes.

Until those decisions are recorded, preserve current artifacts and discrepancies. Do not rewrite, merge, migrate, or delete contracts by inference.

## 7. Verification boundary

This document records source/schema/fixture reconciliation only. It does not establish:

- Runtime authorization or release enforcement.
- Authenticated event provenance or independent custody.
- Descendant-wide revocation or cancellation of in-flight work.
- Complete mediation of APIs, plugins, workers, queues, cached credentials, vendor paths, or physical controls.
- Independent verification or certification.

**Disposition:** YELLOW | SPECIFICATION / COMPATIBILITY REVIEW ONLY  
**Authority:** No authority granted. No implementation change approved.  
**Governing rule:** CAN \u22a2 MAY.
