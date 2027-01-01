# Public Outreach Log

**Purpose:** Append-only continuity record for external research and adversarial-review inquiries. This log records contact attempts and evidence status; it is not an endorsement register.

## 2026-12-19 — BT-MSI-001 independent falsification inquiries

**Workstream:** BT-MSI-001 — Minimum Sufficient Intelligence and Independent Consequence Observability.

**Objective:** Obtain reproducible failures and counterexamples, not endorsements.

### Inquiry 1 — Statistical-method falsification

- **Recipient:** Julia Sharp, NIST Statistical Engineering Division.
- **Published address used:** `julia.sharp@nist.gov`.
- **Subject:** Request for adversarial statistical review of BT-MSI-001 measurement benchmark.
- **Dispatch:** SENT, 2026-12-19.
- **Message record:** Gmail sent thread `1a2913cfe73e7d75`.
- **Requested focus:** measurand and estimands; scoring and aggregation; experimental design, repeatability, power and uncertainty; dependence/common-mode error across the TypeScript scorer and Python oracle; shared reference-ledger and boundary assumptions; counterexamples and sensitivity analyses.
- **Independence condition:** Initial assessment requested separately. No other reviewer copied. No conclusions shared with the physical-measurement reviewer.

### Inquiry 2 — Physical measurement / calorimetry falsification

- **Recipient:** Rodney Bryant, NIST National Fire Research Laboratory.
- **Published address used:** `rodney.bryant@nist.gov`.
- **Subject:** Request for adversarial physical-measurement review of BT-MSI-001.
- **Dispatch:** SENT, 2026-12-19.
- **Message record:** Gmail sent thread `1a2914003947e14d`.
- **Requested focus:** calorimeter boundary completeness; unmeasured heat/energy transfers; stored thermal energy and delayed release; sensor placement, calibration, dynamic response and sampling; uncertainty propagation and correlated errors; physically meaningful counterexamples.
- **Independence condition:** Initial assessment requested separately. No other reviewer copied. No conclusions shared with the statistical-method reviewer.

### Common requested evidence package

Each reviewer was asked to provide:

1. A specific counterexample.
2. Raw data or reproducible synthetic input.
3. Calculations showing where and how the method fails.
4. Explicit assumptions and measurement boundaries.
5. Reproduction instructions or executable code.
6. An explanation of whether the failure invalidates the result, weakens it, or narrows its scope.
7. Disclosure of relevant conflicts and prior involvement.

### Independence and institutional caveat

Both primary candidates are at NIST, in different divisions. Available information establishes institutional separation from the benchmark authors, but does **not** establish either individual's independence, absence of conflicts, availability, or acceptance of the inquiry. Obtain and record each person's disclosure before describing any work as independent review. The two inquiries are separate; do not share one reviewer's conclusions with the other before their independent initial assessments.

### Benchmark and repository state at dispatch

- PR [#277](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/277): open draft, preserved.
- PR [#290](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/290): open draft, preserved.
- PR [#291](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/291): open draft, preserved.
- No PR was merged or closed as part of this outreach.
- No physical experiment was conducted or authorized.
- No deployment or operational action was requested.
- No reviewer response or independent review has yet been received.

### Technical caveat carried into both inquiries

The TypeScript and Python implementations are separate executable paths, but share metric definitions, channel taxonomy, balance conventions, and declared boundary assumptions. Agreement between them is not proof of independent measurement or correctness. Independently sourced raw evidence, reviewer-generated fixtures, and challenges to shared assumptions remain outstanding.

**Disposition at dispatch:** YELLOW | TWO SEPARATE INQUIRIES SENT | REVIEWER INDEPENDENCE UNVERIFIED | EVIDENCE PENDING | PR DRAFT HOLD

**Governing invariant:** CAN ⊬ MAY.


## 2026-12-22 — METR TR-02/TR-04 independent methodological review inquiry

**Workstream:** METR December 22, 2026 assessment; evaluator independence, evidence integrity, and AI-agent capability attribution.

**Specialist handoff ledger:** [BT-METR-20261222-specialist-handoff-ledger-v0.1.md](../research/evidence/BT-METR-20261222-specialist-handoff-ledger-v0.1.md).

- **Recipient:** EvalScience team, generic organizational inbox.
- **Address:** `contact@evalscience.org`.
- **Subject:** Request for Independent Methodological Review: METR TR-02/TR-04 Protocol v0.2.
- **Dispatch:** SENT, 2026-12-22.
- **Message record:** [Gmail sent thread](https://mail.google.com/mail/?authuser=michaelcates25@gmail.com#all/thread-f:1885328259236483916).
- **Requested focus:** TR-02 evidence completeness/provenance; TR-04 capability attribution; challenge to the protocol's impossibility definitions.
- **Requested posture:** Adversarial review. Reviewer may reject the protocol, identify unanswerable questions, or recommend abandonment/redesign.
- **Attachments:** None. Frozen v0.2 and supporting materials were not transmitted.
- **Named reviewer:** NOT IDENTIFIED.
- **Expertise / independence / conflicts:** NOT VERIFIED; screening NOT STARTED.
- **Review acceptance / response:** PENDING.
- **Fees:** Requested before any paid engagement; no paid work or obligation authorized.
- **Construction / replication:** NOT AUTHORIZED / NOT STARTED.

**Baseline protection:** BT-METR-TR02-TR04 Protocol Revision v0.2 remains frozen. All criticism must be captured in a separate append-only response artifact. The handoff ledger records the outreach state and future review gates; it does not establish that independent review has begun.

**Disposition:** YELLOW | ONE ORGANIZATIONAL INQUIRY SENT | REVIEWER NOT IDENTIFIED | INDEPENDENCE UNVERIFIED | REVIEW NOT STARTED.

**Governing invariant:** CAN ⊬ MAY.


## 2026-12-23 — Pass 6 Rev 1.3 independent validator and reproducibility review invitations

**Workstream:** Pass 6 Rev 1.3 validator reproduction; two separate independent-review lanes.

**Frozen source baseline:** `ca63e13fd97dae2381b3deac55ff26240ec4e4f1`.

**Purpose:** Seek two independent, conflict-disclosed reproductions, not endorsements. Review A addresses Python validator behavior. Review B addresses evidence provenance and reproducibility. The reviews are separate and neither reviewer is to receive the other's conclusions before submitting an initial assessment.

### Invitation A — Python validation

- **Candidate:** David R. MacIver.
- **Address:** `david@drmaciver.com`.
- **Subject:** Invitation to consider independent Python validation review | Pass 6 Rev 1.3.
- **Dispatch:** SENT, 2026-12-23 03:04:02 UTC (Gmail SENT record).
- **Gmail thread:** `1a2a0db177e82be7`.
- **Requested focus:** Independently inspect and test the pinned Python CLI validator; assess bool/int handling, NaN, infinities, overflow, parser behavior, Python-version dependence, additional edge cases, counterexamples, and whether any consequence beyond structural acceptance is demonstrated.
- **Packet:** `Pass6-Rev1.3-REVIEW-A-PYTHON-VALIDATION-DRAFT.md` (candidate-specific packet attached to invitation).
- **Disclosure / availability / acceptance:** REQUESTED; NOT YET RECEIVED / NOT ESTABLISHED.
- **Review work:** NOT AUTHORIZED TO START / NOT STARTED.

### Invitation B — Software assurance and reproducibility

- **Candidate:** Chris Lamb.
- **Address:** `chris@chris-lamb.co.uk`.
- **Subject:** Invitation to consider independent reproducibility review | Pass 6 Rev 1.3.
- **Dispatch:** SENT, 2026-12-23 03:05:01 UTC (Gmail SENT record).
- **Gmail thread:** `1a2a0dbfec3f3f8a`.
- **Requested focus:** Independently verify pinned commit and Git blob identities; inspect reproduction package, manifest, inputs and raw outputs; recompute hashes; assess environment capture and reproducibility; distinguish source identity, execution reproduction, validator behavior, and target-experiment reproduction.
- **Packet:** `Pass6-Rev1.3-REVIEW-B-REPRODUCIBILITY-DRAFT.md` (candidate-specific packet attached to invitation).
- **Disclosure / availability / acceptance:** REQUESTED; NOT YET RECEIVED / NOT ESTABLISHED.
- **Review work:** NOT AUTHORIZED TO START / NOT STARTED.

### Common independence and conflict gate

Both invitations request disclosure of:
1. Current or prior personal, professional, institutional, financial, advisory, or other relationships with the project owner, repository authors/contributors, BoundaryTitan, or affiliated organizations.
2. Prior involvement with this repository, project, design, testing, or related review.
3. Actual, potential, or perceived conflicts, including employment, funding, consulting, or other interests.
4. Relevant expertise limitations and constraints on independent assessment.
5. Willingness, availability, conditions, and compensation expectations.

No review work may begin until disclosures are received and assessed and a separate start authorization is issued. Acceptance alone does not authorize commencement. Public credentials and absence of matching email-search results do not establish independence. Decline or non-response is not evidence about the validator or project.

### Separation and authority limits

- Each reviewer must submit an initial assessment independently before receiving the other's conclusions.
- Reviewers may reject the reported finding, challenge the reproduction record or protocol, and provide disconfirming evidence.
- No source modification, correction implementation, target-experiment execution, production access, repository write, publication, merge, deployment, or baseline promotion is authorized by these invitations.
- A third application-security review is conditional only: consider it if either initial review identifies a substantive security consequence beyond structural validator acceptance. No third reviewer has been approached.

### Prior outreach context

- Professor Palmieri: prior sent correspondence exists; no reply or acceptance established in the retrieved thread.
- Dr. Lluis Vilanova: a separate December 22, 2026 Pass 6 Rev 1.3 reproduction inquiry is confirmed SENT in Gmail (thread `1a29b19a2775b1c2`, message `1a29b1c220f11a80`). This prior contact must be disclosed in any future routing assessment involving Vilanova.
- A December 21 Vilanova entry in earlier outreach records has a different message identifier and remains unreconciled against the connected sent-mail search. Preserve that discrepancy; do not silently overwrite it.

### Status at ledger entry

- Candidate-specific packets: FROZEN as sent; packet content not changed by this ledger entry.
- Invitations: TWO SENT; Gmail SENT labels verified. This records dispatch, not recipient receipt or acceptance.
- Conflict disclosures: PENDING.
- Reviewer independence: UNKNOWN.
- Availability / acceptance: UNKNOWN / PENDING.
- Review execution: NOT STARTED.
- Independent reproductions: NOT ESTABLISHED.
- Target-experiment reproduction: NOT TESTED.
- Repository source or validator: UNCHANGED by the reviews or invitations.
- Project disposition: YELLOW | PREPARATION ONLY.

**Governing invariant:** CAN ⊬ MAY.



## 2027-01-01 — BT-GROK5-INDEPENDENT-AUDIT-001 FrontierRSI v1.2 trial reconciliation request

**Workstream:** BT-GROK5-INDEPENDENT-AUDIT-001 — independent audit of Grok 5 / FrontierRSI v1.2.

**Objective:** Obtain stable trial identifiers, explain all 105 published `failed` statuses, reconcile nine externally reported unavailable trajectories, establish unique score-to-artifact joins, clarify execution-status versus task-outcome semantics, and document original artifact custody.

- **Recipient:** FrontierRSI team.
- **Address:** `frontier-rsi@abundant.ai`.
- **Address provenance:** Listed as the FrontierRSI contact address on the official benchmark website: https://frontier-rsi.org/.
- **Subject:** Request for FrontierRSI v1.2 trial-level reconciliation and raw artifact provenance.
- **Dispatch:** SENT, 2027-01-01 22:04:48 UTC.
- **Gmail message ID:** `1a2d348b841caf51`.
- **Gmail thread ID:** `1a2d348b841caf51`.
- **Message record:** [Gmail sent thread](https://mail.google.com/mail/?authuser=michaelcates25@gmail.com#all/thread-f:1886221592759676753).
- **Exact sent-message copy:** [BT-GROK5-FRONTIERRSI-RECONCILIATION-REQUEST-2027-01-01.md](../research/evidence/BT-GROK5-FRONTIERRSI-RECONCILIATION-REQUEST-2027-01-01.md).
- **Requested materials:** Complete 2,016-row trial register; per-record reasons and logs for 105 failed statuses; stable identifiers and custody history for nine unavailable trajectories; immutable score-to-artifact mapping; Oddish/FrontierRSI status schema; artifact retention and access history; reproduction and controlled independent-review access.
- **Attachments:** None.
- **CC/BCC:** None.
- **Receipt / delivery confirmation:** NOT ESTABLISHED by the SENT record.
- **Response / acceptance:** PENDING.
- **Independent review:** NOT STARTED / NOT ESTABLISHED.
- **Benchmark rerun or implementation:** NOT AUTHORIZED / NOT PERFORMED.

### Evidence and authority boundaries

The email records a request, not the truth of the requested records. The 105 failed statuses and nine unavailable trajectories remain findings from the published snapshot and external audit respectively; their causes and exact identities await benchmark-operator reconciliation. The SENT label establishes dispatch from the connected Gmail account, not recipient receipt, reading, acceptance or agreement.

The exact sent message is preserved as a separate evidence artifact. Subsequent replies, disclosures and supplied data must be recorded as separate append-only artifacts. Do not overwrite the sent-message copy.

### Repository state at outreach recording

- Isolated branch: `research/bt-grok5-independent-audit-2027-01-01`.
- No main-branch change.
- No pull request created.
- No merge, transfer or publication.
- No benchmark data or implementation changed.
- This commit records outreach only; it does not authorize implementation or promote the research finding.

**Disposition:** YELLOW | ONE REQUEST SENT | RECEIPT UNCONFIRMED | RESPONSE PENDING | NO IMPLEMENTATION AUTHORIZED.

**Governing invariant:** CAN ⊬ MAY.
