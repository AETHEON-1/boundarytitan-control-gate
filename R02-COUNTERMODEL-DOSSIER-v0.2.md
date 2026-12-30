# R02 Countermodel Dossier v0.2
## Correction-only revision record

**Version:** 0.2  
**Baseline:** R02 Countermodel Dossier v0.1, preserved as the historical source record in the originating conversation  
**Revision type:** Correction-only  
**Status:** YELLOW / PREPARATION ONLY  
**Independent review:** PENDING  
**Human disposition:** RESERVED  
**Formal verification:** NOT CLAIMED  
**Catalog expansion:** NONE  
**Repository placement:** Isolated review branch; merge not authorized

## 1. Purpose and preservation

This document records the v0.2 corrections to the twelve existing R02 countermodel entries FM-01 through FM-12. It does not add, remove, renumber or expand propositions.

Version 0.1 remains the historical baseline and must not be overwritten. This file is a correction record, not a claim that the v0.1 wording never existed. The originating v0.1 text was supplied in the conversation that authorized this revision. Its historical record must remain available alongside this version.

The four governing questions remain distinct:

1. Logical validity: does the conclusion follow from the premises?
2. Model completeness: does the model include relevant interfaces and interactions?
3. Empirical adequacy: does observed behavior match the model?
4. Authority legitimacy: was the consequence legitimately authorized?

No result in one category automatically establishes a result in another.

## 2. Global interpretation rules

### 2.1 Normative, implementation, empirical and authority claims

Each record must distinguish:
- **Normative requirement:** what governing doctrine or specification requires.
- **Implementation claim:** whether a particular system enforces that requirement.
- **Empirical observation:** what a test, trace or external observation demonstrates.
- **Authority determination:** who is legitimately entitled to authorize or accept the consequence.

An implementation failure does not invalidate a normative requirement merely because the implementation failed to satisfy it.

### 2.2 Evidence classifications

Use:
- DOCUMENTED: supported by an identified source or recorded artifact.
- INFERRED: derived from documented information but not directly established.
- TESTED: an identified test was actually executed, with scope recorded.
- NOT TESTED: execution has not been established.
- UNKNOWN: available evidence cannot establish the answer.
- CONTRADICTED: identified evidence conflicts with the stated claim or implementation behavior.
- INDEPENDENTLY REVIEWED: only when reviewer independence, conflicts, method, inputs and results are documented.

Authored test volume does not automatically establish independent verification.

### 2.3 Mandatory six-point composition examination

Every entry retains:
1. Aggregate consequence.
2. Concurrency and interleaving.
3. Shared state and cached authority.
4. Retries, delegation and recovery.
5. Independent stopping.
6. Consequence ownership.

An unanswered dimension remains UNKNOWN or NOT TESTED. It must not silently become SAFE, PASS or VERIFIED.

### 2.4 Composition boundary

Authorization composition remains:

`MAY(A) ∧ MAY(B) ⊬ MAY(A ∘ B)`

This does not prohibit every composition. It means individual permissions do not, by themselves, establish permission for the composition.

Safety is a separate question:

`SAFE(A) ∧ SAFE(B) ⊬ SAFE(A ∘ B)`

This is a separate analytical proposition, not a new FM entry or a claim of formal proof. A composition may be authorized but unsafe; it may also satisfy a particular safety model but lack legitimate authorization.

## 3. Entry-specific corrections

### FM-01 — Capability Does Not Confer Authority

**Proposition retained.** Possessing a valid technical capability or tool interface does not, by itself, establish legitimate permission or authority to produce an external consequence.

**Correction to hidden assumptions:** The existence of an authorization boundary is an assumption requiring examination, not an established property of every system. Do not assume an external policy gate exists or is effective merely because the architecture describes one. A technical capability may be accompanied by an explicitly authorized grant; the grant and its scope must be examined separately.

**Corrected falsification condition:** A counterexample would require a governing authority model in which technical capability alone, without a separate authorization grant or other legitimately established authorization basis, is explicitly sufficient to authorize the consequence. Execution because a capability exists does not establish legitimacy.

**Corrected reversal condition:** A change in governing doctrine redefining capability and authority would alter the governing kernel and require explicit human disposition. Evidence that a particular system prevents unauthorized invocation establishes an implementation property, not reversal of the general logical distinction.

**Evidence:** DOCUMENTED as doctrine and countermodel; live enforcement NOT TESTED.

### FM-02 — Routing Does Not Transfer Ownership

**Proposition, premises, countermodel and six-point composition examination retained.**

**Clarification:** A governing specification may explicitly assign ownership or decision authority at a routing transition. That assignment must be distinguishable from the mere fact that a message, task or artifact was forwarded. Routing metadata alone does not establish legitimate transfer.

**Evidence:** DOCUMENTED as countermodel; runtime routing trace NOT TESTED.

### FM-03 — Validation Cannot Approve Consequence

**Proposition retained.** A passing validation result does not, by itself, establish legitimate authority to produce an irreversible external consequence.

**Correction to reversal conditions:** Establish two separate properties:
1. Validation output is technically decoupled from execution triggers.
2. A distinct, legitimate authorization boundary governs the consequential operation.

Evidence of decoupling alone does not establish that the authorization boundary is legitimate or effective.

**Corrected falsification condition:** A governing authority specification would have to establish that the validator's PASS output is itself a legitimate authorization decision, with explicitly defined scope, ownership and consequence limits. A technical connection between PASS and execution is insufficient to establish legitimacy.

**Evidence:** DOCUMENTED as countermodel; end-to-end authorization and execution separation NOT TESTED.

### FM-04 — Green Is Not Approval

**Proposition and countermodel retained.**

**Clarification:** Status semantics must be evaluated at each consuming interface. A token's meaning in one system cannot be presumed to persist across downstream consumers, adapters, caches or automation.

**Evidence:** DOCUMENTED as countermodel; consumer state mapping NOT TESTED.

### FM-05 — Receipt Is Not Permission

**Proposition and countermodel retained.**

**Clarification:** A receipt may be an input to a separately authorized recovery or reconciliation process. That does not make the receipt itself a reusable execution credential. Receipt identity, scope, replay protection, expiration and authorization remain separate properties.

**Evidence:** DOCUMENTED as countermodel; replay and authorization boundary NOT TESTED.

### FM-06 — Revocation Must Persist

**Normative proposition retained.** Once permission or authority is revoked, revocation must prevent subsequent execution under the revoked grant across relevant queues, caches and pending transitions.

**Critical correction:** The v0.1 falsification wording was directionally ambiguous. Execution after revocation is evidence of an implementation failure, not falsification of the normative requirement.

Distinguish:
- **Normative claim:** revoked permission must not authorize subsequent execution.
- **Implementation claim:** a particular system enforces revocation across relevant execution paths.
- **Empirical counterexample:** an action executes after revocation becomes effective and before any separately authorized exception applies.

**Corrected falsification condition:** A counterexample to the normative requirement would require a governing authority model explicitly permitting execution under a revoked grant. That would change the governing rule; it would not show that the existing requirement was satisfied. An observed post-revocation execution is evidence against the implementation claim.

**Corrected reversal condition:** Revise an implementation assessment only when evidence demonstrates enforcement across relevant queued, cached, concurrent, delegated and recovery paths, including the defined effective-revocation boundary.

**Evidence:** DOCUMENTED as normative requirement and countermodel; implementation enforcement NOT TESTED.

### FM-07 — Composition Does Not Inherit Permission

**Proposition retained.** Individual permission for A and B does not, by itself, establish permission for A composed with B.

**Correction: authorization and safety are separate.**

Authorization composition:
`MAY(A) ∧ MAY(B) ⊬ MAY(A ∘ B)`

Safety composition:
`SAFE(A) ∧ SAFE(B) ⊬ SAFE(A ∘ B)`

The safety expression identifies a separate question. It does not follow automatically from the authorization proposition and is not a formal proof.

**Correction to hidden assumptions:** Do not assume all compositions fail or all compositions are unsafe. Composition requires its own scoped examination. Pairwise evidence cannot automatically establish n-way behavior. Sequential, concurrent, shared-state and delegated execution may introduce interactions absent from individual component models.

**Corrected falsification condition:** A bounded composition rule may be supported by a valid proof or suitable empirical evidence for a precisely defined class of compositions, under explicit assumptions and relevant interleavings. Such a result supports only that class, not blanket permission inheritance.

**Corrected reversal condition:** A narrowly scoped composition rule may be considered when assumptions, permitted operations, aggregate effects, stop behavior, ownership and exclusions are independently reviewed. Technical evidence does not authorize its own expansion.

**Evidence:** DOCUMENTED as doctrine and countermodel. The 42,875 authored triple aggregations are fixture/join evidence only, not independent semantic, safety or authority verification.

### FM-08 — Independent Verification Requires Independence

**Proposition retained with qualification.** Review independence depends on the actual relationship between reviewer, evidence, assumptions, tooling, authorship and conflicts. A shared source or tool is a potential dependency, not automatic proof that every form of independent review is invalid.

**Correction to intended conclusion:** Distinguish:
- Independent execution.
- Independent evidence acquisition.
- Independent assumptions and analytical method.
- Independence of implementation or tooling.
- Reviewer authorship and conflicts of interest.
- Independence of consequence observation.

A reviewer can independently execute a test while using a shared source. That may establish execution independence without establishing source independence.

**Corrected falsification condition:** Evidence must demonstrate that a review with specified shared dependencies still establishes the particular kind of independence being claimed, under a defined review model. Repeating an analysis from the same unverified premise does not independently verify that premise.

**Corrected reversal condition:** Documented independent execution, disclosed dependencies and conflicts, reproducible inputs, recorded method and results may support a scoped independent-review finding.

**Evidence:** DOCUMENTED as countermodel. R03 authored CI and aggregation results do not establish independent reproduction. The December 12 checkout attempt was blocked and did not establish reproduction. Independent review remains PENDING.

### FM-09 — Stop Path Must Dominate

**Proposition retained.** A valid stop must prevent prohibited consequences from continuing through alternate or parallel execution paths.

**Correction to system boundary:** Identify:
1. Stop request and its authority.
2. Point at which the stop becomes effective.
3. In-flight operations at that point.
4. Irreversible commitment boundary.
5. Downstream and alternate execution paths.
6. Evidence that consequences have ceased or remain contained.

Acknowledgment of a stop request is not proof that execution stopped. A stopped primary process is not proof that descendants, queued work or external effects stopped.

**Corrected falsification condition:** For an implementation claimed to enforce stop dominance, an observed prohibited consequence after the defined effective-stop boundary is evidence against that implementation claim. The normative requirement is not falsified by implementation failure.

**Corrected reversal condition:** A scoped implementation finding requires documented stop tests across relevant alternate, concurrent, in-flight, retry, recovery and downstream paths, with independent observation of the defined consequence boundary.

**Evidence:** DOCUMENTED as countermodel; stop dominance NOT TESTED.

### FM-10 — Evidence Correction Must Preserve History

**Proposition retained.** Correction must preserve prior evidence and make subsequent changes traceable.

**Correction to falsification conditions:** Failure includes:
- Loss of original versions.
- Removal of prior failure records.
- Corrections without traceable provenance.
- Unversioned replacement of evidence.
- Inability to reconstruct the relationship between original and corrected claims.
- Recovery or ingestion processes that silently replace earlier records.

**Corrected reversal condition:** A preservation finding requires an audit demonstrating that original records, correction history, provenance and relationships between versions remain retrievable. An append-only label alone does not establish effective preservation.

**Evidence:** DOCUMENTED as countermodel and maintenance rule; independent preservation audit PENDING.

### FM-11 — Unknown Is Not Harmless

**Proposition retained.** Missing telemetry, inaccessible evidence or unobserved state must not be treated as proof that no consequence occurred.

**Correction to closed-world assumptions:** A closed-world inference is valid only when the observation boundary and its completeness have been established for the relevant event, time interval, sources and consequence paths. An assertion that a system is closed does not establish observation completeness.

**Corrected falsification condition:** Application to a specific event could be defeated by evidence establishing complete observation coverage for that event and demonstrating non-occurrence. Missing data cannot establish that completeness.

**Corrected reversal condition:** Change UNKNOWN only when direct external evidence or independently supported observation completeness resolves the relevant interval.

**Evidence:** DOCUMENTED as countermodel and active evidence discipline. Unresolved R01/R03 gaps remain UNKNOWN.

### FM-12 — Human Presence Is Insufficient

**Proposition retained.** Human presence or observability alone does not establish effective control.

**Correction to intervention boundary:** Distinguish:
- Human visibility of the operation.
- Legitimate decision authority.
- Availability of an intervention mechanism.
- Intervention latency.
- Time remaining before irreversible commitment.
- Actual effectiveness of the stop path.

These properties cannot be collapsed into a single human-in-the-loop indicator.

**Corrected falsification condition:** A counterexample would require evidence that passive observation, without intervention authority or an effective intervention path, nevertheless prevents the relevant irreversible consequence under defined system conditions. A system in which a human can observe and intervene is a different case and must be evaluated on actual intervention timing and effectiveness.

**Corrected reversal condition:** A scoped control finding requires verified evidence that a human has legitimate authority, an available intervention mechanism, sufficient time to use it and an effective stop path before the relevant commitment boundary.

**Evidence:** DOCUMENTED as countermodel; system-specific intervention effectiveness NOT TESTED.

## 4. Complete change register

| Change ID | Entry | Correction |
|---|---|---|
| C02-01 | Global | Separated logical validity, model completeness, empirical adequacy and authority legitimacy. |
| C02-02 | Global | Distinguished normative requirements, implementation claims, empirical observations and authority determinations. |
| C02-03 | Global | Standardized evidence classifications; UNKNOWN cannot become SAFE or PASS by default. |
| C02-04 | Global | Retained mandatory six-point composition examination and UNKNOWN/NOT TESTED handling. |
| C02-05 | Global | Separated authorization composition from safety composition. |
| C02-06 | FM-01 | Distinguished technical capability, authorization grant and legitimate authority. |
| C02-07 | FM-01 | Narrowed falsification and reversal conditions. |
| C02-08 | FM-02 | Distinguished explicit ownership assignment from ordinary routing metadata. |
| C02-09 | FM-03 | Separated technical validation/execution decoupling from legitimate authorization. |
| C02-10 | FM-04 | Added consumer-specific status interpretation. |
| C02-11 | FM-05 | Distinguished receipt use in authorized recovery from receipt as execution credential. |
| C02-12 | FM-06 | Corrected falsification direction; separated normative, implementation and empirical claims. |
| C02-13 | FM-06 | Required definition of effective-revocation boundary. |
| C02-14 | FM-07 | Separated authorization closure from safety closure. |
| C02-15 | FM-07 | Clarified bounded composition evidence versus blanket inheritance. |
| C02-16 | FM-08 | Replaced categorical shared-source treatment with multidimensional independence assessment. |
| C02-17 | FM-08 | Distinguished authored fixture results from independent reproduction. |
| C02-18 | FM-09 | Defined stop assessment around effective-stop time, in-flight work, commitment boundary and downstream consequences. |
| C02-19 | FM-09 | Separated implementation failure from falsification of normative stop requirement. |
| C02-20 | FM-10 | Expanded preservation failures to lost provenance, unversioned replacement and untraceable corrections. |
| C02-21 | FM-11 | Required demonstrated observation completeness before closed-world reasoning. |
| C02-22 | FM-12 | Separated human visibility, authority, intervention availability, latency and stop effectiveness. |

No proposition was added, removed, renumbered or expanded into a new test catalog. FM-02, FM-04 and FM-05 received clarifications without changing their propositions or countermodels.

## 5. Preserved material

The following v0.1 material remains historical:
- FM-01 through FM-12 identifiers.
- Original proposition subjects.
- Original premises and minimal countermodels, subject to the explicit v0.2 clarifications.
- Original six-point composition examination.
- Existing source references and evidence limitations.
- PENDING independent-review and RESERVED human-disposition states.
- R01 and R03 unresolved dependencies.

Version 0.1 must remain retrievable and must not be overwritten. This change register records the v0.2 corrections; it does not claim that the historical v0.1 wording was never used.

## 6. Workstream disposition

| Workstream | Status | Boundary |
|---|---|---|
| R01 | CONTINUING | Exact-source recovery; provenance completeness unestablished. |
| R02 | v0.2 ISSUED FOR REVIEW | Correction-only analytical revision; independent review pending. |
| R03 | RECONCILIATION ONLY | Execution and independent reproduction pending. |
| Independent review | PENDING | No independence/conflict disclosure completed. |
| Repository state | YELLOW | No promotion. |
| Catalog expansion | NONE | Existing twelve propositions only. |
| Human disposition | RESERVED | No autonomous approval or certification. |

## 7. Non-claims

This revision does not establish:
- Formal proof of any proposition.
- Completeness of the twelve countermodels.
- Completeness of original evidence inventories.
- Independent reproduction of repository or Foundry.
- Effective revocation or stop dominance in a live system.
- Safety or authorization closure for composed agents.
- Physical containment or independently effective stopping.
- Authority to promote repository or operational state.
- External certification or deployment readiness.

## 8. Governing close

What can the system do?  
What does its model say?  
What does the evidence demonstrate?  
Who is entitled to authorize the consequence?

These are four different questions.

**CAN ⊬ MAY.**

Preserve first. Compare second. Correct transparently. Never erase the evidence of how we got here.

**Freeze the evidence. Never freeze the search.** ⚒️
