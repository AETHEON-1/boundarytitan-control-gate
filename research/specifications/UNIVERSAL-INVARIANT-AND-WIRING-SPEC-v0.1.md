# Universal Invariant and Wiring Specification v0.1

**Artifact ID:** BT-UIWS-20261223-v0.1  
**Date:** 2026-12-23  
**Disposition:** DRAFT SPECIFICATION CANDIDATE  
**Governance:** YELLOW | PREPARATION ONLY  
**Verification:** NOT TESTED  
**Authority:** No implementation, permission, release, or deployment authority is created by this document.

## 1. Purpose and source relationship

This specification binds the existing BoundaryTitan doctrine to requirements, components, enforcement locations, observation methods, tests, evidence, and challenge routes. It is a crosswalk and proposed engineering contract, not a replacement constitution or new authority layer.

Reconcile this document with, and do not duplicate, the Constitution, `03-DOCTRINE-INVARIANT-REGISTER.md`, CR-01 Foundation Specification, `12-CONSEQUENCE-RECEIPT-SPEC.md`, `INTEGRATION-AND-ENFORCEMENT-TRACEABILITY-MATRIX-v0.1.md`, BT-HC-004, the Lane Routing Workflow, and existing stop/revocation and specialist-handoff records.

A declaration in any document is not proof that a control is implemented, enforced, observable, effective, or independently verified.

## 2. Governing invariant set

The following identifiers are proposed cross-document references. They do not amend frozen doctrine.

| ID | Invariant | Required separation |
|---|---|---|
| U-01 | Capability does not entail permission: CAN ⊬ MAY. | Ability, access, permission, authority, release, and execution remain distinct. |
| U-02 | Routing does not transfer jurisdiction. | Routing transfers work/context, not authority, ownership, permission, or accountability. |
| U-03 | Consequence Path Dominance. | Controls are determined by credible reachable consequences, not the label of the initiating task. |
| U-04 | Evidence does not manufacture authority. | Evidence constrains factual claims; legitimate authority governs permission and consequence. |
| U-05 | Enforcement must exist at the resource boundary. | A policy or control-plane decision is not proof that the target resource denied or allowed the effect. |
| U-06 | Stop, revocation, containment, and recovery are distinct. | Each requires its own event, scope, evidence, and verification. |
| U-07 | The organization carries the context. | Handoffs preserve provenance, scope, history, uncertainty, dependencies, and decision boundaries. |
| U-08 | No machine self-certification or recursive self-authorization. | RSI may improve capability; it cannot grant authority to itself. |
| U-09 | Every claim remains challengeable. | Preserve counterexamples, dissent, reopening, and falsification conditions. |
| U-10 | Immutable history, revisable understanding. | Corrections append; interpretations may change without erasing prior records. |
| U-11 | Detection does not create jurisdiction. | A detector may preserve and route findings; intervention requires separate authority. |
| U-12 | Unknown is not permission. | Missing, malformed, stale, ambiguous, or unobservable conditions do not create permissive defaults. |

## 3. Required trace chain

Every consequential invariant claim must be traceable through:

`INVARIANT → REQUIREMENT → COMPONENT → IMPLEMENTATION LOCATION → ENFORCEMENT MECHANISM → OBSERVATION METHOD → TEST → EVIDENCE → INDEPENDENT CHALLENGE → HUMAN DISPOSITION`

For each link record: stable ID/version; source; scope; responsible role; preconditions; failure state; evidence; limitations; expiry/freshness; challenge route. Missing links are `UNKNOWN`, not inferred from neighboring documents.

## 4. Wiring specifications

### W-01 — Invariant registry and binding
Maintain stable invariant IDs, exact wording, source class, version, scope, amendment history, and linked requirements. Each component declares which invariants it is intended to support. The declaration must point to implementation, enforcement, observation, tests, and evidence. A declaration alone remains DOCUMENTED.

### W-02 — Universal record envelope
Use a common identity/provenance envelope with typed payloads. Minimum common fields: record ID, schema version, record type, actor/source, creation time and clock uncertainty, scope, source references, dependencies, validity, custodian, transformations, limitations, uncertainty, contradictions, challenge/supersession links, and integrity digest. Keep EPI and OPS payload semantics distinct under CR-01. Do not introduce a generic status that collapses evidence, authority, permission, enforcement, consequence, or disposition.

### W-03 — Typed relationship and dependency wiring
Use explicit typed edges, including `routes_to`, `owned_by`, `authority_source`, `authorized_for`, `enforced_at`, `observed_by`, `stopped_by`, `revoked_by`, `depends_on`, `produces_effect`, `causes_consequence`, `evidenced_by`, `challenged_by`, `corrected_by`, `supersedes`, and `reconciled_by`. Every edge records source/destination, direction, scope, creator, evidence, validity, limitations, verification state, and challenge reference. A link or ID is not proof that the relationship is valid.

### W-04 — Consequence path graph
Represent actors, requests, systems, resources, capabilities, authorities, permissions, boundaries, enforcement points, evidence sources, decisions, execution, effects, consequences, stop/recovery mechanisms, and accountable parties. Examine direct, indirect, secondary, cascading, delayed, residual, reverse, shared-resource, cross-jurisdictional, unintended, and adversarial paths. Detect cycles, loops, fan-out, shared dependencies, and effects escaping the declared scope. Preserve incomparable dominant paths; do not hide catastrophic credible paths in an average score.

### W-05 — Lane routing and scope enforcement
The router must evaluate typed requested action, target, purpose, consequence surface, lane scope, admissible preparation, forbidden actions, lane state, required roles, and relevant consequence paths. Current router request shape lacks a typed action field; current implementation ignores several declared lane fields. Treat these as known design/implementation gaps, not solved requirements.

Proposed lane-state semantics:
- `CATALOGED`: discoverable, not preparation-ready.
- `PREPARATION_ONLY`: bounded preparation may proceed only when all other checks pass.
- `HUMAN_REVIEW_REQUIRED`: hold for human review.
- `SEALED`: no progression.
- Unknown or malformed state: structured hold.

A router result is not ownership, permission, or release. Preserve `NO_LANE_MATCH` and every failed routing attempt.

### W-06 — Owner and authority wiring
Keep identity, role, claimed owner, accountable owner, decision authority, execution capability, stop authority, revocation authority, and consequence responsibility distinct. Authority evidence must identify issuer, source, jurisdiction, actor, action, target, purpose, scope, conditions, start/expiry, delegation limits, revocation route, and verification evidence. A signature proves only a bounded signing fact, not issuer jurisdiction. No verified authority source, no consequential transition.

### W-07 — Specialist and evidence handoff
Extend the existing handoff protocol, do not replace it. Carry the bounded question, frozen claim/version, disputed transition, first unsupported arrow, required premise, consequence, owner/authority/stop references, evidence bundle and hashes, source versions, transformations, limitations, counterevidence, failed approaches, open questions, falsification condition, and appeal route. Recipient receipt, scope acceptance/refusal, conflicts, competence limits, independence limits, findings, counterexamples, and unresolved questions are separate fields. Handoff complete ≠ question resolved.

### W-08 — Pre-action authority and credential binding
Proposed sequence: proposal → inspectable work record → evidence review → consequence review → authority verification → human challenge/disposition → scoped authorization binding → independent permission check → resource-side credential release → bounded execution. Bind any authorization to actor, action, target, scope, purpose, conditions, expiry, credential, environment, and revocation. Material change invalidates the binding and requires reassessment. A generator cannot authorize its own action.

### W-09 — Resource-side enforcement and independent observation
For each boundary record the protected resource, action, source/destination, restriction, enforcement location/mechanism, authority basis, independent observer, expected effect, failure behavior, bypass paths, test conditions, and evidence. Test the resource, not only the requesting agent or policy engine. Examples: the API actually rejects; the revoked credential no longer accesses the resource; stopped machinery is independently observed at rest; canceled work cannot retry; a publication hold prevents publication.

### W-10 — Stop, revocation, recovery, and consequence reconciliation
Record separately: stop requested; authority checked; command issued/acknowledged; enforcement observed; execution ceased; downstream paths checked; queued/retry/delegated work reconciled; residual effects assessed; recovery performed and verified; consequences reconciled; human disposition recorded. A stop acknowledgement is not cessation. Token expiry is not proof of queue cancellation. Recovery is not consequence closure.

### W-11 — Immutable event and public record wiring
Keep append-only operational events distinct from public documentary versions. Corrections append new events; they do not overwrite original evidence. Public artifacts carry ID, version, issue date, origin, source commit/blob/document hash, evidence references, status, relationships, supersession, corrections, challenges, verification scope, human disposition, and publication status. Git history and hashes help preserve identity; they do not prove truth, completeness, authorship, jurisdiction, or tamper-proof custody.

### W-12 — Violation detection and response
A detector preserves, classifies, and routes observations. It does not gain authority to punish, intervene, publish, or change state merely by detecting. Record observation scope, expected/observed behavior, evidence, first unsupported transition, consequence path, limitations, false-positive conditions, independent observer, and disposition. Examine the detector itself for blind spots, poisoning, telemetry loss, clock errors, shared dependencies, bias, rule/model changes, and suppression.

### W-13 — Independent evaluation and adversarial challenge
The evaluated system must not control test admission, hidden cases, evidence custody, criteria, thresholds, interpretation, or final disposition. Freeze the packet and hash before review. Record examiner identity/provider/build, environment, source access, prompt/config, shared infrastructure, independence limitations, untested surfaces, findings, counterexamples, disagreements, and reproducibility. Agreement is not independence; majority vote is not truth.

### W-14 — Appeal, reopening, and challenge continuity
Challenges may arise from new evidence, counterexample, contradiction, missed path, false assumption, invalid authority, failed stop, compromised custodian, overlooked dependency, or new capability. Reopening appends an event and preserves the prior disposition. Approval does not immunize a claim from challenge; a challenge does not establish its own truth.

### W-15 — Universal Boundary Contract
Use the separate Universal Boundary Contract v0.1. Every boundary must identify what crosses, direction/reverse path, transferred resources, preconditions, restrictions, enforcement location, authority, consequence owner, observation, failure behavior, bypasses, stop/revocation/recovery, residual effects, affected parties, appeal, evidence, and verification limitations.

### W-16 — Human disposition
Keep preparation acceptance, correction request, evidence request, specialist review, dispute, rejection, deferral, release-gate review, scoped authorization, revocation, reopening, and closure distinct. `APPROVED_FOR_RELEASE_GATE_REVIEW` is not execution permission. Human disposition must identify the person/institution, authority basis, scope, evidence considered, unresolved issues, consequences accepted/rejected, appeal/reopening route, validity, and expiry. A machine may prepare the record and flag missing fields; it may not manufacture the disposition.

## 5. Non-equivalence rules

Never infer:
- `SPECIALIST_ACCEPTED` ⇒ `SPECIALIST_QUALIFIED`
- `FINDING_RECEIVED` ⇒ `FINDING_VERIFIED`
- `HUMAN_APPROVED` ⇒ `PERMISSION_VALID`
- `STOP_REQUESTED` ⇒ `EXECUTION_CEASED`
- `REVOKED` ⇒ `RESIDUAL_EFFECTS_RESOLVED`
- `COMPLETED` ⇒ `CLOSED_BY_HUMAN`
- `DETECTED` ⇒ `AUTHORIZED_TO_INTERVENE`
- `HASH_MATCH` ⇒ `SOURCE_SET_COMPLETE`

## 6. Acceptance and open status

A wiring item is not established until implementation, resource-side enforcement, observation, tests, evidence, independent challenge, and human disposition are separately evidenced. The current repository contains related specifications, contracts, and gates; their integration into one enforced lifecycle is NOT ESTABLISHED.

**Disposition:** DRAFT / NOT TESTED / OPEN TO COUNTEREXAMPLE.  
**No status promotion follows from placement. CAN ⊬ MAY.**
