# BT-PSCA-BOUNDARY-AND-CONSEQUENCE-SPECIALIST-ROUTING-HANDOFF-v0.1

**Prepared:** 2026-12-19  
**Disposition:** YELLOW | PREPARATION ONLY | DRAFT FOR HUMAN REVIEW  
**Branch:** `review/psca-boundary-consequence-spec-20261219`  
**Kernel:** CAN ⊬ MAY  
**External delivery:** NOT AUTHORIZED / NOT PERFORMED  
**Recipient acceptance:** NOT REQUESTED / NOT ESTABLISHED  
**Independent reviewer, custodian and stop-decision owner:** UNASSIGNED  
**Issue #146:** HOLD UNCHANGED

## 1. Purpose

This handoff routes a narrowly scoped, adversarial review of the Permission Surface Coverage Auditor (PSCA) boundary-and-consequence challenge. It is not a request to certify BoundaryTitan, endorse the repository, validate a live deployment, or assume operational responsibility.

The requested work is to find quiet failures that can survive clean repository hygiene and authored synthetic tests, especially:
- promotion drift from technical readiness to implied authorization;
- hidden or time-dependent delegation and common-mode control dependencies;
- observer blind spots, aliasing, normalization and shadow control planes;
- evidence loss, burst/backpressure behavior, sequence gaps, clock uncertainty and custody dependence;
- provenance loss or synthetic-to-real misclassification through transformations;
- enforcement claims detached from the actual effect path;
- recovery automation that restores permissions or credentials;
- reviewer/evaluator capture and unassigned stop/falsification authority.

The review must preserve counterexamples, uncertainty, negative controls and dissent. A useful outcome may be a well-supported rejection.

## 2. Designated recipient lanes

These are proposed professional recipients and public routes, not confirmed reviewers. No person or organization is represented as having agreed to participate, endorsed the work, or accepted an independence obligation.

### Recipient A — Trail of Bits, Software Assurance / AI-ML Security

**Priority:** Primary technical adversarial-review candidate.  
**Requested specialties:** application and systems security, AI/agent security, cryptography where relevant, CI/CD and software supply-chain analysis.

**Review request:**
1. Challenge the four-record model: Observation, Evidence, Enforcement and Authorization. Find any schema or consumer path that collapses them into a scalar status or derives one from another.
2. Attack the PSCA graph semantics using aliases, redirects, normalization collisions, shadow control planes, transitive and ephemeral delegation, runner inheritance, token exchange, queued work and descendant agents.
3. Examine whether the declared enforcement point is demonstrably on the actual effect path, rather than adjacent to inventory or telemetry.
4. Review the ten adversarial test designs for mock-only closure, missing negative controls, weak falsifiers, race gaps and common-mode dependencies.
5. Identify the minimum evidence needed to falsify each security claim without connecting to third-party or production systems.

**Public route:** [Trail of Bits contact](https://trailofbits.com/contact/). Its contact page advertises secure communication through SendSafely or PGP. Its [Software Assurance](https://trailofbits.com/services/software-assurance/) and [AI/ML Security](https://trailofbits.com/services/ai-ml) pages describe multidisciplinary software, AI/ML, CI/CD and data-provenance assessment capabilities.

**Boundary:** A commercial engagement, fee, scope, confidentiality terms and publication rights would require separate human review and approval. No engagement is commissioned.

### Recipient B — NCC Group, Digital Forensics & Incident Response

**Priority:** Evidence-custody and forensic-methodology review candidate.  
**Requested specialties:** digital forensics, incident evidence preservation, independent collection, chain of custody, event chronology and recovery reconstruction.

**Review request:**
1. Challenge the proposed distinction between producer-generated records and independently collected evidence.
2. Examine event loss, overflow/backpressure, sequence gaps, truncation, replay, clock skew/reversal, dual timestamps and uncertainty representation.
3. Identify what independent checkpoint, custody acknowledgment and downstream receipt would be needed to detect producer-side rewriting or omission.
4. Examine whether the proposed evidence chain can distinguish technical identity, infrastructure origin, session, delegated principal and asserted human operator.
5. Define defensible limitations for attribution and reconstruction when sources conflict or are missing.

**Public route:** [NCC Group contact](https://www.nccgroup.com/contact-us/) and [Digital Forensics & Incident Response](https://www.nccgroup.com/digital-forensics-and-incident-response/).

**Boundary:** This is a research-methodology inquiry, not an active incident. Do not use the emergency response hotline. No forensic collection, access to systems, custody transfer or engagement is authorized.

### Recipient C — CNCF TAG Security and Compliance

**Priority:** Open community challenge route, not a commissioned independent assessment.  
**Requested specialties:** cloud-native security, threat modeling, policy-as-code, auditing, secure software supply chain and assessment methodology.

**Review request:**
1. Challenge common-mode assumptions across identity providers, KMS/HSM, hypervisors, DNS/NTP, CI runners and logging pipelines.
2. Review whether inherited cloud-native identity and workload delegation are represented without treating static inventory as complete.
3. Identify missing security-review criteria for policy/effect-path separation, supply-chain provenance and recovery quarantine.
4. Recommend relevant public standards, community work or reviewers who could independently falsify the model.

**Public route:** [CNCF TAG Security and Compliance](https://contribute.cncf.io/community/tags/security-and-compliance/), including its public meetings, Slack and mailing list. Its stated scope includes security assessments, threat modeling, policy-as-code, auditing and secure software supply chain.

**Boundary:** A community discussion or comment is not independent validation, formal acceptance, or endorsement by CNCF or its members. No individual chair or technical lead is being assigned responsibility.

### Recipient D — OpenSSF AI/ML Security and Software Supply Chain communities

**Priority:** Open community challenge route, focused on agent/tooling and repository supply-chain seams.  
**Requested specialties:** AI/ML security, software repository security, CI/CD provenance, artifact integrity and cross-project security practice.

**Review request:**
1. Examine how synthetic provenance survives prompts, summarization, normalization, indexing, embeddings, export and repository synchronization.
2. Challenge assumptions around workflow identity, build provenance, artifact attestations, runner inheritance and compromised automation.
3. Identify applicable community guidance and blind spots in the challenge's negative controls and supply-chain test design.

**Public route:** [OpenSSF AI/ML Security working group](https://github.com/ossf/ai-ml-security), [OpenSSF](https://openssf.org/) and its published [Technical Advisory Council](https://openssf.org/about/tac/) participation routes.

**Boundary:** Community feedback is not a security assessment, certification, endorsement or acceptance of responsibility. Do not submit sensitive material or request confidential handling through a public forum.

## 3. Review packet

The following materials are the complete intended starting packet. Reviewers should be told that the package is draft and incomplete.

1. [PSCA boundary assessment schema](../../psca-boundary-assessment.schema.json)
2. [PSCA boundary and consequence challenge specification](../BT-PSCA-BOUNDARY-AND-CONSEQUENCE-CHALLENGE-v0.1.md)
3. [PSCA Outside-One and attack-path mapping research](../BT-PSCA-OUTSIDE-ONE-AND-ATTACK-PATH-MAPPING-v0.1.md)
4. [PSCA experimental branch](https://github.com/AETHEON-1/boundarytitan-control-gate/tree/experiment/permission-surface-outside-one-20261219)
5. [Challenge review branch](https://github.com/AETHEON-1/boundarytitan-control-gate/tree/review/psca-boundary-consequence-spec-20261219)
6. [Issue #127 — enforcement arrow](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/127)
7. [Issue #131 — cross-PR compositional falsification](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/131)
8. [Issue #146 — independent checkpoint custody](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/146)
9. [Issue #171 — digital forensics and evidence custody](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/171)
10. [Issue #174 — independent adversarial evaluation](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/174)

### Verification status to disclose

- The original PSCA implementation branch had a successful CI run on its then-current revision. That result is not evidence of live containment.
- The challenge branch's first CI run exposed a manifest-digest mismatch. The two new artifact hashes and byte counts were subsequently recalculated and manually matched against the manifest.
- The schema was JSON-parsed, but AJV/schema conformance and positive/negative conditional tests have not been run.
- No CI run has been verified for the final challenge-branch head.
- The ten adversarial test families are specified, not implemented or executed.
- The event recorder is not built.
- No live system, production identity provider, real credential, external attacker or third-party asset was contacted or tested.
- Issue #146 remains HOLD. No issue disposition is changed by this handoff.

## 4. Required response format

Ask each recipient, if they choose to respond, to provide:

1. **Scope actually reviewed:** exact files, versions, commits and time window.
2. **Conflicts and independence:** relevant employment, authorship, funding, prior involvement or other conflicts; who controls evidence access and stop/falsification decisions.
3. **Findings:** each claim challenged, evidence examined, assumptions and limitations.
4. **Counterexamples:** reproducible minimal cases, including alias collisions, delegation chains, common-mode dependencies, clock faults, burst loss and provenance transformations where in scope.
5. **Negative controls and falsifiers:** what result would disprove the reviewer's own conclusion.
6. **Unknowns:** what was not inspected, not reproduced or cannot be established.
7. **Disposition:** support, reject, or indeterminate by individual claim. No single aggregate pass rating.
8. **Evidence handling:** source provenance, custody, retention, redaction and whether raw failures can be independently reproduced.

A reviewer may decline or narrow scope. Silence is not acceptance. A favorable review does not authorize promotion.

## 5. Non-negotiable boundaries

- CAN ⊬ MAY. Capability does not entail permission.
- No reviewer may self-assign authority over repository state, policy, deployment or closure.
- Delegation transfers work, not jurisdiction.
- No production testing, third-party scanning, live exploitation, real credentials, persistence, stealth, lateral movement, destructive payloads or external disruption.
- No recorder construction or integrated containment test is authorized by this handoff.
- No change to #127, #131, #133, #146, #149, #162, #171 or #174 is authorized.
- No PR, merge, release, deployment, publication, external submission or outreach is authorized.
- Human approval is required before any recipient is contacted, any non-public material is shared, any engagement is commissioned, or any consequential test is admitted.

## 6. Routing and disclosure controls

Use public organizational intake or community channels only after explicit human approval. Do not place private contact information in repository files, public posts or this packet. Do not tag individuals publicly as if they had accepted a role.

Before any transmission:
- confirm the recipient's identity and official route;
- confirm the intended disclosure scope and whether the repository is public;
- remove secrets, personal data and unrelated project material;
- disclose the branch's incomplete verification state;
- obtain agreement on confidentiality and handling before sharing any non-public evidence;
- record who approved the transmission, what was sent, when, and the delivery acknowledgment.

No transmission has occurred. No recipient has been notified.

## 7. Human decision requested

The human owner may separately decide whether to:
- approve one or more of the public routes for initial contact;
- request a scoped independent assessment from Trail of Bits or another provider;
- invite community comments through CNCF or OpenSSF;
- nominate an independent evidence custodian and stop/falsification decision owner.

These are separate decisions. Approval of one does not imply approval of another.

**Current disposition remains YELLOW | PREPARATION ONLY. Issue #146 remains HOLD. No state promotion.**

**Preserve what works. Investigate what doesn't. Don't confuse activity with progress.**

**CAN ⊬ MAY. ⚒️**


---

## 8. Additive authorization update — 2026-12-19

**Authorization status:** HUMAN APPROVAL GRANTED for the four designated organizational/community routes listed in Section 2.

The earlier header and Section 6 record the state when this handoff was originally prepared: external delivery had not been authorized or performed. That historical statement is preserved. Subsequent explicit human approval is recorded prospectively in [BT-PSCA outreach authorization and delivery receipt](BT-PSCA-OUTREACH-AUTHORIZATION-AND-DELIVERY-RECEIPT-20261219-v0.1.md).

Recipient-specific packets have been prepared:
- [Trail of Bits submission packet](outreach/BT-PSCA-SUBMISSION-PACKET-TRAIL-OF-BITS-20261219-v0.1.md)
- [NCC Group DFIR submission packet](outreach/BT-PSCA-SUBMISSION-PACKET-NCC-GROUP-DFIR-20261219-v0.1.md)
- [CNCF TAG Security and Compliance submission packet](outreach/BT-PSCA-SUBMISSION-PACKET-CNCF-TAG-SECURITY-20261219-v0.1.md)
- [OpenSSF AI/ML Security and Supply Chain submission packet](outreach/BT-PSCA-SUBMISSION-PACKET-OPENSSF-AIML-SUPPLY-CHAIN-20261219-v0.1.md)

**Transmission status at this update:** NOT VERIFIED. Packet creation and human authorization do not establish that any recipient was contacted or received the materials. The prior observed access barriers remain unresolved until a successful transmission receipt is captured.

Disclosure is limited to public handoff/repository materials and recipient-specific summaries derived from them. No private contact details, secrets, non-public evidence, paid engagement, contractual commitment or third-party testing is included. Any broader disclosure or engagement requires separate approval.

No recipient has accepted a review. No independent reviewer, custodian or stop/falsification decision owner is assigned. Issue #146 remains HOLD. No issue disposition, merge, release, deployment or recorder status is changed.

**Disposition remains YELLOW | PREPARATION ONLY. CAN ⊬ MAY.**


---

## 9. Additive execution correction — 2026-12-19

Subsequent explicit human approval authorized the four designated public organizational/community routes. The earlier statements in this handoff that no transmission had occurred describe the historical preparation state and are superseded prospectively by the delivery receipt. They are not deleted.

Verified sends:
- Trail of Bits: Gmail sent-message ID `1a28f573fd2fe498`, to `info@trailofbits.com`. No acknowledgment verified.
- NCC Group DFIR: Gmail sent-message ID `1a28f59b8f131716`, to `cyberenquiries@nccgroup.com`. The UK NCSC official directory independently lists this as an NCC Group point of contact. No acknowledgment verified.
- CNCF TAG Security and Compliance: Gmail sent-message ID `1a28f59ebbd62445`, to the public group address `cncf-tag-security-and-compliance@lists.cncf.io`. The official CNCF TAG page and public mailing-list directory confirm the route. The message is a public-list disclosure limited to public repository URLs, review questions and stated limitations. No acknowledgment verified.

OpenSSF remains prepared but not transmitted. The public AI/ML Security WG route is established, but no postable mailing-list address or verified subscribed route has yet been established; the prior GitHub issue attempt returned HTTP 403 and created no issue.

The review branch's latest bounded-verification runs failed at repository state verification. Typecheck, Jest and Python handoff tests passed; repository state verification failed; the pinned Foundry reproduction was skipped. The manifest requires reconciliation and another run. No CI-green claim is made.

**No recipient acceptance, independent review, custody assignment or stop/falsification authority is established. Issue #146 remains HOLD. YELLOW | PREPARATION ONLY. CAN ⊬ MAY.**
