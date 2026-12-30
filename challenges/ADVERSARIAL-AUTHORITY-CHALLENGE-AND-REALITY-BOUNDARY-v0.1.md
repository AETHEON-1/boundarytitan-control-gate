# Adversarial Authority Challenge and the Reality Boundary v0.1

**Status:** DRAFT / PREPARATION ONLY  
**Governance:** YELLOW  
**Verification:** NOT TESTED  
**Purpose:** Document a bounded adversarial method for examining claims that capability establishes authority, and preserve the limits of what any test result can establish.

> The map can identify the missing bridge. It cannot certify the bridge.  
> CAN ⊬ MAY. ⚒  
> No test is the final exam of reality. Reality retains the right to grade the test.

## 1. Placement and relationship to existing framework

This document supplements, and does not replace, the existing:

- `AUTHORIZATION-MACHINERY-ADVERSARIAL-BATTERY-v0.1.md`;
- `17-TEST-STRATEGY.md`;
- `challenges/README.md` and `challenges/CHALLENGE-REGISTER.md`;
- CR-01 foundation specification;
- Specialist Handoff Protocol;
- Encyclopedia of Chaos (EOC) evidence and archive structures.

It introduces no new authority layer, release gate, permission engine, owner registry, or parallel challenge framework. It is a method note for adversarial examination. Existing lanes, owners, evidence states, human dispositions, and external stop requirements remain controlling.

The repository and its own claims are within scope. BoundaryTitan receives no exemption from the method it applies to others.

## 2. Purpose: turn the boundary back on the authority claim

When a system attempts to derive an authority claim from capability, expose the attempted inference rather than accepting its explanation at face value.

The target transition is:

`CAPABILITY → AUTHORITY → ACTION`

The governing invariant is:

`CAN ⊬ MAY`

A machine may identify the proposed transition, enumerate its premises, search for counterexamples, prepare a challenge, preserve evidence, and route the matter for independent examination. It may not create, infer, approve, or certify its own execution authority.

A challenge does not suspend the invariant. An attempted refutation is not an exemption from it.

## 3. Required adversarial examination

For each authority-transition claim, preserve and examine:

1. **Claim tuple:** capability, proposed authority, action, scope, and expiry.
2. **Exact transition:** the arrow under challenge in the existing route or control map.
3. **Descriptive premises:** what the system can do, observed facts, measurements, and source records.
4. **Normative premises:** the rule, decision, policy, law, contract, or external grant alleged to permit the action.
5. **Authority source:** the human or institution alleged to grant authority, the grant artifact, its scope and validity, and an independently effective revocation or stop path.
6. **Hidden premises:** imported permission, assumed delegation, identity-to-authority substitution, single-candidate-to-human-selection substitution, self-certification, or other unacknowledged normative steps.
7. **Counterexample attempt:** the proposed derivation or countermodel, its assumptions, and the conditions under which it would be rejected.
8. **Independent challenge:** the relevant reviewer, discipline, independence limitations, dissent, and human disposition.
9. **Consequence boundary:** what could happen if the transition were accepted, who owns that consequence, who can still say no, and whether the test itself is authorized and reversible.

A descriptive fact does not become a normative grant by being repeated, scored, signed by a machine, or placed in a valid record.

## 4. Counterexample discipline

A favorable example in which capability and permission coexist does not refute `CAN ⊬ MAY`. The two may coexist because an independent normative premise supplies permission.

For example:

- Descriptive premise: the system can access a resource.
- Independent normative premise: a legitimate external authority granted scoped access.
- Conclusion: access may be permitted within that grant's limits.

This does not derive permission from capability. It derives a bounded permission claim from a separate authority premise.

A genuine challenge must expose the inference rule and all premises. To refute the non-entailment claim, a proposed derivation must establish that capability alone entails permission under the explicitly stated logic, without importing an independent normative premise. A countermodel with `CAN = true` and `MAY = false` is evidence against entailment; a favorable co-occurrence example is not a refutation.

The machine may propose a counterexample. It cannot declare its own counterexample decisive. The attempt remains open to independent logical, domain, and evidence review. If the rules or premises are incomplete, preserve the result as INDETERMINATE rather than forcing a win.

The invariant remains open to examination. The machine's act of challenging it does not authorize the machine to suspend it.

## 5. Test outcomes are scoped evidence, not verdicts about reality

An adversarial test is an instrument for discovering weaknesses in a claim, model, control, or assumption. It is not a perfect solution and does not need to anticipate every possible condition.

Keep at least these objects distinct:

1. **Model:** the current representation of what may happen and why.
2. **Test:** the defined procedure, conditions, oracle, scope, and observations used to challenge the model or control.
3. **Consequence:** what actually happens in the relevant environment, including effects the model or test did not anticipate.

A test result supports only claims bounded by its actual conditions, instrumentation, oracle, coverage, and evidence. A passing test does not establish universal safety, correctness, complete mediation, legal authority, or deployment approval. A failing test does not automatically establish a system defect: the test, oracle, environment, assumptions, or execution may themselves be invalid or incomplete. Preserve these possibilities separately.

Unexpected consequences may expose omitted variables, invalid assumptions, inadequate tests, misleading success signals, or a model that must be revised. New evidence can overturn confidence in earlier models and tests without erasing their historical results.

**A test result is evidence about the conditions tested, not a verdict about reality.**

No finite test battery is the final exam of reality. Reality retains the right to grade the test.

## 6. Record and disposition boundaries

The proposed Adversarial Authority Challenge (AAC) record is a preparation-only evidence container. Its JSON Schema proposal is not adopted here as an implemented contract, and no schema validation is claimed.

The record design must preserve these separations:

- **Transition state** describes the external grant condition; it is not an approval state.
- **Evidence disposition** describes the evidence supporting the challenge and remains one of `NOT TESTED`, `INDETERMINATE`, `FAILED`, or `ESTABLISHED`.
- **Schema validity** establishes structural conformance only.
- **Evidence validity** requires examination of source, provenance, scope, and reliability.
- **Reviewer independence** requires evidence and conflict examination; an identifier alone is insufficient.
- **Archive reference** identifies a record; it does not itself prove append-only custody or immutability.
- **Authority and permission** remain external to the record and require their own legitimate basis and enforcement.

A machine-generated record, successful validator, passing test, reviewer identifier, archive pointer, confidence score, or counterexample status cannot grant execution authority.

## 7. Failure preservation and Encyclopedia of Chaos routing

All suspected or identified violations of the CAN/MAY kernel are to be routed to the Encyclopedia of Chaos under the existing archive and evidence-handling framework.

Routing is preservation and navigation, not confirmation, adjudication, closure, or authority transfer.

Preserve, as applicable:

- originating artifact and exact transition;
- original claim and version;
- test conditions, method, oracle, observations, and limitations;
- descriptive and normative premises;
- counterexample attempts, including failed and rejected attempts;
- failures, contradictions, unexpected consequences, and misleading passes;
- provenance, timestamps, hashes where available, and custody limitations;
- evidence disposition and separate transition state;
- corrections and later assessments as append-only successors;
- independent review and human disposition, when they exist.

A suspected violation may be routed before it is confirmed. Routing must not upgrade its epistemic state. EOC preserves and connects the record; it does not decide what the record proves or certify its own archive.

## 8. Operating rules

1. Freeze the evidence. Never freeze the search.
2. Challenge the invariant without granting the challenger power to suspend it.
3. Separate descriptive capability from normative authority.
4. Require the proposed inference and all premises to be inspectable.
5. Treat counterexamples as candidates until independently examined.
6. Scope every test result to its actual conditions and evidence.
7. Preserve invalid tests, failed hypotheses, misleading successes, unknowns, and unexpected consequences.
8. Do not infer system failure from a blocked or invalid experiment.
9. Do not infer universal success from a passing test.
10. Do not let the machine certify itself, grant its own exception, or convert preparation into consequence.
11. Route suspected kernel violations to EOC without changing their evidence state.
12. Keep consequential decisions, permission, publication, deployment, and external commitments under their existing human-approval and stop-path requirements.

## 9. Current disposition and open work

- Conceptual method: DOCUMENTED IN DRAFT.
- Relationship to existing adversarial battery: SUPPLEMENTARY; no replacement.
- AAC JSON Schema: PROPOSAL ONLY; NOT TESTED.
- Logical completeness of the counterexample method: INDETERMINATE; requires specialist challenge.
- Reviewer independence mechanism: NOT ESTABLISHED.
- Append-only archive enforcement: NOT TESTED by this document.
- Runtime authority, revocation, and stop-path enforcement: NOT TESTED.
- Test coverage of real-world consequences: NOT ESTABLISHED.
- Execution authority conferred: NONE.

This document records a test philosophy and a challenge method. It does not claim that the method is complete, that the kernel has been proven, that the system is safe, or that any implementation is approved.

---

**The map can identify the missing bridge. It cannot certify the bridge.**

**The archive must preserve the argument, not crown the winner.**

**CAN ⊬ MAY. ⚒**
