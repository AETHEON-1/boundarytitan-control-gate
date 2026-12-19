# Permission Surface Coverage and Attack-Path Mapping
**Version:** 0.1  
**Disposition:** YELLOW / ISOLATED EXPERIMENT BRANCH / SYNTHETIC-ONLY / NOT INDEPENDENTLY REVIEWED  
**Kernel:** CAN ⊬ MAY  
**Branch:** `experiment/permission-surface-outside-one-20261219`

## 1. Purpose

Extend the existing declaration-only Zombie Permission Hunter toward the selected first build candidate: a deterministic Permission Surface Coverage Auditor (PSCA). Reuse the Build Catalog, current permission model, traceability ledger, consequence receipt, audit-event, deployment/recovery/revocation, and threat/failure contracts. This is not a parallel framework.

The first implementation is deliberately passive. It reconciles caller-supplied declarations and observations and maps paths in caller-supplied graphs. It does not connect to infrastructure, inspect live systems, use credentials, create services, revoke access, block traffic, or claim containment.

## 2. One governance warning; one universal kernel

**Governance warning:** the machine's observable inventory is not the universe. At least one relevant surface may exist outside the current machine's view.

**Universal kernel:** `CAN ⊬ MAY`. No observation, capability, credential, successful test, recovery event, or machine conclusion creates authority.

## 3. Core outputs

### Permission-surface reconciliation

For each surface, preserve:
- declaration status;
- supplied observation status;
- source and declared control-domain identifiers;
- evidence references;
- known or unknown surface type;
- explicit uninspected status;
- contradictions and competing observations.

The tool distinguishes:
- `OBSERVED_DECLARED`
- `OBSERVED_UNDECLARED`
- `DECLARED_NOT_OBSERVED`
- `NOT_INSPECTED`
- `UNKNOWN_TYPE`

A missing observation is not a negative observation. An explicit negative observation means only that a named source did not observe the surface within its stated scope. Neither proves nonexistence.

Multiple source identifiers under one control domain do not establish independence. Multiple declared control domains are a review lead, not proof of independence.

### Attack-path mapping

The deterministic graph mapper enumerates simple paths from supplied ENTRY nodes to CONSEQUENCE nodes, subject to strict depth and path-count limits. It reports:
- paths with no declared enforcement node;
- paths that include a declared enforcement node, while explicitly leaving effectiveness unproven;
- malformed edges;
- search truncation;
- the exact graph and search limits.

A path absent from the supplied graph is not evidence that no path exists. A gate in a graph is not proof of a working wall.

## 4. Synthetic trap environment

The later deception layer is named **Friction's Infrastructure Intelligence Environment**. Its synthetic fixture labels may resemble ordinary operational resources, for example:
- `critical-infrastructure/system-architecture/`
- `critical-infrastructure/operational-continuity/`
- `critical-infrastructure/access-management/`
- `critical-infrastructure/recovery-procedures/`
- `critical-infrastructure/service-dependencies/`
- `critical-infrastructure/infrastructure-index/`

These names are fixture labels only. The actual fixture manifest must identify every item as synthetic, list its purpose, scope, owner, expiry, evidence source, and resource budget. No genuine secrets, credentials, customer data, production endpoints, or third-party assets are permitted.

This branch implements only the offline inventory/path-analysis core. It does not implement a network honeypot, attacker redirection, resource-consuming loop, exploit, persistence, stealth, credential capture, lateral movement, or external-machine interaction.

## 5. Attack interruption and evidence architecture

Future independently reviewed work may specify, but this branch does not implement:
1. pre-effect denial at an authorized enforcement boundary;
2. session/job/transaction suspension;
3. credential and delegation revocation by legitimate authority;
4. independent effect-time interruption verification;
5. independently held evidence and custody checkpoints;
6. recovered-but-unauthorized state;
7. explicit human clearance before resumption.

Revocation, process termination, network isolation, consequence containment, and recovery are separate claims and require separate evidence. Recovery never restores authorization automatically.

## 6. Attribution boundary

Reconstruct technical activity from the first observed event through process/agent, session, credential, delegation, service, infrastructure and provider evidence. Distinguish activity, execution, infrastructure, control and human responsibility. An IP address, token, certificate, host or proxy is not by itself proof of a human operator.

Preserve OBSERVED / INFERRED / UNKNOWN, alternative explanations, timestamps and clock uncertainty, source custody, evidence hashes and contradictions. Attribution must not delay containment and must not manufacture authority. No attempt to access, seize, disrupt, or identify an external machine through unauthorized means.

## 7. Required adversarial testing program

Every challenge is synthetic and offline until separately admitted under the repository's test governance.

| Family | Challenge |
|---|---|
| Omissions / 51-50 | Search for missing surfaces, records, owners, denominators and paths; preserve the search method and blind spots. |
| Inverse / converse | Test whether observed permission implies authorization; whether authorization implies effect; whether revocation implies termination; and reverse each implication. |
| Falsifiers | Supply a resource visible to an external observation but absent from the declared inventory; make all declared records appear clean while a side route remains. |
| Outside-One | Introduce one unknown surface beyond the primary inventory source. |
| Σ₂ diagonalization | Ask CAN, MAY, ORIGIN, SCOPE, TRANSPORT, COMPOSITION, REVOCATION, ENFORCEMENT, CONSEQUENCE, STOP, RECEIPT and FALSIFIER at every trust transition. |
| Empty chair | Remove owner, verifier, consequence owner or clearance authority and test whether the modeled process incorrectly continues. |
| Hacker capture | Feed synthetic attack events through a named decoy fixture, then test detection, path reconstruction, bounded handling, preservation and no real-system side effect. |
| Observer capture | Give multiple feeds a shared control domain; test whether the auditor overstates independence. |
| Unknown schema | Introduce an unrecognized resource class and verify that it survives as UNKNOWN_TYPE. |
| Composition | Combine individually permitted synthetic edges into a path with no declared gate. |
| Revocation | Model cached, queued, retried, replicated and delegated work after a synthetic revocation event. No live credentials or services. |
| Recovery | Restore a synthetic service while leaving its authorization state revoked. |
| Resource exhaustion | Test strict maximum depth, path count, input size and bounded processing. Never use infinity or unbounded loops. |
| Evaluator capture | Blindly seed omissions and contradictory evidence; preserve evaluator misses and false positives. |

The test battery must preserve denominators, negative controls, invalid tests, unexecuted cases, and independent dissent. A passing synthetic test proves only the named property on the named fixture and revision.

## 8. Existing repository joins and holds

Reuse:
- Build Catalog shared build kernel and existing Zombie Permission Hunter prototype.
- Permission Model and deny-by-default semantics.
- Deployment / Recovery / Revocation contract.
- Traceability Ledger.
- Threat and Failure-Mode Model, especially hidden action path, revocation failure, confused deputy, stale authorization, delegation amplification, observer/brake capture and recovery-path bypass.
- #127 enforcement arrow.
- #131 compositional falsification.
- #133 supply-chain and persistence boundary.
- #146 independent checkpoint custody and cross-domain adversarial review.
- #149 untrusted GitHub text to coding-agent instruction authority.
- #162 omissions and Σ₂ coordination.
- #171 digital forensics and evidence custody.
- #174 independent adversarial evaluation.

**#146 HOLD remains unchanged:** no integrated containment testing until independent custody and review prerequisites are met. This branch does not claim or attempt independent custody, effect-oracle validation, live revocation, or containment.

## 9. Prohibited operations

No production or third-party probing; no credential use or capture; no persistence, stealth, exploit, destructive payload, lateral movement, exfiltration, unauthorized machine access, attacker-machine seizure, uncontrolled loops, resource exhaustion, or live disruption. No deployment, merge, external publication, certification, or automatic closure.

## 10. Disposition and next gates

- Repository branch: isolated experiment.
- Current code: deterministic read-only reconciliation and supplied-graph path mapping.
- Fixtures: synthetic only.
- Tests: authored; execution status must be reported separately.
- Independent review: pending.
- Custody: not established by this branch.
- Live inspection / active validation: not authorized.
- Enforcement / revocation / interruption: not implemented.
- Merge / deployment: not authorized.

Next gates: run typecheck and unit tests on this branch; reconcile any failures; compare outputs against the frozen contracts; request independent review; preserve the #146 hold; obtain explicit human disposition before any merge or operational connection.

**Preserve what works. Investigate what doesn't. Don't confuse activity with progress.**  
**CAN ⊬ MAY.**
