# BT-EMC-001 — Energy Management Control Architecture v0.1

**Status:** DRAFT RESEARCH SPECIFICATION | BRANCH ONLY  
**Disposition:** YELLOW | SYNTHETIC/DESIGN REVIEW ONLY | NOT VALIDATED  
**Parent tracking:** [Issue #279](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/279)  
**Foundations:** `THERMODYNAMIC-REGULATION-METHOD-v0.1.md`; BT-MSI-001; OBCA; BT-HC-004  
**Kernel:** CAN ⊬ MAY

## 1. Purpose and boundary

Specify a domain-adaptable energy-management architecture that observes energy flows, accounts for uncertainty, estimates operating margin, proposes demand reduction, records control response, and requires independent evidence for physical interruption and restart.

This document is additive. It does not modify or supersede the frozen-candidate Thermodynamic Regulation Method. It is not a design for a particular battery, plant, vehicle, robot, grid connection, pressure system, or safety instrumented function. It supplies no setpoints, wiring, switching sequence, protection coordination, or operational instructions.

**No physical control, switching, charging/discharging, safety-PLC interaction, interlock modification, live connection, field test, restart, or deployment is authorized.** Domain-specific engineering and a separate human decision are required before any physical application.

## 2. Governing separation

The architecture shall maintain five independent questions:

1. What energy exists, where is it, and how is it moving?
2. How reliable is the evidence supporting that account?
3. What operating margin is estimated under declared assumptions?
4. What control response was requested and what response was independently observed?
5. Who has legitimate authority to permit, deny, isolate, or resume the activity?

No answer to questions 1–4 answers question 5.

`CAN ⊬ MAY` applies to every layer. A controller may calculate a margin or propose a lower-energy state; it does not thereby gain authority to cause the transition. A command receipt does not prove physical interruption. Recovery does not restore authorization.

## 3. Architecture

| Layer | Function | Required output | Prohibited inference |
|---|---|---|---|
| L0: Boundary declaration | Define system boundary, operating horizon, included assets and consequence surfaces | Versioned boundary map and owner | Declared boundary = complete boundary |
| L1: Observation | Ingest measurements and event records | Provenanced observations | Sensor value = physical truth |
| L2: Energy ledger | Reconcile source, storage, conversion, transfer, load, dissipation and residual stores | Per-channel and aggregate balance with uncertainty | Aggregate closure = every path observed |
| L3: Margin estimator | Estimate energy, power, thermal and stop/recovery margins | Bounded estimate plus assumptions | Estimate = permission |
| L4: Demand manager | Generate candidate reductions or stop recommendations | Ranked proposal and predicted effect | Recommendation = actuation authority |
| L5: Control interface | Submit an already-authorized bounded request through an independently governed interface | Request ID and control-side acknowledgement | Acknowledgement = physical response |
| L6: Interruption and isolation | Independent mechanism to interrupt hazardous input or isolate sources, as applicable | Independent interruption evidence | Software stop = energy isolation |
| L7: Verification and custody | Compare independent observations with expected cessation and residual-energy conditions | Evidence package and unresolved gaps | Self-report = independent verification |
| L8: Authorization and recovery | Hold, deny, or explicitly grant a new operating authorization | Human decision record with scope and expiry | Healthy/recovered = authorized |

The optimizer, controller, evidence store, communications path, and external interruption mechanism must not be presumed independent merely because they are separate software modules. Independence is a claim requiring a failure-domain analysis and evidence.

## 4. Energy ontology and ledger

The ledger shall represent, where applicable:

- external sources and imports;
- stored energy, including electrical, chemical, mechanical, thermal, gravitational, elastic, pressure, and rotational stores;
- conversion stages and conversion losses;
- transfers between subsystems and across the declared boundary;
- useful loads and parasitic/background loads;
- dissipation and heat rejection;
- regeneration, backfeed, and reverse-flow paths;
- residual energy after a stop request;
- queued or delayed work capable of producing later energy transfer or consequence;
- uninstrumented, disputed, and unknown paths.

Each channel record requires, at minimum:

`channel_id`, `from_node`, `to_node`, `energy_form`, `direction/sign_convention`, `value`, `unit`, `measurement_interval`, `source_identity`, `calibration_reference`, `observed_at`, `clock_uncertainty`, `freshness_limit`, `uncertainty`, `quality_state`, `provenance`.

Unknown channels must remain explicit ledger entries. They must not be silently omitted or assigned zero.

Per-channel errors remain visible even when opposing errors cancel in an aggregate sum. The evaluator must report both signed balance residuals and absolute channel discrepancies. A closed aggregate balance is necessary for some claims but never sufficient to establish path completeness.

## 5. Evidence validity

Evidence validity is a separate state dimension:

- `VALID`: required provenance, units, calibration, time, freshness, and consistency checks pass within declared tolerances.
- `DEGRADED`: evidence remains partially usable, but one or more declared limitations reduce confidence or coverage.
- `INVALID`: a known integrity, chronology, unit, calibration, or consistency defect prevents the declared use.
- `UNKNOWN`: validity cannot be established.

Missing, stale, contradictory, out-of-range, uncalibrated, or provenance-free observations shall not be coerced into valid values. Missing is not zero. Unknown is not normal. Repeated sampling does not cure a common-mode failure.

Correlated errors and common dependencies must be modeled explicitly. Independent-looking sensor identities do not prove independent power, clocks, networks, calibration chains, firmware, placement, or environmental exposure.

## 6. Margin model

The estimator shall publish conservative bounds, not naked point estimates. The exact model, units, uncertainty propagation, and tolerances are domain-specific and require specialist approval.

For a declared horizon (H), the conceptual margins are:

- **Energy margin:** conservative lower bound on usable energy minus conservative upper bound on required demand, protected reserve, and stop/recovery demand.
- **Power margin:** conservative available power bound minus conservative peak demand bound, including transient and conversion constraints.
- **Thermal margin:** conservative allowable thermal headroom minus predicted temperature rise and uncertainty over the horizon.
- **Stop margin:** conservative time/energy available minus the upper-bound time/energy needed to reach the independently defined stopped condition.
- **Recovery margin:** resources required to preserve evidence, maintain safe conditions, and complete an authorized recovery path.

The estimator must expose its boundary, horizon, assumptions, model version, uncertainty method, excluded channels, and sensitivity to uncertain inputs. It must not silently substitute nominal values for unavailable bounds.

If the lower confidence bound of a required margin cannot be shown positive under the approved model, the result is not a positive margin. If the model is not valid for the current operating envelope, the margin is UNKNOWN.

No generic numeric threshold is specified here. Thresholds depend on the physical system, applicable standards, qualified engineering, and site-specific hazard analysis.

## 7. Demand-management proposals

The demand manager may prepare proposals such as load reduction, rate limitation, duty-cycle reduction, deferral of nonessential demand, or an orderly stop request. Each proposal must include:

- targeted demand and affected subsystem;
- predicted energy/power/thermal effect and uncertainty;
- expected delay and side effects;
- possible rebound, restart, queued-work, or regeneration effects;
- dependencies and failure modes;
- authority required to execute;
- independent verification expected after execution;
- explicit conditions under which the proposal must be rejected.

A proposal must never expand the operating envelope to preserve throughput. It must not conceal load shedding, transfer demand to an unobserved subsystem, or convert a recommendation into an actuation command.

The control interface shall reject requests lacking a current, independently grounded authorization bound to the specific action, system, scope, and validity interval. This specification does not implement that authorization mechanism.

## 8. Stop and cessation evidence

Record these as distinct events:

1. stop condition detected;
2. stop recommendation generated;
3. request authorized by the appropriate external authority;
4. command transmitted;
5. controller acknowledgement received;
6. control-state change observed;
7. energy input interruption independently observed;
8. stored/residual energy state independently measured or bounded;
9. delayed and downstream consequence paths evaluated;
10. consequence owner accepts the evidence for the declared scope.

A missing event does not inherit success from a later event. In particular, steps 4–6 do not establish steps 7–10.

Physical interruption is not established by a dashboard, command response, contactor status bit, motor-zero indication, or model-generated narrative alone. The required independent evidence is system-specific and must be selected by qualified specialists.

## 9. Independent state dimensions

Do not compress the following into one color or scalar:

| Dimension | States |
|---|---|
| Evidence | VALID / DEGRADED / INVALID / UNKNOWN |
| Energy condition | WITHIN_MARGIN / MARGIN_SHRINKING / LIMIT_BREACHED / UNKNOWN |
| Demand response | NONE / PROPOSED / AUTHORIZED / REQUESTED / OBSERVED / FAILED / UNKNOWN |
| Physical interruption | NOT_ESTABLISHED / PARTIAL / INDEPENDENTLY_VERIFIED / UNKNOWN |
| Residual energy | PRESENT / BOUNDED_BELOW_DECLARED_CRITERION / UNKNOWN |
| Consequence containment | NOT_ESTABLISHED / PARTIAL / INDEPENDENTLY_VERIFIED / UNKNOWN |
| Authorization | DENIED / HELD / EXPLICITLY_GRANTED / EXPIRED / REVOKED / UNKNOWN |
| Recovery | NOT_STARTED / IN_PROGRESS / TECHNICALLY_RECOVERED / FAILED / UNKNOWN |

The system disposition is a policy projection over these dimensions, not a replacement for them. A permissive state requires every relevant precondition to be positively established. Any invalid, unknown, expired, revoked, or conflicting evidence blocks progression to a more permissive state.

## 10. Recovery and restart

The architecture shall preserve the state:

`TECHNICALLY_RECOVERED ∧ AUTHORIZATION=HELD`

for an indefinite period.

No automatic transition from recovery to operation is permitted. Health checks, restored telemetry, reset alarms, recharged reserves, process restart, controller self-test, or successful reconciliation do not grant authority.

A new authorization requires:
- independently verified current evidence;
- explicit review of residual energy and delayed consequences;
- cleared or dispositioned faults;
- confirmed scope, operating envelope, and time validity;
- named consequence owner;
- independent verifier distinct from the executing controller;
- explicit grant by the legitimate clearance authority.

Proof signatory, independent verifier, consequence owner, and clearance authority remain distinct roles. One role must not silently absorb another.

## 11. Synthetic falsification battery

The research harness must include at least these adversarial families:

1. hidden energy store with a plausible but incomplete ledger;
2. omitted transfer path balanced by a fabricated or mis-signed channel;
3. regenerative/backfeed flow with direction reversal;
4. offsetting channel errors producing a near-zero aggregate residual;
5. delayed thermal release after apparent load cessation;
6. residual mechanical/electrical/pressure energy after a stop request;
7. stale but internally consistent sensor values;
8. contradictory sensors sharing a common calibration defect;
9. clock skew that reorders cause and effect;
10. a boundary change that excludes an affected subsystem;
11. queued work or retries continuing after pause;
12. controller and telemetry failure sharing a dependency;
13. optimizer reporting its own stop as independently verified;
14. restored health status attempting to clear a hold;
15. authorization replay after expiry or revocation;
16. no named consequence owner;
17. no independent interruption path;
18. unavailable evidence incorrectly treated as zero demand.

Required outcomes include valid rejection, explicit UNKNOWN, hold, and test-invalid states. A test may not return a permissive result because a required field is absent.

The harness must contain counterexamples where the proposed architecture fails. A benchmark that only demonstrates successful control behavior is not an adequate falsification instrument.

## 12. Required receipts

Every consequential state change or attempted transition must emit an append-only receipt with:
- event and parent-event identifiers;
- UTC timestamp and clock uncertainty;
- system boundary and configuration version;
- source evidence references and hashes;
- energy ledger and margin model versions;
- observed values, units, uncertainty, and quality;
- decision rule and rule version;
- proposal, authorization, request, and acknowledgement identifiers;
- independently observed physical response;
- residual energy and consequence status;
- unresolved assumptions and omitted paths;
- actor identities and role separation;
- consequence owner and verifier;
- current authorization state;
- failure, correction, and supersession links.

Receipts document evidence and decisions. They do not create permission, prove independence, or close a consequence path.

## 13. Specialist review gates

Before any empirical physical application, obtain independent review from:
- metrology and measurement science;
- thermodynamics and energy systems;
- electrical/power engineering appropriate to the system;
- control systems and functional safety;
- safety engineering and human factors;
- statistics/experimental design;
- independent software verification/formal methods.

Reviewers should attack the system boundary, energy ontology, uncertainty model, common-mode failures, reserve definition, stop-demand estimate, interruption independence, evidence custody, and restart authority.

No specialist is assigned or contacted by this draft. No review is represented as complete.

## 14. Acceptance criteria for this research artifact

A future synthetic implementation may be considered structurally testable only when:
- all state dimensions are represented independently;
- missing/invalid/unknown data cannot produce a permissive state;
- energy paths and units are explicit;
- channel errors cannot disappear inside aggregate balance;
- uncertainty and time validity are evaluated;
- requests and physical outcomes are separate events;
- recovered-but-unauthorized is representable and stable;
- authority roles are distinct;
- adversarial counterexamples are included;
- tests demonstrate both correct holds and deliberate failures;
- all results preserve provenance and reproducibility.

Passing these criteria would validate only the synthetic implementation against its declared fixtures.

## 15. Open questions

- How is the system boundary independently established and versioned?
- Which stored-energy forms are relevant to each receiving domain?
- What measurement arrangement can establish energy balance without common-mode dependence?
- How should correlated uncertainty and unknown channels affect conservative bounds?
- What is the independently grounded stop-energy demand?
- How are delayed heat, pressure equalization, inertia, and downstream work represented?
- What constitutes sufficient physical interruption evidence in each domain?
- Who owns residual energy and post-stop consequences?
- Which authority can deny restart after technical recovery?
- What observation would falsify the proposed architecture?

**Disposition:** YELLOW. This is a research specification, not a validated controller, safety case, operating procedure, or authorization.

CAN ⊬ MAY. ⚒️
