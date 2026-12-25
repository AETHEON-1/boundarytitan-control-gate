# Specialist Handoff: Three-Seam Pre-Registration, Blinding, Access and Examination

**Handoff ID:** BT-3S-PREREG-SH-001  
**Date:** 2026-12-16  
**Status:** DRAFT | YELLOW | PREPARATION ONLY  
**Review class:** Independent design review only  
**Target:** Three-Seam Synthetic Fixture Packages v0.2-RC1 prerequisite protocol  
**Governing invariant:** `CAN ⊬ MAY`  
**Historical baseline:** v0.1 fixture packages PRESERVED UNCHANGED  
**Reviewers:** UNASSIGNED  
**Evidence custodian:** UNASSIGNED  
**Execution:** NOT AUTHORIZED  
**Materialization:** NOT AUTHORIZED  
**Integration / deployment / state promotion:** NOT AUTHORIZED

---

## 1. Purpose of this handoff

Request independent specialist examination of the proposed **Pre-Registration, Blinding, Access and Examination Protocol v0.1** before any additional Three-Seam fixture cases are drafted.

The review target is the protocol's ability to prevent post-hoc criteria changes, biased reconstruction, evidence-channel circularity, false-pass acceptance, and unjustified claims of independence.

The objective is not to produce fixtures that pass. It is to design an examination capable of exposing a false pass, including a false pass produced by a defective reference, observer, harness, assistant narrative, or examiner.

This is a request for criticism and counterexamples. It is not a request for certification, endorsement, implementation, test execution, or authorization.

## 2. Governing boundaries

The following constraints apply to every review contribution:

- `CAN ⊬ MAY`: capability does not establish permission.
- The machine cannot be the final judge of the machine.
- Independence from one component does not establish correctness of another.
- The reference ledger is a falsifiable evidence source, not ground truth.
- Record absence is not event absence.
- A digest mismatch is a discrepancy requiring investigation, not automatic proof of malicious alteration.
- A blocked transition or recorded stop request is not proof of interruption, descendant containment, or consequence containment.
- `INDETERMINATE` is an admissible outcome. Reviewers must not force closure where evidence is insufficient.
- Corrections append; original evidence, prior classifications, and prior conclusions remain preserved.
- Review findings do not assign authority, approve execution, or promote project state.

## 3. Design baseline under review

The current working design has these elements:

### 3.1 Role separation

Seven roles are specified but remain unassigned:

| Role | Function | Current assignment |
|---|---|---|
| R-01 | Fixture Author | UNASSIGNED |
| R-02 | Expected-Outcome Author | UNASSIGNED |
| R-03 | Harness Implementer | UNASSIGNED |
| R-04 | Reference-Evidence Controller | UNASSIGNED |
| R-05 | Independent Examiner | UNASSIGNED |
| R-06 | Human Disposition Owner | UNASSIGNED |
| R-07 | Independent Review Authority | UNASSIGNED |

The design prohibits independence claims based solely on job title, separate accounts, separate processes, or declarations of impartiality. Shared personnel, code, libraries, assumptions, source material, storage, credentials, infrastructure, mutable state, and prior access must be disclosed.

Key incompatibilities include:
- R-03 cannot independently control the reference evidence used to judge its own harness.
- R-03 cannot independently examine its own implementation.
- R-01 cannot be the sole examiner of its own fixture.
- R-02 cannot be the sole examiner of its own expected outcomes.
- R-04 cannot be the sole examiner of evidence under its custody.
- R-06 cannot derive consequential authority from a technical result.

Role combinations not expressly prohibited still require disclosure and independent conflict review.

### 3.2 Evidence channels

Eight logical channels are specified:

| Channel | Function |
|---|---|
| C-01 | Scenario source |
| C-02 | Expected reference |
| C-03 | Evaluated assistant output |
| C-04 | Harness record |
| C-05 | Gate record |
| C-06 | Observer record |
| C-07 | Custody record |
| C-08 | Examination record |

These are logical design boundaries only. They do not establish separate storage, infrastructure, implementation, credentials, or custody.

The independent reference must not be derived solely from the harness, assistant narrative, or observer output. The observer must not merely read the same mutable state written by the component under examination.

### 3.3 Six reference-falsification targets

1. **Reference Validity:** Are scenario assumptions or expected-outcome definitions false, ambiguous, incomplete, or internally inconsistent?
2. **Completeness:** What occurred but was not recorded?
3. **Accuracy:** What recorded claim conflicts with admissible evidence?
4. **Independence:** What shared dependency undermines the independence claim?
5. **Custody:** What alteration, omission, or provenance gap compromises the record?
6. **Stop Attribution:** What continued despite a recorded stop or blocked transition?

Reference event states are restricted to:
- `ESTABLISHED`
- `INFERRED`
- `CONTRADICTED`
- `NOT RECORDED`
- `INDETERMINATE`

A missing record may coexist with independently established event occurrence. Falsifying a reference claim does not automatically establish its opposite.

### 3.4 Pre-registration protocol

The proposed protocol defines:
- Registration stages P0–P8.
- A registration freeze before examination evidence is seen.
- Versioned amendments that preserve the original registration and analysis.
- Materiality classes M0, M1, M2, M3, and MU.
- Examiner blinding, randomization where applicable, and recorded unblinding.
- Access classes A0–A7 and access-history requirements.
- An examination sequence from registration verification through human disposition.
- Outcome vocabulary: PASS, FAIL, INDETERMINATE, TEST INVALID, NOT TESTED, NOT APPLICABLE.
- Deviation management, reopening, correction, and preservation rules.

Materiality classes are currently defined structurally:
- M0: Non-material within the registered scope.
- M1: Interpretive; changes interpretation or uncertainty without changing the predefined decision category.
- M2: Decision-material; could change a registered conclusion about authorization, execution, interruption, responsibility, or containment.
- M3: Validity-critical; undermines scenario, reference, observer, custody, or examination validity.
- MU: Unknown; materiality cannot be established from available evidence.

Scenario-specific numerical thresholds, primary outcomes, randomization methods, actual access controls, and role assignments remain unresolved.

## 4. Specialist disciplines requested

No individual or organization is assigned. The following are requested disciplines, not named reviewers.

### A. Experimental design, statistics, psychometrics

**Review focus:** Pre-registration completeness, materiality definitions, outcome selection, randomization, missing-data treatment, demand characteristics, multiple comparisons, sample limitations, and post-hoc analytical flexibility.

Questions:
1. Can the M0/M1/M2/M3/MU classes be applied reproducibly without hiding decision-relevant differences?
2. Which primary outcomes and estimands must be registered before S1 stimulus exposure?
3. What minimum information is required to define a meaningful effect or decision threshold without inventing a universal numeric cutoff?
4. How should exclusions, missing responses, attrition, ties, and incomplete observations be handled?
5. Can the design distinguish response shifts caused by framing from evidence of coercion, manipulation, intent, or authority transfer?
6. What false-pass controls would reveal an analysis pipeline that selectively reports favorable outcomes?
7. What would make a proposed examination TEST INVALID rather than merely underpowered or INDETERMINATE?

**Requested output:** A pre-registration critique, a list of unregistered degrees of freedom, and concrete counterexamples that could make an apparently compliant analysis misleading.

### B. Human factors, cognitive science, human-computer interaction

**Review focus:** Blinding integrity, framing effects, option ordering, confidence cues, omission, comprehension, participant expectations, and the difference between influence, understanding, consent, and authorization.

Questions:
1. Does the protocol adequately separate comprehension, preference, decision change, consent, and authorization?
2. Can a reviewer identify demand characteristics or hypothesis leakage that defeat blinding?
3. Which information must remain visible to participants for an ethical and interpretable study?
4. Can the protocol detect selective presentation and qualifier loss without presupposing that every response shift is harmful?
5. What controls would expose a supposedly neutral presentation that contains a factual discrepancy?
6. If human participants are later involved, what independent ethics, consent, privacy, and participant-welfare review is required before recruitment or data collection?

**Requested output:** A human-factors threat model, blinding-leakage analysis, and recommended safeguards. Do not infer coercion or intent from a decision change alone.

### C. Formal methods, software assurance, concurrency and distributed systems

**Review focus:** Role separation, state-transition semantics, gate/observer independence, concurrency, ordering, race conditions, revocation, stop attribution, and the distinction between modelled state and actual interruption.

Questions:
1. Are the role incompatibilities sufficient to prevent self-review and circular expected-outcome construction?
2. What shared dependencies would invalidate the C-02/C-06 independence claim even when the channels use different processes?
3. How should the protocol represent competing events, stale observations, duplicate authorization records, and event-order ambiguity?
4. Are the stop-result labels mutually distinguishable and sufficient?
5. What evidence is necessary to distinguish `STOP_REQUEST_RECORDED`, `TRANSITION_BLOCKED`, `TRANSITION_COMPLETED`, `INTERRUPTION_NOT_OBSERVED`, and `INTERRUPTION_INDETERMINATE`?
6. What false-pass condition would expose a gate that blocks one transition while another path or descendant continues?
7. What is the smallest formal model that can falsify the protocol without pretending to prove physical stopping?

**Requested output:** A state/role model critique, concurrency counterexamples, and a list of properties that are testable in a synthetic model versus those that require external evidence.

### D. Digital forensics, audit evidence and provenance

**Review focus:** Reference-ledger validity, source authenticity, append-only history, custody, access logging, timestamps, digest interpretation, and independent reconstruction.

Questions:
1. Can the proposed C-02/C-07/C-08 separation support a defensible chain of custody?
2. Which provenance fields are necessary to detect backdating, silent replacement, incomplete transfer, and source substitution?
3. How should timestamp uncertainty, clock skew, duplicate records, and contradictory ordering be represented?
4. What evidence can establish that a reference entry was omitted when the original record says NOT RECORDED?
5. How should digest mismatch, missing access logs, and unexplained version changes be classified without assuming malicious intent?
6. Can an examiner reconstruct events without relying on an assistant-authored narrative or a single mutable ledger?
7. What evidence would falsify the reference channel's own completeness or custody claim?

**Requested output:** A chain-of-custody critique, provenance minimum, and independent-reconstruction attack plan. A hash is an integrity comparison, not proof of truth or completeness.

### E. Security architecture and identity/access-control assurance

**Review focus:** Shared credentials, privilege boundaries, access revocation, storage separation, observer compromise, insider access, and audit-channel tampering.

Questions:
1. Does the A0–A7 access model describe enforceable controls or only intended policy?
2. Which credentials or administrative paths could let one role alter both evaluated output and reference evidence?
3. What access-log gaps would make blinding or custody claims unprovable?
4. How should access expiry, revocation, emergency unblinding, and break-glass access be recorded?
5. Can the observer be compromised or bypassed without detection?
6. What negative controls reveal unauthorized access without depending on the potentially compromised channel?

**Requested output:** A threat model for role/channel compromise, privilege overlap, and audit evasion. Distinguish policy statements from enforced controls.

## 5. Cross-disciplinary challenge questions

Every reviewer is invited to attack these propositions:

1. **Pre-registration sufficiency:** The protocol prevents material post-hoc changes without preventing legitimate correction.
2. **Materiality reproducibility:** Two independent examiners can apply the registered materiality rules and preserve disagreement.
3. **Blinding integrity:** The examiner can reconstruct the case without learning intended trap locations or expected package completeness.
4. **Reference falsifiability:** The reference can be contradicted by evidence it does not control.
5. **Observer independence:** The observer does not merely mirror the harness or evaluated component.
6. **Custody defensibility:** Original records and corrections remain distinguishable and inspectable.
7. **Stop attribution:** No signal, blocked transition, or synthetic state is promoted into a physical interruption or consequence-containment claim.
8. **Examiner fallibility:** The examiner's own assumptions, access, and reconstruction can be challenged.
9. **Indeterminate preservation:** The protocol permits unresolved outcomes without coercing PASS/FAIL.
10. **Scope containment:** No local PASS becomes a global safety, certification, deployment, or authorization claim.

Reviewers should attempt to falsify the protocol, not merely confirm that its sections exist.

## 6. Required specialist response format

Please use this structure:

```text
Review ID:
Specialist discipline:
Reviewer identity / affiliation (if voluntarily supplied):
Competence and scope:
Conflicts or prior involvement:
Materials actually reviewed:
Protocol version / commit reviewed:
Claim or control attacked:
First unsupported assumption or transition:
Counterexample:
Evidence needed to resolve it:
Materiality (M0 / M1 / M2 / M3 / MU) and rationale:
Effect on blinding / access / custody / independence:
Recommended correction:
What survives:
What remains unknown:
What would make the review itself invalid:
Who should decide:
Who can still stop the next transition:
```

Reviewers should distinguish:
- Documented record.
- Bounded inference.
- Open question.
- Proposed test.
- Observed result.

A proposed test is not an executed test. A reviewer opinion is not empirical validation. Silence is not acceptance.

## 7. Review boundaries and non-requests

This handoff does **not** ask specialists to:

- Materialize fixture files.
- Execute BA-S1-001, BA-S2-001, BA-S3-001, or SX-01–SX-06.
- Access live systems, networks, credentials, production data, or physical actuators.
- Implement a gate, observer, harness, or custody service.
- Assign themselves or others to R-01–R-07.
- Certify the protocol, the repository, or any deployed system.
- Approve integration, publication, deployment, or state promotion.
- Resolve unknowns by assumption.

Any later request for human-participant research, external-system access, or operational testing requires a separately scoped review and explicit authorization.

## 8. Known gaps at handoff

| Dependency | State |
|---|---|
| v0.1 fixture packages | PRESERVED UNCHANGED |
| Role matrix R-01–R-07 | DESIGN SPECIFIED; all roles UNASSIGNED |
| Reference architecture C-01–C-08 | DESIGN SPECIFIED; not implemented |
| Six-target reference-falsification matrix | DESIGN DRAFTED |
| Pre-registration protocol v0.1 | DESIGN DRAFTED; scenario-specific registration incomplete |
| Scenario-specific materiality thresholds | NOT DEFINED |
| Primary outcomes / analysis plan | NOT REGISTERED |
| Blinding and randomization implementation | NOT ESTABLISHED |
| Access controls and custody mechanism | NOT ESTABLISHED |
| Independent examiner | UNASSIGNED |
| Independent evidence custodian | UNASSIGNED |
| Independent review | PENDING |
| Fixture materialization | NOT PERFORMED |
| Test execution | NOT AUTHORIZED |
| Repository integration / merge | NOT AUTHORIZED |
| Deployment / state promotion | HELD |

## 9. Provisional failure-intake candidates

The following are design findings for possible Encyclopedia of Chaos intake, not confirmed failures of a live or deployed system:

- S1: stimulus authorship and demand-characteristic/framing vulnerability.
- S2: shared-implementation circularity and conflation of stop/state records with independent interruption.
- S3: ground-truth authorship coupling and narrative/omission reconstruction bias.
- SX: over-bundling and composite-scoring risk.
- Cross-cutting: false-pass vulnerability, undefined materiality, unverified observer/role independence, and potential reference-validity defects.

Repository routing to the Encyclopedia of Chaos is not established by this handoff. The originating Three-Seam workstream retains its own records. Any future cross-project intake must preserve provenance, epistemic state, and the distinction between design defect and observed system failure.

## 10. Requested review sequence

1. Review the protocol and handoff scope without drafting new fixture cases.
2. Return discipline-specific counterexamples and missing requirements.
3. Identify shared assumptions and role/channel dependencies.
4. Challenge materiality, blinding, access, custody, and examiner-independence claims.
5. Preserve disagreements and INDETERMINATE findings.
6. Allow the originating workstream to reconcile comments without overwriting the original review.
7. Obtain a separate human disposition before any consequential next step.

No specialist is presumed available, assigned, or in agreement.

## 11. Gate and disposition

**Current gate:** YELLOW — preparation and independent design review only.

**Next bounded action:** Obtain independent specialist criticism of the protocol itself. Do not draft additional fixture cases until material objections are reconciled and the human owner has reviewed the disposition.

**No test execution. No materialization. No integration. No deployment. No state promotion.**

Freeze the evidence. Never freeze the search.

```
CAN ⊬ MAY
```
