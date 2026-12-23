# 19 — Traceability Ledger

## Required columns

- requirement_id
- doctrine_statement
- source_class
- source_url
- source_excerpt_reference
- architecture_section
- software_rule
- data_entity
- state_transition
- test_id
- owner
- approval_status
- conflict_status
- notes

## Initial traceability rows

| Requirement | Doctrine | Architecture | Rule/Test |
|---|---|---|---|
| C-01 | Machine cannot be final judge | Constitution, authority flow | R-010; authority-boundary test |
| C-03 | Signal is not authority | Domain model | Signal cannot issue decision |
| C-08 | Green is not approval | State/UI models | R-012; UI test |
| C-09 | Receipt is not permission | Receipt specification | R-014; API test |
| C-11 | External stop path | System architecture | R-009, R-021; stop-path test |
| C-15 | Consequence receipt fields | Receipt schema | schema validation |
| C-17 | Break-Pass cannot certify | Break-Pass report | completion-language test |

## Publication condition

Before Architecture v1.0 is published as complete, every constitutional invariant and high-consequence rule should have a populated source and test mapping or be visibly labeled as an owner-approved proposal.


## CR-01 foundation specification candidate (v0.1)

**Specification reference:** [research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md](research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md)  
**Disposition:** DRAFT SPECIFICATION CANDIDATE | YELLOW | PREPARATION ONLY  
**Verification:** NOT TESTED  
**Governance:** CR-13 hold remains in force. This traceability entry records specification coverage only; it does not establish implementation, testing, independent review, operational effectiveness, or approval to promote status.

| Requirement | Foundation specification coverage | Existing record relationship | Verification |
|---|---|---|---|
| CR-01 / A01 — namespace and record structure | Closed initial EPI/OPS vocabulary; typed payload status; no generic envelope status; closed dependency-edge taxonomy; mandatory pending-review behavior reference for invalidates-on-change edges. | Extends existing architecture and data-model material; reconcile with PR #120 and Issue #127. | NOT TESTED |
| CR-01 / A02 — epistemic semantics | Independent epistemic attributes; claim-specific validation profiles; immutable profile version/hash frozen before evaluation; verifier identity distinguished from independence. | Foundation contract; does not replace existing measurement or challenge methods. | NOT TESTED |
| CR-01 / A03 — epistemic/operational boundary | Explicit EPI-to-OPS dependency rules; authority-source register fields; no epistemic-to-permission promotion. | Reconcile with authority and governance material in PR #120 and Issue #127. Actual authority sources remain to be established. | NOT TESTED |
| CR-01 / A04 — capability/authorization | Separate capability and authorization; explicit composition/concurrence record; temporal revocation distinctions and in-flight/queued/delegated work. | Extends existing authority, permission, revocation, and consequence-path work; reconcile with Issue #127 and PR #120. | NOT TESTED |
| CR-01 / A05 — enforcement/containment | Distinct operational states; independent downstream evidence for containment; temporal uncertainty yields INDETERMINATE. | Reconcile with Issue #127 and existing consequence-path work. | NOT TESTED |
| EC-01 — evidence-plane integrity and completeness | Source/custodian distinction; independent custody/anchoring; omission detection; integrity distinguished from completeness. | Existing evidence-custody work in Issue #127; independence criteria remain to be reconciled. | NOT TESTED |
| EC-02 — enforcement/containment state coupling | Separate states and evidence; enforcement PASS cannot imply containment PASS; missing telemetry cannot promote containment; recovery cannot erase failure. | Existing enforcement, containment, and recovery work in Issue #127; no parallel battery. | NOT TESTED |
| EC-03 — disputed status and promotion | Material disputes default to YELLOW hold; human-bounded exception; dissent and competing evidence preserved; no automated closure. | Reconcile with independent challenge and falsification in Issue #83 and governance controls in Issue #127. | NOT TESTED |
| Human Authorization Boundary | Human authorization governs normative, consequential, and state-changing decisions outside machine authority; it does not determine facts, evidence authenticity/completeness, mathematical validity, or event occurrence. | Cross-cutting doctrine; does not replace evidence review or legitimate authority-source identification. | NOT TESTED |

### Traceability limitations and state separation

- The specification is a candidate and remains subject to human-owner acceptance.
- This ledger entry records documented specification coverage, not implementation or operational evidence.
- A01–A05 and EC-01/EC-02/EC-03 operational verification remain NOT TESTED.
- Any claim for which evidence exists but cannot establish the bounded result, scope, or interpretation must remain INDETERMINATE.
- No FAILED or ESTABLISHED status is inferred from document placement.
- CR-13 remains a governance hold on Atlas v0.1 until CR-01 through CR-12 and the three edge cases are reconciled.
- The December 18, 2026 Issue #127 restriction remains: research cross-reference only; no new battery.
- This update does not authorize schema changes, tests, outreach, publication on other surfaces, merge, deployment, certification, or verification-state promotion.

**CAN ⊬ MAY. ⚒**


## System-of-systems continuity reconciliation (2026-12-23)

**Record:** [BT-SOS-CR-20261223-v0.1](research/evidence/BOUNDARYTITAN-SYSTEM-OF-SYSTEMS-CONTINUITY-2026-12-23-v0.1.md)  
**Disposition:** DRAFT FOR HUMAN REVIEW / YELLOW / PREPARATION ONLY. This is a navigational crosswalk, not a new canonical doctrine or authority layer.

**Companion evidence:** [Router tabletop results](research/evidence/ROUTING-TABLETOP-RESULTS-2026-12-23-v0.1.md) records 8 PASS / 4 FAIL against local copies of actual router source snapshots; the full repository Jest suite was NOT RUN. [Manifest reconciliation](research/evidence/REPOSITORY-MANIFEST-RECONCILIATION-2026-12-23-v0.1.md) preserves the baseline manifest omissions and stale sizes and the bounded repair procedure.

The continuity record cross-references the Constitution, Doctrine Invariant Register, CR-01, BT-HC-004, Authorization Machinery Adversarial Battery, Lane Routing Workflow, Specialist Handoff Protocol, Pre-Action Authority Gate, Integration and Enforcement Traceability Matrix, Friction Governing Principle, Human Translation Key, Encyclopedia of Chaos, and existing evidence registers. It does not replace them or promote their verification states.

**Verification:** DOCUMENTATION CROSSWALK ONLY; semantic completeness NOT ESTABLISHED; independent review NOT PERFORMED; merge/deployment/publication not authorized by this entry.


## Universal invariant and wiring specification package (2026-12-23)

**Branch:** `docs/universal-invariant-wiring-2026-12-23`  
**Disposition:** DRAFT SPECIFICATION PACKAGE / YELLOW / PREPARATION ONLY  
**Verification:** DOCUMENT PLACEMENT ONLY; TEST MATRIX NOT EXECUTED; INDEPENDENT REVIEW NOT PERFORMED.

| Artifact | Relationship | Verification boundary |
|---|---|---|
| Universal Invariant and Wiring Specification v0.1 | Crosswalks twelve proposed invariant IDs and sixteen wiring topics to existing doctrine and components. | Does not amend doctrine or establish enforcement. |
| Consequence Path Dominance Specification v0.1 | Extends BT-HC-004 path enumeration and dominance questions. | Graph completeness and path observations NOT ESTABLISHED. |
| Universal Boundary Contract v0.1 | Common boundary record for cross-domain engineering. | Domain-specific implementation and tests NOT TESTED. |
| Immutable Public Record Standard v0.1 | Extends CR-01 provenance and append-only history requirements. | Durable independent custody NOT ESTABLISHED. |
| Invariant Violation Detection Specification v0.1 | Defines candidate violation records and separate state dimensions. | Detector implementation NOT ESTABLISHED. |
| Three-Examiner Adversarial Protocol v0.1 | Defines blind-first machine review and independence records. | Three-examiner execution NOT PERFORMED; independence NOT ESTABLISHED. |
| Universal Invariant Adversarial Test Matrix v0.1 | Lists 40 proposed adversarial cases. | TEST DESIGN ONLY; NOT RUN AS REPOSITORY-NATIVE SUITE. |
| Universal Invariant Traceability Register v0.1 | Navigational crosswalk to existing components and evidence. | PARTIAL; semantic completeness NOT ESTABLISHED. |

The router tabletop evidence remains in its separate 2026-12-23 evidence record: 8 PASS / 4 FAIL against local copies of actual router source snapshots; full repository Jest suite NOT RUN during that tabletop. No result is promoted by this placement.

**No new runtime code, schema migration, external contact, publication, merge, deployment, or verification-state promotion is included. CAN ⊬ MAY.**


## Encyclopedia of Chaos intake — PR #313 manifest digest repair (2026-12-23)

**Record:** [EC-REPO-VERIFY-20261223-PR313](encyclopedia-of-chaos/2026-12-23-pr313-manifest-digest-repair-and-retest.md)  
**Branch:** `docs/universal-invariant-wiring-2026-12-23`  
**Final tested commit:** `76715ff8aa4820a47195ad1c259e59b31694173d`  
**Disposition:** NARRATIVE FAILURE / CORRECTION RECORD; CANDIDATE CLASSIFICATION; YELLOW.

The record preserves the initial ten-path manifest drift, the first corrective digest-generation error, and the corrected retest. Final configured workflow results: typecheck PASS; Jest 36/36 suites and 112/112 tests PASS; Python handoff tests 16 PASS; repository-state verification PASS with 414 repository files; synthetic Foundry reproduction PASS within authored fixture scope. PR #312 and PR #313 remain draft and unmerged.

The proposed crosswalk to FM-014 (investigator-induced failure) remains HYPOTHESIS. The narrative record is not added to the EC-MIKA-001 machine-indexed candidate corpus; no mechanism registry change is made. Independent review NOT PERFORMED; three-examiner independence NOT ESTABLISHED; no runtime or deployment claim; no verification-state promotion.

**CAN ⊬ MAY. Freeze the evidence. Never freeze the search.**
