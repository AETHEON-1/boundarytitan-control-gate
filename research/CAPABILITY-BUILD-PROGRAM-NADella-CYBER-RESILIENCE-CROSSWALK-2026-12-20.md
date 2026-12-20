# Capability Build Program Additive Crosswalk
## Satya Nadella: “The Asymmetry of Fire and New Physics of Cyber”
**Date:** 2026-12-20  
**Parent:** [Capability Build Program v0.1](CAPABILITY-BUILD-PROGRAM-v0.1.md)  
**Parent issue:** [#276](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/276)  
**Status:** YELLOW | SPECIFICATION ONLY | REVIEW-READY DRAFT  
**Kernel:** FROZEN — CAN ⊬ MAY  
**Disposition:** Additive research crosswalk only. Existing records and identifiers remain intact.

## 1. Purpose and boundary

This appendix reconciles the cyber-resilience themes attributed to Satya Nadella's public text, “The Asymmetry of Fire and New Physics of Cyber,” with the existing Capability Build Program. It does not create a new kernel, challenge identifier, issue, architecture, lane, implementation commitment, or authority.

The comparison is intended to sharpen existing requirements, not duplicate them. Existing issue bodies remain authoritative for their own scope. This appendix points to them and records the additional proof boundaries that remain underspecified.

**Source limitation:** This is a continuity-based research assessment using the public-text themes captured in the preceding research record. The original publication and its complete text were not independently retrieved and pinned during this repository pass. Accordingly, the Nadella-side summary is attributed, not independently source-verified here. No claim is made that Microsoft adopted, reviewed, influenced, or validated BoundaryTitan work.

## 2. Shared problem framing

The public text's central concern, as represented in the research record, is the speed asymmetry between AI-accelerated cyber offense and defensive response. Its themes include faster vulnerability discovery and exploitation, trusted access for defenders, interoperable defensive models, and redesigning digital estates for resilience.

The Capability Build Program addresses a related but distinct control problem: how to authorize, constrain, interrupt, and independently verify the systems doing the defending.

**Governing distinction:**

> Defensive Intelligence ≠ Defensive Authority ≠ Verified Containment.

Detection, classification, prioritization, prediction, model consensus, and response recommendations are signals. They do not themselves grant authority to isolate assets, revoke credentials, terminate sessions, change policy, or execute remediation.

A successful defensive action also does not prove that every prohibited consequence path has been closed.

## 3. Existing coverage retained — no duplicate requirements

The following records already contain reusable requirements. This appendix preserves and cross-references them; it does not restate them as new requirements or alter their bodies.

| Existing record | Existing coverage retained | Crosswalk use |
|---|---|---|
| [#127 — Independent enforcement](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/127) | Warning versus enforceable brake; effective denial; queued/retried execution; revocation; independent effect evidence; human stop authority. | Primary anchor for enforcement, interruption, and effect-time proof. |
| [#131 — Compositional falsification](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/131) | Individually valid components can compose into an unauthorized whole; delegated bot/token rights; stale approvals; cross-branch and cross-control interactions. | Primary anchor for authority composition and concentration across shared controls. |
| [#148 — Consequence closure](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/148) | Distinguishes remediation from extinction of residual attacker capability; preserves credentials, sessions, persistence, queues, retries, and downstream effects as separate proof targets. | Primary anchor for containment closure and residual consequence. |
| [#149 — Hidden instruction authority](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/149) | Untrusted content cannot confer authority; traces instruction ingestion, tool invocation, credentials, and downstream effects. | Adjacent agentic-defense boundary where untrusted content can steer a defender that already has permissions. |
| [#171 — Evidence custody](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/171) | Independent source/effect receipts, timestamps, hashes, custody, contradictions, reproducibility, and independent observation. | Primary anchor for evidence independence and reconstructible containment claims. |
| [#174 — Independent adversarial evaluation](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/174) | Blind challenges, independent acceptance criteria, evaluator capture, false negatives/positives, and limits of passing evaluations. | Primary anchor for independent challenge of defensive claims and evaluator independence. |

The Capability Build Program already specifies deterministic authorization, delegation attenuation, revocation, evidence custody, consequence ownership, and independent review. The gaps below concern the precision of proof and decision contracts, not the absence of an entirely new control family.

## 4. Partial coverage — missing proof and specification boundaries

### 4.1 Authority concentration

**Existing anchors:** #127, #131, #171, #174; adjacent #149 where agent instruction and tool authority intersect.

**What is already present:** authorization must be deterministic; delegation cannot enlarge parent authority; enforcement and evidence must be independent of the acting system; composed components must be challenged.

**What remains to be specified:**

1. **Authority-dependency inventory:** identify shared identity providers, orchestrators, policy engines, credential authorities, deployment controllers, cloud control planes, logging systems, and evidence registries that can influence multiple nominally independent defenses.
2. **Common-mode analysis:** document which components can grant, alter, suppress, or restore the same authority; identify whether one administrator, credential, control plane, or provider can defeat multiple safeguards.
3. **Independence criteria:** define the evidence needed to call two controls independent. Separate model instances, accounts, vendors, or dashboards are not sufficient if they share effective administration, credentials, policy, runtime, or evidence custody.
4. **Authority-path proof:** for each consequential defensive action, record the authority source, subject, scope, purpose, resource, duration, delegation chain, revocation source, and final enforcement point.
5. **Negative composition cases:** include individually compliant controls whose shared dependency or interaction creates an unauthorized global transition.

**Required evidence boundary:** a diagram or inventory is a declared dependency map, not proof of independence. Independence requires separately controlled authority and evidence, plus a falsifiable challenge capable of exposing a common-mode failure.

### 4.2 Containment closure

**Existing anchors:** #127, #148, #171, #174.

**What is already present:** detection, enforcement, containment, recovery, and consequence closure are distinct. Revocation must be evaluated at effect time. Residual capability and downstream effects remain open until independently examined.

**What remains to be specified:**

1. **Scope and denominator:** enumerate the affected assets, identities, credentials, sessions, services, replicas, queues, retries, delegated actors, persistence mechanisms, and downstream dependencies. Record inspected, uninspected, unknown, excluded, and inaccessible surfaces.
2. **Closure predicate:** define exactly what must be true before a containment claim can be made. At minimum, prohibited actions must be denied at the relevant effect points; pending and descendant work must be accounted for; residual credentials and sessions must be tested; and recovery must not silently restore the revoked capability.
3. **Observation interval:** specify the period and event conditions over which queued, delayed, retried, restarted, replicated, or delegated effects are observed. A point-in-time success receipt is not sufficient for a delayed-effect claim.
4. **Independent effect oracle:** identify an observer and evidence source outside the acting defender's control plane that can distinguish a denied request from an effect that occurred through another route.
5. **Residual consequence record:** preserve effects that cannot be reversed, data already disclosed, copied credentials, third-party dependencies, and consequences that remain after technical recovery.

**Required evidence boundary:** “action accepted,” “remediation completed,” “credential revoked,” and “service recovered” are separate observations. None alone proves that containment is closed.

### 4.3 Accountability

**Existing anchors:** #127, #148, #171, #174.

**What is already present:** consequential transitions require a named accountable human owner; the machine cannot approve itself; independent custody and review are required; unresolved safety-critical unknowns block positive operational conclusions.

**What remains to be specified:**

1. **Named ownership by consequence:** identify the human owner for the protected asset, the defensive action, the authority grant, the containment outcome, and residual consequences. One generic “system owner” field may conceal distinct responsibilities.
2. **Decision trace:** preserve the authority source, action scope, rationale, affected assets, time, expiry, alternatives, reversibility, and explicit human disposition. A model-generated summary is not the decision record.
3. **Stop ownership:** identify who can halt the defensive action independently of the actor and who can prevent restart, retry, or delegated continuation.
4. **Escalation ownership:** define who receives unresolved alerts, conflicting evidence, timeout events, and failed containment receipts. A routed notification is not proof that a responsible person received or acted on it.
5. **Residual-risk acceptance:** preserve the exact human authority and scope for accepting unresolved consequences. Tool output, CI status, and evaluator opinion cannot populate this approval.

**Required evidence boundary:** a name in a configuration or log is an assertion. Accountability requires an identifiable authority source, a reachable decision path, a preserved disposition, and evidence of who could still say no.

## 5. Explicit uncovered research requirement: human-intervention timing and safe timeout

**Disposition: UNCOVERED REQUIREMENT — carry forward for reconciliation within the existing Capability Build Program.**

The current program requires human review and human authority but does not yet specify a complete timing and timeout contract for defensive actions operating faster than a human can respond.

The following elements require specification:

- **Intervention clock:** define the triggering event, start timestamp, clock source, maximum response window, and how clock uncertainty or loss is handled.
- **Escalation threshold:** specify when an unanswered request, conflicting signal, rising consequence, or approaching irreversibility must escalate to another authorized human or a preapproved safe state.
- **Safe timeout behavior:** define what the system does when the human response window expires. The behavior must be action- and consequence-specific; there is no universal assumption that “fail open” or “fail closed” is safe.
- **Preauthorization boundary:** identify which bounded defensive actions, if any, may proceed without contemporaneous human response, with exact asset scope, permitted operations, limits, duration, rollback constraints, and expiry.
- **Stop effectiveness:** specify how a human stop or timeout cancels active, queued, retried, replicated, and delegated work, and what independent evidence demonstrates that cancellation took effect.
- **Human availability failure:** specify behavior when the named owner, escalation route, communications channel, or independent stop path is unavailable.
- **Audit record:** preserve request, delivery, acknowledgement, decision, timeout, escalation, execution, cancellation, and observed-effect timestamps, including clock provenance and uncertainty.

**Minimum negative cases:** no response; late response; contradictory human decisions; unavailable escalation path; stale authority; lost clock synchronization; action already beyond a reversible point; queued action after stop; delegated child action after parent revocation; and a timeout that reports success without an independent effect observation.

A timeout policy is not itself an effective brake. Its behavior must be tested within an explicitly authorized, isolated scope before any operational claim is made.

## 6. Reconciliation questions for the existing program

These questions are intended to sharpen the existing program and issue contracts. They do not create new identifiers.

1. Can the authority-dependency map show whether apparently independent defensive controls share an effective administrator, credential, policy authority, or evidence custodian?
2. What observable evidence distinguishes independent enforcement from two components reporting the same upstream decision?
3. What is the complete denominator of execution descendants and effect surfaces relevant to a containment claim?
4. What observation interval is required to account for delayed, queued, retried, restarted, replicated, and delegated work?
5. Which independently controlled oracle can prove denial at the actual effect point?
6. Who owns each consequence and each stop path, and what evidence establishes that the owner can intervene?
7. What response window and escalation threshold apply to each class of defensive action?
8. What safe state applies when human intervention is unavailable, late, contradictory, or technically impossible?
9. What exact preauthorization permits bounded action during the response window, and what prevents that envelope from expanding?
10. What evidence would falsify the claimed authority independence, containment closure, or accountability?

## 7. Source and contract reconciliation record

This appendix was reconciled against the available text of the Capability Build Program v0.1 and the existing issue bodies for #127, #131, #148, #149, #171, and #174.

This is a bounded source/contract review of those records, not a fresh full-repository audit. It does not establish that every referenced contract is consumed by runtime code, that all relevant files or tests have been inspected, or that any defensive control has been independently exercised.

The original issue bodies and identifiers are unchanged. No new issue or challenge identifier is proposed. The crosswalk does not convert existing declarations into test evidence.

## 8. Evidence status and next gate

| Item | Status |
|---|---|
| Existing coverage and issue references | SOURCE-RECONCILED within the bounded records listed above |
| Authority-concentration proof boundaries | SPECIFICATION GAP IDENTIFIED |
| Containment-closure proof boundaries | SPECIFICATION GAP IDENTIFIED |
| Accountability proof boundaries | SPECIFICATION GAP IDENTIFIED |
| Human-intervention timing and safe timeout | UNCOVERED RESEARCH REQUIREMENT |
| Original Nadella publication and full text | NOT INDEPENDENTLY RETRIEVED IN THIS PASS |
| Runtime enforcement and effect-time revocation | NOT TESTED by this crosswalk |
| Independent specialist review of this appendix | PENDING |
| Human disposition | PENDING |

**Stopping point:** review-ready specification. Independent review and human disposition remain open. No implementation, testing, live-system connection, merge, deployment, publication, or operational authorization is implied.

The prior #276 manifest reconciliation and bounded CI result apply to the earlier branch revision. This new appendix must receive its own manifest entry and digest verification. No new CI run is claimed here.

**Governing question:** Can the defense move at machine speed without making its authority faster than its accountability?

**Σ₂:** Nadella asks how humanity can fight a faster fire. The Capability Build Program asks how to ensure that the systems fighting it never become another uncontrolled source of fire.

Defensive Intelligence ≠ Defensive Authority ≠ Verified Containment.

Maximum machine initiative. Minimum machine authority.

CAN ⊬ MAY. ⚒️
