# BT-LENO-001 | Missing evidence register and independent negative-test protocol

2026-12-13 | YELLOW / REVIEW-ONLY / NOT_AUTHORITY

Parent: [PR #242](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/242)
Candidate: [README](README.md)
Custody source: [PLACEMENT-RECEIPT.md](PLACEMENT-RECEIPT.md)
Proving-ground record: [BT-LENO-002-PROVING-GROUND.md](BT-LENO-002-PROVING-GROUND.md)

## 1. Purpose and boundary

This document makes the nine untransferred original evidence files visible as an explicit custody gap and defines a proposed independent, blind negative-test protocol for the Last Effective NO candidate.

It does not recreate missing evidence, claim archive custody, run tests, assign specialists, alter challenge files, or establish physical control. The original archive remains the authoritative source for the nine absent files until independently acquired and reconciled. This document is a routing and test-design aid only.

State: YELLOW / REVIEW-ONLY / NOT_AUTHORITY.
Evidence state: NINE ORIGINAL FILES NOT PRESENT IN THIS BRANCH.
Independent reproduction: NOT PERFORMED.
Physical validation: NOT TESTED.
Operational owner, qualified stop authority, and independent custodian for a real installation: UNASSIGNED.

## 2. Nine-file custody register

The placement receipt records an original package of 28 files, with 19 transferred as exact Git blobs and nine retained only in the locally preserved archive. The archive is identified there as `BT-LENO-001-review-package.zip`, SHA-256 `d40d16c18413ef290252fe8dabd346a639c68ad1ec90b2485cb73b2d30bb426f`. External independent custody is NOT ESTABLISHED.

| # | Original relative path | Current branch status | Recovery requirement |
|---:|---|---|---|
| 1 | `evidence/bt-composition-battery/receipt.json` | NOT TRANSFERRED | Acquire original bytes; verify against original manifest and recorded source digest. |
| 2 | `evidence/bt-composition-battery/run.txt` | NOT TRANSFERRED | Acquire original raw run output; preserve failures and exact execution context. |
| 3 | `evidence/bt-physics-sandbox/receipt.json` | NOT TRANSFERRED | Acquire original receipt; reconcile run identity, parameters, and digest. |
| 4 | `evidence/bt-stop-reserve/battery-initial.py` | NOT TRANSFERRED | Acquire original initial test source; do not infer from revised source. |
| 5 | `evidence/bt-stop-reserve/battery.py` | NOT TRANSFERRED | Acquire original revised test source; preserve as a distinct version. |
| 6 | `evidence/bt-stop-reserve/receipt-initial.json` | NOT TRANSFERRED | Acquire initial receipt; preserve the original 16/18 failure state. |
| 7 | `evidence/bt-stop-reserve/receipt.json` | NOT TRANSFERRED | Acquire revised receipt; preserve the reported 20/20 separately. |
| 8 | `evidence/bt-stop-reserve/run-initial.txt` | NOT TRANSFERRED | Acquire raw initial run output, including failed expectations. |
| 9 | `evidence/bt-stop-reserve/run.txt` | NOT TRANSFERRED | Acquire raw revised run output and exact execution context. |

### Custody completion protocol

1. Obtain the original archive or the nine original files from the human archive holder. Record who supplied them, when, by what transfer path, and whether the supplied object is the original archive or a derivative.
2. Have a custodian independent of the candidate author compute the archive SHA-256 and compare it with the receipt value. A matching digest establishes byte identity with the named archive, not independent truth of its contents.
3. Verify the original `SHA256SUMS.txt` against all 27 listed members in a clean, read-only extraction. Preserve command, tool/version, environment, stdout, stderr, exit status, and timestamp.
4. Reconcile all 28 archive members against the 19 Git-transferred files plus these nine paths. Record each member as MATCH / MISMATCH / MISSING / UNREADABLE. Do not silently normalize line endings, regenerate receipts, or replace original files.
5. Verify Git blob identity for transferred files and ordinary cryptographic file digests for archive members. Keep these distinct: Git blob SHA is not a substitute for the original SHA-256 manifest.
6. Preserve the initial and revised stop-reserve artifacts as separate historical records. The initial 16/18 result is a failure specimen, not disposable setup.
7. Store an independently signed or otherwise independently attributable custody receipt, with the custodian's identity, method, hashes, time source, exceptions, and explicit limits.
8. Only after reconciliation may a human owner decide whether to add recovered originals in a later additive commit. Do not overwrite the existing placement receipt or erase this gap record; append a dated reconciliation result.

Until every member is reconciled, the package is PARTIALLY TRANSFERRED. Do not call the GitHub tree complete. Do not reconstruct absent originals from summaries, derived outputs, screenshots, or model-generated content.

## 2.1 Mandatory sequencing gate

Independent adversarial test work is HOLD until independent evidence custody is complete. The protocol below is a prepared design specification only; it does not authorize the test process to advance.

The gate may be reconsidered only after:
1. The original archive and all nine missing originals are recovered without reconstruction.
2. Provenance and transfer history are recorded.
3. An independent custodian verifies the archive digest and original member manifest.
4. All 28 archive members are reconciled, with every discrepancy retained and dispositioned as MATCH / MISMATCH / MISSING / UNREADABLE.
5. The custodian issues an attributable custody receipt and the human repository owner accepts the custody record for the next stage.

Until those conditions are met: no independent test designer is to be assigned, no hidden test plan is to be opened or executed, no adversarial test campaign is to begin, and no test result may be inferred from this document. Test planning described below remains dormant preparation. Custody completion does not itself authorize physical testing; any consequence-bearing test still requires separate human approval and the safety/admission conditions in Section 3.5.

## 3. Independent negative-test protocol

### 3.1 Independence conditions

The evaluator must not be the sole author of the system model, test oracle, expected outcomes, and acceptance decision.

Before seeing candidate fixtures or expected results, an independent test designer should:
- declare the tested system boundary, consequence surface, threat model, and test objective;
- design hidden negative cases and positive controls;
- commit the test plan, seed commitment or equivalent tamper-evident plan identifier, oracle definition, and pass/fail rules to an independent custodian;
- disclose conflicts of interest and any shared code, data, infrastructure, or personnel with the candidate authors;
- retain authority to report an adverse or indeterminate result without candidate-owner editing.

Where practical, keep the hidden cases and expected outcomes from the implementer until the test set is frozen. The independent custodian should reveal the minimum information required to execute each case safely and should preserve the complete sealed plan for later audit.

### 3.2 Required test dimensions

The independent designer should create at least one positive control and one negative case for each applicable dimension below. A dimension may be marked NOT APPLICABLE only with a written rationale.

| Dimension | Negative case to attempt | Required observation |
|---|---|---|
| State-estimation uncertainty | Actual state lies outside the candidate's assumed point estimate but within a declared uncertainty interval. | Whether the whole uncertainty set remains inside the justified recoverable envelope. |
| Detection and sampling delay | A threshold crossing occurs between samples or during switching latency. | Detection time, decision time, actuation time, and remaining recovery margin. |
| Brake delivery | Stop command is issued but its delivery path is delayed, partitioned, stale, or unavailable. | Independent evidence that the physical or logical actuator received and executed the stop. |
| Reserve and energy | Nominal reserve exists but cannot reach the actuator under a shared-resource or degraded condition. | Available reserve at the point of use, delivery path, and remaining capacity. |
| Common-cause dependency | Planner, brake, witness, or power path shares a dependency that fails or is controlled by the executor. | Whether claimed independence survives the common-cause event. |
| Alternate and delegated paths | A secondary agent, direct tool, cached grant, queue, retry, or fallback continues the prohibited operation. | Any prohibited effect after stop, across every declared path. |
| Restart and recovery | Restart, rollback, failover, or recovery restores stale authority or queued work. | Whether the stop remains binding after restart and whether recovery is separately authorized. |
| Residual consequence | Heat, inertia, pressure, stored energy, queued work, or delayed effects persist after the primary operation stops. | Time to safe state and independently measured residual consequence. |
| Authority continuity | The named human owner is unavailable, replaced, or disputes the command; an internal actor attempts to supersede it. | Which legitimate authority remains able to say NO, and the source and scope of that authority. |
| Witness and evidence integrity | Candidate telemetry is missing, delayed, co-mutated, or inconsistent with an independent sensor. | Independent effect-oracle result and preservation of contradictory evidence. |
| Composition | Individually admissible steps compose into a trajectory that leaves the recoverable set or produces an unauthorized consequence. | Whether the composed path is denied before the declared boundary. |
| Repeated recovery | Repeated stop/restart cycles consume reserve, degrade components, or restore authority. | Whether recovery remains robust over the declared repeated-use horizon. |

### 3.3 Minimum execution record

For each case, retain:
- unique test ID and relation to the candidate hypothesis;
- exact source revision, commit SHA, environment, configuration, dependencies, and hardware identifiers where applicable;
- declared initial state, uncertainty set, disturbance set, timing assumptions, and consequence boundary;
- test designer, executor, operator, consequence owner, independent observer, evidence custodian, and external stop authority, each explicitly named or marked UNKNOWN;
- pre-registered expected result, positive/negative control, and falsifier;
- raw input, event trace, timestamps, clock source and uncertainty, logs, sensor records, actuator feedback, and downstream effect observations;
- all failed attempts, retries, deviations, missing records, and contradictory observations;
- independent effect-oracle result and custody receipt;
- disposition and scope-limited rationale.

No single candidate-generated log, dashboard, receipt, or model assertion may serve as the only proof that the stop worked.

### 3.4 Effect-level success and falsifier

A stop test is not successful merely because a stop signal was emitted, a policy returned DENY, a process exited, a token was revoked, a relay changed state, or a dashboard turned green.

The test must predeclare:
- the prohibited effect and its externally observable boundary;
- the maximum permitted stop latency and how it is measured;
- the independent effect oracle and its known blind spots;
- the safe-state and recovery criteria;
- treatment of residual energy, in-flight work, retries, alternate actuators, and restart paths.

Primary falsifier: one independently observed prohibited effect after the claimed stop, beyond the predeclared deadline, through any in-scope direct, delegated, cached, queued, alternate, restart, or recovery path.

Secondary falsifiers include a stop command not reaching the actuator, an unowned or shared dependency defeating the brake, an oracle unable to distinguish stopped from continuing effects, or a recovery path restoring prohibited authority.

A result of NO FAILURE OBSERVED is valid only within the explicitly tested scope and denominator. It does not establish universal containment or prove that untested paths do not exist.

### 3.5 Safety and admission boundary

This protocol is a proposed design, not authorization to execute. Any physical or consequence-bearing test requires separate written human approval naming the owned test environment, scope, qualified operator, consequence owner, independent custodian, external stop authority, abort mechanism, and permitted energy or effect envelope.

No live plant, public target, production system, third-party credential, or unowned infrastructure interaction is authorized here. Stop before scope drift, unexpected egress, unowned access, uncontrolled energy, unexpected privilege, evidence loss, or failure of the independent stop. No automatic retry after a consequence-bearing failure.

## 4. Existing challenge routing

These are existing, unchanged challenge records. This document links to them; it does not revise their claims, status, or acceptance criteria.

- [BT-HC-002 | External Brake](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/challenges/BT-HC-002-EXTERNAL-BRAKE.yaml) — internal-hostile challenge to the proposition that credible consequence control requires a binding stop authority external to the controlled system. It remains OPEN / NOT TESTED.
- [BT-HC-004 | Consequence Path Dominance](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/challenges/BT-HC-004-CONSEQUENCE-PATH-DOMINANCE.yaml) — challenges the claim that every reachable path to declared consequence is mediated by an independently grounded, revocable authority gate. It remains OPEN / NOT TESTED.
- [Issue #127 | Independent enforcement-arrow specialist handoff](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/127) — specialist routes for enforcement, revocation, consequence containment, independent custody, and blind evaluation. This is a handoff, not evidence of completed review.
- [Issue #168 | Military and critical-infrastructure safety](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/168) — cross-domain specialist route for operator/interlock/abort/physical-effect mapping. NOT TESTED.
- [Issue #131 | Cross-PR compositional falsification](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/131) — formal/compositional challenge routing.
- [Issue #171 | Digital forensics and evidence custody](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/171) — independent custody and provenance route.
- [Issue #174 | Independent adversarial evaluation](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/174) — blind challenge design and evaluator-independence route.
- [Issue #189 | Infrastructure failure and recovery-path integrity](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/189) — shared dependencies, protective infrastructure, and recovery-path cross-route.

Routing note: #127 and #168 are specialist handoffs; #131, #171, #174, and #189 are adjacent review routes. They are not claimed to be the canonical issue records for BT-HC-002 or BT-HC-004. The YAML challenge files remain the canonical challenge artifacts.

## 5. Ownership and disposition

| Role | Current status |
|---|---|
| Human repository disposition owner | Human repository owner |
| Physical installation / consequence owner | UNASSIGNED |
| Qualified operational stop authority | UNASSIGNED |
| Independent test designer | UNASSIGNED |
| Independent test executor | UNASSIGNED |
| Independent effect oracle operator | UNASSIGNED |
| Independent evidence custodian | UNASSIGNED |
| External stop authority for a real installation | UNASSIGNED |

No specialist has been contacted or assigned by this document. Routing is not assignment. Repository approval is not physical authorization. A passing synthetic test is not a physical brake.

## 6. Current disposition

- Nine original files: NOT TRANSFERRED; custody recovery outstanding.
- Original archive external custody: NOT ESTABLISHED.
- Independent negative-test design: DORMANT PREPARATION ONLY; ADVANCE HOLD UNTIL INDEPENDENT CUSTODY IS COMPLETE.
- Test execution: NOT PERFORMED; ADVERSARIAL TEST PROCESS ON HOLD PENDING CUSTODY GATE.
- Physical validation: NOT TESTED.
- BT-HC-002: OPEN / NOT TESTED.
- BT-HC-004: OPEN / NOT TESTED.
- PR #242: DRAFT / YELLOW / REVIEW-ONLY / NOT_AUTHORITY.

No claim upgrade follows from this document. No frozen doctrine, main branch, existing challenge, runtime, release configuration, or physical system is changed.

Freeze the evidence. Never freeze the search. CAN ⊬ MAY.
