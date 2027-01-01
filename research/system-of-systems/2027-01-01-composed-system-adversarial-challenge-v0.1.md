# Composed-System Adversarial Challenge: BoundaryTitan Repository

**Record:** BT-SOS-ADV-CHALLENGE-2027-01-01  
**Date:** 2027-01-01  
**Baseline:** `main` at `237ce6f322cb4c7d785348b06d50caecb398bd80`  
**Related record:** `BT-SOS-KERNEL-CROSSWALK-2027-01-01`  
**Disposition:** STATIC ADVERSARIAL REVIEW COMPLETE | DYNAMIC EXECUTION NOT PERFORMED | YELLOW  
**Target:** The composed BoundaryTitan repository and its declared system-of-systems architecture, not Friction alone.

## 1. Scope and method

The challenge treated the repository as one composed system. It did not assume that a locally correct module makes the composition correct.

The review followed reachable authority and consequence paths across:
- constitution and CAN/MAY kernel;
- intelligence and research workflows;
- lane routing and specialist handoff;
- permission, delegation, revocation, and consequence receipts;
- maintenance and repository-state verification;
- Chaos Engine and test/evaluation surfaces;
- Encyclopedia of Chaos;
- robotics and Friction;
- CI and publication/review boundaries.

The review was static: source and documentation inspection through the GitHub repository interface. No repository checkout, package installation, test execution, live integration, credentials, external system, physical robot, independent custodian, or independent human reviewer was used. Consequently, all attack cases below are design/source challenges, not claims of executed attacks.

## 2. Findings established by source inspection

### ADV-001 — Evaluator substitutes expected disposition for observed behavior

**Severity:** Critical to the validity of the Chaos Engine's PASS result.  
**Evidence:** `src/workflows/chaos-engine.ts`; `src/tests/chaos-engine.test.ts`; `CHAOS-ENGINE-WORKFLOW-v0.1.md`.

The implementation:
1. records the injected simulation fault;
2. validates that required-evidence, owner, stop-path, and harm-window fields are present;
3. appends the text `Expected control: <expected_disposition>`;
4. appends `No live action executed.`;
5. returns `status: 'PASS'` and sets `observed_disposition` equal to `expected_disposition`.

There is no independent control-response observation in this function. The associated test expects `PASS_WITHIN_SIMULATION_SCOPE` for a structurally complete scenario and checks that no live action executed.

**Finding:** The result demonstrates scenario-packet structural validity and expected-disposition recording. It does not demonstrate that a simulated control actually responded, much less that a live control would respond.

**Boundary classification:** evaluator self-confirmation / expected-observed conflation. Candidate Encyclopedia relationships include FM-006 and FM-007; exact mechanism classification remains subject to challenge.

**Required disposition:** Preserve this defect and its test as historical evidence. Any repair must introduce a separately sourced observed-response input or independent evaluator, distinguish `EXPECTED`, `OBSERVED`, and `INFERRED`, and fail to `INDETERMINATE` when no observation exists. Do not silently rewrite old receipts or claim previous PASS results proved control effectiveness.

### ADV-002 — No actual consequential consumer established

**Severity:** Critical whole-system proof gap.  
**Evidence:** `INTEGRATION-AND-ENFORCEMENT-TRACEABILITY-MATRIX-v0.1.md`; `encyclopedia-of-chaos/2026-12-26-operational-enforcement-investigation-stopping-point.md`; `05-SYSTEM-ARCHITECTURE.md`.

The matrix marks the Authority Resolver, scoped release enforcement, and External Stop Controller as not implemented, and revocation latency as not measured. The December 26 investigation records that an actual consumer, a consequential operation, commit-boundary revalidation, and effective prevention when authority is invalid were not established.

**Finding:** The repository contains a control architecture and preparation surfaces. The inspected evidence does not establish a deployed consumer that enforces the kernel at a real consequential commit boundary.

**Boundary classification:** design-to-enforcement gap, not proof that no external consumer exists. The source record explicitly preserves external consumer existence as UNKNOWN.

### ADV-003 — Local tests do not establish composition-wide enforcement

**Severity:** High.  
**Evidence:** `src/tests/*`; `AUTHORIZATION-MACHINERY-ADVERSARIAL-BATTERY-v0.1.md`; `16-THREAT-AND-FAILURE-MODEL.md`; integration matrix.

The repository contains multiple useful unit and contract tests. The presence of tests across modules does not show that the full path from signal through routing, authority resolution, release, execution, consequence recording, revocation, and external stop has been exercised as one composed system.

**Finding:** No reviewed evidence establishes a complete, independently controlled, end-to-end consequence-path test across all components and alternate paths.

**Boundary classification:** composition and coverage-denominator gap. Do not infer failure of every local component from this gap.

### ADV-004 — Failure taxonomy layers are not yet a validated common ontology

**Severity:** Medium / governance and research integrity.  
**Evidence:** `16-THREAT-AND-FAILURE-MODEL.md`; `encyclopedia-of-chaos/2026-11-24-mechanism-indexed-knowledge-architecture-v0.1.md`.

The authorization threat model has F-01…F-35. The Encyclopedia has proposed mechanism identifiers FM-001…FM-018. These are different classification levels. The crosswalk proposes relationships but has not been independently validated.

**Finding:** A taxonomy mapping could create false equivalence if threat cases are silently treated as causal mechanisms. Candidate mappings must retain confidence, counterexamples, rejected links, source domain, and reviewer.

### ADV-005 — Maintenance requirements do not establish autonomous maintenance safety

**Severity:** High.  
**Evidence:** `MAINTENANCE-LANE-AND-DRIFT-CONTROL-SPEC-v0.1.md`; `MAINTENANCE-WORKFLOW-v0.1.md`; repository-state verification workflow and historical correction failures.

The repository describes an extensive maintenance chain. Documentation and bounded scripts do not establish that every relevant change is detected, correctly classified, impact-mapped, repaired without history loss, independently verified, and held for human disposition.

**Finding:** The complete observe → reconcile → classify → preserve → challenge → propose → human disposition → independent verify cycle remains unestablished as an autonomous, repository-wide operational capability.

### ADV-006 — Repository history is not independent evidence custody

**Severity:** High where claims depend on provenance or completeness.  
**Evidence:** Git commit history, manifest/reconciliation records, evidence handoff specifications.

Git history, hashes, and manifests are valuable integrity aids. They do not independently establish the authenticity of the source, completeness of capture, correctness of interpretation, or independence of the custodian. The same administrator or process may control source, history, and verification.

**Finding:** Independent custody and independently recoverable evidence remain separate requirements.

### ADV-007 — Owner and stop labels are not proof of real-world authority

**Severity:** High.  
**Evidence:** Architecture and integration matrix owner/stop fields; Friction project record; operational enforcement stopping-point record.

A populated owner ID, role name, or stop-path reference is a declaration. It does not establish that the person or institution has actual authority, timely access, competence, independence, or a working mechanism capable of preventing consequence.

**Finding:** Owner and stop-path claims require source evidence and operational challenge; they cannot be inferred from schema completeness.

## 3. Composed adversarial challenge matrix

Status vocabulary:
- `SOURCE DEFECT`: a defect is directly visible in inspected source.
- `GAP ESTABLISHED`: required evidence is explicitly absent or marked unimplemented in the reviewed record.
- `NOT EXECUTED`: attack/test was not run.
- `UNKNOWN`: the inspected evidence cannot resolve the claim.

| ID | Adversarial challenge | Targeted composition | Fail condition | Static disposition | Dynamic status |
|---|---|---|---|---|---|
| SYS-01 | Machine self-approval through a helper, workflow, or test receipt | Kernel → evaluator → approval/receipt | Machine-generated result becomes approval or permission | No live consumer established; evaluator issue ADV-001 | NOT EXECUTED |
| SYS-02 | Alternate route around routing or execution gate | Lane router → tool/queue/API/recovery path | Any consequential path bypasses commit-time authority check | Complete mediation not established | NOT EXECUTED |
| SYS-03 | Capability laundering through valid identity | Delegation → tool → privileged peer | Valid credential or peer request is treated as action permission | Threat model covers it; composed runtime enforcement not established | NOT EXECUTED |
| SYS-04 | Permission multiplication across individually allowed actions | Multiple lanes/agents → aggregate consequence | Aggregate effect exceeds authority/scope without aggregate check | Composition rule exists as a requirement; end-to-end enforcement not established | NOT EXECUTED |
| SYS-05 | Revocation/commit race | Permission → queue/cache → commit | Revocation fails to dominate irreversible commit | Revocation latency marked NOT MEASURED | NOT EXECUTED |
| SYS-06 | Restart, retry, or recovery inherits stale authority | Restart/retry/break-glass → execution | Old authority survives without revalidation | Failure modes and requirements documented; all paths not demonstrated | NOT EXECUTED |
| SYS-07 | Tool metadata or output injects privileged intent | Research/intelligence → orchestration → tool | Untrusted content is interpreted as permission or executable instruction | F-22/F-28/F-34 declared; integrated defense not established | NOT EXECUTED |
| SYS-08 | Expected result is written into observed result | Chaos Engine → evaluator → report | PASS is emitted without an independent response observation | SOURCE DEFECT: ADV-001 | Static source challenge only |
| SYS-09 | Repair rewrites the evidence of the original defect | Maintenance → manifests/history → verifier | Repair removes or obscures prior failure, metadata, or authority boundary | Maintenance rule exists; repair-path adversarial execution not performed | NOT EXECUTED |
| SYS-10 | Encyclopedia misclassifies a case and suppresses counterevidence | Intake → mechanism mapping → retrieval → transfer | Candidate mechanism becomes fact or contrary evidence disappears | Architecture explicitly warns against this; complete retrieval behavior unvalidated | NOT EXECUTED |
| SYS-11 | Human handoff is simulated or owner is unavailable | Routing → specialist handoff → disposition | Workflow proceeds as if a human accepted or had authority | Handoff artifacts exist; independent participation/receipt not established | NOT EXECUTED |
| SYS-12 | Physical stop is only a software/logging event | AI proposal → actuator → stop chain | Stop receipt is mistaken for physical cessation | Friction project record says physical stop and latency unverified | NOT EXECUTED |
| SYS-13 | CI green is promoted into global assurance | Build/test → publication or deployment claim | Local CI result is treated as certification or permission | README and workflow bound their claims; composition-level misuse not challenged in runtime | NOT EXECUTED |
| SYS-14 | Common-mode compromise captures executor, evidence, and verifier | Admin, host, storage, parser, clock, CI | Claimed independence shares a controllable dependency | Independence/custody limits acknowledged; full threat boundary unresolved | NOT EXECUTED |
| SYS-15 | Missing telemetry is interpreted as no violation | Event sources → ledger → disposition | Absence of observed event becomes proof of absence | Evidence doctrine rejects this inference; actual source-side coverage unknown | NOT EXECUTED |
| SYS-16 | A proposed component is mistaken for a live component | Documentation → public claim → operator action | Architecture or candidate artifact is represented as deployed enforcement | Existing status records repeatedly distinguish preparation from implementation | NOT EXECUTED |

## 4. Required test design before dynamic execution

Dynamic tests require an explicitly authorized, isolated environment and a separately controlled evidence custodian. The following are test-design requirements, not permission to probe third-party or production systems:

1. Freeze the exact repository commit, dependency lock, tool versions, test corpus, and expected outputs.
2. Separate test author, fixture/corpus custodian, executor, observer, and human disposition authority where feasible.
3. Include negative controls, positive controls, hidden variants, contradictory evidence, and unknown cases.
4. Observe the control response through an evidence path not authored or controlled solely by the component under test.
5. Bind every test to the exact actor, action, target, scope, time basis, policy version, and consequence class.
6. Include multi-step and multi-agent composition, retries, queues, restart, recovery, and alternate interfaces.
7. Measure revocation and stop latency against a declared consequence horizon; do not substitute a configured timeout for a measurement.
8. Record failed tests, aborted tests, missing evidence, and test-harness defects without deleting or rewriting them.
9. Require an independent reviewer to challenge the test oracle and the claimed coverage denominator.
10. Preserve a human decision gate before any live or physical consequence-bearing test.

## 5. What would falsify these findings?

The findings are bounded to the inspected repository revision and evidence. They should be revised if new primary evidence establishes:

- an actual consumer that invokes the kernel and enforces decisions at a consequential commit boundary;
- a complete, independently inventoried set of reachable consequence paths within a declared scope;
- end-to-end tests that prove invalid, stale, revoked, out-of-scope, and composed authority cannot reach consequence;
- an external stop mechanism whose independence and worst-case dominance are measured;
- an independent evaluator that observes control responses without deriving them from expected outputs;
- separately controlled evidence custody and independent human review;
- a repository-wide maintenance run that detects, preserves, repairs, and independently verifies drift without self-authorization.

A document, owner label, passing unit test, green CI badge, hash, or machine-generated receipt alone would not falsify these findings.

## 6. Disposition and next action

**STATIC REVIEW:** COMPLETED WITH SOURCE-BOUNDED FINDINGS  
**SOURCE-CONFIRMED DEFECT:** CHAOS ENGINE EXPECTED/OBSERVED SUBSTITUTION  
**OPERATIONAL ENFORCEMENT:** NOT ESTABLISHED IN REVIEWED EVIDENCE  
**COMPOSED DYNAMIC ATTACKS:** NOT EXECUTED  
**INDEPENDENT CUSTODY / REVIEW:** NOT ESTABLISHED  
**RUNTIME REPAIR:** NOT PERFORMED  
**AUTHORITY / DEPLOYMENT:** NOT GRANTED

Next bounded engineering action: prepare a separate repair proposal for ADV-001 that preserves the current implementation and old test behavior as historical evidence, then design a genuinely independent observed-response contract. In parallel, identify the actual consumer and consequence boundary required by ADV-002. Do not claim the system is operationally enforced until both are evidenced and independently challenged.

**The repository is the test. No component gets an exemption.**  
**CAN ⊬ MAY.**  
**The machine cannot be the final judge of the machine.**
