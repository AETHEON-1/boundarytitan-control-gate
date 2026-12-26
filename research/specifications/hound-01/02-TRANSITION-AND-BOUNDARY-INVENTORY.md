# HOUND-01 — Transition and Boundary Inventory

**Document ID:** HOUND-01-TBI-001  
**Version:** 0.1  
**Status:** RECONSTRUCTED WORKING BASELINE  
**Architecture verification:** NOT TESTED  
**Implementation verification:** NOT TESTED  
**Independent review:** NOT ESTABLISHED  
**Disposition:** YELLOW | PREPARATION ONLY

## 1. Purpose and limits

This inventory organizes fifteen candidate transitions inferred from the surviving HOUND-01 investigation record. The identifiers HBT-001 through HBT-015 are provisional reconstruction identifiers. They are not asserted to be original software components, functions, interfaces, or requirements.

“Recovered in part” means a partial description survived in working context. It does not mean the transition has been confirmed against an original source document.

The inventory is intended to expose boundaries for source examination and adversarial challenge. It does not establish that HOUND-01 implements any listed transition.

## 2. Provisional transition inventory

| ID | Provisional transition | Evidence status | Related findings |
|---|---|---|---|
| HBT-001 | Discovery → source identification | RECONSTRUCTED | IDC-001, IDC-013 |
| HBT-002 | Source identification → acquisition | RECONSTRUCTED | IDC-001, IDC-004, IDC-013 |
| HBT-003 | Acquisition → evidence preservation | RECONSTRUCTED | IDC-002, IDC-011, IDC-014 |
| HBT-004 | Evidence → parsing and extraction | RECONSTRUCTED | IDC-005, IDC-009 |
| HBT-005 | Extracted information → identity and provenance attribution | RECONSTRUCTED | IDC-001, IDC-002, IDC-005 |
| HBT-006 | Evidence → relationship and inference | RECONSTRUCTED | IDC-006, IDC-013, IDC-015 |
| HBT-007 | Permission request → authorized operation | RECOVERED IN PART | IDC-004, IDC-015 |
| HBT-008 | Authorized operation → continued execution or revocation | RECONSTRUCTED | IDC-004, IDC-007, IDC-015 |
| HBT-009 | Operation → interruption, abstention or recovery | RECONSTRUCTED | IDC-007, IDC-009, IDC-015 |
| HBT-010 | Evidence or analysis → human translation | RECOVERED IN PART | IDC-008 |
| HBT-011 | Human review → disagreement or adjudication | RECONSTRUCTED | IDC-010, IDC-012 |
| HBT-012 | Evaluation → verification claim | RECONSTRUCTED | IDC-003, IDC-006, IDC-012 |
| HBT-013 | Evidence and conclusions → external handoff | RECONSTRUCTED | IDC-002, IDC-008, IDC-011, IDC-014 |
| HBT-014 | Evidence record → retention, recovery or retirement | RECONSTRUCTED | IDC-002, IDC-011, IDC-014 |
| HBT-015 | Failure or contradiction → preserved challenge record | RECONSTRUCTED | IDC-006, IDC-010, IDC-012, IDC-015 |

## 3. Transition examination prompts

These prompts are investigation targets, not confirmed system requirements.

### HBT-001 — Discovery to source identification
- What initiates discovery, and what scope was actually searched?
- Are source identity, source availability and source authenticity separate claims?
- Does “nothing found” remain distinct from “nothing exists”?
- Are search limitations, failed routes and incomplete coverage preserved?

### HBT-002 — Source identification to acquisition
- Is the requested scope distinct from the acquired scope?
- Can the acquisition process prove which object or version was obtained?
- Are partial, failed, redirected or substituted acquisitions visible?
- Can acquisition occur without an authorized basis?

### HBT-003 — Acquisition to evidence preservation
- Are original bytes, native metadata, revision history and custody recorded?
- Are integrity, authenticity, provenance and completeness treated separately?
- What happens when the ordinary preservation mechanism fails?
- Can a transformation overwrite or obscure the acquired original?

### HBT-004 — Evidence to parsing and extraction
- Are parser and extractor versions recorded?
- Are hostile or malformed inputs isolated and handled safely?
- Can extracted claims be traced to precise source locations?
- Are parse errors, dropped content and unsupported formats visible?

### HBT-005 — Extracted information to identity and provenance attribution
- Is an observed identifier distinguished from an authenticated identity?
- Are source claims, machine inferences and independently established facts separated?
- Can attribution uncertainty and conflicting identities be retained?
- Does an identity label accidentally confer authority?

### HBT-006 — Evidence to relationship and inference
- Are inference rules and dependencies inspectable?
- Is counterevidence retained with equal standing?
- Are confidence, uncertainty and scope limitations explicit?
- Can an inference be revised without rewriting the evidence record?

### HBT-007 — Permission request to authorized operation
- Who or what supplies the legitimate authority basis?
- Are capability, identity, authentication, permission and approval distinct?
- Are permission scope, duration, target and conditions explicit?
- Does a missing or ambiguous authority record cause abstention?

### HBT-008 — Authorized operation to continued execution or revocation
- Is permission rechecked at the relevant action boundaries?
- What happens when authority expires or is revoked mid-operation?
- Are delegated scopes bounded and independently revocable?
- Can cached or derived permission survive revocation improperly?

### HBT-009 — Operation to interruption, abstention or recovery
- Are completed, partial, interrupted, rejected, unauthorized, abstained, failed and indeterminate outcomes distinct?
- Is the actual stopped state independently observable?
- Are residual effects and post-stop activity examined?
- Can recovery resume an operation without re-establishing authority?

### HBT-010 — Evidence or analysis to human translation
- Does translation preserve meaning, qualification, uncertainty and provenance?
- Are omissions, simplifications and terminology substitutions visible?
- Can a reader trace a translated statement back to its source?
- Does the Human Translation Key explain without deciding or authorizing?

### HBT-011 — Human review to disagreement or adjudication
- Are reviewer identity, independence and scope recorded?
- Can dissent and unresolved disagreement persist?
- Are adjudication and authorization distinct from factual evaluation?
- Is there a route to challenge the adjudicator or review process?

### HBT-012 — Evaluation to verification claim
- Is the test oracle independent of the system under test?
- Is ground truth independently established and itself challengeable?
- Are thresholds, measurement methods and failure criteria specified?
- Does a local pass avoid implying global safety or certification?

### HBT-013 — Evidence and conclusions to external handoff
- Does the handoff preserve original identity, provenance, limitations and uncertainty?
- Are original source, handoff record and reconstruction clearly labeled?
- Are authority and permission boundaries preserved across recipients?
- Can the receiving party identify what was not examined?

### HBT-014 — Evidence record to retention, recovery or retirement
- Are retention, recovery, archival and retirement distinct operations?
- Who may authorize each operation and under what scope?
- Are deletion, expiration and loss independently recorded?
- Can recovery restore an earlier record without erasing subsequent history?

### HBT-015 — Failure or contradiction to preserved challenge record
- Can failures be recorded when ordinary evidence storage is unavailable?
- Are failed attempts, contradictory observations and reviewer dissent retained?
- Is the original event separated from later interpretation?
- Can the system preserve evidence of its own inability to preserve evidence?

## 4. Candidate cross-transition properties

The following properties may need to remain coherent across multiple transitions. Their existence as implemented HOUND-01 mechanisms is NOT ESTABLISHED.

| Property | Challenge question |
|---|---|
| Identity | Does the subject remain correctly identified across transformations and handoffs? |
| Provenance | Can each claim be traced to its source and transformation history? |
| Integrity | Can unauthorized or accidental modification be detected? |
| Permission | Does legitimate authority remain scoped, current and revocable? |
| Uncertainty | Does uncertainty survive summarization, inference and translation? |
| Meaning | Does the translated representation preserve material semantics? |
| Operational state | Can actual state be distinguished from reported state? |
| Independence | Are evidence, oracle, reviewer and verification paths meaningfully independent? |
| Privacy | Are evidence preservation and privacy obligations reconciled explicitly? |
| Human comprehension | Can a human understand what happened, what is unknown and what is authorized? |

A shared property does not imply a single shared control. Separate mechanisms may be required.

## 5. Provisional many-to-many finding map

All mappings below are RECONSTRUCTED or INFERRED. They indicate potential relevance, not proof of original architecture or defects.

| Finding | Candidate transitions |
|---|---|
| IDC-001 | HBT-001, 002, 005, 006, 007, 008, 013 |
| IDC-002 | HBT-003, 005, 013, 014, 015 |
| IDC-003 | HBT-012, 011, 015 |
| IDC-004 | HBT-007, 008, 002, 009, 013, 014 |
| IDC-005 | HBT-004, 005, 001, 002, 006 |
| IDC-006 | HBT-006, 012, 015, 009, 011 |
| IDC-007 | HBT-008, 009, 003, 013, 014, 015 |
| IDC-008 | HBT-010, 013, 006, 011 |
| IDC-009 | HBT-004, 009, 002, 003, 014 |
| IDC-010 | HBT-011, 010, 012, 015 |
| IDC-011 | HBT-003, 014, 013, 015 |
| IDC-012 | HBT-011, 012, 015 |
| IDC-013 | HBT-001, 002, 005, 006 |
| IDC-014 | HBT-003, 013, 014, 004, 015 |
| IDC-015 | HBT-007, 008, 009, 006, 012, 015 |

## 6. Candidate omitted transitions

These are prompts for omission testing, not assertions that HOUND-01 contains or requires each function:

- System initialization and identity establishment.
- Configuration and policy changes.
- Component and dependency updates.
- Credential issuance, rotation and expiration.
- Delegation between actors.
- Source availability or identity changes.
- Concurrent investigations sharing resources.
- Administrative intervention.
- Shutdown and restart.
- Destruction or loss of external dependencies.

An omitted transition should be added only when supported by source evidence, a concrete operational scenario, or an independently reproducible challenge. Preserve the reason for inclusion or exclusion.

## 7. Proposed transition record schema

The following is a proposed schema for future traceability. It is not an existing HOUND-01 feature or source-verified data model.

```text
transition_id
transition_version
source_state
destination_state
trigger
input_references
output_references
actor_identity
authority_reference
permission_scope
preconditions
postconditions
evidence_obligations
custody_effect
provenance_effect
meaning_preservation_requirements
resource_constraints
failure_conditions
abstention_conditions
recovery_conditions
human_understanding_requirements
verification_method
review_status
unresolved_questions
```

## 8. Review and falsification requirements

Independent reviewers should:
1. Reconstruct the transition graph without relying on this inventory's grouping.
2. Compare the independently reconstructed graph with HBT-001 through HBT-015.
3. Identify missing actors, dependencies, state changes and authority boundaries.
4. Challenge every claimed shared property with counterexamples.
5. Identify findings that do not fit the proposed transition model.
6. Identify transitions that require multiple independent controls.
7. Identify proposed transitions that have no source or operational justification.
8. Preserve incompatible interpretations and unresolved questions.

## 9. Disposition

- Provisional transitions: 15.
- Source-confirmed transitions: 0 established by this package.
- Candidate cross-transition properties: 10.
- Finding mappings: reconstructed/inferred.
- Candidate omitted transitions: open investigation prompts.
- Architecture verification: NOT TESTED.
- Reality challenge: NOT STARTED.
- Independent review: NOT ESTABLISHED.

**YELLOW | PREPARATION ONLY.**
