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


## 2027-01-01 — AI Disruption PR #335 specialist challenge invitation prepared

**Workstream:** PR #335 — AI Disruption Historical Source Chronology and Fifteen-Domain Evidence Matrix.

**Handoff:** [AI Disruption PR #335 Specialist Challenge Handoff](../research/evidence/AI-DISRUPTION-PR335-SPECIALIST-CHALLENGE-HANDOFF-v0.1.md).

**Purpose:** Seek independent adversarial review across historical/archival research, legal research, library and information science, education/learning science, disability/accessibility, Indigenous/community knowledge governance, and AI evaluation/methodology.

**Frozen scope:** Fifteen existing domains. No inventory expansion is part of this phase.

**Invitation status:** Packet prepared. No named specialist has been contacted through this record. No specialist is represented as qualified, independent, available, accepting, or having reviewed. No paid engagement or compensation is authorized.

**Independence controls:** Separate initial reviews; identify expertise and prior involvement; disclose institutional, financial, personal, and other conflicts; do not share preliminary findings between reviewers; preserve dissent and no-response states distinctly.

**Open routing gap:** Named candidates and recipient routes remain to be identified and screened. The PR had no requested reviewers at inspection. A public invitation comment may solicit volunteers, but it does not substitute for conflict screening or specialist acceptance.

**Disposition:** YELLOW | INVITATION PREPARED | RECIPIENTS NOT YET IDENTIFIED | NO SPECIALIST REVIEW CLAIMED | HUMAN DISPOSITION RETAINED.


## 2027-01-01 — Public specialist challenge invitation posted to PR #335

**Dispatch:** COMMENT POSTED, 2027-01-02 05:23:00 UTC (verified from GitHub issue-comment record).
**Comment ID:** 8299719126.
**Record:** https://github.com/AETHEON-1/boundarytitan-control-gate/pull/335#issuecomment-8299719126
**Handoff:** [AI Disruption PR #335 Specialist Challenge Handoff](../research/evidence/AI-DISRUPTION-PR335-SPECIALIST-CHALLENGE-HANDOFF-v0.1.md).

**Invited disciplines:** historians/archivists; legal researchers and administrative-law specialists; librarians/information scientists; educators/learning-science researchers; disability/accessibility specialists; Indigenous/community knowledge custodians; AI evaluation and research-method specialists.

**Recipient status:** Open public invitation; no named specialist directly contacted or individually requested. No specialist response, acceptance, qualification, independence, or review is claimed.

**Requested safeguards:** separate initial reviews; claim-level pinpoints; primary/derivative distinction; source-lineage disclosures; relevant expertise and conflict disclosures; counterevidence and falsifiers; preserve dissent; do not post confidential or community-restricted information publicly.

**Authority boundary:** no endorsement, certification, paid engagement, publication approval, or merge approval requested or implied. PR remains draft; human merge/publication authority unchanged.


## 2027-01-02 — Counterevidence and affected-party source pass added

**Dossier:** Sections 17.7–17.10 now include H53–H59 and explicit limitations.

- H53: alternative scholarly interpretation of proto-cuneiform origins; token-to-sign claims are not straightforward.
- H54: BnF / UNESCO Jikji records; separates early Korean movable-type accounts from the surviving 1377 artifact.
- H55–H57: BCALA organizational history, Miriam Matthews oral-history/archive record, and ALA institutional histories; adds Black librarians' agency and internal institutional dissent.
- H58–H59: DOJ disability-hiring guidance and EEOC lawsuit; the latter is a complaint allegation, not a final judgment.
- H46 limitation: K–12 review excludes studies focused exclusively on disability-related student groups; its positive findings cannot be generalized to those populations.

No direct disability-user interview or Indigenous community consultation has been received. These remain explicit gaps.


## 2027-01-02 — PR #335 correction-phase review and final verification

**Current review snapshot:** dossier commit `6370eab80e1dd43280ce3007fc84cdeccdd6fc01`.  
**PR head at final review:** `8966ce193ad5dbacce0e22dbb572b6a753b5a645`.  
**Independent review:** COMMENT review [6588312971](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/335#pullrequestreview-6588312971); no approval.  
**Public snapshot update:** [PR comment 8299848474](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/335#issuecomment-8299848474).  
**Open specialist invitation:** [PR comment 8299719126](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/335#issuecomment-8299719126).

### Final current-head verification

- [GitHub Actions push run 53254406215](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/53254406215): SUCCESS.
- [GitHub Actions pull-request run 53254413427](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/53254413427): SUCCESS.
- TypeScript typecheck: PASS.
- Jest: PASS.
- Python handoff tests: PASS.
- Repository-state verification: PASS.
- Synthetic Foundry package reproduction: PASS.

### Final manifest reconciliation

At PR head `8966ce193ad5dbacce0e22dbb572b6a753b5a645`, the recursive Git tree was complete and untruncated: 412 tracked blobs; 411 manifest entries excluding the manifest itself; zero missing paths; zero unlisted paths; zero size mismatches. UTF-8 byte counts and SHA-256 values for the dossier, WordPress draft, outreach log, and specialist handoff matched both the manifest and Git tree.

- Dossier: 132,497 bytes; SHA-256 `11903fad9d19ff591e12d875e780da5b9dfa056825927afead0aec402ee369f9`.
- WordPress draft: 17,619 bytes; SHA-256 `c5645b56744641d0840139c143d8110e425a13e695ba05cdb5e904186bdeaa9d`.
- Outreach log: 15,602 bytes; SHA-256 `da9ad67daf7d4d542d6379abea9015b75dd93e4b3f519243325191f5632cf718`.
- Specialist handoff: 7,245 bytes; SHA-256 `fcc4804ed4d5b152351eb46c9a3122ee39eb35b2f06e3e253a6afc3ded47188d`.

### Failures and corrections retained

An interim manifest refresh failed repository verification because the SHA-256 routine used for the first update had an incomplete constant table. CI detected hash drift; the routine was replaced, checked against the standard `abc` SHA-256 test vector, and all modified files were rehashed. Subsequent interim commits also exposed stale manifest entries while edits were still being applied. These failures remain in the Actions history. The final complete-tree reconciliation and both final CI runs passed.

### Remaining open work

The public invitation is open, but no named specialist has been individually contacted or recorded as a reviewer. No specialist responses or dissent have been received. Direct disability-user interviews and Indigenous community consultation remain absent. The UCLA oral-history transcript was not accessed; the EEOC underlying complaint/docket and case disposition were not retrieved. The source-lineage register records duplicates and limits but does not establish independent replication across all domains.

**Disposition:** YELLOW | CORRECTIONS RECORDED | FINAL CI PASS | SPECIALIST CHALLENGE OPEN | NO APPROVAL | HUMAN MERGE/PUBLICATION AUTHORITY RETAINED.


## 2027-01-02 — Individual specialist candidate identification

A bounded candidate shortlist was added to `research/evidence/AI-DISRUPTION-PR335-SPECIALIST-CHALLENGE-HANDOFF-v0.1.md` (candidate register, nine possible routes across seven review lanes).

Candidates were identified from publicly available institutional/professional profiles for:
- Jacob Dahl and Graeme Reynolds (separate historical remits: early Mesopotamian writing; Korean printing/book history).
- Jennifer S. Bard (human-subjects research and public health law).
- Shawn Walker (information science, digital trace-data provenance, misinformation, responsible AI).
- Rene F. Kizilcec (AI tutors and learning technology evaluation).
- Earl Huff Jr. and Jennifer Mankoff (accessibility and disability-related technology research).
- Stephanie Russo Carroll (Indigenous data sovereignty and CARE governance scholarship).
- Joshua Loftus (causal inference, statistical methods, and reproducibility).

**State for every candidate:** identified only; not individually contacted; no response; independence and conflicts not assessed. Public institutional contact routes are recorded in the handoff. No person is described as accepting, independent, endorsing, or having reviewed the dossier.

The Indigenous governance route explicitly does not treat any individual scholar as a proxy for a Nation or community. Community-directed routing and authorization remain separate and unresolved. The disability lane still requires affected-user and community participation, not only academic review.

No individual invitations have been sent. The public PR invitation remains open. Individual outreach must be separately logged with date, exact recipient, frozen review commit, response, conflict disclosure, and evidence received. No compensation or paid engagement is authorized.


## 2027-01-02 — AI Disruption PR #335: nine individual specialist invitations dispatched

**Workstream:** PR #335 — AI Disruption Historical Source Chronology and Fifteen-Domain Evidence Matrix.  
**Frozen dossier snapshot:** `6370eab80e1dd43280ce3007fc84cdeccdd6fc01`.  
**Specialist handoff:** [AI Disruption PR #335 Specialist Challenge Handoff](../research/evidence/AI-DISRUPTION-PR335-SPECIALIST-CHALLENGE-HANDOFF-v0.1.md).  
**GitHub dispatch record:** [PR comment 8300004910](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/335#issuecomment-8300004910).

The user explicitly authorized separate individual invitations to the nine named candidates. Each message was sent individually, without CC/BCC, with the frozen dossier, specialist handoff, and conflict-disclosure protocol. Invitations requested corrections, contradictory evidence, primary-source pinpoints, affected-party perspectives, alternative interpretations, dissent, and disclosure of relevant conflicts/dependencies. No compensation was offered or promised. Preliminary findings from other reviewers were not shared.

### Individual dispatch ledger

| Candidate | Recipient | Gmail thread | Dispatch state |
|---|---|---|---|
| Jacob Dahl | `jacob.dahl@ames.ox.ac.uk` | `1a2d4e9d60a8c971` | Corrected institutional address sent after initial address bounced |
| Graeme Reynolds | `graemere@usc.edu` | `1a2d4e9433cfd3e8` | SENT |
| Jennifer S. Bard | `jennifer.bard@uc.edu` | `1a2d4e9f954a0b4f` | Corrected institutional address sent after initial address/domain failure |
| Shawn Walker | `shawn.w@asu.edu` | `1a2d4e96692416ab` | SENT |
| Rene F. Kizilcec | `kizilcec@cornell.edu` | `1a2d4e98b08b6e46` | SENT |
| Earl Huff Jr. | `ewhuff@utexas.edu` | `1a2d4e89c44e86a5` | SENT |
| Jennifer Mankoff | `jmankoff@uw.edu` | `1a2d4e8c10e233b4` | SENT |
| Stephanie Russo Carroll | `stephaniecarroll@arizona.edu` | `1a2d4e8e21ae7fc9` | SENT |
| Joshua Loftus | `j.r.loftus@lse.ac.uk` | `1a2d4e9042b4e7d2` | SENT |

### Delivery corrections retained

Two original routes failed:
- Jacob Dahl: `jacob.dahl@orinst.ox.ac.uk` returned SMTP 550 unknown recipient; corrected send to `jacob.dahl@ames.ox.ac.uk`.
- Jennifer S. Bard: `bardjr@uc.mail.uc.edu` returned address/domain not found; corrected send to `jennifer.bard@uc.edu`.

Both corrected addresses have Gmail SENT records. No subsequent bounce for either corrected address was observed at the time of this reconciliation. SENT means Gmail accepted the outgoing message for dispatch; it does not prove inbox delivery, reading, recipient acceptance, or review.

### Status and constraints

- Individual invitations dispatched: 9.
- Corrected after initial address failures: 2.
- Acceptance / willingness: NOT ESTABLISHED.
- Conflict disclosures: REQUESTED; NOT RECEIVED / NOT ASSESSED.
- Independence: UNKNOWN.
- Review work: NOT STARTED; no start authorization issued.
- Review evidence / counterevidence / dissent: NONE RECEIVED at this entry.
- Disability affected-user/community participation: still required; academic review is not a substitute.
- Indigenous community-directed routing and consent: unresolved; Dr. Carroll was not asked to represent any Nation or community.
- Dossier snapshot and fifteen-domain scope: unchanged / frozen.
- PR #335: open, draft, unmerged.
- Publication, merge, release, payment, or expanded access: not authorized.

This entry supersedes earlier candidate-register statements that no individual invitations had been sent. Those entries are retained as historical records of the earlier state; they are not rewritten.

**Disposition:** YELLOW | NINE INDIVIDUAL INVITATIONS DISPATCHED | TWO INITIAL ADDRESS FAILURES CORRECTED | DELIVERY/ACCEPTANCE UNCONFIRMED | CONFLICTS PENDING | REVIEW NOT STARTED | HUMAN DISPOSITION RETAINED.

**Governing invariant:** CAN ⊬ MAY.
