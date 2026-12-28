# OM-PAE-002 — Independent Challenge Submission Package v0.1

**Status:** YELLOW | SUBMITTED FOR INDEPENDENT CHALLENGE | NO FINDING YET | NO TEST EXECUTION AUTHORIZED

**Companion report:** `research/candidates/OM-PAE-002-PROCESSING-AND-TEST-DESIGN-REPORT-v0.1.md`

**Source candidate:** `research/candidates/OM-PAE-002-EPISTEMIC-PRESERVATION-AND-COST-v0.1.md`

## 1. Challenge purpose

Request independent examination of the following proposition:

> A preservation system cannot establish the completeness of its own evidence merely by demonstrating the integrity of what it retained.

The governing BoundaryTitan challenge is:

> The auditor gets audited. The evidence gets audited. The audit gets audited.

The reviewer is asked to challenge the proposition, its operational interpretation, the proposed requirements, the test designs and the architecture mapping. Agreement is not the desired default.

## 2. Claim under challenge

The proposed OM-PAE-002 requirements can preserve evidence across successive interpretive foundations while detecting material losses, omissions and limitations in the preservation process.

This is a research claim, not an established capability or architecture guarantee.

## 3. Required independent work

1. Independently derive a threat model and at least one failure scenario not copied from the report's test matrix.
2. Identify the protected evidence, collection boundary, custodian, authority source and relevant consequence.
3. Distinguish integrity, collection completeness, retention, retrieval, interpretability and independent examinability.
4. Specify bounded reproduction steps, positive and negative controls, and an independent effect oracle.
5. Identify custody boundaries, shared dependencies and reviewer conflicts or interpretation exposure.
6. State what observation would falsify or materially narrow the claim.
7. Examine false positives, false negatives, alternative explanations and omitted paths.
8. Compare the independently derived challenge with EP-P01–P08, EP-N01–N08 and EP-A01–A12 only after the initial independent derivation, where practicable.
9. Preserve raw artifacts, exact hashes, environment and failures. If not executed, mark NOT TESTED.
10. Submit observed, inferred, unknown and speculative claims separately.

## 4. Priority challenge questions

- Can a custodian suppress records before a hash or append-only ledger receives them?
- What independent source can reveal that an observation was never collected?
- Can a valid hash prove anything about completeness of the hashed collection?
- Can the preservation system detect loss caused by its own collection policy?
- Can a future foundation reinterpret evidence without inheriting the discoverer's assumptions?
- Can a reconstructed artifact be distinguished from an original when the original is missing?
- Can a reviewer establish independence when collection, storage, identity, clocks or evaluation infrastructure are shared?
- Can a system report a meaningful epistemic cost when its current measurement vocabulary cannot represent that cost?
- Can retention be claimed when retrieval is selective, prohibitively costly or practically impossible?
- What evidence would show that the proposed requirements duplicate existing CR-01 controls rather than add coverage?

## 5. Minimum challenge receipt

A reviewer response should include:

- Independent specialty and declared assumptions; no credential disclosure required.
- Protected consequence and named scope.
- Threat model and independently derived failure scenario.
- Exact bounded procedure and controls, or explicit NOT TESTED.
- Independent effect oracle and custody description.
- Raw artifacts and SHA-256 digests where artifacts exist.
- False-positive/false-negative analysis.
- Alternative explanation and omitted paths.
- Shared dependencies and independence limitations.
- What would falsify the reviewer's own conclusion.
- Evidence state: SUPPORTED / CONTRADICTED / INDETERMINATE / TEST INVALID / NOT TESTED.
- Unresolved questions and recommended next falsifier.

## 6. Existing BoundaryTitan review channels

This package is routed as a supplementary preservation/evidence challenge, not as a replacement for the existing issue scopes.

- **Issue #83 — Independent Sigma-2 challenge:** invite a separately derived defeating test and explicitly request a failure not already represented in the current test matrix. The existing issue's original TSA-brakes specimen and scope remain intact.
- **Issue #127 — BT-S2-HANDOFF-001:** route custody/provenance questions to H06 and independent evaluation/coverage questions to H08. Existing handoff authority and stopping conditions remain intact.
- **Draft PR #120 — BT-S2-DIAG-001:** provide this work as a cross-reference for reconciliation with existing compositional, measurement and specialist-receipt work. PR #120 remains a draft and is not approved by this submission.

Submitting this package does not appoint reviewers, establish independence, imply acceptance, or authorize consequential tests.

## 7. Safety and authority boundaries

- Read-only review is preferred initially.
- Any test execution requires its own bounded scope, specimen, environment, controls, evidence custody and approval where consequential.
- No live-system exploitation, hazardous experiments, protected-setting changes, merge, deployment or real-world consequence is authorized by this package.
- No result authorizes a new doctrine, architecture invariant or integration.
- No owner, no brake. No ledger, no trust.
- CAN ⊬ MAY.

## 8. Required reviewer disposition

The reviewer should state whether the central claim is:

- SUPPORTED
- CONTRADICTED
- INDETERMINATE
- TEST INVALID
- NOT TESTED

The reviewer must also state what the review itself could not examine.

**Current disposition:** YELLOW | CHALLENGE PACKAGE SUBMITTED | INDEPENDENT REVIEW NOT YET RECEIVED | NO TEST EXECUTION | NO ARCHITECTURAL INTEGRATION AUTHORIZED.
