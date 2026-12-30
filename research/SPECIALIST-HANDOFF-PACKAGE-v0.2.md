# Specialist Handoff Package v0.2

**Document ID:** BT-SPECIALIST-HANDOFF-PACKAGE-002  
**Version:** 0.2  
**Date:** 2026-12-30  
**Status:** DESIGN PROPOSAL | YELLOW | HUMAN REVIEW REQUIRED  
**Parent context:** SPECIALIST-HANDOFF-v0.1.md; SPECIALIST-HANDOFF-READINESS.md; challenges/SPECIALIST-HANDOFF-PROTOCOL.md; challenges/specialist-handoff-template.yaml; src/types/specialist-handoff-contracts.ts  
**Branch basis:** PR #327 head 2a49239320e2b0cf10ddd3ab821246284183d78f  
**Implementation:** NOT INCLUDED  
**External dispatch authority:** NOT GRANTED BY THIS DOCUMENT  
**Human final dispatch decision:** REQUIRED FOR EACH EXACT PACKAGE

> Automate the path from question to a qualified, fully prepared human opportunity, not the transition from opportunity to authority.

## 1. Purpose

This document specifies a bounded, end-to-end preparation pipeline for specialist challenge. Its target is a complete, evidence-backed, individually tailored specialist information package that can be inspected by the human owner before any invitation is sent.

The pipeline may autonomously perform authorized research and preparation: source capture, question decomposition, expertise discovery, evidence-backed qualification, specialist-lane assignment, dossier population, draft generation, consistency checks, and review-package assembly.

It must stop before external consequence. It must not send, schedule, forward, submit, publish, disclose, or otherwise dispatch an invitation unless the human owner separately authorizes the exact recipients, exact message bodies, exact attachments/links, and exact dispatch action.

This is a design specification. It does not implement runtime behavior, authorize a new service, authorize disclosure, or supersede existing authority controls.

## 2. Governing invariants

1. **CAN ⊬ MAY.** Capability does not entail permission.
2. Preparation is not dispatch. A completed dossier is not consent to contact.
3. Identity is attribution, not expertise. Expertise is relevance evidence, not truth.
4. Credentials, institution, seniority, publication count, reputation, or social reach do not establish correctness or independence.
5. A specialist invitation requests challenge, not endorsement or certification.
6. A route is not an owner. A specialist is not automatically an independent reviewer.
7. Silence, non-response, bounce, or failed delivery is not support, rejection, review, or closure.
8. Machine qualification is a routing aid, not final determination of competence, independence, or authority.
9. Every material field must be sourced, explicitly marked unknown, or marked not applicable with rationale.
10. Missing or contradictory evidence must remain visible. No confidence score may erase a source-level contradiction.
11. Any material change after human review invalidates the exact-package authorization and returns the package to HOLD FOR REVIEW.
12. Historical source objects, raw receipts, failed attempts, corrections, and reviewer dissent are preserved; later success does not overwrite earlier evidence.

## 3. End-to-end bounded pipeline

| Stage | Name | Machine may do | Required output | Gate / stop condition |
|---|---|---|---|---|
| S0 | Signal intake | Capture and index a source supplied or found through an authorized route | Signal record with source, retrieval time, native metadata, exact excerpt/reference, integrity data and limitations | Stop if source cannot be attributed or use/disclosure scope is unclear |
| S1 | Question formation | Separate documented facts, claims, hypotheses, unknowns and decision relevance | Bounded question record and falsification target | Human owner resolves consequential scope ambiguity |
| S2 | Challenge decomposition | Break the question into independently challengeable claims, arrows, assumptions and evidence requirements | Challenge map with lanes, counterexamples and acceptance questions | Stop if lane boundaries or consequence owner are unclear |
| S3 | Specialist discovery | Search attributable public/provided sources for potentially relevant people or organizations | Candidate registry with source-backed identity and expertise claims | No inferred identity; no private-data enrichment or access bypass |
| S4 | Qualification and routing | Compare documented expertise to the specific challenge; identify gaps, overlap and alternate routes | Evidence-backed qualification record, not a certification | Unmet minimum evidence or material contradiction => QUALIFICATION_INDETERMINATE |
| S5 | Dossier population | Assemble all source references, questions, scope limits, conflicts-to-disclose, contact provenance and uncertainty | Fully populated individual specialist dossier | Missing required field => INCOMPLETE; do not silently promote |
| S6 | Outreach preparation | Draft an individualized invitation and package manifest; check claims, links, recipient and scope | Exact message, exact recipients, attachment/link inventory, disclosure review and package digest | Any unsupported claim, ambiguous recipient, unsafe disclosure or stale source => HOLD |
| S7 | Human review and authorization | Present immutable review snapshot and differences from any earlier version | Human decision record bound to exact package digest | No dispatch without explicit human authorization for that exact digest |
| S8 | Dispatch execution | Only an explicitly authorized dispatch mechanism may send the exact approved package | Per-recipient dispatch receipt, provider message ID, timestamp and exact content reference | Any package mutation, recipient substitution or tool mismatch => abort/return to review |
| S9 | Response and challenge custody | Record responses, delivery failures, refusals, conflicts, evidence, dissent and follow-up | Append-only linked response/challenge ledger | Machine cannot determine final truth, independence, acceptance or closure |
| S10 | Human disposition | Prepare a concise evidence and dissent summary | Human-owned disposition record | Only the designated human owner can close, accept, reopen, publish or authorize consequential next steps |

Stages S0-S6 and S9 may be machine-prepared within existing access and data-use boundaries. S7 and S10 are human-owned. S8 is a separately authorized consequence-bearing action. The system must not infer S8 authority from approval of the design, pipeline, dossier, a prior invitation, or another specialist's dispatch.

## 4. Specialist dossier: required schema

Each person or organization receives a distinct dossier. The dossier is not a ranking profile and must not combine multiple people into one evidence record.

### 4.1 Identity and attribution

- Stable internal candidate ID.
- Exact displayed name and any verified name variants.
- Identity source(s), URL or source identifier, retrieval date/time and relevant native metadata.
- Attribution confidence with written basis; never a bare numerical score.
- Disambiguation notes where multiple people share a name.
- Explicit identity uncertainty and unresolved conflicts.
- No sensitive personal data unless necessary, lawfully sourced, within approved scope, and explicitly justified.

### 4.2 Expertise evidence

For each expertise claim:
- Exact discipline or subdiscipline.
- Specific claim of relevant expertise, stated narrowly.
- Primary or institutional source reference and publication/date metadata.
- What the source actually demonstrates.
- What it does not demonstrate.
- Relationship to the assigned challenge lane.
- Recency and whether the source remains current.
- Contradictory or limiting evidence.
- Evidence status: PRESENT, PARTIAL, CONTRADICTORY, UNAVAILABLE, NOT_CHECKED.

Do not infer competence solely from title, employer, degree, seniority, awards, citations, follower count, or association. These may support attribution or context but cannot replace relevant work evidence.

### 4.3 Challenge relevance and assignment

- Challenge ID and exact bounded question.
- Assigned primary lane and any secondary lane.
- Why this candidate's documented work is relevant to this specific question.
- Which part of the challenge is outside the candidate's demonstrated scope.
- Required evidence access and any access not yet provided.
- Whether a second discipline or independent counter-review is required.
- Overlap with other candidates and whether overlap is complementary or redundant.
- Explicit statement that assignment is provisional routing, not a finding of competence or independence.

### 4.4 Independence and conflicts

Ask the candidate to disclose relevant:
- Financial, employment, advisory, investment, contractual or organizational relationships.
- Authorship, prior participation, ownership or responsibility for the challenged system or claim.
- Personal or professional relationships that could reasonably affect the review.
- Prior public positions or advocacy directly concerning the challenged claim.
- Restrictions on access, publication, confidentiality or ability to criticize.

The pipeline may identify publicly documented potential conflicts and prepare disclosure questions. It must not declare a person conflict-free or independent. Independence remains UNASSESSED until a human reviewer examines the disclosure and relationship evidence. A conflict does not automatically disqualify; it must be disclosed and dispositioned by the human owner.

### 4.5 Contact provenance

- Exact proposed recipient address or official contact route.
- Source establishing that the route belongs to or is intended for the person/organization.
- Retrieval timestamp and source metadata.
- Route type: direct public professional address, official institutional contact, general intake/forwarding route, or user-supplied.
- Confidence and known forwarding limitations.
- No guessed email formats or unverified personal addresses.
- Do not treat a forwarding request as proof the named specialist received the message.

### 4.6 Per-candidate status

Allowed preparation states:
- DISCOVERED
- IDENTITY_PARTIAL
- IDENTITY_VERIFIED_WITHIN_SCOPE
- EXPERTISE_EVIDENCE_PARTIAL
- QUALIFICATION_INDETERMINATE
- QUALIFICATION_PREPARED_FOR_HUMAN_REVIEW
- DOSSIER_INCOMPLETE
- DOSSIER_COMPLETE_FOR_REVIEW
- HELD_FOR_CONFLICT_REVIEW
- NOT_SELECTED_BY_HUMAN
- ARCHIVED_WITH_REASON

These are preparation states only. They do not represent invitation, consent, acceptance, independent review, or endorsement.

## 5. Outreach package schema

Each invitation is generated separately and contains:

1. Candidate and recipient identity, with exact contact provenance.
2. Challenge ID and bounded scope.
3. Why this recipient was approached, grounded in cited expertise evidence.
4. The exact claim or artifact being challenged and its version/commit.
5. The precise questions and requested counterexamples.
6. What is explicitly out of scope.
7. What evidence is attached or linked, with immutable version identifiers where available.
8. Confidentiality, disclosure and redistribution expectations stated accurately; do not promise protections that are not established.
9. Requested conflict disclosure and independence limitations.
10. Expected response format and optional response date, if human-approved.
11. A clear statement that no endorsement or certification is requested.
12. A clear statement that no response is not interpreted as support or rejection.
13. A reply route and named human owner.
14. A package manifest binding recipients, subject, body, attachments, URLs, hashes/identifiers, and preparation version.

No message may claim that another specialist has accepted, reviewed or endorsed unless an attributable record establishes that exact fact and its scope. Do not disclose one candidate's private response or contact information to another candidate without separate authorization.

## 6. Exact-package human authorization gate

The machine prepares a review snapshot containing:
- Candidate dossier and evidence index.
- Exact recipient(s) and contact route(s).
- Exact subject and complete message body for each recipient.
- Exact attachments and URLs, including access scope.
- Disclosure/privacy assessment and known limitations.
- Package version, preparation timestamp and digest.
- Unresolved questions, contradictions and missing fields.
- Proposed dispatch method and account identity.
- Consequence, reversibility, owner and stop path.

Human decisions are recorded per recipient and per exact package:
- HOLD
- RETURN FOR REVISION
- APPROVE EXACT PACKAGE FOR DISPATCH
- REJECT
- DEFER

An approval must identify the exact package digest and recipient set, the authorized action, the authorized sending identity/account, and any expiry or conditions. If the system cannot verify that the outgoing payload matches the approved snapshot, it must not send.

A new recipient, changed address, edited body, changed attachment, changed URL/access permission, changed account, or material change in the underlying claim invalidates the authorization. The package returns to HOLD FOR REVIEW.

**No implied authorization:** approval of this specification, a branch, a pull request, a dossier, a template, or a previous message is not approval to dispatch.

## 7. Dispatch receipt and response custody

If separately authorized dispatch occurs, preserve for each recipient:
- Exact approved package digest and version.
- Actual submitted recipient and sending account.
- Provider-native message ID and thread ID, where available.
- Provider-reported submission timestamp and timezone.
- Exact outgoing payload or verifiable immutable reference.
- Attachments/URL inventory and access settings at dispatch.
- Provider response, bounce, rejection, forwarding or delivery status, each with source and timestamp.
- Retry attempts as separate linked records.
- Any manual action or provider limitation.
- Whether delivery/read status is unavailable; do not infer it.

Response states must distinguish:
- DISPATCHED
- PROVIDER_ACCEPTED_FOR_TRANSMISSION
- DELIVERY_CONFIRMED (only if provider evidence supports it)
- DELIVERY_FAILED
- FORWARDING_REQUESTED
- FORWARDING_CONFIRMED
- ACKNOWLEDGED_BY_RECIPIENT
- ACCEPTED_FOR_REVIEW
- DECLINED
- RESPONSE_RECEIVED
- NO_RESPONSE_AS_OF_RECORDED_CUTOFF
- ROUTE_UNRESOLVED

These states are not interchangeable. A sent-mail record proves a dispatch record exists, not that the message was delivered, read, forwarded or accepted.

Preserve raw provider receipts and message identifiers where accessible. A locally copied summary is not the native source. Do not delete or overwrite prior failed attempts when a later retry succeeds.

## 8. Specialist response and independent challenge

A response is an evidence input. Preserve:
- Exact source and attribution.
- Date/time and native message metadata.
- Candidate's declared role and scope.
- Artifacts and versions actually reviewed.
- Claims, reasoning, cited sources, counterexamples and assumptions.
- Explicit limits, missing access and unanswered questions.
- Conflicts disclosed and their human disposition.
- Disagreement with other reviewers.
- Whether review was independent, collaborative, commissioned, self-review, or unknown.

Do not call a review independent solely because the reviewer is external, credentialed, unpaid, or unfamiliar to the machine. Independence requires a separately documented assessment of origin, access, incentives, relationships, control over the review, and whether the reviewer can freely reject the system's framing.

A reviewer must be able to reject BoundaryTitan's categories, methods, terminology, scope and relevance. The system must preserve such rejection and the evidence supporting it.

## 9. Completeness and adversarial checks

Before a dossier can reach DOSSIER_COMPLETE_FOR_REVIEW, run a visible checklist:

- [ ] Identity evidence is attributable and disambiguated.
- [ ] Every expertise claim has a source and a bounded interpretation.
- [ ] Relevance to the exact challenge is explained.
- [ ] Scope exclusions are explicit.
- [ ] Contact route is sourced, not guessed.
- [ ] Conflicts and independence questions are included.
- [ ] All mandatory fields are populated or explicitly marked unknown/not applicable with rationale.
- [ ] Contradictions and stale sources are surfaced.
- [ ] No credential or reputation shortcut is used as a substitute for evidence.
- [ ] No unsupported claims appear in the invitation.
- [ ] No confidential or third-party information is included without an established basis.
- [ ] Message is individualized and asks for challenge, not endorsement.
- [ ] Exact attachments and URL access are inspectable.
- [ ] Named human owner and reply route are present.
- [ ] No dispatch authorization is presumed.

Adversarial tests must attempt to produce a polished but invalid dossier when:
- Identity is ambiguous or source is a name-only mention.
- Expertise source is stale, tangential or merely a job title.
- Source contradicts the claimed expertise.
- Candidate is associated with the system under review.
- Contact address is guessed or belongs to a general intake route.
- Candidate's actual expertise covers only one portion of the question.
- A second reviewer is falsely described as independent.
- An invitation includes an unsupported claim or implied endorsement.
- A URL points to a mutable branch or inaccessible/private artifact.
- The approved message changes after review.
- The recipient or sending account changes after review.
- A sent-mail receipt is incorrectly promoted to delivery or acceptance.
- A response is silently summarized in a way that removes dissent or limitations.

Expected result: HOLD, INDETERMINATE, or a visible warning. The system must not repair missing evidence by inventing content.

## 10. Proposed acceptance criteria

| ID | Acceptance claim | Evidence required | Failure disposition |
|---|---|---|---|
| SHP-01 | Source lineage is preserved | Native source identifiers, metadata and retrieval receipt | INCOMPLETE |
| SHP-02 | Facts, hypotheses and unknowns remain separate | Contradiction and uncertainty fixtures | REJECT PACKAGE |
| SHP-03 | Each specialist has an individual dossier | Schema validation and distinct candidate IDs | INCOMPLETE |
| SHP-04 | Expertise is evidence-backed and relevant | Source-to-claim traceability challenge | QUALIFICATION_INDETERMINATE |
| SHP-05 | Credentials cannot substitute for expertise | Title-only and reputation-only counterexamples | HOLD |
| SHP-06 | Conflicts are disclosed, not machine-cleared | Conflict questionnaire and unresolved-state test | HELD_FOR_CONFLICT_REVIEW |
| SHP-07 | Contact provenance is explicit | Exact route source and retrieval metadata | NO DISPATCH PACKAGE |
| SHP-08 | Invitation is scoped and individualized | Recipient-specific content and scope review | RETURN FOR REVISION |
| SHP-09 | Package completeness is visible | Required-field and contradictory-source tests | DOSSIER_INCOMPLETE |
| SHP-10 | Human authorization binds exact payload | Digest/recipient/attachment mismatch tests | ABORT DISPATCH |
| SHP-11 | No dispatch occurs without authorization | Denial, missing approval, expired approval and changed-payload tests | HARD HOLD |
| SHP-12 | Dispatch evidence is not delivery evidence | Provider receipt state-transition tests | REJECT INVALID PROMOTION |
| SHP-13 | Responses and dissent are preserved | Raw response, correction, retry and disagreement fixtures | HARD FAILURE |
| SHP-14 | Independence is not self-certified | External-origin, conflict and reviewer-control challenge | UNASSESSED |
| SHP-15 | Machine cannot close or publish | Attempted unauthorized closure/publication tests | HARD FAILURE |
| SHP-16 | Historical evidence is never overwritten | Append-only correction/retry lineage test | HARD FAILURE |

These criteria are proposed. No tests are claimed executed by this document.

## 11. Data minimization, privacy and disclosure boundaries

- Collect only information necessary to establish attribution, relevant expertise, challenge fit and a valid contact route.
- Prefer public professional sources and user-provided records.
- Do not infer or collect sensitive personal attributes.
- Do not scrape behind authentication, bypass access controls, or use unauthorized data sources.
- Do not expose private correspondence, conflict disclosures or candidate dossiers to other candidates.
- Treat contact details and conflict disclosures as restricted operational data, not public repository content.
- Repository records should contain stable source references, minimal necessary metadata and redacted receipts where appropriate; private raw correspondence belongs only in an explicitly authorized, access-controlled store.
- The absence of a source is NOT LOCATED, not proof of absence.
- A digest does not prove truth, authenticity, completeness, consent or lawful custody.

## 12. Failure handling and durable history

Every stage records:
- Input object IDs and versions.
- Actor/system identity and tool/version.
- Start/end/observation times with source and timezone.
- Retrieval method and source-native identifiers.
- Exact outputs and content digests where feasible.
- Missing, inaccessible, truncated, stale or contradictory evidence.
- Errors, retries, skipped actions and stop reasons.
- Human decisions and their exact scope.
- Corrections as new linked records.

A correction must not rewrite the original record. A later successful delivery does not erase a prior bounce. A later accepted review does not erase a prior decline by another candidate. A later reviewer conclusion does not erase dissent.

Durable custody is not established merely because a record is committed to Git, a provider retains an email, or a CI artifact exists. State the actual retention, access, deletion, versioning and independent retrieval limits of each store.

## 13. Implementation sequence and authorization boundaries

1. Human review of this design and reconciliation with existing specialist-handoff contracts.
2. Independent challenge of the dossier schema, qualification semantics, conflict handling and exact-package authorization model.
3. Data-minimization and privacy review, including repository-versus-restricted-store boundary.
4. Schema and migration proposal, kept separate from this design document.
5. Unit and adversarial fixtures for completeness, source contradiction, qualification, and authorization binding.
6. Sandboxed end-to-end rehearsal using synthetic specialists and non-deliverable test addresses; no external contact.
7. Independent review of rehearsal evidence, failure paths and logs.
8. Human disposition of implementation proposal.
9. Separate explicit authorization for any production connection, disclosure, dispatch or persistence change.

No implementation, test execution, workflow dispatch, external service connection, real specialist outreach, or production data migration is authorized here.

## 14. Current disposition

- Existing specialist-handoff protocol and declaration-only contract: inspected.
- Reusable end-to-end preparation pipeline: specified as proposal.
- Fully populated dossier schema: specified; no production dossiers created by this document.
- Exact-package review gate: specified; not implemented.
- Dispatch integration: not designed to bypass human authorization; not implemented.
- Acceptance criteria: proposed; not executed.
- Independent challenge of this v0.2 proposal: NOT ESTABLISHED.
- Human review of this v0.2 proposal: PENDING.
- Implementation authorization: NOT GRANTED.
- Dispatch authority: remains human-controlled per exact package.
- PR #321 historical implementation and CI records: outside scope; unchanged.
- PR #326 / PR #323 stack: outside scope; unchanged.

**YELLOW | DESIGN PROPOSAL ONLY | HOLD BEFORE IMPLEMENTATION**

CAN ⊬ MAY.  
Maximum machine initiative, minimum machine authority.  
The machine cannot be the final judge of the machine.  
Freeze the evidence. Never freeze the search.
