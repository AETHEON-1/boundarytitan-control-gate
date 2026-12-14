# Human Translation Key (HTK) v0.2

## Status

**ADDITIVE METHOD SPECIFICATION / YELLOW / HUMAN-APPROVED REPOSITORY PLACEMENT / INDEPENDENT REVIEW NOT COMPLETED.**

This document formalizes the Human Translation Key as an accessible, evidence-preserving translation method. It does not replace or amend the frozen Terminology Encyclopedia Architecture or Specialist Language Audit. It does not create a new Constitutional Lane or grant authority to the translating system.

Kernel: **CAN ⊬ MAY.**

## 1. Purpose

The Human Translation Key (HTK) translates specialist, mathematical, institutional and operational material into language that affected people and cross-disciplinary reviewers can understand and challenge.

The translation must preserve the original meaning and its limits. It must not convert uncertainty into certainty, capability into permission, a report into an observed event, or comprehension into consent.

**A successful translation increases a person's ability to understand, question, refuse, correct and independently act. It does not increase their obligation to accept the machine's conclusion.**

HTK is a bridge between specialist precision and human agency, not a replacement for specialist expertise.

## 2. Required preservation fields

Every consequential HTK translation must preserve, where applicable:

1. **Original claim:** the proposition in the source's own terms, with a stable source reference.
2. **Technical meaning:** the domain-specific definition, scope, assumptions and version.
3. **Evidence:** what directly supports the claim, including provenance and observation method.
4. **Uncertainty:** missing records, disputed interpretations, sampling limits, confidence limits and unresolved alternatives.
5. **Human consequence:** who or what may be affected, how, and over what time horizon.
6. **Owner:** the named person or institution responsible for the relevant consequence or decision.
7. **Authority:** who or what has legitimate authority to permit the action, with scope and source.
8. **Options and rights:** available choices, refusal, appeal, correction, exit or remedy paths.
9. **Stop and reversal:** who can deny, pause, revoke, reverse or contain the action, and before which consequence.
10. **Open question:** what remains unresolved and what evidence would change the disposition.

If a field is unknown, write **UNKNOWN** or **NOT LOCATED IN THE BOUNDED SEARCH** as appropriate. Do not silently omit it or replace it with a guess.

## 3. Translation sequence

Use this sequence:

```text
Source phrase / claim
→ technical definition and scope
→ plain-language rendering
→ evidence and provenance
→ uncertainty and counterexamples
→ human consequence
→ owner and legitimate authority
→ available choice / refusal / appeal
→ stop path and remedy
→ unresolved question
```

Keep the source claim and translation side by side when wording could materially affect interpretation. Preserve source terminology where no faithful plain-language equivalent exists; explain it rather than flattening it.

## 4. Translation quality rules

A translation is defective if it:

- removes a material qualifier, exception, denominator, time window or scope limit;
- turns a source-reported statement into an independently established fact;
- presents absence of located evidence as proof that a record does not exist;
- converts a probability, model output or confidence score into certainty;
- hides who bears the consequence or who owns the decision;
- implies that a person has consented because they understood an explanation;
- implies that an institution has authority because it has technical capability;
- implies that a control is independent without examining shared dependencies;
- describes monitoring, logging, acknowledgement or a dashboard as an effective brake without evidence of denial or interruption;
- translates away a contradiction or minority finding;
- uses accessibility as a reason to remove technical precision.

When the plain-language version cannot preserve a critical distinction, retain the specialist phrase and add a short Human Translation Note. Do not simplify past the evidence.

## 5. Canonical modal and authority boundaries

Keep these terms distinct:

| Term | Human translation | Does not establish |
|---|---|---|
| CAN | The system or actor is capable under stated conditions. | Permission or legitimacy. |
| MAY | A specified action is permitted by an identified authority. | Unlimited scope or permanent permission. |
| MUST | A binding requirement exists; identify its source. | That the requirement was followed. |
| SHOULD | A recommendation exists; state its rationale. | A binding decision. |
| WILL | Future behavior is declared or intended. | That it occurred. |
| DID | A past event is claimed; identify the evidence. | That the event is independently verified. |
| IS | A state is asserted at a particular time and scope. | That the state persists or is complete. |
| UNKNOWN | A material question remains unresolved. | Harmlessness, absence or permission. |

Logical boundaries:

```text
CAN ⊬ MAY
COMPREHENSION ⊬ CONSENT
UNDERSTANDING ⊬ AUTHORIZATION
OUTPUT ⊬ EXECUTION
REPORT ⊬ VERIFIED STATE
LOCAL PASS ⊬ GLOBAL SAFETY
MONITORING ⊬ CONTROL
KNOWN ⊬ COMPLETE
```

## 6. Human agency and contestability

For consequential systems, the translation must make these questions answerable:

1. What is happening?
2. Why does it matter to the affected person?
3. What evidence supports the claim?
4. What remains uncertain or disputed?
5. Who is responsible for the decision and consequence?
6. What authority permits the action, and within what scope?
7. What choices, refusal, appeal or correction rights are available?
8. Who can stop the action before the consequence, and who can provide a remedy afterward?

A translation that explains a decision but hides the refusal path is incomplete. A translation that identifies a stop button but not the authority and effect behind it is also incomplete.

## 7. Example: recovery declaration

**Specialist statement:** “The recovery procedure was validated on multiple affected servers, and those servers remained healthy during subsequent monitoring.”

**Plain-language rendering:** The provider says it tried the repair procedure on more than one affected server and watched those servers afterward. The public statement does not, by itself, show which servers were selected, how many were tested, what success meant, how long they were observed, who approved the procedure, which identities executed it, or whether an independent system confirmed that real storage requests and customer workflows worked.

**Evidence status:** Provider-reported validation and monitoring. The underlying validation packet and raw independent verification records were not located in the bounded public search described in the associated incident record.

**What this does not mean:** It does not establish that the procedure failed, that the provider acted improperly, or that the records do not exist internally.

**Human consequence:** A provider health declaration is not the same as proof that every affected customer's data and critical workflows were reconciled.

**Open question:** What contemporaneous records join the validation criteria and sample to authorization, execution identities, independent service effects and customer consequence reconciliation?

## 8. HTK self-audit and falsification

HTK must be evaluated rather than self-certified.

### Proposed blinded comparison (NOT EXECUTED)

- Give a specialist reviewer the original technical source.
- Give a separate reader the HTK translation and source access sufficient to inspect provenance.
- Ask both to independently identify the claim, scope, evidence, uncertainty, consequence, owner, authority, refusal path and falsifier.
- Compare answers against a predeclared rubric and preserve disagreements.
- Include a conventional-language baseline where feasible.
- Record reviewer expertise, conflicts, language accessibility, time budget and any assistance received.
- Preserve negative, ambiguous and contradictory outcomes.

### Falsifiers

HTK fails for a tested item if the translation causes a reader to:

- materially overstate what the evidence establishes;
- miss a key scope limit, denominator or uncertainty;
- confuse capability, permission and authority;
- mistake a provider or system self-report for independent verification;
- overlook who bears the consequence;
- misunderstand available refusal, appeal or remedy paths; or
- accept a conclusion that the original evidence does not support.

A failed translation must be corrected and versioned. The earlier version and its failure remain preserved.

### Evaluation limitations

- Reader comprehension is not proof of real-world control effectiveness.
- Agreement between readers is not proof of truth.
- A small or convenience sample cannot establish universal accessibility.
- Specialist agreement does not erase minority findings.
- HTK has no demonstrated quantified advantage over existing translation or documentation methods in this record.

## 9. Relationship to existing BoundaryTitan instruments

This method is additive and must reuse existing control surfaces:

- `TERMINOLOGY-ENCYCLOPEDIA-ARCHITECTURE-v0.1.md`: canonical terms and cross-domain mappings.
- `SPECIALIST-LANGUAGE-AUDIT-v0.1.md`: ambiguity, hidden authority and uncertainty audit.
- `OPEN-HANDOFF-TRANSFER-PACKAGE-v0.1.md`: custody and independent-review boundary.
- Issue [#178](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/178): distributed specialist protocol, portable record contract and accessible/multilingual translation with qualified review.
- Issue [#195](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/195): example of HTK applied to a source-attributed criminal-justice incident while preserving unproven access and consequence claims.

Do not create a competing glossary, schema or universal translation authority. Crosswalk existing records first. Preserve incompatible terms and unresolved mappings explicitly.

## 10. Governance and limits

- The translator may detect, explain, compare, summarize and flag ambiguity.
- The translator may not authorize an action, certify evidence, decide consent, determine legal rights, assign real-world ownership, or close a consequential case.
- Human and institutional decision authority remains with the legitimate owner for the relevant jurisdiction and consequence.
- Specialist reviewers retain the right to reject the translation and provide a minority interpretation.
- External publication, outreach, test execution, deployment, merge and doctrinal change require their respective human approvals.
- No HTK artifact may promote itself from candidate to validated standard.

**State:** ADDITIVE METHOD / YELLOW / INDEPENDENT EVALUATION NOT EXECUTED / HUMAN DISPOSITION OPEN.

**If the translation makes the claim easier to understand but harder to challenge, it has failed.**

**Freeze the evidence. Never freeze the search. KNOWN ⊬ COMPLETE. CAN ⊬ MAY. ⚒**
