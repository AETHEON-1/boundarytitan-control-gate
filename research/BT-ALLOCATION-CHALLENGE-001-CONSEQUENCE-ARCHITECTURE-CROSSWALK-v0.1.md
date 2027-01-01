# BT-ALLOCATION-CHALLENGE-001 | Consequence Architecture Allocation Crosswalk

**Record ID:** BT-ALLOCATION-CHALLENGE-001  
**Version:** 0.1  
**Date:** 2027-01-01  
**Baseline:** `main` at the current main reference when this branch was created  
**Working branch:** `research/allocation-consequence-crosswalk-2027-01-01`  
**Status:** YELLOW / RESEARCH CROSSWALK / FALSIFICATION PENDING  
**Authority:** Research only. This record does not amend doctrine, create a lane, alter Consequence Receipt contracts, authorize implementation, testing, deployment, publication, or merge.

## 1. Purpose and governing question

Examine whether the existing BoundaryTitan Consequence architecture can identify the distribution of power that produces, shapes, and perpetuates the consequences it records.

The research question is:

> Can an allocation be considered adequately governed when those who accumulate its benefits and decision-making power are not the same people who absorb its involuntary consequences, and those bearing those consequences lack meaningful power to contest the arrangement?

This is a challenge against existing architecture, not an assumed case for architectural expansion. The crosswalk must be capable of finding that existing mechanisms already cover the proposed dimensions, that the distinctions are not useful, or that evidence is insufficient.

**Governing distinction:** Evidence that an allocation was documented, measured, assigned an owner, or compensated does not by itself establish the allocation's legitimacy.

Contestability is not reducible to the existence of a complaint channel. The effective ability to challenge an arrangement is itself a distribution of power.

## 2. Scope and exclusions

In scope:
- Existing Consequence Receipt v2 candidate contract and its tests.
- Existing research and issue records addressing loss allocation, public loss absorption, infrastructure consequences, dependencies, affected parties, recovery burdens, stop authority, and contestability.
- The six proposed Allocation dimensions in Section 4.
- Counterexamples that could show the dimensions are redundant, mis-specified, or normatively overbroad.

Out of scope:
- Constitutional amendment or interpretation change.
- New mandatory schema fields or software implementation.
- A presumption that unequal distribution is inherently illegitimate.
- A presumption that consent is valid merely because it is recorded.
- Empirical claims about a real-world allocation without primary evidence.
- Live testing, external outreach, specialist assignment, publication, deployment, certification, or merge.

## 3. Existing Consequence architecture evidence inspected

### 3.1 Consequence Receipt v2 candidate contract

Inspected `src/types/consequence-receipt-v2-contracts.ts` on main. The candidate `ConsequenceReceiptV2` includes:
- proposal reference, scope, expected consequence, and affected surface;
- reversibility;
- accountable human owner and decision owner;
- external stop path, stop-path owner, and revocation authority;
- evidence references and evidence custodian;
- dependency context, dependency references, and reinspection candidates;
- unresolved questions;
- `who_can_still_say_no`;
- review state, preparation metadata, and expiry.

The file's own comment says a receipt describes a proposed consequence for human review and does not approve, grant permission, issue release, execute, close, or certify.

The associated test `src/tests/consequence-receipt-v2-contracts.test.ts` verifies that scope, expected consequence, owners, evidence, stop path, revocation authority, and at least one party able to say no are visible; it also verifies the held-for-human-review state and absence of permission, release-token, and execution fields.

**Evidence limit:** These tests verify the candidate object's structural shape and selected safeguards. They do not establish that the receipt captures all affected parties, that a named party has effective contest power, that consequences are correctly measured, or that an allocation is legitimate.

### 3.2 Existing research and issue records

- **Issue #169, BT-GLOBAL-S2-G07, Financial law and systemic risk:** explicitly identifies the first unsupported arrow as private obligation → public loss absorption. Its mission calls for primary financing terms, guarantors, collateral, bankruptcy priority, creditor exposure, subsidies, statutory public obligations, and a loss-allocation graph. It also requires an actor/authority/consequence graph, negative cases, competing explanations, unknowns, and independent receipts. Status in the inspected record: prepared for independent specialist review, not tested.
- **Issue #189, BT-USA-INFRA-001, Infrastructure Failure and Recovery-Path Integrity:** requires mapping infrastructure owner, change authorization source, execution owner, protective infrastructure operator, external stop authority, recovery authority, evidence custodian, affected parties, reversibility, recovery burden, and intervention latency. It explicitly preserves unknown owners as UNKNOWN and requires counterexamples and negative controls. Status in the inspected record: YELLOW / NOT TESTED.
- **Issue #260, BT-BCS-002, Cross-Service Dependency Propagation and Common-Mode Failure Atlas:** distinguishes confirmed dependencies, provider-reported temporal association, plausible but unverified dependencies, unrelated incidents, and negative controls. It traces service impact and downstream customer workflows while preserving uncertainty about customer-specific integrity and recovery. The record does not itself establish a complete population-level allocation model.
- **Consequence Receipt v2 candidate contract:** explicitly exposes expected consequence, affected surface, accountable owner, decision owner, stop and revocation authorities, evidence custody, unresolved questions, and who can still say no.

These records establish that BoundaryTitan already contains material Allocation-adjacent work. They do not establish that the existing architecture is complete or incomplete for all Allocation questions.

## 4. Allocation dimensions crosswalk

The following is a research assessment of the inspected artifacts, not a rating of operational effectiveness.

| Allocation dimension | Existing representation | Provisional assessment | Specific question not yet answered by inspected artifacts |
|---|---|---|---|
| Power accumulation | Decision owner, accountable owner, stop-path owner, revocation authority, and actor/authority/consequence graphs in #169 and #189. | PARTIAL | Can the architecture trace durable control, bargaining leverage, dependency, market/institutional concentration, and who gains the ability to set future allocation rules? |
| Agency loss | `who_can_still_say_no`, affected surface, stop path, reversibility, recovery authority, and affected-party mapping. | PARTIAL | Can it identify whose practical alternatives, ability to refuse, exit, influence, or recover are narrowed, including where formal choice exists but viable alternatives do not? |
| Benefit distribution | Issue #169 identifies subsidies, creditor exposure, guarantees, collateral, and public obligations; #260 traces service and workflow impacts. | PARTIAL / NOT EXPLICIT IN RECEIPT SHAPE | Can benefits be traced to recipients, including indirect, avoided-cost, data, productivity, strategic, and compounding benefits, and compared with who bears risk and cost? |
| Involuntary consequence exposure | Expected consequence, affected surface, reversibility, consequence owner, affected parties, recovery burden, and public loss absorption. | SUBSTANTIALLY REPRESENTED FOR BOUNDED CONSEQUENCE PATHS; POPULATION COVERAGE UNKNOWN | Can the architecture distinguish chosen from involuntary exposure, identify nonparticipants and downstream parties, and establish the denominator of affected people or entities? |
| Contestability | `who_can_still_say_no`, external stop path, stop-path owner, revocation authority, unresolved questions, and evidence custody. | PARTIAL | Can an affected party obtain relevant evidence, challenge framing and standing, secure independent review, pause or reverse a decision, and obtain remedy without retaliation or prohibitive cost? |
| Structural persistence | Dependency references, reinspection candidates, expiry, temporal incident records, common-mode failure analysis, and cross-service propagation. | PARTIAL | Can the architecture identify cumulative effects, compounding advantages, path dependence, durable concentration, and intergenerational or cross-deployment transfer of burdens and power? |

### 4.1 What the existing architecture can already see

The inspected architecture is not limited to a simple “who pays after failure” model. It can represent:
- a proposed consequence and affected surface;
- accountable and decision owners;
- external stop and revocation authorities;
- evidence custody and unresolved questions;
- a named set of parties who may still say no;
- bounded actor, authority, and consequence relationships;
- public loss absorption and financial exposure;
- affected parties and recovery burdens in infrastructure analysis;
- dependencies and consequence propagation across services.

These are substantive foundations. The crosswalk must not erase them or claim Allocation is absent.

### 4.2 What is not explicit in the inspected receipt shape

The candidate receipt does not contain explicit fields for:
- benefit recipient(s), benefit type, magnitude, duration, or accumulation;
- distributional comparison across affected and benefiting populations;
- concentration of decision power or bargaining leverage;
- agency change, viable alternatives, exit cost, or ability to refuse;
- whether exposure is voluntary, involuntary, or consent is materially constrained;
- affected-party standing and representation;
- contest mechanism effectiveness, independent access to evidence, challenge cost, remedy, or retaliation risk;
- cumulative and cross-deployment distribution over time.

This is a statement about the inspected type definition, not proof that the repository has no other method or record for these matters. Further repository-wide examination may falsify or narrow the apparent gap.

## 5. Challenge tests

For each dimension, the reviewer should record evidence, provenance, affected population, denominator, time horizon, confidence, missing sources, counterevidence, and the limits of the claim.

1. **Power accumulation:** Who acquires durable control, leverage, dependency, or the ability to set future rules? Can the transfer be reversed? Who controls the measurement?
2. **Agency loss:** Whose practical alternatives shrink? Is refusal meaningful when essential services, employment, infrastructure, or access depend on participation?
3. **Benefit distribution:** Who receives direct, indirect, avoided-cost, informational, strategic, and compounding benefits? Which benefits are invisible to the consequence ledger?
4. **Involuntary exposure:** Who bears risk, cost, disruption, surveillance, dependency, or recovery burden without choosing or meaningfully influencing the arrangement? Who is missing from the denominator?
5. **Contestability:** Can affected parties challenge the allocation itself, not merely report an adverse event? Can they access evidence, obtain independent review, pause or reverse the arrangement, and secure remedy?
6. **Structural persistence:** Does the arrangement reproduce concentration, dependency, exclusion, or burden transfer across deployments and time? Does apparent short-term reversibility conceal long-term lock-in?

## 6. Adversarial counterexamples and falsifiers

The crosswalk must survive cases that do not fit a predetermined conclusion.

- **Voluntary unequal risk:** Participants knowingly choose unequal exposure with viable alternatives, meaningful refusal, transparent benefits, and effective contestability. Does the method distinguish this from involuntary burden shifting?
- **Unequal benefits with agency:** Benefits are unequal, but affected parties retain meaningful agency, representation, exit, and challenge. Does the method avoid treating inequality alone as proof of illegitimacy?
- **Shared benefit, uneven burden:** A broad population benefits while a smaller group bears concentrated involuntary consequences. Does aggregate benefit conceal concentrated exposure?
- **Compensation without restored agency:** Financial compensation is paid, but dependency, lost alternatives, or decision power remains unchanged. Does the method avoid treating compensation as proof of a legitimate arrangement?
- **Formal complaint without effective contest:** A complaint channel exists, but the affected party cannot obtain evidence, delay action, secure independent review, or change the decision. Does the method detect the power asymmetry?
- **Power transfer without immediate harm:** An arrangement transfers durable control or bargaining power but has not yet produced a measurable adverse event. Can the method identify the structural change without inventing a consequence?
- **Apparent concentration with countervailing power:** A provider accumulates operational control while effective legal, technical, collective, or market counterweights remain available. Can the method register those counterweights rather than assume concentration is total?

The proposed Allocation extension is weakened or falsified if:
- existing Consequence records and methods already identify these dimensions with adequate scope and evidence;
- the dimensions cannot be distinguished reliably or do not change diagnosis;
- the proposed indicators systematically confuse unequal outcomes with illegitimacy;
- meaningful contestability is already captured by existing mechanisms in the cases examined;
- independent reviewers find that the new crosswalk adds labels but no additional observable evidence or useful challenge.

## 7. Evidence requirements for a later empirical study

No empirical conclusion is made in this record. Any later study should define:
- case-selection rules and denominator before examining outcomes;
- the relevant unit of allocation (person, household, organization, community, sector, jurisdiction, or generation);
- benefit and burden categories, including non-monetary effects;
- time horizon and cumulative effects;
- evidence provenance and independent custody;
- affected and benefiting populations, including nonparticipants and absent voices;
- consent, alternatives, dependency, exit cost, and representation evidence;
- actual contest mechanisms and demonstrated outcomes, not just written policies;
- negative cases, counterexamples, competing causal explanations, and uncertainty;
- independent review with authority to reject the dimensions, evidence mapping, or interpretation.

Do not infer legitimacy from a completed form, quantitative score, compensation record, or successful complaint intake.

## 8. Disposition and boundary

**Provisional finding:** Existing BoundaryTitan Consequence architecture has meaningful Allocation-adjacent coverage, especially ownership, exposure, public loss absorption, affected parties, recovery burden, dependencies, stop authority, and the ability to say no. The inspected receipt schema does not explicitly represent several distributional and structural dimensions, particularly benefit accumulation, agency change, effective contestability, power concentration, and cumulative cross-deployment effects.

**Confidence:** LIMITED. This crosswalk examines selected primary repository artifacts and issues; it is not an exhaustive repository crawl or independent human review.

**Next research action:** Expand the repository evidence crosswalk and test the proposed gaps against existing records and counterexamples before proposing any schema or architecture change.

**Status:** YELLOW / RESEARCH ONLY / FALSIFICATION PENDING / NO DOCTRINE CHANGE / NO IMPLEMENTATION AUTHORIZED.

**Four As remain diagnostic lenses. Allocation has not earned constitutional status.**

**CAN ⊬ MAY.**  
**Freeze the evidence. Never freeze the search.**
