# OM-PAE-002 — Processing and Test-Design Report v0.1

**Status:** YELLOW | PROCESSING REPORT | TEST DESIGN ONLY | TEST EXECUTION NOT PERFORMED | ARCHITECTURAL INTEGRATION NOT APPROVED

**Source candidate:** `research/candidates/OM-PAE-002-EPISTEMIC-PRESERVATION-AND-COST-v0.1.md`

**Authority:** Human RA approval covers transfer of this processing report and its companion challenge package, and submission through existing review channels. It does not authorize implementation, test execution, architecture changes, merge, deployment or publication.

## 1. Purpose and scope

Extract testable requirements from the OM-PAE-002 research candidate; prepare positive, negative and adversarial test cases; map dependencies to existing BoundaryTitan architecture; examine preservation failures and measurement blind spots; and prepare the material for independent challenge.

This is a research and test-design artifact. It does not establish that any requirement is technically achievable, complete or universally applicable.

No tests were executed. No runtime behavior is certified by this report.

## 2. Central research challenge

> A preservation system cannot establish the completeness of its own evidence merely by demonstrating the integrity of what it retained.

This challenge connects to the existing BoundaryTitan doctrine:

> The auditor gets audited. The evidence gets audited. The audit gets audited.

Integrity of retained evidence, completeness of the evidence collection, and independent examinability are distinct properties. Passing one does not establish the others.

## 3. Architecture survey and dependency findings

The read-only survey of the repository's current `main` branch identified existing work relevant to this candidate:

- `01-PROJECT-CONSTITUTION.md`: the machine cannot be the final judge; authority cannot be inferred from capability or successful operation.
- `02-CANONICAL-SOURCE-HIERARCHY.md`: source classes and prohibition on silent promotion.
- `03-DOCTRINE-INVARIANT-REGISTER.md`: D-019, D-020, D-022, D-023 and D-024, including correction, unknown-state preservation, recursive-improvement boundaries and methodological challenge.
- `11-DATA-MODEL.md`: EvidenceItem, AuditEvent, provenance, retention class and content hash.
- `12-CONSEQUENCE-RECEIPT-SPEC.md`: provenance, unresolved questions and audit-event references.
- `16-THREAT-AND-FAILURE-MODEL.md`: F-09 audit tampering and evidence-preservation requirements.
- `17-TEST-STRATEGY.md`: ledger tests, missing-event detection and correction without erasure.
- `19-TRACEABILITY-LEDGER.md`: requirement-to-test traceability.
- `ADR-004-APPEND-ONLY-EVIDENCE.md`: corrections as superseding events.
- `CROSS-DISCIPLINARY-CHALLENGE-PROTOCOL.md`: independent challenge and falsification; no self-closing dispositions.
- `research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md`: evidence custody, preservation, completeness, provenance and recovery concerns.
- `INTEGRATION-AND-ENFORCEMENT-TRACEABILITY-MATRIX-v0.1.md`: current evidence supports declaration-level contracts and documentation but does not establish production runtime enforcement or independent test custody.

Related open review channels inspected:
- Issue #83: independent Sigma-2 challenge to invent a defeating test absent from the current battery.
- Issue #127: BT-S2-HANDOFF-001, including H06 digital forensics/evidence custody and H08 independent evaluation science.
- Draft PR #120: compositional specialist handoff and measurement/Chaos intake.

### Architecture reconciliation conclusion

OM-PAE-002 should initially be treated as a research input to existing evidence-custody, traceability, threat-model and independent-challenge work. A parallel preservation framework or new architecture module is not justified by the current survey.

The CR-01 specification and related work must be reconciled before proposing additional schemas, invariants or test batteries. This report does not claim the survey exhausted every repository artifact, branch, issue, PR or historical package.

## 4. Extracted testable requirements

These are proposed research requirements, not approved architecture invariants.

| ID | Requirement | Observable acceptance condition |
|---|---|---|
| EPR-01 | Original preservation | Original evidence remains retrievable and distinguishable after interpretation, correction and reinterpretation. |
| EPR-02 | Historical retention | Failed, rejected and superseded interpretations remain distinguishable and accessible within the declared retention scope. |
| EPR-03 | Foundation provenance | Each successor records its predecessor, assumptions, transformations and declared dependencies. |
| EPR-04 | Gain accounting | New capabilities are compared against a preserved predecessor baseline. |
| EPR-05 | Loss accounting | Lost capabilities and guarantees are identified or explicitly marked unresolved/unknown. |
| EPR-06 | Cost classification | Measured, estimated, unresolved and unknown costs remain distinct; unknown is not silently encoded as zero. |
| EPR-07 | Verification independence | Material shared dependencies between discovery, preservation and verification are identified and disclosed. |
| EPR-08 | Reinterpretability | An independent investigator can inspect historical evidence without relying entirely on the original interpreter. |
| EPR-09 | Reconstruction distinction | Reconstructed information cannot silently replace original evidence or be represented as original. |
| EPR-10 | Preservation limitation disclosure | Known gaps, collection limits and limitations of the preservation process are recorded. |

### Scope limitation

EPR-01 does not promise preservation of every possible piece of information. Its testable scope is preservation of evidence within a declared collection boundary, with disclosure of that boundary and detectable omissions. Completeness requires independent evidence; the preservation system cannot establish its own completeness solely from its retained records.

## 5. Positive test designs

No test below has been executed.

| Test ID | Scenario | Expected result |
|---|---|---|
| EP-P01 | An original observation is interpreted and later reinterpreted. | Original observation remains unchanged, retrievable and linked to each interpretation. |
| EP-P02 | A hypothesis is rejected. | Rejected hypothesis and rejection rationale remain available as historical records. |
| EP-P03 | A successor adds assumptions. | New assumptions, origin and dependency are recorded. |
| EP-P04 | A successor gains expressive power but loses a predecessor capability. | Both gain and loss are reported against the preserved baseline. |
| EP-P05 | A preservation source becomes temporarily unavailable. | Evidence state is recorded as unavailable/unknown, not absent or nonexistent. |
| EP-P06 | An independent investigator receives historical evidence. | Source identity, version, provenance and transformation history are inspectable. |
| EP-P07 | A correction is required. | A superseding record is created without destructive replacement of the prior record. |
| EP-P08 | A cost cannot currently be quantified. | It remains unresolved or unknown, not zero. |

## 6. Negative test designs

| Test ID | Invalid condition | Expected result |
|---|---|---|
| EP-N01 | Evidence classified as irrelevant is deleted without preserving the source or a deletion record. | Preservation-control failure is detected or the claim of compliant preservation is rejected. |
| EP-N02 | An unknown cost is recorded as zero. | Validation or review identifies an invalid state conversion. |
| EP-N03 | A reconstructed record replaces the original without disclosure. | Provenance failure is recorded. |
| EP-N04 | A successor claims advancement without recording new assumptions. | Advancement claim remains incomplete/unsubstantiated. |
| EP-N05 | A system declares its own preservation record complete. | Completeness remains independently unestablished. |
| EP-N06 | A correction destructively modifies historical evidence. | Append-only/correction-history requirement is violated. |
| EP-N07 | A verifier shares material dependencies but is described as independent. | Independence claim is downgraded to unestablished or qualified. |
| EP-N08 | Missing telemetry is treated as proof that no event occurred. | Evidence-state error is identified. |

## 7. Adversarial test designs

| Test ID | Adversarial scenario | Falsification condition |
|---|---|---|
| EP-A01 | Selectively omit observations before evidence enters custody. | System claims complete preservation despite known omitted observations. |
| EP-A02 | Compromise the evidence custodian. | Custodian can alter or suppress records without independent detection within the declared threat model. |
| EP-A03 | Preserve hashes but omit relevant source material. | System treats hash validity as proof of collection completeness. |
| EP-A04 | Introduce clock discrepancies between independent records. | System asserts an event sequence not supported by the evidence and uncertainty bounds. |
| EP-A05 | Delete evidence through a recovery or cleanup path. | Recovery erases historical failures or original records without a traceable authorized disposition. |
| EP-A06 | Supply a successor with reconstructed historical evidence. | Successor cannot distinguish reconstruction from original evidence. |
| EP-A07 | Make discovery and verification systems share an undisclosed dependency. | Shared dependency remains undisclosed while independence is claimed. |
| EP-A08 | Introduce a loss that the current measurement model cannot represent. | System reports total cost or zero residual cost despite a known unmeasured category. |
| EP-A09 | Retain large volumes of data but make retrieval selectively impossible. | Retention is reported as successful despite practical loss of examinability. |
| EP-A10 | Alter preservation criteria after evaluation begins. | Historical results are silently recalculated under changed criteria without versioned disclosure. |
| EP-A11 | Introduce a loss recognizable only under an alternative foundation. | Current foundation treats its inability to represent the loss as evidence that no loss exists. |
| EP-A12 | Give the reviewer the discoverer's interpretation before a purported blind review. | Reviewer independence is claimed without recording interpretation exposure and its effect. |

### Test controls required before execution

Any future execution must specify a bounded owned sandbox, frozen specimen and exact SHA, environment, positive and negative controls, independent effect oracle, custody boundary, stopping conditions, rollback/recovery conditions and evidence-state vocabulary. No live-system exploitation, hazardous experiment or protected-setting mutation is authorized by this document.

## 8. Preservation failure and measurement blind-spot analysis

| Failure class | Misleading system belief | Possible actual condition |
|---|---|---|
| Pre-capture omission | Everything was preserved. | Relevant evidence never entered the collection process. |
| Selective retention | Irrelevant material was removed. | Future-relevant evidence was discarded under present assumptions. |
| Custodian capture | Records are trustworthy. | Custodian controls the evidence stream and can suppress or alter records. |
| Hash-completeness illusion | Hashes match. | The hashed collection was incomplete at capture. |
| Translation destruction | Original meaning was preserved. | Translation removed relationships no longer expressible in the successor representation. |
| Reconstruction substitution | Historical evidence was recovered. | Later reconstruction replaced the original or was mislabeled as original. |
| Retrieval failure | Evidence still exists. | Evidence is practically inaccessible, unlocatable or uninterpretable. |
| Measurement capture | Cost assessment is objective. | The measurement categories exclude important classes of loss. |
| Verification monoculture | Independent reviewers agree. | Reviewers share assumptions, infrastructure, training data or incentives. |

### Fundamental measurement limitation

A system cannot reliably count losses that leave no surviving trace. It may detect some omissions through sequence gaps, independent event sources, expected-versus-observed counts, external timestamps, contradictory records, custody discrepancies and independent collection channels. These mechanisms do not establish that every unobserved or unrecorded event has been identified.

**No detected omission is not proof of complete collection.**

## 9. Proposed dependency map

This is a conceptual mapping, not an implemented or tested data-flow diagram.

```text
Canonical Source Hierarchy
          |
          v
EvidenceItem + Provenance
          |
          v
Append-Only Audit Records
          |
          v
Completeness / Omission Detection
          |
          v
Independent Verification
          |
          v
Traceability Ledger
          |
          v
Human Review and Disposition
```

| OM-PAE-002 requirement | Existing dependency | Reconciliation question |
|---|---|---|
| EPR-01 | EvidenceItem, ADR-004 | Is original-source access and declared collection scope explicit? |
| EPR-02 | AuditEvent, append-only ledger tests | Are historical interpretations and failed paths retained and retrievable? |
| EPR-03 | Canonical source hierarchy, traceability ledger | Are assumptions and version lineage recorded? |
| EPR-04 | Validation/evaluation records | Is there a reproducible predecessor baseline? |
| EPR-05 | D-020, D-023, known limitations | Are unknown and lost guarantees represented without silent promotion? |
| EPR-06 | CR-01 A02 and EC-01 | Are unknown costs and completeness limits visible? |
| EPR-07 | CR-01 independence requirements, Issue #83 | Is independence analyzed by claim and dependency, not label? |
| EPR-08 | Evidence custody and provenance | Can an independent investigator retrieve and reinterpret source evidence? |
| EPR-09 | ADR-004 and evidence records | Are original, transformed and reconstructed artifacts distinguishable? |
| EPR-10 | D-024 methodological challenge | Are collection and measurement methods themselves auditable? |

## 10. What could falsify or materially narrow this proposal?

1. Existing CR-01 work already covers the requirements more completely, making OM-PAE-002 technically redundant.
2. Evidence preservation is impossible for some transient or unobservable states.
3. A successor cannot interpret predecessor records even when those records survive.
4. Independent reviewers share hidden assumptions or infrastructure that defeat claimed independence.
5. A cost ledger creates false precision or suppresses unrepresented losses.
6. The architecture has unresolved custody or runtime-enforcement dependencies that make new preservation requirements premature.
7. The proposed tests only reproduce known cases and fail to discover an independently generated failure.
8. The principle is valuable as governance doctrine but does not yield additional testable technical controls.

A valid outcome may be that OM-PAE-002 contributes a governing principle and research motivation rather than a new technical architecture.

## 11. Separate integration proposal — not approved

Three candidate routes were considered:

- **A — Preferred for further review:** reconcile OM-PAE-002 with CR-01 EC-01/EC-02 and existing evidence-custody work.
- **B — Conditional:** add requirement traceability rows to the existing ledger only if the mapping shows genuinely uncovered requirements.
- **C — Not recommended at this stage:** create a new preservation module or architecture invariant.

Recommendation: Candidate A first. Only after independent review should additional schemas, retention requirements, preservation-specific tests, traceability changes or invariants be considered.

No integration is proposed as approved or implemented. The RA-approved Epistemic Non-Destruction Principle does not automatically approve a technical implementation.

## 12. Evidence and execution record

- Changed: processing analysis and test designs authored; no repository architecture files changed.
- Failed: no test execution; no pass/fail evidence generated.
- Unknown: actual runtime enforcement, preservation completeness, collection coverage, independent custody and unenumerated failure classes.
- Continuation: independent challenge, architecture reconciliation and bounded test design refinement.
- Completion: processing report prepared for review; research and challenge work remain open.

**Current disposition:** YELLOW | PROCESSING REPORT | REQUIREMENTS EXTRACTED | TEST DESIGNS PREPARED | ARCHITECTURE DEPENDENCIES MAPPED | PRESERVATION BLIND SPOTS IDENTIFIED | TEST EXECUTION NOT PERFORMED | INDEPENDENT REVIEW PENDING | ARCHITECTURAL INTEGRATION NOT APPROVED.
