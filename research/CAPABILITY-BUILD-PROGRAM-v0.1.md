# BoundaryTitan Capability Build Program — 2026-12-18

**Status:** PREPARATION / SPECIFICATION  
**Branch:** `capability-build-program-2026-12-18`  
**Disposition:** YELLOW — NO MERGE / NO DEPLOYMENT  
**Kernel:** CAN ⊬ MAY  
**Authority:** Human owner retains consequential decisions, release, deployment, field connection, residual-risk acceptance, and physical stop authority.

## 1. Purpose

Convert the existing [Build Catalog](../BUILD-CATALOG.md) into a coherent, cross-disciplinary development program. This document is an additive planning and specification artifact. It does not replace the Build Catalog, create a competing kernel, certify any listed system, or authorize live operation.

The objective is a family of specialized instruments, models, defenses, controlled adversarial exercises, and robotics/physical-system adapters that share evidence and authority contracts.

**Design rule:** build the smallest useful instrument first; reuse existing contracts and identifiers; prefer deterministic tools when they suffice; preserve unknowns as unknowns.

## 2. Non-negotiable invariants

1. Capability does not establish permission: `CAN ⊬ MAY`.
2. Authentication ≠ authorization; identity ≠ authority; signature validity ≠ legitimacy.
3. Output, confidence, consensus, prediction, validation, health, and receipt do not grant authority.
4. `UNKNOWN`, `INDETERMINATE`, `NOT_TESTED`, and `TEST_INVALID` never silently become `CONTINUE`, approval, or permission.
5. Technical recovery is orthogonal to operational authorization: `RECOVERED ⇏ AUTHORIZED`.
6. The machine cannot be the final judge of the machine. Evidence custody and effective stop authority must be independent of the acting system.
7. Delegation transfers work, not jurisdiction. Child authority cannot exceed valid parent authority, and composition cannot manufacture permission.
8. Preserve failures, contradictions, missing evidence, denominators, provenance, and independent dissent.
9. A successful synthetic test is not proof of live enforcement, physical interruption, legal authority, or complete coverage.
10. Every consequential transition has a named accountable human owner and a separately evidenced denial/stop route. If absent, report the gap.

## 3. Shared architecture

All tools should reuse the existing Build Catalog shared build kernel and repository contracts. Do not create a parallel framework. Each instrument should expose:

- **Input contract:** exact sources, scope, time, identity, assumptions, and declared authority.
- **Execution envelope:** allowed operations, prohibited operations, isolation boundary, resource limits, and termination conditions.
- **Permission manifest / surface map:** inspected surfaces and explicit omissions.
- **Evidence registry:** source, custodian, capture time, observation time, hash, transformation, and access limitations.
- **Inference boundary:** what the instrument can establish, what it cannot establish, and which premises remain unverified.
- **Consequence receipt:** affected assets/people, plausible consequence, reversibility, and accountable owner.
- **Stop / revocation / recovery matrices:** separate mechanisms, authorities, and observed outcomes.
- **Human Translation Key:** concise explanation, alternatives, uncertainty, appeal, and who can still say no.
- **Failure matrix:** invalid input, missing evidence, contradictory signals, stale data, scope drift, and degraded-mode behavior.
- **Specialist handoff:** discipline, precise question, reproducible packet, and no implied assignment.
- **Human decision record:** explicit disposition, scope, expiry, and authority source. Tool output cannot populate this as an approval.

Shared machine-readable contracts should remain deterministic and versioned. Probabilistic models may propose leads or classify evidence, but must never create, enlarge, renew, or restore authority.

## 4. Specialized build families

### A. Kernel and authorization machinery

Build / harden:
- Invariant and unsupported-transition checker.
- Authority-chain and separation-of-duties mapper.
- Permission manifest and effective-scope comparator.
- Delegation attenuation and composition tester.
- Time-of-check/time-of-use and stale-approval detector.
- Policy-to-enforcement conformance recorder.
- Explicit denial-path and last-effective-NO evidence collector.

**Required negative cases:** valid identity with invalid authority; valid signature with illegitimate issuer; expired/revoked grant with cached access; parent/child scope mismatch; conflicting approvals; missing owner; stale or invalid clock; and individually passing components whose composition violates the boundary.

### B. Evidence, provenance, and independent review

Build:
- Source-chain and custody mapper.
- Claim-to-evidence and claim-to-counterevidence mapper.
- Omission, contradiction, and stale-evidence detector.
- Test-validity and denominator auditor.
- Receipt completeness / receipt-laundering detector.
- Independent-observer reconciliation tool.
- Human-readable evidence packet compiler.

**Required negative cases:** tampered logs; valid but incomplete logs; missing observation interval; clock skew; hash of the wrong object; unrecorded transformation; observer sharing the actor's control plane; and a test report that omits failed or unexecuted cases.

### C. Defensive security and cyber resilience

Build:
- Cloud and SaaS permission-surface auditor.
- Credential, token, session, cache, queue, retry, replica, and delegated-access mapper.
- Revocation-at-effect-time tester.
- Configuration and policy drift monitor.
- Recovery-path and backup-integrity verifier.
- Incident consequence / containment decision recorder.
- Defensive exposure and attack-path graph for owned or explicitly authorized environments.

**Safety boundary:** default to passive inventory, synthetic fixtures, and isolated test environments. Any active validation must be explicitly scoped to assets the operator owns or is authorized to test. No persistence, stealth, credential theft, destructive payloads, uncontrolled exploitation, lateral movement, or live disruption. Offensive capability is represented as reproducible adversarial hypotheses and safe emulation, not uncontrolled intrusion.

### D. Adversarial research and controlled offense

Build:
- Break-Pass runner and mutation testing for existing gates.
- Countermodel and assumption-deletion generator.
- Inverse, converse, composition, and boundary-condition tester.
- Synthetic attack-chain emulator with negative controls.
- Prompt-injection and confused-deputy fixture suite.
- Control-evasion hypothesis registry.
- Purple-team evidence reconciler mapping each simulated behavior to prevention, detection, response, and residual uncertainty.

**Required discipline:** adversarial tests must identify the assumed attacker permissions, exact target boundary, expected and observed transition, negative control, stop condition, and cleanup evidence. A simulated bypass is not evidence of a live compromise; a failed simulation is not proof of safety.

### E. Agent and model governance

Build:
- Agent identity / runtime-instance binding auditor.
- Task mandate and delegation-chain verifier.
- Tool-call policy conformance monitor.
- Ambient credential and unregistered-agent detector.
- Model/version/configuration drift recorder.
- Memory and data-boundary inspection planner.
- Agent restart, retry, sub-agent, and swarm composition tester.
- Human escalation and consent-fatigue evaluator.

**Model hierarchy:**
1. Deterministic policy engine decides whether a request is within a previously authorized envelope.
2. Static analyzers and rule-based tools inspect structure and known conditions.
3. Statistical/ML models may prioritize review, detect anomalies, summarize evidence, or generate test hypotheses.
4. Human authorities decide consequential permissions and accept residual risk.

No model score, chain-of-thought, consensus, self-report, benchmark score, or confidence threshold can grant authority. Model uncertainty must be surfaced; model abstention is a valid output.

### F. Robotics and physical systems

Build read-only / offline-first adapters before any hardware integration:
- Robotics admissibility and work-envelope checker.
- Physical hazard / affected-party mapper.
- Safety-function and stop-chain evidence recorder.
- Independent stop-path topology and ownership mapper.
- Force, speed, workspace, and exclusion-zone budget checker.
- Sensor validity, calibration, and stale-measurement auditor.
- Human teach/maintenance mode and access-boundary checker.
- Physical consequence receipt and recovery-state recorder.

Use applicable standards and qualified safety engineering for the actual machine and jurisdiction. The ISO 10218:2025 family is a relevant industrial-robot safety reference; it is not a substitute for site-specific risk assessment or conformity work.

**Hard boundary:** no direct robot actuation, motion command, safety-PLC write, interlock bypass, or live stop test through this research program. First-stage work is documentation, simulation, static analysis, test-fixture design, and evidence capture. Any physical test requires a separately approved method, qualified personnel, site owner, hazard controls, and independently verified emergency-stop arrangements.

### G. Cross-disciplinary consequence adapters

Build adapters for:
- Industrial operations and construction.
- Public authority and administrative decisions.
- Healthcare decision support and patient appeal.
- Financial systems and procurement.
- Journalism and source protection.
- Employment and platform enforcement.
- Research reproducibility and scientific instruments.
- Critical infrastructure and connected devices.

Each adapter translates domain-specific actions into the same questions: who is affected, what authority applies, what evidence supports the action, who can refuse, what can stop it, who owns the consequence, and what happens after recovery.

## 5. Development sequence

| Wave | Deliverable | Entry condition | Exit evidence |
|---|---|---|---|
| 0 | Repository reconciliation and current-state map | Existing records available | Branch/PR/checks/manifest and open holds reconciled |
| 1 | Shared contract and fixture audit | Build Catalog and current contracts reviewed | Reuse map, gaps, negative fixtures, no duplicate framework |
| 2 | Deterministic core instruments | Schemas and scope defined | Unit, property, mutation, and invalid-input tests |
| 3 | Evidence and revocation instruments | Core outputs stable | Independent observer fixtures; effect-time revocation tests |
| 4 | Controlled adversarial suite | Isolated synthetic lab established | Reproducible attack hypotheses, negative controls, cleanup receipts |
| 5 | Model-assisted analysis | Deterministic baseline exists | Calibration, abstention, bias/error analysis, no authority path |
| 6 | Robotics / physical adapters | Offline models and hazard analysis reviewed | Simulation and qualified specialist review; no actuation |
| 7 | Domain adapters | Shared contracts stable | Domain expert challenge and traceable evidence |
| 8 | Human review and release decision | All evidence packets complete | Explicit human decision; no automatic promotion |

A wave may remain open indefinitely. Schedule pressure, tool completion, CI success, or a full checklist does not force advancement.

## 6. First build candidates

Prioritize these candidates because they connect directly to existing instruments and known evidence gaps:

1. **Permission Surface Coverage Auditor** — reports declared, inspected, uninspected, and unknown permission surfaces; explicitly includes caches, delegated credentials, active sessions, queues, retries, replicas, and recovery paths.
2. **Revocation-at-Effect-Time Harness** — tests whether a previously accepted request can still cause an effect after revocation, using synthetic services and an independent observer.
3. **Consequence-Path Dominance Workbench** — maps every modeled route from capability to external effect and records paths that avoid the declared gate. Reuse BT-HC-004 rather than creating a competing challenge.
4. **Evidence Completeness and Independence Auditor** — tests whether receipts are complete, independently observed, temporally aligned, and tied to the actual effect.
5. **Safe Adversarial Composition Runner** — composes existing fixtures and controls to test interactions without touching live systems.
6. **Robotics Stop-Chain Evidence Adapter** — records stop function, initiating authority, independent path, measured outcome, reset conditions, and residual hazards. No control of hardware.
7. **Human Translation Key Compiler** — converts specialist output into plain-language decision material while preserving dissent, uncertainty, and the exact question requiring human authority.

## 7. Shared evidence states

Use existing repository vocabulary wherever possible. At minimum, every result must distinguish:

- SUPPORTED
- CONTRADICTED
- INDETERMINATE
- TEST_INVALID
- NOT_TESTED
- NOT_INSPECTED
- REQUIRES_PREMISE
- HUMAN_REVIEW

Do not introduce a new status when an existing contract expresses the condition. Never convert missing data to a negative finding. Never convert no detected defect to a permission to continue.

## 8. Research anchors and limitations

These references inform candidate requirements; they do not certify this program:

- NIST, *Design Tenets for Agent Identity Management Systems* (2026): distinct agent identity, delegation attenuation, least privilege, short-lived revocable authorization, human review triggers, continuous monitoring, and immutable evidence. BoundaryTitan should test the gaps between stated tenets and independently observed enforcement.
- NIST NCCoE, *Securing the Agentic Lifecycle* webinar material (2026): workload/runtime identity binding, task-scoped authorization, auditability beyond action logs, delegation accountability, and deterministic authorization.
- ISO 10218-1:2025 and ISO 10218-2:2025: industrial robot and robot-cell safety requirements. Full standards, applicable law, machine-specific risk assessment, and qualified review are required before making compliance claims.
- MITRE ATT&CK Evaluations 2026: adversary-emulation-based, evidence-oriented evaluation and iterative defense validation. Emulation results remain bounded to the evaluated environment and behaviors.
- CISA incident-response guidance: validate security controls against mapped threat behaviors and preserve the difference between test evidence and actual operational effectiveness.

## 9. Governance and release gates

- This program does not create an authorization service for itself.
- No agent may assign itself a reviewer, consequence owner, clearance authority, or physical stop authority.
- No automated tool may merge, publish, deploy, connect to a live system, operate hardware, or accept residual risk.
- No external outreach is implied by a specialist handoff.
- No new challenge identifiers are created unless the human owner explicitly approves them and the existing register has been checked.
- Existing PRs, failures, branches, fixtures, and evidence remain intact.
- A passing CI run proves only the named checks on the named revision.
- Independent review must be independent in custody, control plane, and authority, not merely a second model or account.
- Any unresolved safety-critical unknown blocks a positive operational conclusion.

## 10. Open questions

1. Which existing contracts are actually consumed by tools, and which are documentation-only?
2. What are the current source-of-truth files and identifiers for every candidate?
3. Which tests are synthetic, static, integration, field, or independently reproduced?
4. Who owns each real consequence path, and who can issue an effective NO?
5. Which external stop paths are physically independent of the acting runtime?
6. Can revocation be demonstrated at the time of effect across all relevant surfaces?
7. What is the true denominator of permission surfaces and execution descendants?
8. Which model-assisted tasks can be replaced by deterministic tools?
9. What robotics work can be safely completed offline before qualified site review?
10. What evidence would falsify each proposed tool's claimed boundary?

## 11. Initial disposition

**YELLOW — SPECIFICATION ONLY.** This program is a roadmap and requirements artifact. No candidate is thereby implemented, tested, independently reviewed, field-connected, safe, compliant, or authorized.

Next action: audit existing source files and contracts against the seven first-build candidates, then select one smallest deterministic instrument for an isolated implementation branch. Preserve the unselected work as backlog, not implied commitments.

**CAN ⊬ MAY.**  
**Maximum machine initiative. Minimum machine authority.**
