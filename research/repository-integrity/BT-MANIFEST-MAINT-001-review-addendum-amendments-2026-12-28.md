# BT-MANIFEST-MAINT-001
## Approved Review-Addendum Amendments
**Date:** 2026-12-28  
**Status:** RA | DOCUMENTATION TRANSFER AUTHORIZED | REVIEW ARTIFACT ONLY  
**Parent package:** `research/repository-integrity/BT-MANIFEST-MAINT-001-v0.1.md`

---

## 1. Purpose and scope

This record preserves the amendments approved by the user for inclusion in the BT-MANIFEST-MAINT-001 adversarial review and historical provenance addendum.

It is a separately traceable amendment record. It does not replace the original package, claim that an independent examiner has completed review, or authorize implementation, test execution, manifest regeneration, pull-request creation, merge, publication, or deployment.

## 2. December 20 historical provenance clarification

**Approved finding:** At commit `81cd4bc28016f9b140ac82c5285e5bd5347a86bc`, the manifest recorded `19-TRACEABILITY-LEDGER.md` as **1,192 bytes**, while the file at that same commit contained **5,597 bytes**.

The same-commit comparison establishes that the manifest update did not establish that the historical file inventory had been reconciled. This is stronger than identifying only a present-day stale entry: the discrepancy was present at the point of a historical manifest update.

**Causal boundary:** The mechanism and responsible process remain unknown. The evidence does not establish whether the discrepancy resulted from manual editing, stale generation input, incomplete generation, another maintenance process, or some other cause. No cause is to be promoted from hypothesis to finding without additional evidence.

Relevant provenance:
- December 19–20 commit chain:
  - `0e2cc9eca2cad63f5afc33f9c66e35096511f919`
  - `0f8bd2adfd416616eed2f0033de7032220711c7c`
  - `81cd4bc28016f9b140ac82c5285e5bd5347a86bc`
- Historical ledger blob at the compared commit: `3c86affb2924167134606b0efebb90cf6c9eb30f`
- Historical manifest blob at the compared commit: `9739e4c93c573e35ad122519beda684cebe4a29e`

The finding concerns the recorded state at that commit. It does not, by itself, identify the actor, tool, or sequence that produced the mismatch.

## 3. Metadata preservation is not metadata validation

**Approved requirement:**

> Unknown metadata must survive maintenance without acquiring authority or satisfying validation requirements.

Preservation and validation are separate properties and must be represented separately.

| Metadata condition | Required treatment |
|---|---|
| Unknown and preserved | Retain it without granting trust or authority. |
| Known and validated | Retain it with its validation basis and scope visible. |
| Known but invalid | Preserve the evidence and report the invalid state; do not silently normalize it into validity. |
| Unknown or deprecated | Preserve it until an explicitly authorized and documented migration resolves its disposition. |

Additional requirements:

1. A maintenance operation must not silently delete or rewrite unknown metadata.
2. Preservation alone must not make metadata trusted, valid, authoritative, or current.
3. Unknown or unvalidated metadata must not satisfy required governance, integrity, permission, or authorization conditions.
4. Validation must identify the rule applied, the scope examined, the result, and any limitations.
5. Any removal, transformation, or migration of metadata requires an explicit, reviewable change with preserved prior state and provenance.

This distinction prevents both destructive cleanup and uncritical acceptance.

## 4. Independent oracle challenge

**Approved requirement:**

> The test oracle must be independently challengeable. Expected results must not be derived exclusively from the generator, verifier, manifest, or other components whose correctness is under examination.

Tests and review must challenge the oracle itself, not merely exercise the implementation.

Required challenge classes include:

1. **Independent expected results:** Construct expected inventory and outcomes through a method independent of the generator and verifier under test.
2. **Shared-assumption challenge:** Identify assumptions, inputs, libraries, parsing rules, and data sources shared by the implementation and oracle.
3. **Common-mode defect challenge:** Demonstrate whether a generator and verifier with the same defect can agree and still produce a false pass.
4. **Coherent alteration challenge:** Alter source artifacts and their corresponding in-system manifest coherently, then determine whether the oracle can detect that internal agreement does not establish independent correctness or custody.
5. **Contradictory-evidence challenge:** Supply evidence that conflicts with the system's reported result and verify that the contradiction remains visible rather than being averaged away, suppressed, or automatically resolved in favor of the system.
6. **Oracle provenance:** Preserve how expected results were constructed, which sources were used, what was excluded, and what independence limitations remain.

A test pass based solely on agreement between components sharing assumptions, inputs, or failure modes is not independent confirmation.

### 4.1 Cross-cutting rule

The following exact rule is approved:

> No component may establish its own correctness solely through agreement with another component that shares its assumptions, inputs, or failure modes.

This applies to generators, verifiers, test oracles, evidence stores, review processes, and any other component used to support a correctness claim.

## 5. Relationship to existing requirements

These amendments strengthen, but do not replace, the existing BT-MANIFEST-MAINT-001 requirements:

- Preserve metadata and historical state.
- Define a consistent inventory contract.
- Reject ambiguous manifest entries.
- Define symlink and path-containment behavior.
- Make writes recoverable and prevent silent partial replacement.
- Separate verification from mutation.
- Preserve the distinction between internal consistency and independent custody.

The December 20 provenance finding is historical evidence. The metadata and oracle provisions are approved design/review requirements. Neither category should be represented as an implemented safeguard.

## 6. Evidence and uncertainty rules

- Preserve the historical commits, blobs, discrepancy records, and original workflow failures.
- Do not rewrite historical records to make current state appear continuously correct.
- Keep observations, interpretations, hypotheses, and unresolved causes distinct.
- A hash establishes byte correspondence under the stated comparison; it does not establish the truth of the event described or independent custody.
- Agreement between tools does not establish independence.
- Absence of a located cause is not proof that no cause exists.

## 7. Authorization boundary

This transfer records approved documentation only.

**Not authorized by this record:**
- Implementation or modification of generator/verifier code.
- Execution of proposed tests, including MM-001 through MM-022.
- Manifest regeneration or repair.
- Modification of historical evidence.
- Pull-request creation, merge, publication, or deployment.
- Claims of independent review or certification.

## 8. Transfer and review status

Disposition at preparation:

`RA | AMENDMENTS APPROVED | DOCUMENTATION TRANSFER AUTHORIZED | REVIEW ARTIFACT ONLY | INDEPENDENT EXAMINER PENDING | IMPLEMENTATION NOT AUTHORIZED | TEST EXECUTION NOT AUTHORIZED`

This amendment record is intended to be reviewed alongside the parent BT-MANIFEST-MAINT-001 package. It does not claim that the complete earlier proposed review addendum has been independently reconstructed or reproduced verbatim in this file.
