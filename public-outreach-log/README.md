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
