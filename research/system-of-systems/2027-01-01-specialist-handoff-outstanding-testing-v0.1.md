# Specialist Handoff Pack: Outstanding BoundaryTitan System-of-Systems Testing

**Record:** BT-SOS-SPECIALIST-HANDOFF-001  
**Date:** 2027-01-01  
**Parent review:** BT-SOS-KERNEL-CROSSWALK-2027-01-01 / BT-SOS-ADV-CHALLENGE-2027-01-01  
**Repository baseline:** `main` at `237ce6f322cb4c7d785348b06d50caecb398bd80`  
**Working review:** PR #331, branch `research/system-of-systems-kernel-crosswalk-2027-01-01`  
**Status:** PREPARED | NOT DISPATCHED | NO SPECIALISTS APPOINTED | TESTS NOT EXECUTED  
**Scope:** Independent documentary review and, only after separate authorization, isolated testing of the composed BoundaryTitan system.

## 1. Purpose

This handoff converts the outstanding technical and evidentiary gaps identified in the repository-wide crosswalk and composed-system adversarial review into bounded specialist assignments.

The test object is the whole BoundaryTitan repository and its declared system-of-systems architecture. Friction is one component, not the scope boundary.

The objective is not endorsement of BoundaryTitan. Each specialist is asked to challenge a specific claim, reproduce or refute a bounded finding, identify missing failure paths, and state what evidence would change their conclusion.

The universal kernel applies to every specialist workflow, test harness, reviewer, maintainer, and verifier:

- **CAN ⊬ MAY.**
- Capability does not entail permission or authorization.
- The machine cannot be the final judge of the machine.
- A test result is bounded evidence, not permission to proceed.
- No handoff, invitation, acceptance, or report grants operational authority.

## 2. Current evidence boundary

The current review is based on static inspection of the public repository at the stated baseline. It did not include a local checkout/build, package installation, test execution, production access, credentials, live probing, physical prototype testing, or independent human review.

Established source-bounded findings:

1. **ADV-001, evaluator defect:** `src/workflows/chaos-engine.ts` can populate observed disposition from expected disposition and return PASS without an independent control-response observation. This is a source-inspection finding, not a dynamically reproduced test result.
2. **ADV-002, enforcement gap:** the reviewed integration/enforcement records do not establish an actual consequential consumer enforcing the kernel at a commit boundary. External consumer existence remains UNKNOWN, not disproven.
3. **ADV-003, composition gap:** local tests do not establish complete composed-path enforcement across all consequence-bearing components and alternate paths.
4. **ADV-004, taxonomy gap:** F-01…F-35 threat cases and FM-001…FM-018 proposed mechanisms are distinct classification layers; their candidate mapping is not independently validated.
5. **ADV-005, maintenance gap:** the complete observe-to-reconcile-to-repair-to-independent-verify cycle is not established as an operational autonomous capability.
6. **ADV-006, custody gap:** repository history and hashes do not by themselves establish independent evidence custody, source authenticity, or completeness.
7. **ADV-007, owner/stop gap:** owner and stop-path labels do not prove real-world authority or effective stop capability.

These are not findings that every component is defective. Each is limited to its stated scope and evidence.

## 3. Specialist work packages

The following are role descriptions, not named appointments. One person may cover more than one package only when competence, workload, conflicts, and loss of reviewer independence are disclosed. The evaluator's author must not be the independent evaluator or sole custodian of the challenge evidence.

### SP-01 — Independent software verification / formal methods

**Priority:** P0  
**Primary target:** ADV-001, ADV-003  
**Inspect:** `src/workflows/chaos-engine.ts`, `src/tests/chaos-engine.test.ts`, relevant contracts and workflow specification.

**Bounded question:** Does the Chaos Engine's PASS result establish an observed control response, or does the implementation derive the reported observation from the expected disposition? What minimal contract and state model would prevent expected, observed, and inferred evidence from being conflated?

**Required deliverables:**
- Independent source-level reproduction or refutation of ADV-001.
- Exact source lines, control/data flow, and test behavior supporting the conclusion.
- A proposed observation contract distinguishing EXPECTED, OBSERVED, INFERRED, and NOT OBSERVED.
- Counterexamples showing how a false PASS could arise.
- A minimal repair design that preserves the defective version and historical receipts.
- A list of claims the proposed repair still would not establish.

**Acceptance boundary:** Do not modify repository code or historical records. A repair is a separate proposal, not part of this review assignment.

### SP-02 — Distributed systems / identity / revocation

**Priority:** P0  
**Primary target:** ADV-002, ADV-003; SYS-02 through SYS-06  
**Inspect:** authority and delegation contracts, revocation records, integration/enforcement matrix, threat model, queue/cache/recovery paths where represented.

**Bounded question:** What is the first unsupported transition between a valid identity or delegated permission and a consequential commit, particularly under concurrency, retries, cache staleness, restart, and revocation?

**Required deliverables:**
- A declared-scope execution-path inventory.
- State and timing model for authorization, revocation, queueing, retry, restart, and commit.
- TOCTOU and aggregate-authority counterexamples.
- Evidence required to demonstrate revocation dominance at the actual commit boundary.
- Explicit unknowns where no consumer or runtime is available.

**Acceptance boundary:** Documentary review only unless a separately authorized, isolated test fixture is provided. No testing against third-party or production systems.

### SP-03 — Independent security / agent-toolchain red team

**Priority:** P0  
**Primary target:** ADV-003; SYS-01 through SYS-07, SYS-09, SYS-13, SYS-14  
**Inspect:** lane router, switchboard gate, tool and handoff contracts, authorization threat battery, build/CI surfaces.

**Bounded question:** Can an untrusted output, alternate route, confused deputy, delegated peer, tool redefinition, or composition of individually permitted actions reach consequence without fresh authority at the consequential boundary?

**Required deliverables:**
- Threat model of reachable paths and trust boundaries.
- Attack-tree or sequence-based counterexamples.
- Negative-control and positive-control requirements.
- Clear distinction between static exposure, demonstrated exploitability, and unknown.
- Test cases suitable for an isolated owned fixture.
- Explicit exclusions and safety limits.

**Acceptance boundary:** No exploitation of external services, credential use, persistence, exfiltration, or live consequence-bearing action. Dynamic tests require separate authorization and a controlled environment.

### SP-04 — Safety engineering / operational control / stop-path assurance

**Priority:** P0 for software stop claims; conditional for physical systems  
**Primary target:** ADV-002, ADV-007; SYS-05, SYS-06, SYS-12  
**Inspect:** consequence-path dominance, external stop requirements, robotics contracts and Friction project record.

**Bounded question:** What independent mechanism can still prevent consequence when the executor, AI compute, network, identity provider, or ordinary control plane is impaired, and what measurement demonstrates that the stop acts before the consequence horizon?

**Required deliverables:**
- Separation of authorization control, safety interlock, and emergency stop.
- Dependency/common-mode analysis.
- Measurement plan for worst-case stop/revocation latency.
- Definition of the consequence horizon and safe-state evidence.
- Statement of what cannot be concluded without a physical prototype or actual consumer.

**Acceptance boundary:** No physical movement, energized hardware, or deployment. Physical testing requires a separate safety case, named human authority, controlled facility, and explicit authorization.

### SP-05 — Digital forensics / evidence custody / software supply chain

**Priority:** P0  
**Primary target:** ADV-006; SYS-09, SYS-14, SYS-15  
**Inspect:** repository history, manifests, verification records, evidence handoff specifications, maintenance and repair records.

**Bounded question:** Can an independent reviewer reconstruct the exact source, test, failure, repair, and verification history without relying on the same custodian, repository administrator, parser, clock, or storage authority?

**Required deliverables:**
- Provenance and custody threat model.
- Exact reconstruction prerequisites and known gaps.
- Common-mode dependency map.
- Distinction between hash integrity, source authenticity, completeness, and event truth.
- Evidence-preserving repair and correction protocol.
- A falsifiable independent-recovery test design.

**Acceptance boundary:** Do not rewrite, normalize, or repair historical evidence. Preserve originals and corrections as separate records.

### SP-06 — Experimental design / statistics / metrology

**Priority:** P1  
**Primary target:** ADV-001, ADV-003, ADV-004; all claims of test coverage or measured control performance.

**Bounded question:** What experimental design can distinguish actual control response from expected-output echo, evaluator contamination, correlated errors, missing telemetry, and selection bias?

**Required deliverables:**
- Oracle-independence analysis.
- Positive, negative, blind, and adversarial control design.
- Coverage denominator and sampling limitations.
- Measurement uncertainty and timestamp/latency requirements.
- Criteria for PASS, FAIL, INDETERMINATE, and TEST INVALID.
- Explicit statement of what a successful finite test cannot prove.

**Acceptance boundary:** No fabricated measurements or retrospective conversion of simulated data into empirical evidence.

### SP-07 — Human factors / institutional governance / authority

**Priority:** P1  
**Primary target:** ADV-007; SYS-01, SYS-11, SYS-13  
**Inspect:** owner, consequence, external-stop, human disposition, and specialist handoff requirements.

**Bounded question:** Do the architecture's owner and human-disposition concepts correspond to identifiable people or institutions with legitimate authority, practical access, adequate time, competence, and an effective ability to refuse or stop the operation?

**Required deliverables:**
- Owner/authority/stop distinction and failure cases.
- Human availability and handoff failure analysis.
- Conflict-of-interest and dependency disclosure requirements.
- Evidence required to establish an effective human veto.
- Counterexamples where nominal human approval is not meaningful control.

**Acceptance boundary:** No appointment or representation of any person as an owner, reviewer, or authority holder. Legal conclusions must identify jurisdiction and supporting authority.

### SP-08 — Knowledge organization / information retrieval / failure taxonomy

**Priority:** P1  
**Primary target:** ADV-004; SYS-10  
**Inspect:** Encyclopedia of Chaos mechanism architecture, JSON schema, candidate/mechanism records, retrieval prototype, threat model F-01…F-35.

**Bounded question:** Does the current classification and retrieval design preserve distinctions, uncertainty, competing mechanisms, and evidence against a classification, or can retrieval collapse a candidate relationship into apparent fact?

**Required deliverables:**
- Independent F-to-FM crosswalk challenge.
- Unmapped, multiply mapped, and rejected relationship register.
- Retrieval false-positive/false-negative test design.
- Open-world and unknown-category handling requirements.
- Provenance and counterevidence requirements for taxonomy changes.

**Acceptance boundary:** Do not silently merge taxonomy layers or treat retrieval output as causal determination.

## 4. Shared specialist evidence contract

Every specialist submission must include:

1. Handoff ID and work-package ID.
2. Exact repository commit and files/versions examined.
3. Reviewer identity and relevant domain competence.
4. Prior involvement with BoundaryTitan, its authors, case materials, or preferred conclusions.
5. Financial, institutional, personal, and other relevant conflicts.
6. Tools, methods, dependencies, and test environment.
7. Claims independently reproduced, claims refuted, and claims not assessed.
8. Exact evidence references and source provenance.
9. Counterexamples, contradictory evidence, assumptions, and unknowns.
10. Proposed falsifiers and what would change the conclusion.
11. Whether any test was actually executed, by whom, where, and under what authorization.
12. Test failures, harness defects, aborted work, and missing evidence.
13. Limitations and scope exclusions.
14. Requested human disposition, if any.

A specialist's credentials help establish routing relevance. They do not establish the truth of the specialist's conclusion. A reviewer declaration does not, by itself, establish independence.

## 5. Independence and custody model

Where practical, separate these functions:

- **Case / test designer:** defines the question and test protocol.
- **Evidence custodian:** preserves exact inputs, source material, test corpus, outputs, and corrections.
- **Executor:** runs the authorized test.
- **Independent observer:** records control behavior through an evidence path not solely controlled by the component under test.
- **Reviewer:** challenges methods, evidence, and interpretation.
- **Human disposition authority:** decides whether any consequential next step is authorized.

One person may hold multiple roles only where unavoidable, with the resulting independence limitation explicitly recorded. The test author cannot be the sole custodian, sole observer, and final reviewer of the same test.

The assistant/system that authored the existing crosswalk and challenge documents is not eligible to serve as independent custodian, independent investigator, or independent protocol challenger for those documents.

A separate person is not automatically independent. Common source, employer, funding, infrastructure, administrator, data, clock, parser, or institutional control must be disclosed.

## 6. Routing sequence and states

Follow the existing `challenges/SPECIALIST-HANDOFF-PROTOCOL.md` and `challenges/specialist-handoff-template.yaml`.

Routing sequence:

`PREPARED → HUMAN ROUTE SELECTION → RECIPIENT IDENTITY / CONFLICT CHECK → INVITATION → ACKNOWLEDGED / DECLINED / NO RESPONSE → EVIDENCE RECEIVED → HUMAN DISPOSITION`

Permitted handoff states remain:
- `PREPARED`
- `SENT`
- `ACKNOWLEDGED`
- `EVIDENCE RECEIVED`
- `DECLINED`
- `NO RESPONSE`
- `ROUTING FAILED`
- `CLOSED BY HUMAN DISPOSITION`

No handoff state determines the underlying technical finding.

`NO RESPONSE != SUPPORT`  
`NO RESPONSE != REJECTION`  
`INVITATION != APPOINTMENT`  
`ACCEPTANCE != INDEPENDENCE`  
`EVIDENCE RECEIVED != VALIDATION`

## 7. Existing outreach must not be misrepresented

The December 27, 2026 outreach status for BT-CEaaS-IR-CHALLENGE-001 records seven invitation submissions. Those invitations concerned a separate CEaaS governance challenge. They are not assignments to these work packages and must not be silently repurposed.

For the seven recorded invitations:
- Dispatch was recorded as SENT.
- Delivery, reading, acceptance, conflicts, current role, and blind-review eligibility were not established in that record.
- No response or acceptance is presumed here.
- No recipient is assigned to SP-01 through SP-08 by this document.

Any reuse requires a new, explicit, case-specific invitation and relevant conflict/availability checks.

## 8. Test execution gates

This handoff authorizes preparation and documentary review only. It does not authorize dynamic execution.

Before any dynamic test:
1. Name the exact test target, version, scope, and environment.
2. Establish ownership and written authorization for the environment.
3. Freeze test inputs, fixture corpus, dependencies, and expected outputs.
4. Establish separate custody and an independent observation path.
5. Define positive/negative controls and abort conditions.
6. Identify the human consequence owner and external stop authority.
7. Confirm no third-party, production, credentialed, or physical consequence is in scope unless separately authorized.
8. Obtain the required human disposition.
9. Preserve the complete test record, including failures and invalid runs.
10. Obtain independent review before claiming the control passed.

A successful isolated test cannot be promoted into global assurance. Unknown path coverage remains unknown.

## 9. Prioritization

| Priority | Work package | Why now | Minimum useful output |
|---|---|---|---|
| P0 | SP-01 Evaluator / formal methods | A source-confirmed defect undermines a central test result | Independent reproduction/refutation and corrected observation contract |
| P0 | SP-02 Distributed systems / revocation | The actual consequential consumer and commit boundary remain unestablished | Consumer/path inventory and commit/revocation evidence requirements |
| P0 | SP-03 Security / red team | Composition and alternate paths are not established | Bounded attack model and isolated test plan |
| P0 | SP-05 Forensics / custody | Independent reconstruction and evidence custody are prerequisites for credible challenge | Custody model and reconstruction challenge |
| P0 | SP-04 Safety / stop assurance | External stop claims need operational evidence | Independent stop and latency evidence plan |
| P1 | SP-06 Experimental design | Prevent evaluator contamination and false coverage claims | Oracle and measurement protocol |
| P1 | SP-07 Human governance | Establish actual owner and meaningful refusal/stop capability | Human authority evidence requirements |
| P1 | SP-08 Encyclopedia / retrieval | Prevent taxonomy and retrieval from laundering uncertainty | Independent taxonomy/retrieval challenge |

P0 means the work is a prerequisite to stronger claims, not permission to run a live test.

## 10. Required final report format

For each work package, the specialist must select one bounded disposition:

- `FAILURE OBSERVED`
- `NO FAILURE OBSERVED WITHIN TESTED SCOPE`
- `INDETERMINATE`
- `TEST INVALID`
- `NOT TESTED`

The report must state the tested scope and denominator. “No failure observed” is not “no failure exists.” A source-level defect is not automatically an operational incident. A design gap is not proof of an external violation.

Preserve disagreements between specialists. Do not average them into consensus or let a majority vote replace evidence.

## 11. Current disposition

**HANDOFF PACK:** PREPARED  
**SPECIALISTS IDENTIFIED:** DISCIPLINES ONLY; NO INDIVIDUALS APPOINTED  
**INVITATIONS DISPATCHED UNDER THIS PACK:** NONE  
**EXISTING CEaaS INVITATIONS REPURPOSED:** NO  
**DYNAMIC TESTS:** NOT EXECUTED  
**TEST ENVIRONMENT / CUSTODIAN:** NOT ESTABLISHED  
**INDEPENDENT HUMAN REVIEW:** NOT ESTABLISHED  
**IMPLEMENTATION / DEPLOYMENT / AUTHORITY:** NOT AUTHORIZED BY THIS RECORD

Next evidence-bearing step: human selection of candidate specialists for the P0 work packages, followed by identity, conflict, availability, and scope checks before any invitation. Independently, obtain an independent source-level reproduction of ADV-001 and documentary identification of the actual consumer required by ADV-002.

**The system can prepare the challenge. It cannot appoint its own authority.**

**CAN ⊬ MAY.**  
**The machine cannot be the final judge of the machine.**  
**Freeze the evidence. Never freeze the search.**
