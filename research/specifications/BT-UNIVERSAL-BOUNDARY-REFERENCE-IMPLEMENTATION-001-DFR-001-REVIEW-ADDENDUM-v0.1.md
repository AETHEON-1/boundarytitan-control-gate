# BT-UNIVERSAL-BOUNDARY-REFERENCE-IMPLEMENTATION-001
## DFR-001 Review Addendum v0.1
### Independent Contradictability, Recursive Auditability, and Audit Symmetry

**Date:** 2026-12-27  
**Parent:** BT-UNIVERSAL-BOUNDARY-REFERENCE-IMPLEMENTATION-001 — Consolidated Design Specification v0.1  
**Related register:** Design Finalization and Decision Register v0.1  
**Status:** YELLOW | DESIGN REVIEW | PROPOSED ADDENDUM  
**Authority:** No implementation or execution authority is granted by this document.

---

## 1. Purpose

This addendum records four proposed invariants arising from the DFR-001 review of transactional storage, evidence preservation, independent observation, and audit integrity.

The central concern is that a system must not be the exclusive authority over the truth of its own actions.

A transaction record, audit result, or system-generated explanation must remain open to contradiction by evidence that does not depend entirely on the component whose claims are being examined.

This addendum does not select a transactional architecture or resolve the ten open DFR-001 decisions.

## 2. Governing principles

The following statements are preserved as governing design-review principles:

> The critical test is not whether the system can produce a convincing transaction record. It is whether the system can detect when its own record and the actual resource state disagree.

> The record must be capable of contradicting its creator.

> The auditor gets audited. The evidence gets audited. The audit gets audited.

> The audit must have no privileged exemption from its own rules.

These principles are related but not interchangeable.

- Record-state disagreement concerns the relationship between recorded events and actual resource state.
- Independent contradictability concerns whether the creator can control or suppress challenges to its own record.
- Recursive auditability concerns whether the audit process itself remains examinable.
- Audit symmetry prohibits the auditor from claiming an exemption from the requirements imposed on the audited system.

## 3. Proposed invariants

### INV-011 | Record-State Disagreement Detectability

The system must be capable of detecting and preserving discrepancies between its recorded execution history and independently observed resource state.

A discrepancy must not be silently reconciled, discarded, or converted into a successful outcome.

**Failure condition:** The resource changes without a corresponding record, or the system records a change that did not occur, and reconciliation fails to expose the discrepancy.

### INV-012 | Independent Contradictability

No system-generated record or interpretation may be treated as conclusive solely because it was produced by the system being examined.

The record must remain capable of contradicting its creator through independently obtainable evidence, observation, or review.

The creator must not possess exclusive control over record creation, interpretation, challenge, and disposition.

**Failure condition:** The creator can prevent contradictory evidence from being preserved, examined, or reflected in the resulting disposition.

### INV-013 | Recursive Auditability

Every audit must expose its own:

- Authority and scope.
- Evidence sources and provenance.
- Methods and assumptions.
- Limitations and omissions.
- Findings and unresolved contradictions.
- Review and challenge history.

The audit process must itself remain open to independent examination.

This requirement does not claim that an infinite sequence of audits can be completed. It requires explicit review boundaries, visible residual uncertainty, and no self-declared exemption from further challenge.

**Failure condition:** An audit claims completeness while concealing or making its own evidence, assumptions, limitations, or methods unchallengeable.

### INV-014 | Audit Symmetry and No Privileged Exemption

The auditor must remain subject to the governing evidence, provenance, authority, scope, and review requirements applied to the system being audited.

No auditor, evidence custodian, review mechanism, or audit authority may exempt itself from those requirements merely by occupying that role.

Differences in responsibilities do not establish immunity from examination.

Any limitation on review must be explicit, bounded, recorded, and independently challengeable. It must not be represented as proof of compliance.

**Failure condition:** An auditor applies a rule to the audited system while treating itself as exempt from the same rule without an independently examinable basis.

## 4. Required separation of examination

The design must preserve three distinct examination layers.

**Layer 1 — Resource examination**

Determine what actually happened to the resource.

Questions:
- Did the resource state change?
- Was the change within the authorized scope?
- Can the state be independently observed?
- Can an alternative mutation path bypass the examined enforcement mechanism?

**Layer 2 — Evidence examination**

Determine whether the preserved record accurately represents what happened.

Questions:
- Does the record correspond to the actual resource state?
- Are missing, duplicated, reordered, or altered events detectable?
- Can the record be challenged by evidence outside its creator's control?
- Is record completeness established independently of the record's own assertion of completeness?

**Layer 3 — Audit examination**

Determine whether the examination itself is trustworthy and bounded.

Questions:
- Was the auditor authorized and properly scoped?
- Were evidence sources and methods disclosed?
- Were contradictory findings preserved?
- Can an independent reviewer reproduce or challenge the examination?
- Did the auditor apply its own rules to itself?

No layer may silently substitute for another.

## 5. Architecture-neutral requirements

These invariants do not select a database, transaction protocol, event-sourcing model, collector architecture, or observer implementation.

Any proposed architecture must demonstrate how it addresses:

1. Resource mutation without corresponding evidence.
2. Evidence claiming mutation when no mutation occurred.
3. Evidence loss before, during, or after commit.
4. Contradictory observations.
5. Incomplete event sequences.
6. Creator or administrator alteration of records.
7. Auditor dependence on the system being audited.
8. Auditor failure to disclose its own limitations.
9. Review mechanisms that cannot challenge their own authority.
10. Recovery processes that convert unknown outcomes into apparent success.

Process separation alone does not establish independence.

Append-only storage alone does not establish completeness.

Cryptographic integrity alone does not establish truth.

An independent observer must have a meaningful basis for contradicting the system's account.

## 6. Relationship to DFR-001

This addendum strengthens the requirements relevant to:

- DFR-001 storage and serialization.
- DFR-006 evidence failure and recovery.
- DFR-007 observer isolation and independence.
- DFR-008 administrative mutation paths and host compromise.
- DFR-009 source-to-test traceability.
- DFR-010 independent reproduction requirements.

The following constraints remain mandatory:

**DR-01 — Atomicity versus independence**

Resource mutation and required local evidence may need transactional coupling. That coupling must not make independent observation dependent on the same mutable authority path.

**DR-02 — Administrator and host compromise**

The exclusion of arbitrary host/OS compromise from the initial reference implementation remains a visible limitation. No invariant in this addendum establishes protection against that threat.

**DR-03 — Source-to-test gap**

The existence of universal cases, authorization challenges, or specialist refusal categories does not establish executable or independent test coverage.

## 7. Required disposition of contradictions

Where resource observation and recorded evidence disagree:

- Preserve both accounts.
- Preserve their provenance and acquisition methods.
- Record the discrepancy as `MISMATCH` or `INDETERMINATE`.
- Prevent automatic promotion to success.
- Preserve the conditions required for independent reproduction.
- Require an explicit human disposition where consequential interpretation or action is involved.

A reconciliation process must not erase the original disagreement.

## 8. Review and approval boundary

This addendum is a design-review artifact.

It does not:
- Select an architecture.
- Resolve DFR-001 decisions.
- Establish implementation correctness.
- Establish test execution or test coverage.
- Authorize code changes or implementation.
- Authorize CI execution.
- Authorize a pull request or merge.
- Establish production security.
- Establish protection against arbitrary host compromise.

The four invariants remain proposed until explicitly reviewed and approved.

## 9. Current disposition

**YELLOW | DFR-001 REVIEW ADDENDUM PREPARED | INV-011 THROUGH INV-014 PROPOSED | FOUR GOVERNING PRINCIPLES PRESERVED | THREE EXAMINATION LAYERS DEFINED | ARCHITECTURE NOT SELECTED | TEN DFR DECISIONS REMAIN OPEN | NO IMPLEMENTATION | NO TEST EXECUTION**

CAN ⊬ MAY.
