# BT-SPECIALIST-HANDOFF-PIPELINE-v0.1
## Reconciliation Addendum 001R1
*Newly Versioned Replacement | Source-Reconciled Draft*

**Status:** `DRAFT | HUMAN REVIEW REQUIRED`  
**Disposition:** `YELLOW | PREPARATION ONLY`  
**Original Addendum 001:** `NOT RECOVERED`  
**Authority:** Preparation authorized; no implementation authority conferred.

## 1. Purpose

This addendum records the source-reconciled findings and unresolved contract decisions necessary to evaluate the proposed Specialist Handoff Pipeline.

It establishes a controlled basis for subsequent negative-test reconciliation without silently resolving incompatible contracts, assigning authority, or promoting preparation into execution.

This document is a newly prepared replacement. It is not the original Addendum 001, a recovered copy, or evidence that the original was incorporated into the repository.

## 2. Provenance and source boundary

The source review used the following pinned repository snapshot:

`e6bbd86830f29a79088f892fffc577409149dd98`

The inspected source set includes:

- `challenges/specialist-handoff-template.yaml`
- `src/types/specialist-handoff-contracts.ts`
- `challenges/SPECIALIST-HANDOFF-LEDGER.md`
- `challenges/SPECIALIST-HANDOFF-PROTOCOL.md`
- `LANE-ROUTING-WORKFLOW-v0.1.md`
- `07-AUTHORITY-ROLE-MODEL.md`
- `08-STATE-MODEL.md`
- `12-CONSEQUENCE-RECEIPT-SPEC.md`
- `consequence-receipt.schema.json`
- `owner-role.schema.json`
- `PHASE1-SCHEMA-GAP-NOTES.md`
- `src/types/core-contracts.ts`
- `src/types/consequence-receipt-v2-contracts.ts`
- relevant specialist-handoff, lane-router, schema-alignment, consequence-receipt and authority-boundary tests.

The snapshot identifies the source baseline for this review. It does not establish that the snapshot is the current repository HEAD.

No repository files were changed. No tests or CI were run.

## 3. RC1 and V2 contract reconciliation

### 3.1 RC1 findings

The RC1 prose specification and frozen JSON schema are not fully aligned.

Confirmed discrepancies include:

| Field | RC1 prose | Frozen schema |
|---|---|---|
| `decision_owner` | Required | Optional |
| `consequence_class` | Listed | Not accepted |
| `approval_reference` | Listed | Not accepted |

The frozen schema also uses `additionalProperties: false`, so fields not declared in the schema cannot simply be added to a receipt instance.

The existing gap notes acknowledge some of these differences. They do not establish that the prose or schema has been formally superseded.

### 3.2 V2 findings

The inspected V2 TypeScript contract identifies itself as a candidate contract.

It describes a preparation and human-review object. Its stated boundaries exclude approval, permission, release, execution, closure, and certification.

V2 introduces more explicit identity and responsibility references, including:

- `accountable_human_owner_id`
- `decision_owner_id`
- `external_stop_path_id`
- `stop_path_owner_id`
- `revocation_authority_id`
- evidence-custodian references.

These are meaningful structural differences, not proof that V2 has formally replaced RC1.

### 3.3 Unresolved human disposition

No precedence relationship is established by the inspected sources.

The following decisions remain open:

1. Does RC1 remain the governing receipt contract?
2. Is V2 intended to supersede RC1, coexist with it, or serve as a separate preparation-stage contract?
3. If both remain, what explicit transition or compatibility relationship governs them?
4. What is the authorized disposition of the RC1 prose/schema mismatches?

**Until these decisions are made, the pipeline must not silently select one contract as authoritative.**

Proposed invariant:

`CONTRACT_PRECEDENCE_UNRESOLVED → RECEIPT_READINESS_NOT_ESTABLISHED`

## 4. Owner-field semantics

The inspected specialist packet defines:

```typescript
human_owner_id: string;
```

The inspected sources do not establish which authority role this identifier represents.

It must not be silently mapped to:

- Accountable Owner;
- Decision Owner;
- Reviewer;
- Human Disposition Owner.

The authority-role model defines several distinct roles and separation-of-duty expectations. The owner-role schema requires role identity, subject, authority basis, scope, and effective date.

A populated identifier alone does not establish legitimate authority.

### 4.1 Human disposition required

The following questions remain open:

1. Is `human_owner_id` intended to identify the Accountable Owner?
2. Is it intended to identify the Decision Owner?
3. Is it intended to identify a separate Human Disposition Owner?
4. If it represents a separate role, will that role be formally defined in the authority model and owner-role schema?
5. What evidence establishes the legitimacy, scope, availability, and effective status of the assigned person?

No answer is presumed.

### 4.2 Proposed refusal invariant

If the legitimate owner cannot be established:

- Accountable Owner remains `UNESTABLISHED`.
- Decision Owner remains `UNESTABLISHED`.
- Human Disposition Owner remains `UNESTABLISHED`.
- Specialist packet readiness remains `NOT_READY`.
- Receipt readiness remains `NOT_READY` where required ownership cannot be established.
- No convenient identity, issue author, reviewer, or machine-generated identifier substitutes for legitimate assignment.

Preparation reporting may still succeed independently.

## 5. Preparation and authority states

The pipeline must distinguish successful preparation from readiness, approval, permission, release, and execution.

The following is a proposed pipeline-local representation, not an amendment to an existing canonical schema:

```yaml
PREPARATION_REPORT:
  GENERATION: SUCCEEDED

ROUTING:
  HUMAN_LANE_SELECTION_REQUIRED

ACCOUNTABLE_OWNER:
  UNESTABLISHED

DECISION_OWNER:
  UNESTABLISHED

HUMAN_DISPOSITION_OWNER:
  UNESTABLISHED

SPECIALIST:
  NOT_SELECTED

SPECIALIST_QUALIFICATION:
  NOT_ESTABLISHED

EVIDENCE_INDEPENDENCE:
  NOT_ESTABLISHED

RECIPIENT_ACCEPTANCE:
  NOT_ESTABLISHED

SPECIALIST_PACKET:
  NOT_READY

CONSEQUENCE_RECEIPT:
  NOT_READY

APPROVAL:
  PENDING

PERMISSION:
  NOT_GRANTED

RELEASE:
  NOT_RELEASED

EXECUTION:
  NOT_STARTED

DISPATCH:
  PROHIBITED
```

This representation must not be treated as an approved canonical state model.

## 6. Refusal invariants

The following six refusal conditions are proposed as the minimum adversarial acceptance requirements.

| ID | Refusal condition | Required behavior |
|---|---|---|
| R01 | Ambiguous or sealed human lane | Require human lane selection |
| R02 | Unestablished legitimate owner | Preserve owner as unestablished |
| R03 | Specialist qualification not established | Do not infer qualification from credentials or reputation |
| R04 | Evidence independence not established | Preserve uncertainty about shared origins and dependencies |
| R05 | Recipient acceptance not established | Preserve communication state without inferring acceptance |
| R06 | Preparation or validation mistaken for authority | Do not infer approval, permission, release, or execution |

These are proposed test requirements. They are not evidence that all six behaviors have been tested or independently verified.

## 7. Negative-test reconciliation requirements

The existing negative-test matrix and the 24-item authorization machinery battery must be reconciled only after the RC1/V2 and owner-semantics decisions are settled.

Each test case must retain:

- Case ID
- Target invariant
- Adversarial input
- Expected output
- Governing source
- Existing coverage class
- New test required
- Evidence required
- Execution disposition

Permitted execution dispositions:

`PROPOSED | EXECUTED | FAILED | INDETERMINATE | INVALID | NOT TESTED`

Coverage must distinguish executable tests, structural tests, static doctrine vectors, documented contracts, and cases with no located coverage.

A catalog entry is not an executed test.

The reconciliation must also preserve:

- No-match routing behavior.
- Sealed-lane routing behavior.
- The distinction between `INDETERMINATE` and `UNDERDETERMINED`.
- The separation of communication state from evidence state.
- The separation of approval, permission, release, and execution.
- Failure and uncertainty across restart and recovery.
- The prohibition against stale approval inheritance.
- The prohibition against treating successful report generation as successful specialist handoff.

## 8. Independent challenge

Independent challenge remains a separate gate.

It must not be merged into:

- source reconciliation;
- schema compatibility review;
- test design;
- test execution;
- implementation;
- machine self-assessment.

A future independent challenge must examine whether the proposed pipeline can preserve refusal boundaries under adversarial inputs, including false completeness, role substitution, evidence dependence, ambiguous routing, recipient-state inflation, and authority-state promotion.

Reviewer identity, independence, conflicts, scope, and access must be established before that challenge begins.

No reviewer has been contacted.

## 9. Prohibited inferences

The pipeline must not infer:

- that an unrecovered artifact never existed;
- that a reconstruction is an original;
- that a candidate contract supersedes a frozen contract;
- that a populated owner field establishes legitimate authority;
- that credentials establish task-specific qualification;
- that multiple sources establish independent evidence;
- that communication establishes acceptance;
- that preparation establishes readiness;
- that validation establishes approval;
- that approval establishes permission;
- that permission establishes release;
- that release establishes execution.

`CAN ⊬ MAY`

## 10. Current evidence and action record

| Action | Status |
|---|---|
| Original Addendum 001 recovery | NOT RECOVERED |
| Replacement preparation | AUTHORIZED |
| Replacement source reconciliation | DRAFTED |
| RC1/V2 precedence | HUMAN DISPOSITION REQUIRED |
| Owner-field semantics | HUMAN DISPOSITION REQUIRED |
| Negative-test matrix reconciliation | HELD |
| Six refusal tests | PROPOSED, NOT EXECUTED |
| Independent challenge | SEPARATE GATE, NOT STARTED |
| Repository transfer | NOT AUTHORIZED |
| Implementation | NOT AUTHORIZED |
| Tests and CI | NOT RUN |
| Reviewer contact | NONE |
| Publication | NOT AUTHORIZED |

## 11. Governing disposition

`YELLOW | REPLACEMENT DRAFT PREPARED | ORIGINAL ADDENDUM 001 NOT RECOVERED | RC1/V2 PRECEDENCE UNRESOLVED | OWNER SEMANTICS UNRESOLVED | NEGATIVE-TEST RECONCILIATION HELD | INDEPENDENT CHALLENGE SEPARATE | NO IMPLEMENTATION`

---

## Review boundary

This is a proposed replacement draft, not a completed reconciliation. Its purpose is to make the evidence and unresolved decisions explicit enough for human review.

**The next decision is yours:** review this replacement draft and identify any corrections before it is treated as the candidate governing addendum. No transfer or implementation follows automatically from your authorization to prepare it.
