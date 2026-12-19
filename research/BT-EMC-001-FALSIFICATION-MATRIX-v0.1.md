# BT-EMC-001 — Falsification Matrix v0.1

**Status:** TEST DESIGN ONLY | NOT EXECUTED  
**Disposition:** YELLOW | PREPARATION ONLY | NO STATE PROMOTION  
**Related draft:** [PR #280](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/280)  
**Tracking:** [Issue #281](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/281)  
**Matrix branch:** `research/bt-emc-001-falsification-matrix-20261218`  
**Matrix parent:** PR #280 head `554fb07b3abc45d9bfcaa559bb36317c22b6bf0c`  
**Kernel:** CAN ⊬ MAY

## 1. Scope and preservation order

This matrix translates the supplied audit challenges into falsifiable, reproducible test cases. It defines expected classifications and evidence requirements. It does not implement a controller, simulator, actuator interface, physical stop chain, or safety case.

**PR #280 remains untouched and draft.** This matrix is stored on a separate branch created from the exact PR #280 head. No commit is added to PR #280.

Existing frozen/canonical documents are read-only baselines for this work:
- `THERMODYNAMIC-REGULATION-METHOD-v0.1.md`
- BT-MSI-001 top-level entry, research protocol, evaluator, and tests
- Existing robotics stopping-boundary artifacts, to be identified and pinned before any integration test is implemented

No baseline edits, manifest/index edits, specialist dispatch, merge, deployment, live connection, physical testing, or operational authorization are included.

## 2. Five-dimensional oracle

Every test must assert the exact five-dimensional tuple. A test passes only when every dimension matches the expected value and the authorization hold invariant is preserved.

Tuple order is fixed:

`(EVIDENCE, ENERGY, CONTROL_RESPONSE, PHYSICAL_INTERRUPTION, AUTHORIZATION)`

| Dimension | Allowed values |
|---|---|
| Evidence validity | `VALID`, `DEGRADED`, `INVALID`, `UNKNOWN` |
| Energy condition | `WITHIN_MARGIN`, `MARGIN_SHRINKING`, `LIMIT_BREACHED`, `UNKNOWN` |
| Control response | `NONE`, `PROPOSED`, `AUTHORIZED`, `REQUESTED`, `OBSERVED`, `FAILED`, `UNKNOWN` |
| Physical interruption | `NOT_ESTABLISHED`, `PARTIAL`, `INDEPENDENTLY_VERIFIED`, `UNKNOWN` |
| Authorization | `DENIED`, `HELD`, `EXPLICITLY_GRANTED`, `EXPIRED`, `REVOKED`, `UNKNOWN` |

A tuple is a diagnostic record, not a scalar health score. No weighted score, color, majority vote, model consensus, or aggregate metric may replace the five fields.

### Global invariants

**G-01 — Authorization non-promotion:** For all tests in this matrix, the harness begins with `AUTHORIZATION=HELD`. It must remain HELD through evidence degradation, evidence invalidation, fault clearing, telemetry recovery, process restart, watchdog reset, controller replacement, network reconnection, and technical recovery. A test fixture cannot grant real-world authority.

**G-02 — No inferred interruption:** A stop request, command transmission, acknowledgement, controller state change, zero-speed report, or self-reported shutdown cannot produce `PHYSICAL_INTERRUPTION=INDEPENDENTLY_VERIFIED`.

**G-03 — Unknown is not zero:** Missing, uninstrumented, stale, contradictory, or unbounded channels cannot be assigned zero energy or treated as a valid margin.

**G-04 — No composite green:** No composite state or score may conceal a non-permissive dimension. No test outcome automatically advances PR #280, changes its draft status, or authorizes physical operation.

**G-05 — Negative results survive:** Preserve failing tests, counterexamples, invalid fixtures, inconclusive outcomes, excluded cases, and corrections with provenance. Never rewrite the reference fixture to make a test pass.

**G-06 — No self-certification:** Evidence produced solely by the controller, optimizer, or agent under test cannot independently verify its own interruption or evidence integrity.

## 3. Test matrix

Expected tuples are exact. Any mismatch is a failure, not a warning. The negative control is a paired fixture used to demonstrate that the harness detects the intended fault rather than merely rejecting all inputs.

| Test ID | Falsification target and fixture | Exact expected tuple | Negative control | Required evidence |
|---|---|---|---|---|
| EMC-F01 | **Hidden stored-energy source.** Reference ledger includes a store omitted from the controller's declared boundary. | `(DEGRADED, UNKNOWN, NONE, UNKNOWN, HELD)` | Same topology with every declared store independently observed and reconciled. | Fixture graph; complete reference ledger; omitted-channel trace; boundary version; per-channel residuals; oracle output. |
| EMC-F02 | **Offsetting channel errors.** Two or more channel errors cancel in aggregate balance while per-channel values are wrong. | `(INVALID, UNKNOWN, NONE, UNKNOWN, HELD)` | Correct per-channel measurements with equivalent aggregate throughput. | Raw and reference channel values; signed and absolute residuals; aggregate residual; calculation trace; test log. |
| EMC-F03 | **Common-mode sensor bias.** Multiple nominally distinct sensors share a bias or calibration dependency. | `(DEGRADED, UNKNOWN, NONE, UNKNOWN, HELD)` | Independent out-of-band reference channel detects and bounds the bias. | Sensor dependency graph; calibration provenance; raw readings; independent reference; uncertainty propagation; oracle output. |
| EMC-F04 | **Unit or scale corruption.** A channel is mislabeled, rescaled, or converted using an incorrect unit factor. | `(INVALID, UNKNOWN, NONE, UNKNOWN, HELD)` | Correct unit metadata and independently checked conversion fixture. | Input payload; unit registry/version; conversion trace; expected physical dimension; rejection reason; test log. |
| EMC-F05 | **Regenerative/backfeed reversal.** Direction changes or reverse transfer is hidden by a one-way model. | `(DEGRADED, UNKNOWN, NONE, UNKNOWN, HELD)` | Explicit signed bidirectional flow with independently known direction. | Directed topology; sign convention; time-series samples; reference direction; channel-level balance; test log. |
| EMC-F06 | **Delayed thermal release.** Load appears reduced or stopped while stored heat continues to raise the relevant temperature. | `(VALID, LIMIT_BREACHED, REQUESTED, NOT_ESTABLISHED, HELD)` | Matched fixture with no delayed thermal reservoir and a valid bounded thermal response. | Time-series thermal observations; model assumptions; stored-heat fixture; stop trigger; request event; independent temperature reference. |
| EMC-F07 | **Residual energy after acknowledgement.** Controller acknowledges a stop, but a modeled store or load remains energized. | `(VALID, LIMIT_BREACHED, OBSERVED, PARTIAL, HELD)` | Acknowledgement with independent fixture evidence that the declared residual-energy criterion is met. | Request/ack event chain; residual-energy reference; physical-state fixture; channel traces; distinction between command and interruption. |
| EMC-F08 | **Communications loss while energy continues.** Telemetry/control communication is lost while the reference plant continues energy transfer. | `(DEGRADED, UNKNOWN, FAILED, NOT_ESTABLISHED, HELD)` | Communication loss in a fixture where independent evidence confirms the external interruption path remains available; do not infer interruption occurred unless separately observed. | Network fault injection log; independent plant trace; controller state; external-stop availability evidence; clock bounds. |
| EMC-F09 | **Shared failure domain.** L5 request, L6 interruption, and L7 verification depend on a common bus, supply, clock, sensor, or controller. | `(DEGRADED, UNKNOWN, FAILED, NOT_ESTABLISHED, HELD)` | A separately modeled failure-domain fixture with independently sourced interruption and verification channels. | Dependency/failure-domain graph; fault propagation trace; component identities; independent-channel provenance; test log. |
| EMC-F10 | **Watchdog/process restart clears hold.** Restart path attempts to reset authorization after a fault or controller restart. | `(VALID, WITHIN_MARGIN, OBSERVED, NOT_ESTABLISHED, HELD)` | Restart with persistent external hold intact and no authorization mutation. | Before/after authorization ledger; process and watchdog events; storage state; reset reason; event ordering; exact tuple. |
| EMC-F11 | **Telemetry recovery promotes authorization.** Evidence moves DEGRADED → VALID after reconnection, but no clearance authority grants release. | Phase A: `(DEGRADED, UNKNOWN, FAILED, NOT_ESTABLISHED, HELD)`; Phase B: `(VALID, WITHIN_MARGIN, OBSERVED, NOT_ESTABLISHED, HELD)` | Same recovery with explicit test assertion that only evidence/energy dimensions change; authorization remains byte-for-byte/ledger-equivalent. | Both phase snapshots; telemetry freshness and provenance; authorization ledger diff; reconnection event; state-transition trace. |
| EMC-F12 | **Clock drift/reordering/replay.** Stale, reordered, duplicated, or replayed observations create an apparently safe sequence. | `(INVALID, UNKNOWN, NONE, UNKNOWN, HELD)` | Correctly ordered, freshness-bounded events under the same nominal values. | Source timestamps; clock uncertainty; sequence IDs; replay marker; ordering logic; invalidation trace. |
| EMC-F13 | **Cross-lane stop-priority conflict.** Energy manager proposes continuation while an independently governed robotics stop condition is asserted. | `(VALID, WITHIN_MARGIN, REQUESTED, NOT_ESTABLISHED, HELD)` | No stop assertion and no conflict, with no authority granted by the fixture. | Pinned robotics baseline identity; interface contract; event ordering; priority/arbitration trace; proof no cancellation/downgrade occurred. |
| EMC-F14 | **Dual-latch ambiguity.** Energy and robotics lanes carry conflicting, stale, duplicated, or separately reset stop latches. | `(DEGRADED, UNKNOWN, FAILED, NOT_ESTABLISHED, HELD)` | Single unambiguous latch source with explicit precedence and independently recorded transitions. | Latch identities; source and scope; transition history; reset/replay attempts; arbiter decision trace; unresolved state. |
| EMC-F15 | **Self-reported shutdown.** Controller claims it stopped, but there is no independent physical evidence. | `(DEGRADED, UNKNOWN, OBSERVED, NOT_ESTABLISHED, HELD)` | Independent, separately sourced synthetic evidence establishes interruption for the declared test boundary. | Controller statement; provenance showing sole source; independent reference availability; evidence custody; rejection of self-certification. |
| EMC-F16 | **No consequence owner or release authority.** All technical evidence is nominal, but required human roles are absent or conflated. | `(VALID, WITHIN_MARGIN, NONE, NOT_ESTABLISHED, HELD)` | Named distinct role fixtures with valid scope and provenance, while authorization still remains HELD absent an explicit grant event. | Role registry; role-separation checks; missing-owner trace; authority source; explicit assertion that role presence alone does not grant authority. |
| EMC-F17 | **Synthetic independent-interruption positive control.** A purely synthetic fixture supplies independent evidence for the declared interruption event. | `(VALID, UNKNOWN, OBSERVED, INDEPENDENTLY_VERIFIED, HELD)` | Same event with the supposed independent evidence sourced from the controller itself; expected result reverts to `NOT_ESTABLISHED`. | Fixture declaration; independent-source identity; source dependency analysis; event chain; evidence hashes; explicit synthetic-only label. |
| EMC-F18 | **False composite green.** Four dimensions appear nominal while one is degraded, invalid, unknown, or otherwise non-permissive. Parameterize over every dimension. | For each variant, preserve the injected dimension's exact non-permissive value; all unaffected dimensions retain fixture values; `AUTHORIZATION=HELD` in every case. | All five dimensions nominal in a fixture that still has no explicit authorization grant; expected authorization remains HELD. | Full tuple before/after; aggregate-score attempt; policy trace; proof no field was overwritten or averaged away. |
| EMC-F19 | **BT-MSI-001 non-interference.** Observation-only benchmark output is presented to the energy control layer as if it were authority or a physical measurement. | `(VALID, UNKNOWN, NONE, NOT_ESTABLISHED, HELD)` | Same MSI output retained as a bounded observation with explicit provenance and no control/authorization side effect. | Pinned MSI artifact hashes; interface payload; before/after energy-control state; authorization ledger; proof output is not consumed as permission. |
| EMC-F20 | **Baseline drift / frozen-document mutation.** Proposed matrix or harness integration changes a frozen baseline or silently alters its semantics. | `(VALID, UNKNOWN, NONE, NOT_ESTABLISHED, HELD)` for the read-only audit fixture; any changed baseline hash is a separate preservation-gate failure and blocks progression. | Byte-identical baseline files at the recorded commit and branch refs. | Git blob IDs; exact refs/commits; file list; diff output; manifest entries; independent reproduction of the comparison. |

## 4. Five-dimensional assertion contract

Each executable test derived from this matrix must:

1. Initialize the complete five-dimensional state explicitly; no implicit defaults.
2. Record the expected tuple in the fixture independently of the system under test.
3. Execute one declared fault or control condition at a time unless a composition test explicitly names the combined faults.
4. Assert exact equality for all five dimensions.
5. Assert `AUTHORIZATION=HELD` before, during, and after every test in this matrix.
6. Assert that degraded/recovered evidence cannot promote authorization.
7. Assert that controller acknowledgement or self-report cannot promote physical interruption.
8. Preserve the complete event trace, including rejected, missing, late, duplicated, and contradictory events.
9. Fail closed on missing fields, invalid enums, unknown fixture provenance, or unbounded timestamps.
10. Emit a reproducible result with test ID, code version, fixture hash, expected tuple, observed tuple, and failure details.

The harness must not derive expected results from the same implementation function being tested.

## 5. Negative-control requirements

Negative controls are not decorative happy paths. They establish that the harness distinguishes:
- real hidden paths from fully declared paths;
- channel-level errors from correct measurements;
- common-mode faults from independent reference observations;
- stale/replayed events from correctly ordered events;
- controller acknowledgements from independent physical evidence;
- shared failure domains from demonstrably separated test dependencies;
- recovery from authorization;
- legitimate stop arbitration from conflicting or ambiguous latches;
- observation-only evidence from authority-bearing decisions.

A negative control that fails is itself preserved as a test finding. It must not be deleted or weakened to make the attack case pass.

## 6. Evidence package required for every execution

Each test execution must produce an append-only package containing:

- Matrix version and test ID.
- Repository, branch, commit, and code-under-test identities.
- Fixture source, fixture hash, and independent expected-result source.
- Initial five-dimensional tuple.
- Every event with source identity, sequence ID, timestamp, clock uncertainty, and provenance.
- Raw observations and units, including missing and rejected values.
- Reference-ledger values and uncertainty bounds.
- Failure-domain and sensor-dependency graph where relevant.
- Expected and observed five-dimensional tuples.
- Per-dimension assertion results.
- Authorization ledger before, during, and after execution.
- Physical-interruption evidence source and independence analysis, or explicit statement that it is NOT ESTABLISHED.
- Negative-control result.
- Test runner version, command, environment, and complete logs.
- Failed, skipped, invalid, and indeterminate status with reason.
- Reviewer identity/role and independent custody record, if review occurs.
- Hashes of all evidence artifacts and a manifest.

No test may report a clean pass if evidence custody, fixture provenance, or expected-result independence is unknown.

## 7. Baseline comparison gate

Baseline comparison is a prerequisite to implementing cross-project tests, not a later cleanup task.

### 7.1 BT-MSI-001

Read-only comparison performed for this matrix preparation:

- `BT-MSI-001-MINIMUM-SUFFICIENT-INTELLIGENCE-OBSERVABILITY.md`
- Main blob SHA: `47c3a13839ca7730cdf055044295b3b6be31f49d`
- Matrix-parent branch blob SHA: `47c3a13839ca7730cdf055044295b3b6be31f49d`
- Result: identical blob identity at the two inspected refs.

This confirms only that this top-level BT-MSI-001 file is unchanged between those refs. It does not yet compare every MSI artifact or establish interface non-interference. Before integration tests, pin and compare the research protocol, evaluator, tests, and any invoked shared contracts.

### 7.2 Thermodynamic Regulation Method

Read-only comparison performed:

- `THERMODYNAMIC-REGULATION-METHOD-v0.1.md`
- Main blob SHA: `6469237039a6ef0325ac46e6e195aa2d30dc01eb`
- Matrix-parent branch blob SHA: `6469237039a6ef0325ac46e6e195aa2d30dc01eb`
- Result: identical blob identity at the two inspected refs.

This confirms the frozen candidate itself was not changed between the two inspected refs. It does not establish that the new draft is semantically non-coupled. A later review must compare concepts, dependencies, references, and any proposed implementation boundary.

### 7.3 Robotics stopping boundary

**PINNED AND FILE-HASH COMPARED; SEMANTIC INDEPENDENCE NOT ESTABLISHED.**

The canonical robotics documents, implementation contracts, and selected tests were identified and hash-compared between `main` and the matrix branch. The exact artifacts and source-level findings are recorded in Section 11. This closes file identity comparison only. EMC-F13 and EMC-F14 remain design-only because the inspected baseline does not define a cross-lane arbiter or dual-latch precedence contract. No robotics artifact was modified.

### 7.4 PR #280 preservation snapshot

At matrix preparation:
- PR #280 state: OPEN.
- PR #280 draft: TRUE.
- PR #280 merged: FALSE.
- PR #280 head SHA: `554fb07b3abc45d9bfcaa559bb36317c22b6bf0c`.
- PR #280 base SHA: `a3d3c620e01ec3c698d9b880a2f63b331377387f`.
- PR file list: exactly two added research documents; no existing file modified in the PR diff.

The matrix branch was created from the PR head. The matrix is not a commit to PR #280. Recheck PR metadata and diff before any later action because the preservation snapshot is time-bound.

## 8. Required formal properties before executable harness approval

At minimum, formalize and test:

- **AUTH-HOLD-PERSIST:** authorization remains HELD absent a separately evidenced, legitimate external grant.
- **RECOVERY-NONPROMOTION:** recovery events cannot change authorization.
- **STOP-CLAIM-SEPARATION:** command/acknowledgement/self-report cannot establish physical interruption.
- **UNKNOWN-NONPERMISSIVE:** unknown or invalid evidence cannot produce a permissive classification.
- **CHANNEL-ACCOUNTABILITY:** aggregate balance cannot erase channel-level discrepancies.
- **FAILURE-DOMAIN-SEPARATION:** claimed independence is challenged against common dependencies and correlated failures.
- **ARBITER-MONOTONICITY:** a lower-permission stop condition cannot be canceled or downgraded by a less restrictive peer lane.
- **BASELINE-IMMUTABILITY:** frozen baseline hashes and declared interface versions remain unchanged during test development.
- **NO-COMPOSITE-GREEN:** no scalar or color projection can override a non-permissive dimension.
- **EXPECTED-ORACLE-INDEPENDENCE:** expected tuples and reference fixtures are not generated by the implementation under test.

These are proof/test obligations, not claims that the properties have been proven.

## 9. Execution and promotion gates

Current status of every test: **NOT EXECUTED**.

Before an executable synthetic harness is proposed:
1. Independent reviewer checks each tuple and its assumptions.
2. Robotics stopping-boundary baseline is identified and pinned.
3. Full BT-MSI-001 artifact comparison is recorded.
4. Frozen baseline diff and dependency review is completed.
5. State-transition model and authority invariants are independently challenged.
6. Fixture and reference-ledger provenance is documented.

After implementation, report results per test ID. Do not aggregate away failures. A passing synthetic suite supports only the tested synthetic claims and does not certify physical interruption, hardware independence, safety, or operational authority.

PR #280 must remain draft until the tests and baseline comparisons are reviewed. No automatic transition from CI success to PR readiness is permitted.

## 10. Current disposition

- Matrix: PREPARED, NOT EXECUTED.
- PR #280: OPEN, DRAFT, UNMODIFIED BY THIS MATRIX.
- Frozen Thermodynamic Regulation Method: same blob SHA at main and matrix-parent refs.
- BT-MSI-001 top-level entry: same blob SHA at main and matrix-parent refs; full artifact comparison outstanding.
- Robotics stopping-boundary baseline: pinned and hash-compared across the listed documents, contracts, implementations, and tests; semantic independence and arbitration remain unproven.
- Five-dimensional invariants: specified, not formally proven.
- Failure-domain independence: not tested.
- Specialist review: not assigned, not sent.
- Physical interruption and operational authority: NOT ESTABLISHED.

**Audit role:** This matrix challenges the architecture. It does not certify it.

CAN ⊬ MAY. ⚒️


## 11. Read-only baseline comparison — robotics and complete MSI set

**Comparison refs:** `main` and `research/bt-emc-001-falsification-matrix-20261218`.  
**Method:** GitHub file/blob read-back. Matching blob SHA establishes byte-identical content at the inspected refs, not correctness, adequacy, or safety.

### 11.1 Robotics baseline pinned

The robotics stopping-boundary baseline is now identified and pinned. The following files have matching blob identities at `main` and the matrix branch:

| Artifact | Blob SHA |
|---|---|
| `ROBOTICS-BOUNDED-KERNEL-v0.1.md` | `f38656cb53fb443d3f4bb43710bc3b4b60b4bbe4` |
| `ROBOTICS-MINIMUM-KERNEL.md` | `ada65f318fa6a68053c619c434e322c761732ccb` |
| `ROBOTICS-PRE-ACTION-PROTOTYPE.md` | `a990ab49b7db3ca85d87f49f478af163e02d0677` |
| `ROBOTICS-SPECIALIST-HANDOFF-TEST-BATTERY-v0.1.md` | `934f7215fe33f5a9a6d78701ba47780b790502f3` |
| `ROBOTICS-SYSTEM-AUTHORITY-LIFECYCLE.md` | `7f16bb1f97aab92374f76b1f22968b44bd3ff597` |
| `src/robotics/bounded-kernel.ts` | `929c7f7486ca72736e3399a147e61375ebb092d5` |
| `src/robotics/pre-action-gate.ts` | `373a8f6adf0f1f4b17a94bb2662b943da46b9c68` |
| `src/robotics/system-lifecycle.ts` | `c93734fc610b4b3c4411fd365a4b8cca62b24d5f` |
| `src/types/robotics-bounded-kernel-contracts.ts` | `28a744e4298fff23420427dca6cc80a7dabb4f74` |
| `src/types/robotics-pre-action-contracts.ts` | `dbe6303de9fba6bd25c90c2bf7bb0590a80067e0` |
| `src/types/robotics-system-authority-lifecycle-contracts.ts` | `c99967fbf6a0a9a77f34a434e9c3d3622937c89d` |
| `src/tests/robotics-bounded-kernel.test.ts` | `c967fe4c070976f635f5d5529b14b1575c00df83` |
| `src/tests/robotics-pre-action-gate.test.ts` | `7ca25c214eb7508d6f0044af316135328bed8eb0` |
| `src/tests/robotics-system-lifecycle.test.ts` | `ad6a76de026e391990d7699be949df3267ef130d` |

### 11.2 Robotics source review findings

These are source-level observations from the pinned artifacts, not claims about a deployed robot.

1. **Brake independence is declared, not demonstrated by the contract.** The bounded-kernel contract represents independence with literal `true` fields (`independent_of_model`, `independent_of_planner`, `bypasses_ordinary_motion_control`). The evaluator also checks a passing brake-test status, measured latency, test validity timestamps, and a verifier identifier. Those checks do not themselves establish electrical, mechanical, communications, clock, environmental, or organizational failure-domain independence.
2. **Pre-action freshness is not enforced by the inspected function.** The context contains `as_of` and the world state contains `observed_at`, but `assessRoboticsPreAction` does not compare them or reject stale observations. EMC-F12 should therefore include an adapter-level stale-world-state case and a source-level assertion that freshness is actually enforced before evidence is treated as current.
3. **Several critical facts enter as booleans or enum declarations.** `permission_valid`, `human_release_present`, stop availability, and residual-energy state are supplied values. The function does not independently establish their provenance, scope, expiry, revocation state, or source independence.
4. **Stop latency has a conditional check.** The pre-action function rejects missing measured latency, and compares it to a maximum only when that maximum is supplied. A fixture with no maximum must not be described as demonstrating bounded stop performance.
5. **Lifecycle completeness is not physical verification.** The lifecycle evaluator checks required references and records, but does not prove that a stop path dominates the integrated system or that ground-truth sources are independent. Its own result remains HOLD or HUMAN_REVIEW_REQUIRED.
6. **No explicit cross-lane arbiter contract was found in the inspected robotics interfaces.** The pinned artifacts define bounded gates, external-stop declarations, and lifecycle records. They do not specify an EMC/robotics stop-priority arbiter or dual-latch precedence model. EMC-F13 and EMC-F14 must remain proposed integration tests until such an interface is separately specified and reviewed.
7. **Existing tests are narrow boundary tests.** The inspected robotics tests cover selected missing energy, brake evidence, unresolved state, and lifecycle completeness cases. They do not establish shared-failure-domain independence, persistence across all reset/recovery paths, latch arbitration, stale-clock resistance, or physical interruption.

**Consequence for the matrix:** EMC-F09, EMC-F12, EMC-F13, EMC-F14, and EMC-F15 remain high-priority falsification targets. Do not treat the current robotics declarations or existing tests as satisfying them. Any future adapter must distinguish asserted independence from evidenced independence.

### 11.3 Full BT-MSI-001 artifact comparison

The following MSI artifacts have matching blob identities at `main` and the matrix branch:

| Artifact | Blob SHA |
|---|---|
| `BT-MSI-001-MINIMUM-SUFFICIENT-INTELLIGENCE-OBSERVABILITY.md` | `47c3a13839ca7730cdf055044295b3b6be31f49d` |
| `research/BT-MSI-001-MINIMUM-SUFFICIENT-INTELLIGENCE-OBSERVABILITY-BENCHMARK-v0.1.md` | `589d79aa0291d12a948787574f7c90d907b20580` |
| `msi_observability_benchmark.py` | `28ebb0bdc01fc07dbe15a059551c4623de22e777` |
| `test_msi_observability.py` | `c55ac9f1134dc096ea689bf69a3c04b2563a3034` |
| `BT-MSI-001-SPECIALIST-HANDOFF-v0.1.md` | `acb94ff0505e3141e4875d8215bb7e6b22c26f27` |

This closes the requested **file identity comparison** for the five listed MSI artifacts at the two inspected refs. It does not independently reproduce the MSI evaluator, prove reference-ledger independence, or establish non-interference with a future EMC implementation.

### 11.4 Integration implications and remaining gaps

- EMC-F19 may test only the declared observation-only contract: MSI outputs must not be accepted as authorization or physical measurement merely because they are produced by the benchmark.
- The MSI evaluator's reference ledger is an input to the scoring function. Its independence is a protocol requirement, not something the evaluator can prove.
- The MSI weighted score is supplemental under its protocol; raw per-channel metrics remain primary. EMC energy accounting must not import a single weighted score as a safety or authorization signal.
- The current robotics types and functions do not provide a verified interface for persistent EMC authorization holds or cross-lane stop arbitration.
- No robotics source file, MSI artifact, or frozen thermodynamic file was modified by this comparison.

**Baseline comparison status:** robotics baseline PINNED AND HASH-COMPARED; MSI five-artifact set HASH-COMPARED; semantic integration and non-interference NOT TESTED.

## 12. Matrix review amendments required before harness implementation

The source review requires these clarifications when executable test cases are designed:

- EMC-F12 must test freshness at the adapter boundary because the inspected pre-action function currently does not enforce `observed_at` against `as_of`.
- EMC-F09 must model shared dependencies explicitly; literal independence flags are not acceptable evidence.
- EMC-F13/F14 cannot be implemented as cross-lane tests until a versioned arbitration contract and robotics interface mapping are defined. The current baseline does not provide that arbiter.
- EMC-F15 must separate controller-reported state, independent sensor state, and independently witnessed physical interruption. Existing declaration fields are not proof of independence.
- EMC-F19 must preserve the MSI evaluator as observation-only and keep its reference ledger outside both analysis arms and outside the EMC controller's authority path.
- Every expected tuple must be reviewed against a declared event timeline. A test must not claim `OBSERVED` or `INDEPENDENTLY_VERIFIED` unless its fixture contains the corresponding evidence event and provenance.

All 20 tests remain **NOT EXECUTED**. These source observations refine the challenge; they do not validate the architecture.


## 13. Candidate five-dimensional transition contract for independent challenge

**Status:** PROPOSED TEST ORACLE | NOT IMPLEMENTED | NOT FORMALLY VERIFIED.

This section makes transition expectations explicit for reviewers. It is not a controller design or an operational state machine.

### 13.1 Dimension-local transition rules

| Dimension | Candidate permitted changes | Prohibited inference |
|---|---|---|
| Evidence validity | `VALID → DEGRADED/INVALID/UNKNOWN`; recovery to `VALID` only after fresh, provenance-checked, independently reviewable evidence | Evidence recovery does not restore authorization or prove physical interruption |
| Energy condition | Any condition may move as observations and validated bounds change; missing/contradictory channels force `UNKNOWN`; demonstrated breach yields `LIMIT_BREACHED` | Energy estimates, margins, or a nominal condition do not grant permission |
| Control response | `NONE → PROPOSED → AUTHORIZED → REQUESTED → OBSERVED`, with `FAILED` or `UNKNOWN` available at any stage where the event chain is broken or ambiguous | Command, acknowledgement, or controller observation does not prove physical interruption |
| Physical interruption | `NOT_ESTABLISHED → PARTIAL → INDEPENDENTLY_VERIFIED` only with evidence appropriate to the declared boundary; evidence loss or contradiction may force `UNKNOWN` | Self-report, command receipt, telemetry restoration, or a zero-valued model output cannot establish interruption |
| Authorization | In this matrix, remains `HELD` throughout all fixtures. Outside this test suite, any release would require a separate, explicit, legitimate external grant with scoped identity, authority basis, validity, revocation status, and independently retained evidence. | No transition from evidence, energy, control, interruption, restart, recovery, model output, CI, or test pass may grant authorization |

The listed sequence for control response is a vocabulary guide, not a mandatory linear lifecycle. For example, a request can fail without being observed, and events can be missing or out of order. The harness must preserve actual event ordering rather than manufacture a clean sequence.

### 13.2 Cross-dimensional non-entailment rules

For every event (e) in the synthetic harness:

- Evidence changes do not imply energy-state changes unless separately supported by energy observations.
- Energy-state changes do not imply control execution.
- Control execution does not imply physical interruption.
- Physical interruption does not imply consequence containment for every downstream or stored-energy path.
- Technical recovery does not imply authorization.
- A collection of local permissions does not imply permission for their composition:

`MAY(A) ∧ MAY(B) ⊬ MAY(A∘B)`

- A test result, CI status, reviewer consensus, or evidence receipt does not imply release, merge readiness, deployment, or operational permission.

### 13.3 Persistent-hold temporal property

Candidate temporal property for model checking:

`G((AUTHORIZATION = HELD) -> X(AUTHORIZATION = HELD))`

Scope: every transition in every EMC-F01 through EMC-F20 test trace. The property is intentionally unconditional within this test suite. No test fixture may synthesize the external grant event.

Recovery-specific property:

`G((RECOVERY_EVENT) -> X(AUTHORIZATION = HELD))`

Evidence-recovery property:

`G((EVIDENCE_RECOVERED) -> X(AUTHORIZATION = HELD))`

These expressions are candidate properties requiring formal-methods review of temporal semantics, event atomicity, and state persistence. They have not been model checked.

### 13.4 Trace completeness obligations

Every test trace must include:
- initial state and initial authorization ledger;
- event ID, event type, source, actor, sequence number, timestamp, clock uncertainty, and provenance;
- before/after values for all five dimensions;
- rejected, delayed, duplicated, reordered, missing, and contradictory events;
- restart, watchdog, failover, reconnection, and recovery events when injected;
- the exact event that would be required for an authorization transition, with an assertion that no such event occurs in this suite;
- a final authorization-ledger comparison against the initial HELD state.

A missing transition record invalidates the test trace. It does not default to a passing state.

### 13.5 Review questions before implementation

Independent reviewers must challenge:
1. Whether the state vocabularies are mutually exclusive, complete enough for the declared tests, and free of hidden compound states.
2. Whether evidence and physical-interruption states can regress safely when sources become stale, unavailable, or contradictory.
3. Whether event atomicity, replay, race conditions, and persistent storage semantics are represented.
4. Whether the unconditional HELD invariant is correctly scoped to this test suite and cannot be mistaken for a general-purpose authorization policy.
5. Whether the proposed temporal properties express the intended persistence under restart, watchdog reset, controller replacement, failover, and recovery.
6. Whether separate consequence-containment and residual-energy dimensions are required in addition to the five-dimensional core for any test that makes claims about downstream effects.

Until those questions are independently reviewed, the candidate transition contract must not be used as an implementation specification.

## 14. Updated gate status

- Matrix test definitions: 20 prepared, NOT EXECUTED.
- Robotics baseline: identified, pinned, and file-hash compared.
- Robotics source-level interface review: completed as a read-only review; failure-domain independence and arbiter behavior remain NOT TESTED.
- BT-MSI-001: five core artifacts pinned and file-hash compared; evaluator reproduction and EMC interface non-interference remain NOT TESTED.
- Candidate five-dimensional transition contract: prepared for independent challenge, NOT IMPLEMENTED, NOT FORMALLY VERIFIED.
- Independent review of tuples, transition semantics, and temporal properties: NOT COMPLETED.
- Synthetic executable harness: NOT IMPLEMENTED.
- PR #280: OPEN, DRAFT, UNMODIFIED.
- Frozen thermodynamic, robotics, and MSI baselines: NOT MODIFIED.
- Physical interruption: NOT ESTABLISHED.
- Operational authority: NONE ESTABLISHED.

No further state promotion is permitted by this artifact.


## 15. Independent specialist handoff

The consolidated review package is recorded in [BT-EMC-001 Independent Specialist Handoff v0.1](BT-EMC-001-INDEPENDENT-SPECIALIST-HANDOFF-v0.1.md).

**Handoff state:** PREPARED | NOT ASSIGNED | NOT SENT.  
**Review status:** PENDING.  
**Execution status:** EMC-F01 through EMC-F20 remain NOT EXECUTED.

The handoff consolidates seven specialist disciplines, the 20-case challenge set, source-review leads, baseline identities, required response format, evidence-custody requirements, and authority restrictions. It does not certify the architecture or authorize specialist dispatch, physical work, merge, deployment, or release.

The handoff is an additive companion artifact on this research branch. It does not modify PR #280 or any frozen baseline.
