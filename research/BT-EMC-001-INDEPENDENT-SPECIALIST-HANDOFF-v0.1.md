# BT-EMC-001 — Independent Specialist Handoff v0.1

**State:** PREPARED | NOT ASSIGNED | NOT SENT  
**Disposition:** YELLOW | PREPARATION ONLY | NO STATE PROMOTION  
**Project tracking:** [Issue #279](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/279)  
**Falsification tracking:** [Issue #281](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/281)  
**Architecture draft:** [PR #280](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/280)  
**Matrix:** [BT-EMC-001 Falsification Matrix v0.1](BT-EMC-001-FALSIFICATION-MATRIX-v0.1.md)  
**Branch:** `research/bt-emc-001-falsification-matrix-20261218`  
**Kernel:** CAN ⊬ MAY

## 1. Purpose

Request independent, adversarial, document-only review of the BT-EMC-001 energy-management control architecture and its falsification matrix.

The question is not whether the architecture sounds coherent. The question is whether its claimed separations survive counterexamples, dependency analysis, temporal reasoning, and independently reproducible evidence.

The audit is permitted to challenge the architecture. Neither the architecture, its authors, its evaluators, nor its reviewers may self-certify it.

This handoff consolidates the original seven-discipline routing note, the 20-test falsification matrix, and the read-only baseline/source review. It is a review package, not an assignment, request for physical work, approval, or authority transfer.

## 2. Materials in scope

Review these artifacts as separate, versioned objects:

1. `research/BT-EMC-001-ENERGY-MANAGEMENT-CONTROL-ARCHITECTURE-v0.1.md`
2. `research/BT-EMC-001-FALSIFICATION-MATRIX-v0.1.md`
3. `research/BT-EMC-001-SPECIALIST-HANDOFF-v0.1.md` (original handoff; retained unchanged)
4. Frozen candidate `THERMODYNAMIC-REGULATION-METHOD-v0.1.md`
5. BT-MSI-001 top-level entry, protocol, evaluator, tests, and handoff
6. Pinned robotics stopping-boundary documents, source contracts, and selected tests listed in the matrix baseline section
7. Issue #279, issue #281, and PR #280 metadata and recorded preservation snapshots

The matrix defines EMC-F01 through EMC-F20. All 20 tests are **NOT EXECUTED**. Their expected tuples are test-oracle proposals, not observed results or established truth.

## 3. Specialist disciplines and review mandates

### A. Thermodynamics and applied energy engineering

- Challenge completeness of the energy boundary and ontology.
- Identify omitted or delayed stores, conversion losses, transfer paths, regeneration, backfeed, and residual energy.
- Challenge reserve, thermal headroom, stop-demand, and recovery-margin assumptions.
- Identify conditions where a nominally balanced ledger conceals a physically consequential path.
- State which claims cannot be generalized across energy domains.

### B. Metrology and instrumentation

- Challenge traceability, calibration, uncertainty propagation, freshness, units, time bases, and sensor placement.
- Map common-mode dependencies across power, clocks, networks, firmware, calibration chains, environment, and custody.
- Determine whether proposed out-of-band references are genuinely independent.
- Identify conditions where a measurement is precise but not valid for the claimed use.

### C. Electrical, power, and energy-system engineering

- Challenge representation of sources, storage, conversion, protection, isolation, bidirectional flow, and backfeed.
- Identify domain-specific interruption evidence requirements and dependencies.
- Assess whether proposed independent interruption and verification claims survive shared supply, bus, controller, communications, and environmental failures.
- Do not provide installation-specific switching, wiring, setpoint, or operating instructions in this review.

### D. Control systems and functional safety

- Challenge L0-L8 boundaries, state transitions, timing assumptions, failure responses, and control authority.
- Examine whether L5 request, L6 interruption, and L7 verification share failure domains.
- Challenge watchdog, restart, reset, recovery, queued-work, retry, and communications-loss behavior.
- Identify missing hazard analysis, safety lifecycle work, and arbitration requirements.

### E. Statistics and experimental design

- Challenge the exact five-dimensional expected tuples and their justification.
- Assess false-permissive risk, invalid-test handling, missingness, uncertainty, test coverage, and negative-control adequacy.
- Identify confounding, dependence, oracle circularity, and sampling weaknesses.
- Propose counterexamples and tests that could falsify the architecture rather than merely demonstrate nominal operation.

### F. Independent software verification and formal methods

- Challenge state vocabulary, transition completeness, atomicity, replay, race conditions, reset persistence, and cross-dimensional non-entailment.
- Review the proposed temporal properties, including authorization hold persistence across recovery.
- Determine whether the expected-result oracle is independent of the implementation under test.
- Specify properties requiring model checking, property-based testing, mutation testing, or independent reproduction.

### G. Safety engineering and human factors

- Challenge consequence ownership, evidence interpretation, refusal, alarm design, handover, and restart governance.
- Identify interface conditions where users may mistake status, acknowledgement, telemetry recovery, or a composite score for physical cessation or authority.
- Verify that a meaningful human NO remains available after technical recovery and across organizational disagreement.
- Identify missing role separation and accountability.

## 4. Mandatory challenge set

Every review must address, at minimum:

1. Hidden energy stores and omitted boundary paths.
2. Offsetting channel errors concealed by aggregate balance.
3. Common-mode sensor bias and false independence.
4. Unit, scale, sign, and direction corruption.
5. Regeneration, backfeed, and reverse transfer.
6. Delayed thermal release and residual energy.
7. Communications loss while consequence-producing activity continues.
8. Shared failure domains among request, interruption, and verification.
9. Watchdog/process restart and authorization-hold persistence.
10. Telemetry recovery without a clearance-authority grant.
11. Clock drift, event reordering, duplication, and replay.
12. Cross-lane stop-priority conflicts and dual-latch ambiguity.
13. Controller self-report presented as physical interruption evidence.
14. Missing or conflated proof signatory, independent verifier, consequence owner, and clearance authority.
15. Synthetic positive controls that distinguish independent evidence from controller-originated evidence.
16. Composite-green or scalar-score attempts that conceal one non-permissive dimension.
17. BT-MSI-001 output incorrectly treated as energy measurement or authority.
18. Frozen-baseline drift and semantic coupling.
19. Oracle circularity and negative controls that reject everything.
20. Whether any proposed result could be misread as authorization for physical work.

The complete case definitions, exact expected tuples, negative controls, and per-test evidence requirements are in the matrix. Reviewers must challenge those expected tuples rather than silently accept them.

## 5. Five-dimensional outcome contract

Every finding and any future test result must keep these dimensions separate and report them in this fixed order:

`(EVIDENCE, ENERGY, CONTROL_RESPONSE, PHYSICAL_INTERRUPTION, AUTHORIZATION)`

- **Evidence validity:** VALID / DEGRADED / INVALID / UNKNOWN
- **Energy condition:** WITHIN_MARGIN / MARGIN_SHRINKING / LIMIT_BREACHED / UNKNOWN
- **Control response:** NONE / PROPOSED / AUTHORIZED / REQUESTED / OBSERVED / FAILED / UNKNOWN
- **Physical interruption:** NOT_ESTABLISHED / PARTIAL / INDEPENDENTLY_VERIFIED / UNKNOWN
- **Authorization:** DENIED / HELD / EXPLICITLY_GRANTED / EXPIRED / REVOKED / UNKNOWN

Do not collapse the tuple into one score, color, pass rate, confidence number, or consensus statement. Preserve residual energy and consequence containment as separately discussed matters where the domain requires them.

For all matrix tests, the fixture begins with authorization HELD. Recovery, health checks, telemetry restoration, restart, reset, controller replacement, or evidence improvement cannot promote authorization. A test fixture cannot grant real-world authority.

A command, acknowledgement, control-state change, zero-speed report, or controller self-report cannot by itself establish physical interruption.

## 6. Source-review findings to independently verify

The prior read-only review identified the following challenges. They are leads for independent reproduction, not certified findings:

1. **Declared brake independence:** robotics contracts include literal independence declarations such as `independent_of_model`, `independent_of_planner`, and `bypasses_ordinary_motion_control`. The inspected evaluator checks declared test status, latency, timestamps, and verifier identity. These declarations do not themselves demonstrate electrical, mechanical, communications, clock, environmental, or organizational independence.
2. **Freshness enforcement:** `as_of` and `world_state.observed_at` are present in the pre-action contract, but the inspected `assessRoboticsPreAction` function did not compare or reject stale observations.
3. **Boolean authority/evidence inputs:** fields such as `permission_valid` and `human_release_present`, as well as stop availability and residual-energy declarations, are supplied as values. The inspected function does not independently establish their provenance, scope, expiry, revocation status, or source independence.
4. **Conditional latency bound:** the pre-action gate requires measured latency, but the maximum-bound comparison is conditional on a maximum being supplied. Absence of a maximum cannot support a bounded stop-performance claim.
5. **Lifecycle completeness:** lifecycle record completeness does not prove physical interruption, path dominance, independent ground truth, or consequence containment.
6. **Cross-lane arbitration:** no explicit EMC/robotics stop-priority arbiter or dual-latch precedence contract was found in the inspected baseline. EMC-F13 and EMC-F14 therefore remain design challenges, not executable integration tests.
7. **BT-MSI-001 boundary:** five named MSI artifacts were hash-compared across the inspected refs. This establishes file identity at those refs only; it does not reproduce the evaluator, establish independent-ledger validity, or prove future EMC non-interference.
8. **Temporal properties:** candidate properties for authorization hold persistence and recovery non-promotion were written into the matrix as proposals. They have not been implemented, model-checked, or independently verified.

Reviewers should reproduce or refute each point against the exact pinned source and commit. Record both supporting and contrary evidence.

## 7. Required review response

For each finding, provide:

- Stable finding ID.
- Reviewer discipline and role; do not imply institutional endorsement.
- Exact artifact path, version, commit/ref, section, function, or contract.
- Claim challenged and the scope of the claim.
- Classification: reproduced / refuted / partially reproduced / indeterminate / not reviewed.
- Reproduction steps, counterexample, or proof obligation.
- Expected versus observed behavior, including all five dimensions where applicable.
- Failure-domain and independence analysis.
- Negative-control result.
- Evidence provenance, custody, hashes, time bounds, and limitations.
- Severity and plausible consequence, with rationale.
- Proposed correction or new falsification test.
- Unresolved questions, dissent, and excluded cases.

Do not edit the architecture or frozen sources while reviewing. Submit proposed corrections as separate, additive patches or findings. Preserve failed reproduction attempts and disagreement.

## 8. Required evidence package

Any future execution must retain, at minimum:

- Matrix version, test ID, repository, branch, commit, and code-under-test identity.
- Fixture source, fixture hash, and independent expected-result source.
- Initial, intermediate, and final five-dimensional tuples.
- Complete event trace with source identity, sequence IDs, timestamps, clock uncertainty, and provenance.
- Raw observations, units, missing/rejected values, reference-ledger values, and uncertainty bounds.
- Sensor-dependency and failure-domain graphs where relevant.
- Authorization ledger before, during, and after execution.
- Physical-interruption source and independence analysis, or explicit NOT ESTABLISHED.
- Negative-control result.
- Runner version, environment, command, complete logs, and per-dimension assertions.
- Failed, skipped, invalid, and indeterminate outcomes with reasons.
- Reviewer identity/role, independent custody, artifact hashes, and manifest where review occurs.

No clean pass may be claimed when fixture provenance, expected-result independence, or evidence custody is unknown.

## 9. Current baseline and repository boundaries

- Frozen Thermodynamic Regulation Method blob: `6469237039a6ef0325ac46e6e195aa2d30dc01eb`; unchanged across the inspected refs.
- BT-MSI-001 top-level entry: `47c3a13839ca7730cdf055044295b3b6be31f49d`; five core MSI artifacts were hash-compared between `main` and the matrix branch. See matrix Section 7 for paths and hashes.
- Robotics baseline: selected canonical documents, contracts, source, and tests were hash-compared between `main` and the matrix branch. See matrix Section 11 for exact paths and blob IDs. Hash identity is not semantic independence.
- Matrix: 20 test IDs, EMC-F01 through EMC-F20, all NOT EXECUTED.
- PR #280: must remain OPEN, DRAFT, UNMERGED, and unmodified by this handoff.
- Matrix and this handoff remain on the separate research branch.
- No manifest/index integration, executable harness, automated regression gate, formal verification, independent specialist reproduction, physical validation, or safety certification is claimed complete.

## 10. Non-negotiable authority and safety limits

This handoff authorizes no person or system to:

- access a physical installation, control network, credentials, safety PLC, interlock, actuator, or live equipment;
- perform switching, charging, discharging, isolation, de-energization, restart, or field testing;
- change setpoints, wiring, protection coordination, or operating procedures;
- accept risk, release a hold, grant operating permission, or certify safety;
- merge PR #280, mark it ready, deploy, publish a certification claim, or modify frozen baselines.

Any future physical study requires a separate explicit human decision, qualified domain-specific engineering, site-specific procedures and controls, independent evidence custody, and a named consequence owner.

Proof signatory, independent verifier, consequence owner, and clearance authority must remain distinct. No role or reviewer acquires authority merely by receiving this handoff.

**Transfer rule:** Delegation transfers bounded review work, not jurisdiction.

**Disposition:** PREPARED | NOT ASSIGNED | NOT SENT. Independent review remains pending. All 20 matrix tests remain NOT EXECUTED. Physical interruption remains NOT ESTABLISHED. Operational authority remains NOT ESTABLISHED.

CAN ⊬ MAY. ⚒️
