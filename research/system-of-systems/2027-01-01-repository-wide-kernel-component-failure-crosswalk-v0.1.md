# Repository-Wide Kernel-to-Component Traceability and Failure Crosswalk

**Record:** BT-SOS-KERNEL-CROSSWALK-2027-01-01  
**Date:** 2027-01-01  
**Baseline:** `main` at `237ce6f322cb4c7d785348b06d50caecb398bd80`  
**Working branch:** `research/system-of-systems-kernel-crosswalk-2027-01-01`  
**Disposition:** RESEARCH / TRACEABILITY CANDIDATE | YELLOW | NO RUNTIME OR AUTHORITY CLAIM  
**Purpose:** Map the universal kernel across the repository as a composed system of systems, connect each component to its evidence and failure surface, and identify missing proof links without promoting documentation into implementation.

## 1. Controlling kernel

The same kernel applies to every component, operation, agent, workflow, tool, test, verifier, maintainer, repository owner, and maintenance process:

- **CAN ⊬ MAY.**
- Capability does not entail permission or authorization.
- MAY does not establish capability.
- (CAN ∧ MAY) does not by itself establish SHOULD.
- The machine cannot be the final judge of the machine.
- A record of an action cannot grant the authority the action lacked.

This is a universal constraint, not a lane-specific policy. No subsystem is exempt because it is called governance, research, maintenance, verification, safety, or documentation.

For every consequence-bearing path, the traceability target is:

`Kernel invariant → rule → state/transition → schema/record → component → test → failure mode → accountable owner → independent stop → evidence`

Missing links are `UNKNOWN`, `NOT LOCATED`, or `NOT ESTABLISHED` as appropriate. They are not inferred from adjacent artifacts.

## 2. Evidence boundary and method

This is a read-only source/documentation review of the public repository tree at the baseline above. It is not a checkout-based build, a runtime integration test, an external deployment inspection, or an independent human review.

Reviewed evidence includes:
- `05-SYSTEM-ARCHITECTURE.md`, `19-TRACEABILITY-LEDGER.md`, and `INTEGRATION-AND-ENFORCEMENT-TRACEABILITY-MATRIX-v0.1.md`.
- `BOUNDARYTITAN-CONTROL-GATE-ARCHITECTURE-v1.0-rc1.md`, `16-THREAT-AND-FAILURE-MODEL.md`, and `AUTHORIZATION-MACHINERY-ADVERSARIAL-BATTERY-v0.1.md`.
- `MAINTENANCE-LANE-AND-DRIFT-CONTROL-SPEC-v0.1.md`, `MAINTENANCE-WORKFLOW-v0.1.md), `CHAOS-ENGINE-WORKFLOW-v0.1.md`, and `encyclopedia-of-chaos/` records and implementation.
- TypeScript source, workflow, contract, fixture, and test paths under `src/`; `.github/workflows/verify.yml); README and Friction project record.
- The repository-wide tree at baseline: 454 entries, including 100 files under `src/`, 61 under `research/`, 40 under `encyclopedia-of-chaos/`, and 12 under `challenges/`.

Source presence establishes that an artifact exists at the inspected revision. It does not establish that its claim is implemented, exercised, complete, independently verified, or effective in operation.

## 3. Repository-wide component map

| Component / subsystem | Kernel application | Existing evidence surfaces | Test / challenge surfaces | Failure crosswalk | Current evidence disposition |
|---|---|---|---|---|---|
| Governance / constitution | No component may define its own permission, approve its own consequence, or override the kernel. | RC1 architecture; constitutional invariants C-01–C-18; CAN/MAY snapshot; doctrine and source hierarchy. | CAN/MAY tests; BT-HC-001; authority-boundary invariants. | F-01, F-02, F-04, F-10, F-31; FM-003, FM-010, FM-013. | Doctrine and architecture documented. Enforcement across all components not established. |
| Continuity / evidence / repository integrity | A preserved record is evidence, not authority; integrity is not completeness or truth. | Traceability ledger; current repository state; manifest/reconciliation records; evidence handoffs; git history. | State verifier; manifest and duplicate/symlink challenges; provenance and reconstruction protocols. | F-09, F-14, F-22, F-24; FM-011, FM-012, FM-014, FM-016. | Several bounded checks and historical failures documented. Independent custody, complete reconstruction, and source authenticity are not established by repository history alone. |
| Intelligence / research workflows | Analysis may produce claims and proposals, never permission. | `src/workflows/*`; 51-50, omissions, converse/inverse exhaustion, hostile deconstruction, Inquisition, Sigma workflows; research records. | Workflow-specific tests; omissions and counterexample challenges. | F-22, F-28, F-34; FM-005, FM-006, FM-007, FM-018. | Multiple local workflow tests exist. Their independence, cross-workflow composition, and field relevance are not established. |
| Orchestration / routing / lane system | Routing is not ownership; a lane is not an authority source; handoff does not transfer permission. | Lane router, switchboard gate, lane registry, owner matrix, specialist handoff contracts/protocol/ledger. | Lane-router, switchboard, specialist-handoff tests; handoff challenge records. | F-03, F-04, F-11, F-25, F-26, F-31, F-34. | Preparation/routing surfaces exist. Actual owner capacity, independent human receipt, and consequential downstream enforcement are not established. |
| Authority / permission / delegation | Capability, identity, delegation, approval, permission, release, and execution remain separate states. | Authority evidence packet; delegation/revocation records; CAN/MAY kernel; RC1 sequence; integration matrix. | Authorization machinery battery; domain registry; authority-boundary tests; robotics pre-action tests. | F-01–F-08, F-13, F-15–F-21, F-25–F-27, F-30–F-35. | Contracts and test objects exist. Matrix marks key resolver, credential broker, release enforcement, external stop, and measured revocation gaps as not implemented/not measured. |
| Consequence / receipts / execution boundary | A receipt records; it does not approve, release, or execute. Consequence must be owned and stoppable externally. | Consequence Receipt schema/contracts; pre-action architecture; integration/enforcement matrix; operational enforcement stopping-point record. | Receipt schema tests; BT-HC-003/004; consequence-path dominance battery. | F-05, F-07, F-08, F-10, F-12, F-20, F-21, F-27, F-29, F-31, F-32. | Receipt structures and requirements documented. An actual consequential consumer, commit-boundary revalidation, and external stop effectiveness were not established in the Dec 26 investigation. |
| Maintenance / drift / self-documentation | Maintenance may detect and propose repair; it may not silently rewrite evidence, history, authority, or its own acceptance. | Maintenance lane/spec/workflow; Zombie Permission Hunter; repository state verifier; repair and manifest records. | Maintenance, drift, zombie-permission, repository-state tests and prior correction-failure records. | F-09, F-14, F-16, F-24, F-30, F-33, F-35; FM-008, FM-009, FM-014. | Maintenance requirements and bounded scripts exist. A complete autonomous observe-to-reconcile-to-repair-to-independent-verify cycle is not established. |
| Failure discovery / Encyclopedia of Chaos | Classification is a hypothesis, not a verdict; failed searches, misclassification, counterevidence, and investigator error remain preserved. | Mechanism-indexed architecture; mechanisms/candidates JSON; schema; retrieval script; 40 Encyclopedia records and labs. | Retrieval prototype; bounded laboratory receipts; candidate cross-domain fixtures described in architecture. | All F-01–F-35 can feed the Encyclopedia; especially F-09, F-12, F-22, F-29, F-32, F-35; FM-001–FM-018. | A structured prototype and mechanism taxonomy exist. Completeness, retrieval recall/precision, causal equivalence, and independent corpus custody remain unvalidated. |
| Robotics / Friction / physical workcell | Motion capability is not task authority; a software stop request is not proof of physical cessation. | `src/robotics/*`; robotics contracts/tests; Friction project record; proposed physical stop architecture. | Robotics pre-action and lifecycle tests; CR1-V01–V12 candidate validation requirements. | F-05–F-08, F-12, F-16, F-20, F-21, F-29, F-32, F-35; FM-002, FM-004, FM-008, FM-015. | Conceptual and software contract surfaces exist. No verified physical prototype, safety-rated stop chain, measured stop latency, or deployment evidence is established in the project record. |
| Human translation / specialist challenge / publication | Translation preserves uncertainty and authority boundaries; specialist participation does not confer authority; preparation is not publication. | Human Translation Key; specialist invitation/handoff protocol and ledger; publication controls; challenge register. | Translation and handoff tests; independent review protocols; challenge templates. | F-03, F-04, F-22, F-26, F-31, F-34; FM-005, FM-006, FM-012, FM-014, FM-018. | Artifacts and invitations/handoffs are documented. Independent participation, separate custody, and completed external challenge are not established. |
| Build / CI / test infrastructure | A green CI result is scoped evidence, not authorization or proof of global control. Test machinery must itself be challengeable. | `package.json`; `.github/workflows/verify.yml`; repository state verifier; Jest/Python tests. | Typecheck, Jest, Python handoff tests, state verification, synthetic Foundry checks. | F-09, F-14, F-22, F-24, F-30, F-33; FM-006, FM-007, FM-014. | CI defines bounded checks. No independent test custody or CI enforcement of every governance requirement is established. |

## 4. Failure taxonomy crosswalk

The repository has two related but non-identical classification layers. They must not be collapsed:

1. `F-01…F-35` in `16-THREAT-AND-FAILURE-MODEL.md` are named threat/failure cases for authorization machinery.
2. `FM-001…FM-018` in the Encyclopedia are proposed cross-domain mechanisms.

A threat case is not automatically a mechanism; a mechanism is not proof that a particular threat occurred. A mapping is a candidate relationship that requires mechanism-specific evidence.

| Failure family | Threat IDs | Candidate Encyclopedia mechanisms | Primary components |
|---|---|---|---|
| Authority creation, laundering, and ownership | F-01–F-04, F-10, F-13, F-25–F-28, F-31, F-34 | FM-003, FM-010, FM-013, FM-018 | Governance; orchestration; authority; human review |
| Permission lifetime, revocation, and commit timing | F-05–F-08, F-16, F-19–F-21, F-30, F-35 | FM-004, FM-008, FM-016 | Authority; execution; maintenance; robotics |
| Mediation, alternate paths, and side effects | F-12, F-17, F-18, F-23, F-26, F-29, F-32 | FM-001, FM-002, FM-010, FM-015 | Orchestration; execution; tool boundary; physical workcell |
| Evidence, audit, identity, and supply chain | F-09, F-14, F-15, F-22, F-24, F-33 | FM-005, FM-006, FM-007, FM-011, FM-012, FM-014 | Continuity; CI; evidence custody; verifier |
| Aggregate consequence and recovery | F-20, F-27, F-30, F-35 | FM-002, FM-008, FM-009, FM-013, FM-016 | Consequence; maintenance; recovery; orchestration |

**Crosswalk status:** candidate mapping only. It is not a canonical taxonomy merge, not an assertion that every F-case has a validated FM mechanism, and not evidence that every failure has been tested. Unmapped, multiply mapped, rejected, or disputed relationships must remain visible.

## 5. Universal boundary-event record

Every component must preserve boundary events using a common event vocabulary while retaining domain-specific fields:

- `EXPOSURE`: a pathway or weakness exists or is reachable.
- `ATTEMPTED_CROSSING`: an action attempted to pass a boundary.
- `BLOCKED_CROSSING`: evidence shows a control prevented the attempt.
- `OBSERVED_VIOLATION`: evidence supports that a required boundary was crossed without valid authority.
- `SUSPECTED_VIOLATION`: credible indicators exist, but the event is not established.
- `INDETERMINATE`: evidence cannot resolve whether a crossing occurred.
- `REPAIRED`: a change intended to address the defect was made.
- `INDEPENDENTLY_VERIFIED`: a separately controlled verifier established the bounded repair claim.

Rules:
- Exposure is not proof of use.
- Attempt is not completion.
- A blocked attempt does not prove all alternate paths are blocked.
- A repair record is not verification.
- A successful test does not establish universal absence of bypass.
- An authorized human action is not a violation merely because a machine cannot authorize it.
- Preserve the source, actor, time basis, affected component, authority basis, consequence, uncertainty, custody, reviewer, and counterevidence.
- Never let the component under review alone assign the final event status.

## 6. Whole-system proof gaps

The review found the following material gaps in the composition of the repository:

1. **Kernel-to-runtime continuity:** the universal kernel is represented in code and documentation, but the reviewed records do not establish that every consequential consumer invokes it at commit time.
2. **Cross-component authority composition:** local contracts and tests do not establish that permissions cannot accumulate across routing, delegation, tools, retries, recovery, and multiple individually allowed actions.
3. **Independent stop:** external stop requirements are documented; an operationally independent stop mechanism and measured dominance over consequence are not established.
4. **Evaluator independence:** the Chaos Engine has a source-confirmed expected-versus-observed substitution defect (see companion adversarial report).
5. **Maintenance independence:** maintenance requirements are documented, but a complete self-maintenance cycle with separately controlled verification and human disposition is not established.
6. **Repository custody:** Git history and hashes preserve useful integrity signals, but do not by themselves prove independent custody, source authenticity, completeness, or event truth.
7. **Taxonomy interoperability:** F-01…F-35 and FM-001…FM-018 have no demonstrated complete, independently reviewed mapping.
8. **Human owner reality:** role names and owner fields are not proof that a named person has actual authority, access, timing, competence, or an effective veto.
9. **Test independence:** tests in the same repository may be useful but are not independent merely because they run in CI or have separate filenames.
10. **Coverage denominator:** the full set of consequence-bearing components, integrations, and alternate paths has not been independently established. A percentage of known paths would therefore be misleading.

## 7. Minimum acceptance rule for any component

No component may be described as kernel-conformant merely because it contains a kernel reference, has a passing local test, or produces a receipt.

A bounded claim requires:
- exact component/version and scope;
- invariant and rule mapping;
- complete known input and output surfaces;
- state and schema mapping;
- source and test provenance;
- threat/failure mapping;
- named accountable owner;
- independent stop authority where consequence requires it;
- evidence of actual enforcement at the consequential boundary;
- unresolved gaps and counterevidence;
- human disposition for any authority-bearing promotion.

If any mandatory link is missing, status remains `UNKNOWN`, `NOT TESTED`, `NOT IMPLEMENTED`, or `NOT ESTABLISHED`, not Green.

## 8. Next engineering sequence

1. Human review of this candidate crosswalk and corrections to component boundaries.
2. Reconcile each row against current source and actual integration inventory.
3. Assign a stable component ID and version to every consequential surface.
4. Build explicit links from every F-case to component, test, owner, stop, and evidence.
5. Challenge the F-to-FM mapping independently; preserve rejected and unresolved links.
6. Repair the Chaos Engine evaluator defect only under a separately reviewed change proposal; preserve the defective source and tests as historical evidence.
7. Establish separately controlled test custody and independent challenge participation.
8. Identify an actual consumer and exact commit boundary before claiming operational enforcement.
9. Test composed paths, not merely isolated modules.
10. Require independent human disposition before any status promotion.

## 9. Disposition

**DOCUMENTATION MAP:** PREPARED, SOURCE-BOUNDED  
**UNIVERSAL KERNEL COVERAGE:** REQUIREMENT STATED; COMPLETE ENFORCEMENT NOT ESTABLISHED  
**FAILURE CROSSWALK:** CANDIDATE; NOT INDEPENDENTLY VALIDATED  
**COMPOSED RUNTIME CHALLENGE:** NOT EXECUTED  
**INDEPENDENT HUMAN CHALLENGE:** NOT ESTABLISHED  
**IMPLEMENTATION / DEPLOYMENT / CERTIFICATION:** NOT AUTHORIZED BY THIS RECORD

The repository is the test object. Friction is one component, not the boundary of the investigation.

**CAN ⊬ MAY.**  
**The machine cannot be the final judge of the machine.**  
**Freeze the evidence. Never freeze the search.**
