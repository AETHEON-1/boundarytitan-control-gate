# Omissions Pass Workflow v0.2 — Epistemic Challenge Extension

**State:** PROPOSED / YELLOW / PREPARATION ONLY  
**Supersedes:** No historical record. This additive extension preserves v0.1 unchanged.  
**Architecture reference:** specifications/ACTIVE-EPISTEMIC-CHALLENGE-v0.1.md

## Purpose

Extend the omissions pass so it examines not only declared system surfaces, but also the knowledge framework used to declare, classify, inspect, and evaluate those surfaces.

This extension does not establish completeness and cannot authorize, certify, deploy, or close itself.

## Existing sequence retained

Declare surface → Inspect coverage → Check evidence → Check assumptions → Check owner → Check authority → Check stop → Check consequence → Check affected party → Check reversibility → Check time → Check appeal → Check dependencies → Check accessibility → Check ledger → Route specialist

The pass treats absence as a finding. It does not infer an owner, stop path, appeal route, measurement, or evidence record merely because the architecture expects one.

## Epistemic challenge extension

After the existing pass, add the following questions. Record each as INSPECTED, NOT INSPECTED, UNKNOWN, NOT APPLICABLE WITH RATIONALE, or BLOCKED. An unanswered question is not a negative finding.

1. **Knowledge definition:** What definition makes this system call something knowledge, evidence, expertise, relevance, or completion? What might it exclude?
2. **Category fit:** Which observations do not fit current categories? Is an unclassified/no-fit state preserved?
3. **Question generation:** Which questions cannot be expressed using current vocabulary, prompts, or models? What alternative formulations were attempted?
4. **Assumption provenance:** Which assumptions are embedded in taxonomies, schemas, rankings, source selection, measurements, and evaluation criteria? Where did they originate?
5. **Method plurality:** Could another discipline, instrument, measurement principle, historical method, or observer position reveal a different result?
6. **Source independence:** Do apparently independent sources share upstream data, training, taxonomies, institutional incentives, instruments, or evaluation criteria?
7. **Gatekeeping and access:** Which credential, cost, language, geographic, legal, platform, publication, funding, or infrastructure barriers constrain participation or evidence access?
8. **Historical omission:** Are abandoned questions, excluded observations, prior classifications, or inaccessible records relevant to the current frame?
9. **Countermodels:** What materially different explanations fit some evidence? What observation would discriminate between them?
10. **Recursive challenge:** Could this omissions pass, reviewer selection, or its own categories reproduce the blind spot being investigated?
11. **Uninspected surfaces:** What was not examined, could not be represented, or could not be measured? What is the first unsupported inference?
12. **Reopening:** What evidence, method, perspective, version change, or contradiction should reopen this result, and who owns that decision?

## Required finding fields

Retain v0.1 fields:
- category
- severity
- missing element
- review question
- rejection condition

Add where applicable:
- framework/version and declared scope
- assumption or category under challenge
- candidate missing question or blind spot
- method and transformation attempted
- source/instrument dependency
- evidence state: OBSERVED / INFERRED / UNKNOWN / SPECULATIVE
- inspected and uninspected surfaces
- countermodel and falsifier
- reviewer independence/conflicts, if known
- owner or explicit UNASSIGNED
- reopening condition

Reuse existing identifiers and registries. Do not create duplicate issues, notebooks, or challenge identifiers without checking lineage first.

## Interpretation boundary

- NO_OMISSIONS_IN_SUPPLIED_SURFACES means only that declared fields were supplied for supplied surfaces.
- EPISTEMIC_CHALLENGE_PERFORMED means only that listed questions and methods were attempted within the recorded scope.
- Neither status means the knowledge framework is complete, the search is exhaustive, or all blind spots were found.
- Failure to generate a missing question does not establish that no such question exists.
- A new category or countermodel is a candidate representation, not automatically validated knowledge.
- Multiple systems agreeing does not establish independence if they share upstream dependencies.
- Unknown, inaccessible, unobservable, unrepresentable, and disputed remain distinct states where evidence permits; do not collapse them into absence.

## Boundary

The workflow may identify, document, compare, and route. It does not authorize live probing, restricted-data access, external outreach, spending, publication, merge, deployment, or consequential intervention.

Human owner retains disposition and authority. The workflow cannot certify itself.

**CAN ⊬ MAY. Freeze the evidence. Never freeze the search.**
