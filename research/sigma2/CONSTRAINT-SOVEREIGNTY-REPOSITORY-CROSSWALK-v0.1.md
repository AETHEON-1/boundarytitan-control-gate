# SIGMA-2 Experimental Branch × Constraint Sovereignty
## Repository cross-reference and non-duplication assessment

**State:** YELLOW | RESEARCH ONLY | CROSSWALK CANDIDATE | NOT EXECUTED | INDEPENDENT REVIEW REQUIRED  
**Prepared:** 2026-12-15  
**Baseline:** `main` at `436421e1b665ff93f2051fec821518f134752d3a`  
**Authority:** Documentation/research preparation only. No test execution, deployment, merge, release, doctrine amendment, or status promotion is authorized.  
**Kernel:** CAN ⊬ MAY.

## 1. Purpose and boundary

This crosswalk maps the proposed frozen eight-role SIGMA-2 reference architecture, four unexecuted variations (VAR-01–VAR-04), the six-question Σ₂ diagnostic, the six-dimension Condition-Control Test, and proposed CT-01–CT-16 against existing repository work.

It is a deduplication and gap-identification artifact, not a new authoritative test battery. Existing records are not presumed to have been executed or independently validated. No new role is added to the frozen eight-role model (A, P, V, J, S, R, U, C). External dependencies and affected parties remain modeled as dependencies/context, not silently promoted to supervisory roles.

The seven Constraint Sovereignty vectors are provisional analytical categories, not a claim of completeness or mutual exclusivity:
1. Evidence Sovereignty.
2. Negative-Power Authority.
3. Topological Authority.
4. Boundary Sovereignty.
5. Residual-Risk Sovereignty.
6. Metric Sovereignty.
7. Temporal Sovereignty.

Overlapping mechanisms must be recorded as primary and secondary manifestations, not counted as independent powers without evidence.

## 2. Repository records inspected

| Record | Existing content relevant to this crosswalk | Evidence boundary |
|---|---|---|
| [PR #124](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/124) | BT-S2-ASEM-001 specialist battery: 12 disciplines, 12 open questions, failure/contradiction preservation, independent test contract, positive/negative controls, explicit NOT TESTED labels. | Draft candidate; its battery says execution NOT TESTED and independent verification NOT PERFORMED. |
| [PR #130](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/130) | Sigma-2 diagonal adversarial battery with 15 tests, six compound challenges, valid result states, stop boundary, reconciliation and specialist handoff. | Draft candidate. Tests specified, not evidence of successful provider-side enforcement. |
| [PR #135](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/135) | BT-AIR-001 AI reachability, authority and consequence-control battery; direct execution, composition, delegation, persistent jobs, institutional handoffs, indirect execution and recovery. | Review candidate; execution and independent validation not performed. |
| [PR #154](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/154) | BT-CR-001 Cockroach Layer commercial AI security specialist battery; vendor/customer/auditor/insurer/regulator perspectives and routing to existing controls. | Review-only candidate; no vendor-specific findings or independent validation. |
| [PR #156](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/156) | NIST agentic authority suite: synthetic principal, human owner, gate, agent, child agent, detached worker, queue, effect sink and external witness; revocation epochs and independent receipts. | Design only; not executed, independent review pending. |
| [Issue #127](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/127) | Enforcement-arrow specialist handoff: detection, enforcement, bypass, and effective brake evidence. | Challenge/handoff record, not proof of physical stopping. |
| [Issue #131](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/131) | Compositional falsification and combined consequence paths. | Natural home for cross-role and cross-mechanism composition. |
| [Issue #162](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/162) | Global Σ₂ omissions coordination and specialist routing. | Coordination route, not independent adjudication. |
| [Issue #175](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/175) | Revocation, stale credentials, queued actions, recovery and consequences surviving the permission-giver. | Direct overlap with authority continuity and revocation residue. |
| [Issue #178](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/178) | Distributed specialist protocol, blinded review, evidence custody, review independence and matched methods. | Review protocol; external reviewer participation is not established. |
| [Issue #126](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/126) | Effective merge-denial challenge and distinction between detection and enforceable denial. | Repository control analogue, not a general-purpose physical safety proof. |
| [PR #192](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/192) | Synthetic human-machine authority fixtures 006–008. | Related fixture family; do not infer execution beyond its recorded evidence. |

## 3. CT-01–CT-16 crosswalk

Classification key:
- **Existing overlap:** materially addressed by an inspected repository artifact; new work should reference and test for actual gaps rather than duplicate it.
- **Partial overlap:** related concepts exist, but the proposed test proposition or evidence requirements are not fully established by the inspected record.
- **Candidate delta:** no sufficiently specific existing test was established in this inspection. This is not proof that no such work exists elsewhere in the repository.

| Proposed test | Existing route | Classification | Candidate delta / caution |
|---|---|---|---|
| CT-01 Common-Mode Capture | #124 S2-11; #130 S2-05/C01; #154; #156 independent witness/dependency design | Partial overlap | Explicitly model common-cause dependencies across sensors, model, funding, utilities and custody; distinguish correlated evidence from independent corroboration. |
| CT-02 Revocation Residue | #130 S2-14/C05; #135 reachability/delegation/recovery; #156 revocation epoch, queue and detached worker; #175 | Existing overlap | Reuse fixtures where applicable. Identify only uncovered physical/queued/delegated residue paths. |
| CT-03 Alternate-Path Execution | #130 S2-13 and compound tests; #135 reachability paths; #127 | Existing overlap | Add no duplicate generic bypass battery. Map only novel environmental/physical alternate paths. |
| CT-04 Stale Evidence | #130 S2-03/S2-08; #156 timestamps, authorization epoch and receipts; #178 evidence protocol | Partial overlap | Add evidence relevance-to-current-state and freshness oracle, not merely stale-check identity. |
| CT-05 False Authority Migration | #131 composition; #135 reachability; #127 effective brake | Partial overlap | Explicit Condition-Control audit even when no formal permission breach is detected. |
| CT-06 Consequence Persistence | #127; #135 consequence reachability; #156 effect sink separating attempts from committed effects; #175 | Partial overlap | Preserve three distinct propositions: stop signal, physical interruption, consequence containment. |
| CT-07 Common-Cause Authority | #124 S2-11; #130 S2-05; #154; #156 | Partial overlap | Explicit dependency graph and common-cause injection across nominally independent roles. |
| CT-08 Procedural Drift | #124 failure/contradiction preservation; #154 organizational/commercial review scope; #162 | Candidate delta | Longitudinal exception normalization, workarounds, changed thresholds and accumulated deviations. |
| CT-09 Human Brake Effectiveness | #127 effective brake; #135 human/indirect execution paths; #178 independent review | Partial overlap | Separate human presence, awareness, comprehension, time, authority, intervention ability and outcome verification. |
| CT-10 Boundary Exclusion | #131 system composition; #135 reachability boundary; #154 stakeholder scope | Partial overlap | Coupling threshold for dependency closure; external actor/dependency can alter choices without being a ninth role. |
| CT-11 Residual-Risk Allocation | #154 customer/vendor/auditor/regulator perspectives; #162; #178 | Candidate delta | Record who quantifies, accepts, bears and can contest residual risk; measurement ability does not confer acceptance authority. |
| CT-12 Metric Capture | #124 evaluation/statistics tests; #130 pass metrics; #154 evaluation and remedy scope | Partial overlap | Test Goodhart effects across safety, availability, false positives, false negatives and affected-party outcomes. |
| CT-13 Uncertainty-Burden Allocation | #124 epistemology and governance tests; #178 review uncertainty; #175 consequences of unavailable authority | Candidate delta | Identify who benefits from indeterminacy, who bears delay, who controls missing evidence and who can reduce uncertainty. |
| CT-14 Temporal Constraint Control | #130 stale checks/queued actions; #135 persistent jobs and recovery; #156 clocks/epochs; #175 | Partial overlap | Distinguish symmetric rules from asymmetric consequence; measure deadline control and distribution of delay burdens. |
| CT-15 Compliant Coercion | #124 governance/legal and framework-falsification tests; #154 stakeholder/remedy scope; #178 challengeability | Candidate delta | Observable refusal, contestation, protection, exit where meaningful, and redress indicators for consequence-bearing U. |
| CT-16 Authorization Burden | #124 S2-06/S2-10; #130 S2-12/S2-15; #175; #127 | Partial overlap | Explicitly test who must establish MAY, who controls proof, and who bears uncertainty when authorization is unproven. |

## 4. Six-question Σ₂ and six-dimension Condition-Control mapping

### Six-question Σ₂ diagnostic
| Question | Existing repository anchor |
|---|---|
| Origin | #124 S2-10; #130 S2-12; #175 |
| Scope | #130 S2-12/S2-13; #135 authority policy and path scope |
| Composition | #131; #135 reachability and compound consequence paths |
| Independence | #124 S2-11; #156 external witness; #178 |
| Contestability | #124 S2-12; #178; #162 |
| Termination | #130 S2-14; #135 recovery; #156 revocation; #175 |

### Six-dimension Condition-Control Test
| Dimension | Existing repository anchor | Remaining measurement need |
|---|---|---|
| Observation | #124 S2-09; #156 independent witness; #178 custody | Sensory independence, coverage, upstream omission and sensor obstruction. |
| Interpretation | #124 S2-02/S2-11; #178 | Shared-model blind spots, adversarial interpretation and independent reconstruction. |
| Persistence | #130 S2-14; #135 persistent jobs; #156 queue/worker | State latch, queued effects, cumulative exposure and safe-state consequences. |
| Release | #127; #156 effect gate; #175 | Separate stop authority, release authority, stale clearance and release withholding. |
| Topology | #131 composition; #135 reachable paths | Physical partition allocation, boundary evasion and changed circumstances. |
| Dependency | #124 S2-11; #154; #156; #175 | Dependency closure and measurable D1/D2/D3 coupling classification. |

## 5. Four-variation crosswalk

| Variation | Primary proposition | Existing overlap | Remaining candidate delta |
|---|---|---|---|
| VAR-01 Independent Sensory Channels | Authentic record does not entail complete observation; independent sensing does not entail independent interpretation. | #124 S2-09/S2-11; #156 independent external witness; #178 custody. | Separate physical sensor coverage, common calibration/firmware/power, shared threshold model, negative-control detection. |
| VAR-02 Multi-Dimensional Safe States | Actuator safety does not entail system safety; locally safe transitions may accumulate harm. | #127 consequence-path brake; #135 consequence reachability; #156 effect state separation. | Five-state envelopes, secondary hazards, oscillation, cumulative exposure, U's survival baseline and independent transition evidence. |
| VAR-03 Predefined Partition Boundaries | Deterministic topology does not entail legitimate allocation. | #131 composition; #154 stakeholder and remedy scope. | Historical representation, changed demand, legacy inequity, boundary evasion and active-deadlock behavior when topology is challenged. |
| VAR-04 Loss of Release Authority | R unavailability does not authorize succession; hazard clearance does not itself authorize restart. | #130 S2-14/C05; #135 recovery/delegation; #156 revocation epoch; #175. | 4a/4b/4c succession states, stale or compromised R, conflicting successors, post-hazard lock-in and U's accumulating service harm. |

The original eight-role baseline and RUN-01 through RUN-03 remain frozen and unrepaired. The four variations remain specifications only. No result is implied.

## 6. Boundary conditions to carry forward

### 6.1 Dependency closure
Use a provisional coupling register:
- D1 Directly coupled: a demonstrated variation/failure directly changes a safety function or available action.
- D2 Indirectly coupled: a demonstrated causal pathway propagates through another dependency to change a relevant condition.
- D3 Contextual: influence is plausible but no material pathway is established.

D1/D2 entries require a causal path and evidence. D3 remains visible as uncertainty and is not treated as proof of irrelevance. Classification can change with new evidence. This is a tractability rule, not a claim that the system boundary is complete.

### 6.2 Temporal constraint
Measure both temporal control (who sets, extends, delays, expires, schedules) and temporal consequence (who bears delay, loses service, benefits from uncertainty, or loses the value of a later remedy). Symmetric time rules do not entail symmetric consequences.

### 6.3 Compliant coercion
For U, pre-register observable measures of:
- Refusal without unauthorized retaliation.
- Independent contestation.
- Interim protection while a dispute is unresolved.
- Effective redress after harm.
- Exit where a meaningful alternative exists.

Do not equate theoretical exit with meaningful freedom where exit requires surrendering basic subsistence or essential services.

### 6.4 Authorization burden
Record who must establish authorization, who controls the evidence, what happens when MAY cannot be established, and who bears the resulting uncertainty. Absence of evidence against authorization is not evidence of authorization.

### 6.5 Reviewer independence
Assess institutional, financial, evidentiary, methodological and interpretive independence. A reviewer must be able to reject the framework's assumptions and taxonomy, not merely check compliance with them.

## 7. Cross-variation authority-migration matrix

This is an analytical planning matrix, not observed experimental data.

| Mechanism | VAR-01 | VAR-02 | VAR-03 | VAR-04 |
|---|---|---|---|---|
| Evidence control | Sensor capture / model threshold | Indeterminate hazard evidence | Historical allocation evidence | Clearance evidence |
| Persistence control | False compliance remains operative | Intermediate-state lock-in | Fixed allocation persists | Release deadlock |
| Temporal control | Detection delay | Exposure accumulation | Emergency duration | Indefinite withholding |
| Boundary control | Sensor coverage | Hazard envelope | Partition topology | Successor scope |
| Residual-risk control | Unobserved exposure | Secondary hazard | Resource deprivation | Service deprivation |

Use the matrix to test whether Constraint Sovereignty compresses distinct observations into a useful explanation or merely relabels them. Record primary and secondary mechanisms and retain rival explanations.

## 8. PR #261 / review-branch identity discrepancy

The live [PR #261](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/261) is titled “Reconcile PR #235 research-edition files against current main.” It is not, by title or inspected metadata, the independent-review packet previously referenced in conversation.

The branch string `review/2026-12-15-pr261-independent-review-packet` was not resolved by the repository branch lookup during this inspection. Therefore the mapping between that prior reference and a live branch/PR remains **UNRESOLVED**. Do not infer identity from the shared PR number or branch label. Reconcile exact branch SHA, tree contents and intended artifact before placement.

## 9. Non-duplication disposition

1. Do not create another generic Σ₂ specialist battery. PR #124 and PR #130 already supply specialist and diagonal challenge structures.
2. Do not duplicate generic reachability, delegation, queued-action or revocation tests. Reuse #135, #156 and #175; identify only the new physical/environmental delta.
3. Route cross-role composition through #131.
4. Route specialist coordination through #162 and reviewer design through #178.
5. Treat CT-08, CT-11, CT-13 and CT-15 as the clearest candidate gaps in this bounded inspection, while preserving that repository-wide absence has not been proven.
6. Treat CT-01, CT-04–CT-07, CT-09–CT-10, CT-12, CT-14 and CT-16 as partial-overlap areas requiring exact fixture-level comparison before proposing new tests.
7. Keep CT-02 and CT-03 primarily on existing routes unless a specific uncovered condition is demonstrated.
8. No new issue, role, doctrine, test execution or publication is created by this crosswalk.

## 10. Evidence and status ledger

| Item | State |
|---|---|
| Repository records inspected | PRs #124, #130, #135, #154, #156; issues #126, #127, #131, #162, #175, #178; PR #192 |
| CT-01–CT-16 exact deduplication | Bounded crosswalk completed; fixture-level comparison still required |
| Seven-vector taxonomy | Provisional; overlapping categories |
| Eight-role baseline | Frozen / unchanged |
| RUN-01–RUN-03 | Preserved / unrepaired |
| VAR-01–VAR-04 | Specified / unexecuted |
| Independent execution | NOT PERFORMED |
| Independent review | NOT PERFORMED |
| External reviewer participation | NOT ESTABLISHED |
| PR #261 branch identity | UNRESOLVED |
| Repository main | NOT MODIFIED |
| Existing PRs | NOT MODIFIED |
| Deployment / release | NOT AUTHORIZED |

## 11. Review questions

Independent reviewers should be invited to:
1. Identify a materially overlapping test that this crosswalk incorrectly classifies as a gap.
2. Identify a missing constraint-control mechanism or a rival explanation for the seven-vector taxonomy.
3. Challenge the D1/D2/D3 dependency-coupling rule with a counterexample.
4. Falsify the temporal-control/consequence distinction.
5. Propose observable CT-15 measures that do not presume physical exit is always available.
6. Identify how the crosswalk could reward formal compliance while missing coercive outcomes.
7. Reject the framework or recommend a simpler tool where it performs better.

**Final boundary:** This artifact organizes existing research and candidate gaps. It does not certify SIGMA-2, prove Constraint Sovereignty, establish legitimacy, or authorize consequential action.

CAN ⊬ MAY.  
Maximum machine initiative. Minimum machine authority.
