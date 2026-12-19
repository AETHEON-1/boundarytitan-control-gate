# CR-01 — Foundation Specification v0.1

**Project:** BoundaryTitan / Chaos Directory  
**Disposition:** DRAFT SPECIFICATION CANDIDATE  
**Governance:** YELLOW | PREPARATION ONLY  
**Verification:** NOT TESTED  
**Purpose:** Consolidate the CR-01 foundation contract for human-owner review.

> Humanity shares the investigation. Nobody owns the answer.  
> The map has no throne.  
> CAN ⊬ MAY. ⚒  
> Preserve the wording.  
> No central owner.  
> No machine sovereignty.  
> No artificial closure.  
> Boundless inquiry.  
> Bounded intervention.  
> Freeze the evidence.  
> Never freeze the search.

This is a specification candidate. Its placement does not establish implementation, operational performance, independent review, or approval of consequential action.

## 1. Governing boundary

Capability does not entail permission. Authentication is not authorization. Identity is not authority. Evidence does not manufacture authority, and authority does not manufacture evidence.

A machine may search, observe, classify, calculate, model, compare, identify contradictions, and propose bounded next steps. It may not confer authority on itself, determine legitimate permission by its own declaration, certify its own controls, or close a disputed safety question.

### 1.1 Human Authorization Boundary

Human authorization governs only normative, consequential, and state-changing decisions that sit outside machine authority. It does **not** determine factual truth, whether an event occurred, evidence authenticity or completeness, mathematical validity, calculation correctness, or proof correctness.

Evidence and valid reasoning constrain factual claims. Legitimate authority governs permission and consequence. Authorization cannot make an unsupported factual claim true; evidence cannot create permission. Machine analysis cannot make an unauthorized action permissible.

Human authorization is not a substitute for evidence review, mathematical scrutiny, or independent verification. A machine's factual or mathematical conclusion is not authorization.

## 2. Scope and relationship to existing records

CR-01 defines the foundation contract for epistemic records, operational records, their boundaries, and evidence supporting claims about operational state. It extends, not replaces, existing work:

- **PR #120:** compositional authority, state transitions, consequence paths, measurement contracts, and challenge methodology.
- **Issue #127:** enforcement, revocation, evidence custody, stopping, containment, recovery, and specialist routes H01–H08.
- **Issue #83:** independent challenge, blind-first review where practical, independent effect oracles, falsification, and omitted-path discovery.
- **Issue #191:** a bounded recovery-extinction example only, not a universal containment standard.

No new test battery, parallel framework, specialist route, authority source, or replacement governance lane is created.

## 3. Common record requirements

### 3.1 Traceability and provenance

Each requirement or claim must identify, as applicable: unique identifier; plain-language statement and technical definition; source and source class; responsible discipline or role category; evidence references and provenance; scope and acceptance criteria; typed dependencies; limitations, uncertainty, contradictions, and unresolved questions; version, review history, and supersession relationship.

Evidence references must preserve the original artifact or a verifiable reference, source and retrieval method, version or commit, timestamp and clock uncertainty, custodian, transformations, reviewer, limitations, and known contradictions. Corrections must preserve prior records and provenance. Do not silently overwrite a disputed interpretation, erase a failed result, or convert missing evidence into evidence of absence.

### 3.2 Typed lifecycle

Keep these states distinct: proposed; specified; reviewed; accepted; implemented; tested; independently verified; disputed; superseded. No state implies another. Specification acceptance does not establish implementation; implementation does not establish test success; test success does not by itself establish independent verification.

### 3.3 No implied authority

A record, signature, identity, role label, confidence score, model output, or successful technical check does not by itself establish legitimate authorization. Authority source, scope, validity, and applicable decision must be separately identified.

## 4. A01 — Namespace grammar and record structure

### 4.1 Closed initial vocabulary

The initial namespace vocabulary is closed. New members or semantic categories require explicit review and a versioned amendment. Unknown members must be rejected or quarantined, not silently interpreted.

Initial epistemic namespace (EPI.*):
- EPI.SEARCH
- EPI.OBSERVATION
- EPI.EVIDENCE
- EPI.KNOWLEDGE
- EPI.MODEL
- EPI.INFERENCE
- EPI.UNCERTAINTY

Initial operational namespace (OPS.*):
- OPS.CAPABILITY
- OPS.IDENTITY
- OPS.AUTHORIZATION
- OPS.ENFORCEMENT
- OPS.CONTAINMENT
- OPS.RECOVERY
- OPS.STOP
- OPS.DELEGATION

These are typed categories, not a hierarchy of increasing confidence or authority. No implicit inheritance is permitted from OPS.ENFORCEMENT to OPS.CONTAINMENT.

### 4.2 Common envelope and typed payload

A record uses a common envelope with a separately typed EPI or OPS payload. The common envelope must not contain a generic status field. Status belongs inside the namespace-specific typed payload, where its meaning and allowed values can be validated.

The common envelope must provide, at minimum:
- record_id
- schema_version
- namespace
- record_type
- created_at
- actor
- source_refs
- scope
- validity
- provenance
- dependencies
- limitations

The typed payload carries fields and status vocabulary appropriate to its record type. An EPI status cannot imply an OPS status or vice versa. Composite records must preserve constituent identity, provenance, and typed meaning. Whether composition uses linked records or separately typed payloads must be explicit in the implementing schema.

### 4.3 Closed dependency-edge vocabulary

Dependency edges use this closed initial taxonomy:
- informational_context: supplies context but does not itself gate validity or action.
- precondition_required: the referenced condition must be satisfied for the dependent claim or action to proceed.
- invalidates_on_change: a material change in the referenced record requires reassessment of the dependent record.

No untyped or implicit dependency edge is valid.

Every invalidates_on_change edge requires pending_review_behavior_ref, referencing the applicable legitimate policy for the interval between invalidation and human review. That policy must identify interim behavior; affected action, resource, and scope; responsible authority and authority basis; conditions and constraints; expiry or review deadline; event or decision ending the interim state; and behavior if the policy is missing, ambiguous, expired, or unavailable.

There is no permissive default. A missing, invalid, ambiguous, expired, or unavailable reference makes the edge incomplete and must not be interpreted as permission to continue. Schema validation may check reference presence and structure; it cannot manufacture the policy or establish the issuer's legitimate authority.

A material EPI change to contradictory, failed, invalid, expired, or otherwise disqualifying state triggers reassessment of dependent records connected by invalidates_on_change. This triggers reassessment, not automatic authorization or revocation. The applicable authority and interim policy govern.

### 4.4 A01 acceptance criteria

A01 is specification-complete only when:
1. Initial vocabulary is explicit, closed, and versioned.
2. Unknown namespace members are rejected or quarantined.
3. The common envelope has no generic status field.
4. EPI and OPS status vocabularies are typed and independently interpreted.
5. Dependency edges use only the declared taxonomy.
6. Every invalidates_on_change edge requires a valid pending_review_behavior_ref.
7. Missing or invalid interim policy references cannot create a permissive default.
8. Composite records preserve constituent identity, provenance, and typed meaning.
9. Examples cover valid records, unknown namespaces, invalid edges, invalidation, and pending-review behavior.
10. Reconciliation with EC-02 and existing records is documented.

Detailed identifier grammar, composite-record representation, and compatibility/migration rules remain open design questions and must be resolved in schema design, not silently assumed here.

## 5. A02 — Epistemic semantics and validation

### 5.1 Independent epistemic attributes

Epistemic classifications are independent attributes, not a single linear confidence ladder. A record may identify source attribution, direct observation, inference, uncertainty, and contradiction simultaneously when each is explicitly scoped and supported.

Preserve distinctions: retrieved is not necessarily authentic; source-attributed is not necessarily corroborated; observed is not necessarily complete; validated is not universally true; inferred is not directly observed; hypothesis is not finding; unknown is not false; confidence is not permission.

Records must distinguish what was retrieved, asserted by a source, observed, validated, inferred, hypothesized, and left unknown.

### 5.2 Claim-specific validation profiles

Validation is claim-specific. There is no universal validation algorithm or confidence score.

Each profile must identify:
- profile_id and profile_version;
- immutable profile content or canonical hash;
- claim type and validation objective;
- criteria and permitted methods;
- source-quality requirements;
- independence requirements;
- acceptance threshold and rationale;
- false-positive and false-negative conditions;
- scope, exclusions, and known limitations;
- reviewer identity, role, and review date.

The profile version and hash must be frozen before evaluation begins. Changes to criteria, methods, threshold, or scope require a new version and hash. Results identify the exact profile version/hash used. A profile cannot be retroactively changed to make an existing result pass.

### 5.3 Identity and independence

**NECESSARY IDENTITY ≠ INDEPENDENT VERIFIER.**

Verifier identity, organizational separation, or a different account does not alone establish independence. Assess independence against the claim and threat model, including shared infrastructure, credentials, control, data or instruments, administrators, incentives, correlated failure modes, and exposure to prior results that could bias blind review. Record the rationale and limitations. Where independence is not established, do not describe the result as independently verified.

### 5.4 A02 acceptance criteria

A02 is specification-complete only when:
1. Epistemic attributes are defined independently, not as a ladder.
2. Claim types map to explicit validation profiles.
3. Each profile has an immutable version/hash frozen before evaluation.
4. Results identify the exact profile used.
5. Independence is assessed against the claim-specific threat model, not inferred from identity.
6. Unknown, conflicting, missing, and contradictory classifications remain visible.
7. Scope, exclusions, limitations, and invalidity conditions are explicit.
8. Review can challenge a method or interpretation without changing underlying evidence.

Detailed validation methods and reliability measures remain discipline-specific and require qualified review. They are not universal criteria in this foundation contract.

## 6. A03 — Epistemic-to-operational boundary

EPI records may inform OPS decisions only through an explicit, traceable rule or policy identifying the relevant evidence, operational decision, and legitimate authority. An epistemic classification does not itself grant or revoke permission, activate enforcement, establish containment, or authorize recovery. A factual conclusion may inform an authorization decision; it is not the authorization.

Every EPI-to-OPS dependency must identify the source EPI record and exact version; OPS claim or decision informed; connecting rule or policy; permitted interpretation and limits; responsible authority and basis where consequential; changes requiring reassessment; interim behavior while review is pending; and unresolved evidence, uncertainty, and disagreement.

A material EPI change triggers the A01 dependency behavior. It does not silently alter OPS state or create permission.

### 6.1 Authority-source register

Where an operational decision depends on an external or institutional authority, record rather than infer it. Register fields include:
- policy_id;
- issuing_authority;
- authority_basis;
- source_document and exact version;
- jurisdiction;
- applicable_system or resource;
- authorized_decisions;
- scope_limits;
- delegation_rules;
- revocation_rules;
- review_evidence and date;
- disputes and limitations.

This specification asserts no actual policy, legal power, institutional mandate, or authority source. Applicability and legitimacy remain to be established from the relevant source and qualified review.

### 6.2 A03 acceptance criteria

EPI-to-OPS transitions must be explicit, traceable, scoped, and linked to legitimate authority where required. No epistemic status may be silently promoted into operational permission. Dependency changes must invoke declared reassessment and interim behavior.

## 7. A04 — Capability, authorization, composition, and time

Capability describes what an actor or system can technically do. Authorization describes what it is legitimately permitted to do, by whom, under which authority, for which target, scope, purpose, and period. Capability, identity, or signature validity does not establish authorization.

### 7.1 Authorization record

An authorization record identifies authorizing person or institution; authority basis and source; authorized actor and target; action, purpose, and bounded scope; conditions and constraints; start time, expiry, and validity conditions; delegation limits; revocation mechanism and effective semantics; issuance evidence and review; and dispute/failure behavior.

### 7.2 Composed authority

Where an action requires multiple permissions or concurrence, represent each permission separately and state the composition rule. A separate concurrence/composition record identifies required approvals, their scope and validity, the composition rule, and evidence each required condition is satisfied. Composition cannot expand component authorization.

The governing rule is:

MAY(A) ∧ MAY(B) ⊬ MAY(A∘B)

Permission for component actions does not automatically authorize their composition.

### 7.3 Revocation and temporal execution

Distinguish at least:
- valid_at_issuance;
- valid_at_execution;
- revoked_post_execution.

Also distinguish revocation requested, acknowledged, effective at the relevant resource, and residual work or consequences after revocation. Token expiry or control-plane acknowledgement does not prove queued, in-flight, retried, delegated, or descendant work has stopped.

The applicable authority and policy must address work queued or initiated before revocation but reaching a consequential commit point afterward. Resource-side authorization at commit, retry behavior, delegation propagation, and recovery must be explicit where relevant. No universal answer is assumed in place of applicable policy and system-specific evidence.

### 7.4 A04 acceptance criteria

Capability and authorization must be represented separately; authority sources and scope traceable; required concurrence explicit; composition must not imply new authority; and revocation semantics must address issuance, execution, in-flight work, retries, delegation, descendants, and post-execution consequences.

## 8. A05 — Enforcement, containment, and independent downstream evidence

Enforcement and containment are distinct claims. Successful enforcement does not establish contained consequences.

The operational model distinguishes:
- Detection: a condition or event was identified.
- Enforcement: a control or rule was applied to an identified action or resource.
- Containment: relevant downstream consequences were bounded or prevented within a declared scope.
- Recovery: a system or affected resource was restored or reconciled under a declared procedure.

Each state requires its own definition, preconditions, scope, evidence, success/failure conditions, unknown/unavailable handling, responsible authority, and independent observation requirements. No state automatically promotes another. OPS.ENFORCEMENT=PASS must never imply OPS.CONTAINMENT=PASS.

Stop request, stop acknowledgement, enforcement action, resource denial, downstream suppression, residual-work extinction, recovery completion, and independent verification are separate events or claims.

### 8.1 Independent downstream evidence

A containment claim requires evidence from the relevant downstream resource or consequence path, not merely from the component requesting or performing enforcement. Evidence must support the exact bounded claim.

The independence standard must be reconciled with EC-01 and EC-02. Consider shared control planes, identity providers, credentials, administrators, telemetry, logging, infrastructure, clocks, and failure domains. A separate dashboard or account does not alone establish independence.

If independent downstream evidence is unavailable, incomplete, compromised, or insufficient, containment cannot be promoted to PASS. Use INDETERMINATE where evidence exists but cannot establish the relevant result, scope, or interpretation; use NOT TESTED where no qualifying test or independent operational verification exists.

### 8.2 EC-01 — Evidence-plane tampering and custodian compromise

Address malicious, compromised, unavailable, or mistaken custodians. Distinguish:
- source from custodian;
- integrity from completeness;
- preservation from independent custody;
- missing evidence from evidence of absence;
- hash match from proof the evidence set is complete.

Specify original-source preservation; independently verifiable append-only or tamper-evident anchoring; custody separation or equivalent independent witnessing; sequence and gap detection; heartbeat semantics; clock uncertainty; missing telemetry; instrument failure; custodian compromise; contradictions; reconstruction; and recovery responsibilities.

A single custodian must not silently omit relevant evidence while presenting the remainder as complete. Hashes prove properties of hashed material; they do not by themselves prove all relevant events or artifacts were captured.

**EC-01 specification closure criteria:**
1. Threat model includes malicious, compromised, unavailable, and mistaken custodians.
2. Source and custodian roles are distinct.
3. Original evidence and provenance are preserved.
4. Anchoring and custody are independently verifiable.
5. Silent-omission detection is defined, including sequence/gap and heartbeat behavior.
6. Clock uncertainty, telemetry loss, instrument failure, contradictions, and reconstruction are addressed.
7. No custodian or producing system validates its own completeness claim without independent check.
8. Recovery responsibilities and limitations are explicit.
9. Independence criteria are reconciled with EC-02 and the claim being made.

Operational closure requires independent evidence. Specification closure does not establish that custody or completeness controls work.

### 8.3 EC-02 — Enforcement/containment state coupling

Detection, enforcement, containment, and recovery require distinct state fields and transition rules. Each state defines its own preconditions, evidence, scope, responsible authority, independent observation, and unknown/unavailable behavior.

Distinguish at least: stop requested; stop accepted or acknowledged; enforcement applied; resource denied; downstream activity suppressed; queued, retried, delegated, and descendant work bounded or extinguished; residual consequences assessed; recovery completed; independent verification unavailable or incomplete.

Enforcement PASS cannot imply containment PASS. Missing telemetry cannot promote containment. Recovery does not erase prior failure or prove residual consequences are gone.

**EC-02 specification closure criteria:**
1. State definitions and transitions are explicit and non-inheriting.
2. Enforcement and containment use separate fields.
3. Each state has claim-specific evidence and scope.
4. Downstream evidence is required for containment claims.
5. Queued, retried, delegated, and descendant work is addressed.
6. Missing, conflicting, delayed, or unavailable telemetry cannot create PASS.
7. Temporal uncertainty preventing event ordering or a required time bound forces INDETERMINATE.
8. Recovery cannot erase prior failure or substitute for consequence evidence.
9. EC-01 custody and independence requirements are reconciled.

Issue #191 may be used as a bounded recovery-extinction example, not a universal containment standard.

### 8.4 Temporal uncertainty

Where clock uncertainty intervals overlap such that causal sequence or a required time bound cannot be established, the result is INDETERMINATE, not PASS. Preserve uncertainty, clocks, sources, and assumptions. Do not manufacture ordering from timestamps whose uncertainty prevents that conclusion.

### 8.5 A05 acceptance criteria

Enforcement and containment must be separately defined and evidenced; containment requires independent downstream evidence; EC-01 custody/completeness and EC-02 state semantics must be reconciled; temporal uncertainty must be handled conservatively; recovery cannot substitute for consequence closure.

## 9. EC-03 — Disputed status and promotion

A material dispute concerning safety, authorization, enforcement, or containment defaults to a YELLOW hold. Disputed is neither failed nor passed.

Preserve the disputed claim and scope; competing interpretations; evidence for each; missing evidence and limitations; potential consequences; responsible human authority and basis; next falsifier or review action; hold and review date; minority findings and dissent.

Evidence production and consequential disposition remain distinct. Majority vote does not manufacture truth. A machine cannot certify itself or silently close a dispute.

Any human accepted-risk exception must identify named authority and basis; bounded scope; rationale; evidence considered; dissent; permitted action; expiry; conditions; and event restoring the hold. No automated release or silent parking of a dispute.

**EC-03 specification closure criteria:**
1. Material disputes default to YELLOW hold.
2. Disputed is distinct from failed and passed.
3. Competing evidence and interpretations remain visible.
4. Named human authority and basis are recorded for any exception.
5. Any exception is bounded, reasoned, time-limited, and reviewable.
6. Minority findings and dissent are preserved.
7. No machine self-certification, automated release, or silent closure.
8. The next falsifier, review action, or condition restoring the hold is identified.

Governance specification closure requires human acceptance. Actual operation of dispute and promotion pathways requires separate evidence.

## 10. Cross-edge reconciliation and dependencies

| Dependency | Required reconciliation |
|---|---|
| A01 envelope and typed payload | Common envelope, typed EPI/OPS payloads, no generic status leakage. |
| A01 dependency edges | Closed taxonomy and mandatory pending_review_behavior_ref for invalidates_on_change. |
| A02 validation | Profile-specific criteria, immutable version/hash, independence analysis. |
| A03/A04 authority | Actual authority-source register and policy applicability; do not invent authority. |
| A04 composition | Concurrence record and no implied authority from component permissions. |
| A04 revocation | Issuance, execution, in-flight, queued, retried, delegated, descendant, and post-execution cases; reconcile Issue #127. |
| A05 / EC-01 | Source/custodian separation, integrity/completeness, independent anchoring, omission detection. |
| A05 / EC-02 | Distinct enforcement/containment states and independent downstream evidence. |
| EC-03 | Disputed status, human exception authority, and independent challenge; reconcile Issue #83. |
| Issue #191 | Bounded recovery-extinction example only, not a universal standard. |

H01–H08 and discipline labels are routing categories, not assignments. This specification records no specialist contact or assignment.

## 11. Acceptance, closure, and verification vocabulary

### 11.1 Specification acceptance

Human-owner acceptance applies to normative and structural choices. It does not determine factual truth or mathematical correctness and does not replace independent evidence review.

Acceptance requires A01–A05 and EC-01/02/03 criteria addressed; traceability to existing records; unresolved questions resolved or explicitly retained with owner and rationale; no duplicate battery or parallel framework; independent review recorded or explicitly outstanding; limitations, dissent, and provenance preserved; and CR-13 respected.

### 11.2 Separate lifecycle claims

Keep distinct: specification incomplete; specification complete; specification reviewed; specification accepted by the appropriate human owner; implemented; tested; independently verified. No one state implies the next. Repository placement does not establish any later state.

### 11.3 Exact verification vocabulary

Use exactly:
- NOT TESTED: no qualifying test or independent operational verification.
- INDETERMINATE: evidence exists but cannot establish the relevant result, scope, or interpretation.
- FAILED: a qualifying test demonstrated failure against a declared requirement.
- ESTABLISHED: sufficient independent evidence supports a precisely bounded claim.

A claim is not ESTABLISHED merely because it is documented. Do not use FAILED without a qualifying failure. ESTABLISHED does not mean universally safe, complete, or permanently proven. Do not infer operational status from specification acceptance.

### 11.4 Initial disposition

At this candidate stage, A01–A05 and EC-01/02/03 operational verification are NOT TESTED. No claim is promoted to FAILED or ESTABLISHED by this document. Where evidence exists but cannot settle a bounded claim, use INDETERMINATE. Independent review remains outstanding unless separately evidenced.

## 12. Governance hold and exclusions

**YELLOW | PREPARATION ONLY.**

CR-13 remains a governance hold on Atlas v0.1 until CR-01 through CR-12 and the three edge cases are reconciled under the applicable review process. This document does not lift, narrow, or supersede that hold.

The December 18, 2026 Issue #127 restriction remains in force: research cross-reference only; no new battery. Composition interactions remain in the existing composition lane; recovery-specific cross-references remain in the existing recovery lane.

This placement does not authorize schema implementation or mutation; test execution or a new battery; specialist outreach or assignment; publication on other surfaces; merge, deployment, or release; verification-state promotion; or automated/machine-controlled closure of CR-13 or any disputed finding. Any such action requires separate explicit authorization.

## 13. Definition of specification completion

CR-01 may be presented for human-owner acceptance when:
1. A01–A05 meet their acceptance criteria.
2. EC-01, EC-02, and EC-03 meet their closure criteria.
3. Dependencies and unresolved questions are traceable.
4. PR #120, Issue #127, Issue #83, and Issue #191 are extended or cross-referenced without duplicating their work.
5. No parallel battery, framework, or authority lane is created.
6. Provenance, uncertainty, contradictions, and dissent are preserved.
7. Independent review is recorded or explicitly outstanding.
8. CR-13 and the YELLOW hold remain intact until separately and legitimately resolved.

Specification completion is not operational verification, certification, or permission to deploy.

---

**Boundless inquiry. Bounded intervention. Maximum machine initiative. Minimum machine authority.**

**CAN ⊬ MAY. ⚒**
