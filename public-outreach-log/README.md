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


## 2026-12-21 — Delegated-execution revocation specialist inquiry

**Workstream:** Authorization revocation across distributed and delegated execution.

**Objective:** Obtain a narrow, independent technical examination of whether revocation dominates queued, delegated, asynchronous, and downstream execution after a task has already begun. The request seeks counterexamples and reproducible test design, not endorsement.

### Inquiry 1 — Distributed-systems security / capability delegation

- **Recipient:** Dr. Lluis Vilanova.
- **Organization:** Imperial College London.
- **Discipline sought:** Distributed-systems security, with a specific focus on capability-based authorization, delegation, and revocation semantics.
- **Address used:** `vilanova@imperial.ac.uk`.
- **Subject:** Independent technical review request: revocation in delegated distributed execution.
- **Dispatch:** SENT, 2026-12-21.
- **Message record:** Gmail sent message ID `1a29ac2d3ac5e775`; thread ID `1a29ac2d3ac5e775`.
- **Requested focus:** (1) where authorization is checked relative to actual execution; (2) whether revocation reaches queued and delegated operations already in progress; and (3) what independent evidence can demonstrate that execution has stopped.
- **Repository review entry point:** [PR #303](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/303), open draft and unmerged at dispatch.
- **Existing challenge mappings supplied:** AM-01 consequence-path bypass; AM-02 confused deputy; AM-13 local-permission composition; AM-20 brake dependency capture.
- **Scope boundary stated:** Review only. No production access, live exploitation, deployment, repository changes, or operational action requested or authorized.
- **Requested return:** A concrete counterexample, reproducible test design, evidence gap, and explicit statement of what cannot be established from available artifacts.
- **Response state:** PENDING. No acknowledgement, evidence, review, or independent assessment established by this dispatch record.

### Provenance and independence caveat

The Gmail send operation returned a sent-message record with the recipient and message/thread identifiers above. This establishes dispatch through the connected mailbox, not delivery, receipt, acknowledgement, acceptance, availability, conflict-free status, or completion of review. The recipient's suitability is a routing rationale, not an institutional endorsement or verification of independence. Any subsequent reply or review must be recorded as a separate event with its own provenance.

**Disposition at dispatch:** YELLOW | ONE SPECIALIST INQUIRY SENT | RESPONSE PENDING | INDEPENDENT REVIEW NOT ESTABLISHED | PR #303 DRAFT HOLD

**Governing invariant:** CAN ⊬ MAY.
