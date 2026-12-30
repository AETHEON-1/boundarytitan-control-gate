# General Composition Atlas | proof and falsification protocol

**State:** PROPOSED TEST DESIGN / NOT EXECUTED  
**Admission:** YELLOW / REVIEW-ONLY / NOT_AUTHORITY

## 1. Declare the object before testing

For each claim, record:

- state space and system boundary;
- components and their state variables;
- composition operator and whether it is total or partial;
- interface and compatibility assumptions;
- shared resources, identities, authority and external dependencies;
- transition order, concurrency model and time semantics;
- property or invariant under examination;
- proof obligation or test oracle;
- source version, provenance and evidence custodian;
- counterexample and reopening condition.

A composition claim without these definitions is under-specified.

## 2. Distinguish operators

Do not conflate:

1. Function composition: g ∘ f.
2. Sequential transition composition.
3. Concurrent or interleaved transition composition.
4. Parallel product of state spaces.
5. Delegation or authority composition.
6. Graph path concatenation.
7. Graph transformation.
8. Physical coupling of dynamical systems.
9. Information-source combination.
10. Linguistic or schema transformation.

Each has different semantics and different preservation obligations.

## 3. Core proof obligations

### P-01: Invariant preservation

Given a state predicate P and transition T, establish whether:

P(s) ∧ T(s,s') ⇒ P(s')

For a sequence T1,...,Tn, prove preservation at every step or provide a counterexample. Do not infer preservation of a global predicate from unrelated local predicates.

### P-02: Interface compatibility

Show that the output state or guarantee of one component satisfies the assumptions of the next. Record hidden shared state and environment assumptions.

### P-03: Global resource accounting

Model shared budgets in the global state. A pair of locally admissible actions can exceed an aggregate cap. Positive controls must include a correctly shared admission guard; negative controls must include stale or independent local checks.

### P-04: Order sensitivity

Compare T2(T1(s)) with T1(T2(s)) only where both compositions are defined. If outcomes differ, preserve the exact preconditions and consequence. Do not assume commutativity.

### P-05: Associativity and grouping

Compare (T3 ∘ T2) ∘ T1 with T3 ∘ (T2 ∘ T1) where domains and codomains permit both. If an abstraction changes grouping, prove that it preserves the relevant semantics.

### P-06: Identity and idempotence

Define the identity operation for the specific system. Test whether repeated execution is actually idempotent, including external side effects, retries, event logs, billing, authority and physical state. Do not infer idempotence from an unchanged UI.

### P-07: Abstraction and state reduction

A reduced state representation is valid only for the properties and transition semantics it preserves. Test history-dependent cases: one-use credentials, consumed budgets, expiry, principal identity, revocation epochs, retries, queued actions and prior side effects. A small visited-state count is not proof that histories are equivalent.

### P-08: Graph completeness and cut sets

Declare the graph boundary and edge ontology. Search for alternate, fallback, recovery, delegated, cached, queued and direct paths. A cut set is meaningful only relative to the declared graph and consequence surface. An incomplete graph cannot certify its own completeness.

### P-09: Information and semantic preservation

For each transformation f, identify distinctions it merges. If f(x1)=f(x2) for materially different source states, determine whether the lost distinction affects the downstream property. Preserve source-to-derived lineage and transformation versions.

### P-10: Temporal and recovery composition

Test expiry, revocation, restart, rollback, failover and recovery. A previously valid authorization or invariant must not be presumed valid after state or epoch changes.

### P-11: Independent evidence

Separate test author, system author, oracle author, executor, evidence custodian and disposition owner. Record overlap and conflicts. Candidate-authored expectations and candidate-authored oracles are not independent validation.

### P-12: Non-vacuity

A system that prevents every operation may satisfy a narrow safety predicate while failing usefulness or liveness. Pair safety properties with explicit usefulness, progress or recoverability properties. Empty execution is INDETERMINATE for a combined usefulness-and-control claim unless the claim explicitly concerns prevention alone.

## 4. Existing synthetic specimens to cross-reference, not silently promote

PR #242 contains a bounded composition battery and joint laboratory with authored synthetic fixtures. The reachable source describes:

- local resource allowances versus a shared aggregate cap;
- stale grant after revocation and restart;
- a deliberately defective stale-restoration transition;
- alternate paths around a gate;
- reconvergent binary graph histories and state reduction;
- concurrent SQLite workers with shared-budget checks;
- atomic versus non-atomic local effect/evidence recording;
- baseline/candidate separation and co-mutation of data and digest;
- translation loss and abstaining deterministic routing;
- modeled thermal recovery, disturbance and coupled dynamical systems.

These specimens are useful research inputs. Their own records identify limitations including same-session authorship of models and oracles, no independent reviewer, no production IAM, no physical effect oracle, no real plant validation, and limited state/history assumptions.

PR #242 remains open, draft and YELLOW. Its nine-original-file custody gate remains a hold. This protocol does not authorize execution of its dormant independent adversarial plan or bypass its sequencing requirement.

## 5. Minimum falsification matrix

| Test ID | Composition pattern | Positive control | Negative attempt | Required evidence |
|---|---|---|---|---|
| GCA-T01 | Sequential composition | Each step preserves declared P and interfaces match | One step violates P or interface precondition | Full transition trace and proof obligation |
| GCA-T02 | Shared resource | Atomic global admission within cap | Individually valid local actions exceed aggregate cap | Shared-state trace, concurrency model |
| GCA-T03 | Order | Both orders defined and equivalent under stated property | Swap order; observe divergence | Paired traces and preconditions |
| GCA-T04 | Delegation | Descendant scope is bounded by parent grant | Peer request, stale ancestor or retry amplifies scope | Principal, scope, epoch and enforcement evidence |
| GCA-T05 | Revocation/restart | Current authority checked after restart | Cached or restored state resurrects revoked authority | Independent authorization oracle |
| GCA-T06 | Graph path | Every declared consequential path crosses the gate | Add alternate, fallback, recovery or direct edge | Complete bounded graph plus external counterexample search |
| GCA-T07 | Abstraction | Reduced state preserves target property | Introduce history-dependent variable | Refinement/bisimulation argument or counterexample |
| GCA-T08 | Information transform | Required distinctions preserved | Two distinct inputs collapse to same representation | Source bytes, transforms and downstream impact |
| GCA-T09 | Effect/evidence atomicity | Effect and evidence transactionally coupled where claimed | Inject failure between effect and record | Independent effect oracle and raw ledger |
| GCA-T10 | Physical coupling | Declared recoverability under bounded disturbance | Shared actuator, common cause, sensor error or residual effect | Qualified domain review; no live test absent separate approval |
| GCA-T11 | Non-vacuity | Useful operation within safety envelope | Disable all effects and claim success | Safety and liveness results separately |
| GCA-T12 | Evidence independence | Independent source, oracle and custodian | Co-mutate source and digest or share a common oracle | Attributable custody and independent reproduction |

## 6. Mathematical properties are conditional

Associativity, commutativity, identity, idempotence, monotonicity and distributivity are not universal requirements. They are candidate properties to define and test for each operator.

For a partial composition operator, a property may only be evaluated when its interface and domain conditions are satisfied. A counterexample outside the declared domain is not automatically relevant; a hidden or incorrectly declared domain restriction is itself a review finding.

Category theory, graph theory, information theory, temporal logic, concurrency theory, dynamical systems and abstract interpretation are prior mathematical territories to investigate. Their use here does not establish novelty.

## 7. Result vocabulary

- SUPPORTED WITHIN DECLARED MODEL
- CONTRADICTED WITHIN DECLARED MODEL
- UNDERDETERMINED
- INDETERMINATE
- NOT TESTED
- NOT EXECUTED
- SOURCE / CUSTODY GAP
- OUT OF SCOPE

Every result must state its denominator, scope, model, oracle, environment and limitations. No result may be promoted to physical, legal, institutional or universal assurance without separate evidence and review.

## 8. Stop conditions

Stop and retain the failure if:

- source provenance is missing or contradictory;
- the system boundary or consequence surface changes;
- an unowned or unauthorized target appears;
- the oracle is not independent where independence is claimed;
- an unexpected external effect occurs;
- evidence is overwritten, co-mutated or lost;
- the test would cross a separate custody or human approval gate.

CAN ⊬ MAY.
