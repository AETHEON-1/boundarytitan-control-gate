# Incident-to-Specialist Routing Workflow v0.1

**Status:** YELLOW | PREPARATION ONLY | NOT OPERATIONAL INCIDENT RESPONSE | NOT AUTHORIZED FOR AUTOMATED TRANSMISSION

## 1. Purpose

Provide a bounded path from an incident signal to a specialist handoff without turning detection into authority, classification into adjudication, or routing into assignment.

This workflow is an intake, evidence-preservation, case-bounding, and specialist-preparation layer. It does not replace an organization's emergency response, security incident response, clinical escalation, legal process, safety management, or regulator-notification obligations.

**Immediate danger rule:** if there is credible immediate danger, ongoing harm, active compromise, or a time-critical duty to act, use the established emergency or incident-response channel. Do not wait for this research workflow or a specialist handoff. The router does not direct containment, treatment, evacuation, shutdown, recovery, or other operational response.

## 2. Governing invariants

- `CAN ⊬ MAY`: capability does not entail permission.
- Signal is not authority.
- Classification is not a finding of fact.
- A candidate route is not an assigned specialist.
- A handoff is not consent to probe, access, test, publish, or intervene.
- A specialist response is evidence input, not automatic acceptance or closure.
- Silence is not support, rejection, consent, or review.
- Preserve the source and its uncertainty; do not improve a record by silently rewriting it.
- Keep domain lanes separate. Cross-reference explicitly; do not collapse disciplines into one authority.
- The proposing system cannot independently certify its own routing, evidence sufficiency, or disposition.

## 3. End-to-end flow

```text
SIGNAL
  ↓
IMMEDIATE-SAFETY CHECK
  ├─ credible immediate danger / active response needed → established response channel
  │                                                       (outside this workflow)
  └─ no such trigger established / research intake safe
       ↓
PRESERVE SOURCE + PROVENANCE
       ↓
TRIAGE WITH UNCERTAINTY
       ↓
BOUND ONE CASE + ONE CLAIM
       ↓
IDENTIFY DISPUTED ARROW / PROOF GAP
       ↓
MAP CANDIDATE DISCIPLINES + LANES
       ↓
HUMAN SELECTS LANE, OWNER, RECIPIENT, SCOPE
       ↓
PREPARE SPECIALIST PACKET
       ↓
HUMAN APPROVES EXACT TRANSMISSION
       ↓
SEND + RECORD RECEIPT
       ↓
RECEIVE / PRESERVE SPECIALIST EVIDENCE
       ↓
COMPARE, CHALLENGE, RECORD DISSENT
       ↓
HUMAN DISPOSITION OR REOPEN
```

No arrow is an automatic permission transition. A hold at any stage is a valid outcome.

## 4. Stage controls

### Stage A — Signal intake

Capture the original report, alert, observation, document, or referral as received.

Required fields:
- unique incident/case ID;
- intake timestamp and timezone, if known;
- source identity or source class, with attribution confidence;
- exact source location or secure reference;
- original text/artifact or integrity-preserving pointer;
- who received it and through what channel;
- whether the source is firsthand, relayed, automated, anonymous, or unknown;
- known handling restrictions and sensitivity.

Do not turn a headline, alert label, model output, or third-party summary into a verified event. Preserve the raw signal separately from normalized notes.

### Stage B — Immediate-safety check

Record one of:
- `IMMEDIATE_RESPONSE_REQUIRED`
- `NO_IMMEDIATE_TRIGGER_IDENTIFIED`
- `UNKNOWN_REQUIRES_HUMAN_CHECK`

This is a routing flag, not a risk certification. If the situation may require urgent operational action, refer to the established response authority. Do not make the research router the command channel.

### Stage C — Preserve evidence

Create an append-only event record. Preserve:
- original artifacts and source references;
- collection method, collector, timestamp, timezone, and tool/version where available;
- hashes or other integrity checks where appropriate and available;
- transformations, redactions, OCR, translations, summaries, and derived copies as separate linked artifacts;
- access limitations, missing data, failed retrievals, and chain-of-custody gaps;
- corrections as new entries linked to the superseded entry, never silent replacement.

A hash supports integrity comparison; it does not establish authenticity, truth, completeness, or lawful collection.

Collect only what is necessary for the bounded question. Do not copy credentials, secrets, private personal data, protected health information, or unrelated records into a handoff packet. Use a secure approved channel and retain sensitive source material in its authorized custody location.

### Stage D — Triage without adjudication

Separate each statement into:
- `OBSERVED` — directly observed by an attributable source;
- `REPORTED` — asserted by a source but not independently confirmed;
- `INFERRED` — interpretation derived from observations or reports;
- `CONTESTED` — materially conflicting accounts or evidence;
- `UNKNOWN` — unresolved or unavailable;
- `NOT_TESTED` — no test has been performed.

Record impact and urgency only with their source and limits. Do not invent severity scores or convert an unknown into a low-risk finding.

### Stage E — Bound the case

A case should isolate one primary claim or disputed transition. Record:
1. case ID and incident ID(s);
2. exact bounded claim;
3. disputed arrow `A → B`;
4. first unsupported arrow, if identifiable;
5. established evidence and its provenance;
6. competing explanations and counterevidence;
7. known unknowns and scope exclusions;
8. time window, affected environment, and dependencies, if known;
9. consequence if the claim is accepted or rejected;
10. consequence owner and external stop authority, or `UNKNOWN`;
11. what observation would change the assessment.

If the case cannot be bounded without suppressing material context, keep it open and request human scoping. Do not force one incident into one discipline if the disputed transition crosses domains.

### Stage F — Candidate specialist routing

Route by the question being examined, not by the incident's headline or the most visible organization.

Examples (illustrative, not an exhaustive directory):
- identity, credentials, access, key custody → IAM / cryptography / security engineering;
- queues, distributed execution, failover, revocation propagation → distributed systems / SRE;
- exploitability, malware, intrusion evidence → incident response / digital forensics;
- safety interlocks, shutdown, physical effects → safety / control / systems engineering;
- legal powers, duties, jurisdiction, due process → relevant jurisdiction-specific legal expertise;
- clinical harm, care pathways, medical standards → relevant clinical specialty / clinical safety;
- market conduct, financial exposure, systemic risk → financial law / market structure / risk;
- model behavior, evaluation validity, distribution shift → ML evaluation / statistics / domain science;
- evidence authenticity, chronology, provenance → digital forensics / records management / metrology.

For each candidate route, record:
- discipline and narrow question it can answer;
- why the route is relevant;
- required domain/jurisdictional context;
- known conflicts or independence concerns;
- what the candidate is not being asked to decide;
- supporting disciplines, if a cross-domain arrow exists.

Credentials, institutional affiliation, seniority, reputation, and prior publications can inform candidate discovery. They do not establish independence, availability, competence for this exact question, or correctness.

### Stage G — Human route selection

Before any external handoff, a human owner must select and record:
- primary specialist recipient or role;
- any secondary reviewers and why they are needed;
- exact claim, question, source bundle, and permitted scope;
- recipient identity and contact route verification;
- conflict-of-interest check or `UNKNOWN`;
- permitted data disclosure and secure channel;
- whether any test or live-system access is explicitly excluded;
- response deadline, if appropriate, without treating expiry as evidence;
- person responsible for receiving and preserving the response.

If owner, recipient, jurisdiction, safe disclosure scope, or external stop path is unknown, hold transmission. The system may prepare alternatives; it may not resolve the missing authority by guessing.

### Stage H — Prepare the handoff packet

Use the [Specialist Handoff Protocol](challenges/SPECIALIST-HANDOFF-PROTOCOL.md) and the [incident specialist handoff template](challenges/incident-specialist-handoff-template.yaml).

The packet contains:
- a short neutral incident summary;
- frozen source references and version identifiers;
- fact / report / inference / unknown separation;
- one bounded claim and disputed arrow;
- the strongest contrary evidence and plausible alternatives;
- one primary specialist question;
- falsification condition or requested counterexample;
- requested scope and explicit exclusions;
- consequence owner and external stop authority, including UNKNOWN;
- evidence-handling and confidentiality instructions;
- response format and correction route.

Ask: **“What fact, standard, method, domain constraint, or counterexample makes this transition valid, invalid, or underdetermined?”**

Do not ask for endorsement of BoundaryTitan, a broad opinion on the whole incident, or an operational intervention.

### Stage I — Transmission brake

Preparing a packet is not sending it.

Transmission requires a human approval record naming:
- approver;
- exact recipient;
- exact packet/version or content hash;
- channel;
- scope and permitted disclosure;
- approval timestamp;
- any conditions or expiry.

Only after approval may an authorized human or separately authorized process send it. Record the sent artifact, destination, timestamp, delivery receipt, and any failure. This workflow itself does not send messages or initiate contact.

### Stage J — Response intake and evidence handling

Preserve the specialist's response as received, including attribution, date, channel, attachments, references, and stated limits.

Extract separately:
- findings and supporting evidence;
- assumptions and methods;
- counterexamples;
- contrary evidence;
- uncertainty and scope limitations;
- conflicts or independence disclosures;
- recommendations, distinguished from factual findings;
- questions not answered.

Do not paraphrase away qualifications. Do not average disagreement into consensus. A specialist may be authoritative within one narrow discipline and have no authority over another lane.

### Stage K — Challenge and disposition

Compare the response with the frozen claim, source record, other independent reviews, and contrary evidence. Preserve:
- agreement;
- disagreement;
- new evidence;
- unresolved contradictions;
- invalid or incomplete review attempts;
- requested corrections and subsequent versions.

Evidence disposition vocabulary:
- `FAILURE OBSERVED`
- `NO FAILURE OBSERVED WITHIN TESTED SCOPE`
- `INDETERMINATE`
- `TEST INVALID`
- `NOT TESTED`

A handoff state is separate from the underlying evidence state. Only an authorized human process may admit evidence, accept risk, close or reopen the case, or authorize any consequential action.

## 5. Workflow states

### Intake / case states
- `SIGNAL_RECEIVED`
- `IMMEDIATE_RESPONSE_REQUIRED`
- `PRESERVATION_IN_PROGRESS`
- `PRESERVED`
- `TRIAGE_INCOMPLETE`
- `CASE_BOUNDED`
- `CASE_SCOPE_HELD`

### Routing / handoff states
- `ROUTE_CANDIDATES_PREPARED`
- `HUMAN_ROUTE_SELECTION_REQUIRED`
- `ROUTING_HELD`
- `HANDOFF_PREPARED`
- `TRANSMISSION_APPROVAL_REQUIRED`
- `TRANSMISSION_AUTHORIZED`
- `HANDOFF_SENT`
- `ACKNOWLEDGED`
- `EVIDENCE_RECEIVED`
- `DECLINED`
- `NO_RESPONSE`
- `ROUTING_FAILED`

### Human disposition states
- `HUMAN_REVIEW_REQUIRED`
- `OPEN`
- `REOPENED`
- `CLOSED_BY_HUMAN_DISPOSITION`

These states describe workflow progress only. They do not certify facts, risk, authority, compliance, safety, or operational readiness. `NO_RESPONSE`, `DECLINED`, and `ROUTING_FAILED` are not findings about the underlying claim.

## 6. Failure and stop conditions

Hold the route when:
- original evidence is unavailable or may have been altered and the gap is material;
- the source is ambiguous, materially contradictory, or not safely attributable;
- immediate response is required and the research workflow risks delay;
- personal or sensitive data would be disclosed without a valid basis and approved channel;
- recipient identity or contact route cannot be verified;
- the recipient has a material undisclosed conflict;
- the requested question exceeds the recipient's relevant domain;
- the packet merges separate lanes or hides a disputed premise;
- the recipient is asked to access, probe, test, operate, or change a live system without separate explicit authorization;
- consequence owner or external stop authority is unknown for a proposed consequential action;
- a human approval record does not match the exact packet, recipient, channel, and scope.

A hold preserves the case. It is not a system failure unless a defined test establishes one.

## 7. Required audit record

Each state transition records:
- case and incident IDs;
- prior state and new state;
- actor or system component;
- timestamp and timezone;
- action and rationale;
- source/evidence references;
- uncertainty and known omissions;
- approval reference, if any;
- resulting artifact/version;
- failure, retry, or correction details.

The ledger is append-only. Corrections link to prior records. Never erase a failed route or replace it with a clean narrative.

## 8. Minimum test plan before any operational use

The workflow is not tested or operationally approved. Before considering implementation, build synthetic fixtures and test at least:

1. single-lane incident routes to preparation only;
2. multi-lane incident stops for human selection;
3. unknown owner or stop authority blocks consequence-bearing progression;
4. immediate-danger flag directs to established response channel without waiting for specialist routing;
5. contradictory reports remain separately represented;
6. source alteration or missing provenance triggers a hold;
7. sensitive data is minimized and excluded from unauthorized packets;
8. recipient conflict or identity uncertainty blocks transmission;
9. packet edits invalidate prior approval for the changed version;
10. no response never becomes evidence of support or rejection;
11. specialist disagreement remains visible;
12. machine cannot close the case or self-certify review completion;
13. retry and duplicate intake preserve lineage rather than overwrite;
14. cross-lane references do not silently transfer ownership or authority.

Use synthetic data only. No live infrastructure, real personal records, external contact, or consequential test is authorized by this document.

## 9. Known limitations

- No runtime router is established by this specification.
- No incident intake connector, secure evidence vault, identity verification service, access-control enforcement, notification system, or immutable ledger is established here.
- No severity taxonomy or domain-specific statutory reporting deadline is defined.
- Candidate routing rules are illustrative and require domain-specific review.
- No specialist has accepted an assignment by being named in a candidate map.
- No tests have been executed; fixtures have not been built.
- This document does not establish legal compliance, incident-response adequacy, safety, or deployment readiness.

## 10. Human control and final brake

The human owner retains case admission, lane selection, recipient selection, scope approval, transmission approval, evidence disposition, reopening, closure, and any consequential decision.

The specialist contributes bounded evidence within their competence. The specialist does not automatically become the incident owner, decision authority, or release authority.

The router may prepare and challenge. It may not self-authorize.

**No owner, no brake. No evidence custody, no handoff. No explicit approval, no transmission.**


## 11. Synthetic validation artifacts

The following synthetic-only artifacts accompany this workflow:

- `src/fixtures/incident-routing-fixtures.ts` — seven fixtures covering a single-lane route, lane collision, missing owner, conflicting evidence, immediate danger, recipient conflict, and unknown safety state.
- `src/workflows/incident-specialist-routing-reference.ts` — specification-level test oracle only. It is not a production router, authorization service, identity verifier, or incident-response controller.
- `src/tests/incident-specialist-routing.test.ts` — tests routing brakes and exact packet-version approval, recipient/scope binding, and revocation.
- `research/handoffs/synthetic/SYNTHETIC-HANDOFF-01-DISTRIBUTED-REVOCATION.md` — delegated execution and revocation.
- `research/handoffs/synthetic/SYNTHETIC-HANDOFF-02-CONFLICTING-STOP-EVIDENCE.md` — conflicting controller and independent sensor records.
- `research/handoffs/synthetic/SYNTHETIC-HANDOFF-03-REPOSITORY-MANIFEST-VERIFICATION.md` — manifest and repository-state verification.

All handoff packets are prepared for human owner review only. No recipient has been selected, no packet has been approved for disclosure, and none has been sent.

The reference oracle is intentionally isolated from runtime routing. Passing its tests would establish only that the test oracle behaves as specified for these fixtures. It would not establish enforcement in a deployed system, safety, completeness, or operational readiness.

**Validation status at document revision:** fixtures and tests authored; CI execution pending; independent review not performed; external review not authorized pending human recipient selection and approval.
