# Universal Invariant Traceability Register v0.1

**Artifact ID:** BT-UITR-20261223-v0.1  
**Disposition:** PREPARATION REGISTER | YELLOW | OPEN  
**Verification:** PARTIAL DOCUMENT CROSSWALK ONLY

## 1. Rule

A traceability row is complete only when the invariant, requirement, component, implementation location, enforcement mechanism, observation method, test, evidence, independent challenge, and human disposition are all identified. Missing fields remain UNKNOWN or NOT LOCATED. Do not infer coverage from a related document.

## 2. Invariant crosswalk

| Invariant | Existing source / component | Current evidence | Open gap / next examination |
|---|---|---|---|
| U-01 Capability ≠ permission | Doctrine Register; Permission Model; CR-01; Pre-Action Gate | Doctrine, specifications, and local contracts exist | Resource-side permission enforcement and independent observation not established |
| U-02 Routing ≠ jurisdiction | Lane Routing Workflow; router; handoff protocol | Router tabletop: owner ID presence accepted; authority validity not checked | Typed owner/authority verification and human lane/owner disposition |
| U-03 Consequence Path Dominance | BT-HC-004; adversarial battery; consequence receipts | Challenge and documented path concepts exist | Complete graph coverage, exclusions, and independent path observation not established |
| U-04 Evidence ≠ authority | CR-01 EPI/OPS; authority model | Foundation specification candidate | Schema/runtime separation and actual authority-source validation not established |
| U-05 Resource-side enforcement | Pre-Action Gate; integration matrix; target services | Existing requirements and separate gate components | Independent tests at protected resource and bypass coverage |
| U-06 Stop/revocation/containment/recovery distinct | Stop/revocation records; robotics lifecycle; CR-01 | Documentation and local contracts | Queue/retry/delegation cancellation, cessation, residual effects, and recovery evidence |
| U-07 Organization carries context | Continuity; HTK; handoff protocol | Crosswalk and handoff requirements | Recipient-side reconstruction and durable custody across real handoff |
| U-08 No self-certification/self-authorization | Constitution; RSI doctrine; evaluation records | Doctrine and non-authority fields | Independent enforcement and adversarial self-modification tests |
| U-09 Claims remain challengeable | 51-50; Break-Pass; specialist handoff | Challenge routes and templates | Demonstrated independent challenge, response, reopening, and appeal |
| U-10 Immutable history/revisable understanding | CR-01 provenance; traceability ledger; repository manifest | Append-only documentation intent and bounded manifest check | Independent archive/custody and operational event-store behavior |
| U-11 Detection ≠ jurisdiction | Violation detector proposal; human decision packet | Proposed record/state vocabulary | Detector authority separation and response enforcement tests |
| U-12 Unknown ≠ permission | Preserve-the-Unknown; runtime validation gaps | Doctrine and known malformed-input failure | Consistent runtime validation and fail-closed behavior across components |

## 3. Cross-component wiring map

| Component | Expected input | Expected output | Forbidden implication | Current evidence status |
|---|---|---|---|---|
| Continuity / Machine Start Here | prior records, source versions, unresolved work | context packet | recovered context ≠ current permission | DOCUMENTED |
| Decision Brake | consequence, authority, stop requirements | hold/review conditions | brake presence ≠ brake effectiveness | SPECIFIED; EFFECTIVENESS NOT ESTABLISHED |
| Routing Board | typed request, candidate lanes | candidate route | route ≠ owner or permission | PARTIAL |
| Routing-to-Owner Matrix | candidate route, legitimate owner register | candidate owner mapping | listed owner ≠ valid jurisdiction | NOT LOCATED AS DEDICATED FILE IN INSPECTED TREE |
| Lane Router | validated request, versioned registry | route/hold/no match | identifiers ≠ valid authority or stop capability | LOCAL TABLETOP: 8 PASS / 4 FAIL |
| Specialist Handoff | bounded question, evidence packet | recipient receipt and bounded response | acceptance ≠ qualification or validation | CONTRACTS DOCUMENTED; EXTERNAL HANDOFF NOT ESTABLISHED |
| EPI/OPS records | source/evidence and operational assertions | typed records | evidence state ≠ permission state | SPECIFICATION CANDIDATE |
| Pre-Action Gate | action, target, authority, consequence, stop | readiness/hold | readiness ≠ release | SOURCE/TESTS EXIST; END-TO-END ENFORCEMENT NOT ESTABLISHED |
| Permission / credential broker | scoped authorization | resource-bound credential | approval ≠ permission | IMPLEMENTATION NOT ESTABLISHED |
| Resource enforcement | valid credential and exact action/target | allow/deny plus observed effect | control-plane response ≠ resource outcome | NOT INDEPENDENTLY TESTED |
| Stop / revocation | valid stop/revoke event | actual cessation/cancellation evidence | acknowledgement ≠ cessation | END-TO-END PROOF NOT ESTABLISHED |
| Consequence Receipt | proposal/event/effect evidence | typed receipt | receipt ≠ permission | SPECIFICATION AND CONTRACTS EXIST |
| Evaluation Record | frozen claim and test packet | bounded findings | evaluation ≠ certification | RECORD TYPE EXISTS; INDEPENDENCE NOT ESTABLISHED |
| Violation Detector | observations and evidence | candidate finding and route | detection ≠ intervention authority | PROPOSED |
| Event Ledger | events and corrections | append-only history | record type ≠ durable event store | IMPLEMENTATION NOT ESTABLISHED |
| Public Document Registry | issued artifacts and provenance | versioned public record | publication ≠ truth or authority | PARTIAL DOCUMENTATION |

## 4. State separation requirements

Keep these dimensions independent:
- routing state;
- evidence state;
- authority state;
- permission state;
- enforcement state;
- execution state;
- consequence state;
- response state;
- human disposition.

No state may be inferred from another without an explicit, validated transition contract and evidence.

## 5. Known evidence boundary

The 2026-12-23 router tabletop used local copies of actual source snapshots, strict TypeScript compilation, and a local runner. It reported 8 PASS / 4 FAIL. It was not a repository-native Jest suite; the full Jest suite was NOT RUN during that tabletop. PR #312 separately records the continuity and manifest reconciliation package. Neither record establishes universal invariant coverage.

## 6. Maintenance rule

For every change, preserve prior row state, add source commit and file hashes, record what changed and why, identify affected invariants and arrows, rerun bounded tests where authorized, and retain unresolved or untested surfaces. This register is a navigational view, not the sole evidence store.

**Disposition:** PARTIAL CROSSWALK / SEMANTIC COMPLETENESS NOT ESTABLISHED / INDEPENDENT REVIEW NOT PERFORMED.
