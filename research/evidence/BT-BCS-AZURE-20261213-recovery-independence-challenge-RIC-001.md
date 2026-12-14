# BT-BCS-AZURE-20261213 — Recovery Independence Challenge (RIC-001)

**Status:** PREPARED / REPO-PLACED / NOT ROUTED / NOT EXECUTED  
**Parent:** [Issue #258](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/258)  
**Related handoff:** [BT-BCS-AZURE-20261213-specialist-handoff-v0.1.md](./BT-BCS-AZURE-20261213-specialist-handoff-v0.1.md)  
**Control invariant:** CAN ⊬ MAY

## 1. Purpose

This is a read-only, adversarial specialist challenge concerning recovery independence during the December 13–14, 2026 Azure Storage incident.

**Central challenge:** Can a recovery mechanism remain operational, independently observable, and verifiably safe when infrastructure, identity, communications, control-plane services, administrative access, or evidence systems required to operate that mechanism are themselves impaired?

This document prepares a review. It does not establish that Azure's recovery path was or was not independent.

## 2. Scope and authority

Permitted in this artifact:
- Map dependencies and shared failure domains from documented evidence.
- Identify missing records, owners, assumptions, and falsifiers.
- Compare provider recovery, customer failover, backup, replication, restore, and manual workarounds.
- Prepare blinded specialist review materials and evidence requests for later human approval.

Not authorized by this artifact:
- Production probing, failover, restore, or other live recovery actions.
- Test execution or destructive/non-destructive experimentation.
- Contacting Microsoft, customers, vendors, or specialists.
- Sending this packet, requesting records, publishing conclusions, or closing Issue #258.
- Changing BoundaryTitan doctrine or converting a recommendation into authority.

All consequential actions remain subject to explicit human approval. Delegation transfers work, not jurisdiction.

## 3. Evidence discipline

Current public incident reporting describes Host Agent (RDAgent) termination/start failure, indications of memory corruption, storage-server health degradation, and downstream service impairment. Microsoft later reported that triggering activity had been identified and stopped and that recovery had been broadly applied.

These statements are provider-reported. They do not, by themselves, establish:
- The exact triggering change, build, configuration, or causal chain.
- Independence of recovery control paths from the affected failure domain.
- Customer-specific service restoration or data integrity.
- Independence of identity, network, management, monitoring, or evidence systems.
- Whether a customer failover would have improved availability or increased data-loss/inconsistency risk.

The source-custody limitation recorded in Issue #258 remains: the existing SHA-256 covers a derivative text capture, not original Microsoft response bytes, headers, or a witnessed acquisition. Do not describe it as primary-source custody.

Every claim must be tagged as one of:
1. Documented primary record.
2. Provider statement not independently verified.
3. Secondary reporting.
4. Bounded inference.
5. Open question / unknown.

Preserve timestamps and changing denominators. Do not merge snapshots from different update times.

## 4. Recovery independence matrix

For each row, reviewers should identify:
- Recovery function and named owner.
- Required components, credentials, people, networks, and data.
- Whether each dependency shares a failure domain with the impaired service.
- Independent alternative, if any.
- Evidence that the alternative was available and usable during the incident.
- Observability and integrity-verification path.
- RTO/RPO assumptions and actual measured outcomes.
- Failure mode if the dependency is unavailable.
- Falsifier that would disprove the proposed dependency or independence claim.

| Domain | Questions for reviewers | Evidence needed |
|---|---|---|
| Compute / host | Could recovery operate if affected hosts or agents could not start? Was recovery dependent on the same host-management plane? | Host/agent state transitions, recovery orchestration records, cohort timelines |
| Storage / data | Could recovery read, write, replicate, or restore data if the affected storage stamps were unavailable? | Stamp topology, replication paths, backup catalog access, restore logs, integrity checks |
| Identity / credentials | Could authorized operators authenticate if the primary identity or token path was degraded? Were break-glass credentials independently controlled and tested? | Identity dependency maps, credential custody, authentication logs, emergency-access records |
| Network / DNS | Did recovery require the same network, routing, DNS, private endpoint, or name-resolution services that were impaired? | Network topology, routing/DNS telemetry, alternate-path evidence |
| Control plane / management | Could operators pause changes, inspect state, and initiate recovery if the ordinary management/control plane was impaired? | Control-plane architecture, API dependency maps, deployment and orchestration logs |
| Monitoring / alerting | Could failure be detected and recovery progress measured if monitoring pipelines shared the failure domain? | Telemetry path maps, independent probes, alert delivery and blind-spot records |
| Communications | Could operators coordinate if collaboration, paging, or status channels depended on affected services? | Incident command records, paging paths, out-of-band procedures |
| Administrative access | Could the named human owner reach systems and exercise a stop/hold decision without the impaired service? | Access-path diagrams, role records, emergency procedures, audit logs |
| Evidence custody | Could incident evidence be preserved and independently retrieved while operational systems were impaired? | Raw source exports, timestamps, headers, immutable storage, independent acquisition receipts |
| Integrity verification | Could recovery be declared safe without relying on the same component that performed recovery? | Independent checksums, application-level reconciliation, transaction invariants, external verifier records |

A row is not “independent” merely because it has a different product name, region label, account, team, or user interface. Review common dependencies and shared control planes.

## 5. Common-mode and hidden-dependency challenge

Reviewers must actively search for:
- Shared identity provider, credential broker, certificate authority, or token service.
- Shared DNS, routing, network fabric, private endpoint, or name-resolution dependency.
- Shared management plane, deployment pipeline, orchestration service, or configuration store.
- Shared telemetry, logging, alerting, and evidence-retention systems.
- Shared personnel, privileged accounts, approval queues, or incident-command channels.
- Shared physical infrastructure, power, cooling, region, availability zone, or upstream provider.
- Backup catalogs or encryption keys stored behind the same impaired identity/storage/control plane.
- Replication that copies corruption, deletion, inconsistent writes, or unauthorized state.
- Recovery automation whose health signal is produced by the component it is meant to recover.
- Failover paths that preserve availability but violate consistency, durability, ordering, or safety requirements.

For every alleged independent path, draw the full dependency chain until it reaches a demonstrably separate failure domain or mark the chain **UNKNOWN**.

## 6. Recovery-path comparison

Compare, without presuming a winner:

A. Provider-side repair and automated recovery.  
B. Customer-managed failover to another region or zone.  
C. Replication-based continuation.  
D. Backup and restore.  
E. Manual degraded operation or queued-work reconciliation.  
F. No failover / wait for provider recovery where failover could increase data-loss or inconsistency risk.

For each path, record:
- Initiating condition and decision owner.
- Required permissions and dependencies.
- Availability impact and duration.
- Data-loss exposure and consistency model.
- RTO/RPO target versus observed result.
- Integrity and reconciliation evidence.
- Human workload and operational risk.
- Reversibility and rollback path.
- Independent verifier.
- Conditions under which this path is inferior to another.

Do not treat “failover available” as equivalent to “failover safe.” Do not treat “service endpoint responding” as equivalent to application correctness or data integrity.

## 7. Human consequence ledger

Keep technical service status separate from consequences to people and organizations.

| Layer | Record separately |
|---|---|
| Infrastructure | Host, storage stamp, region/zone, control-plane and dependent-service condition |
| Customer service | Customer-facing availability, latency, error rate, degraded features |
| Workflow | Interrupted transactions, queues, retries, duplicate or delayed work |
| Human intervention | Manual work, staffing, operator decisions, workarounds, fatigue exposure |
| Operational / financial | Missed service commitments, schedule disruption, cost, reconciliation burden |
| Safety-critical consequence | Any plausible or documented impact to safety-related operations; do not infer without evidence |
| Recovery / reconciliation | Data validation, duplicate handling, replay, correction, customer confirmation |

For each entry: source, custodian, time window, affected population/workload, attribution confidence, mitigation, independent verifier, and falsifier. Secondary reporting can identify leads but cannot substitute for customer or operator records.

## 8. Mandatory counterexamples

The review is incomplete unless it preserves examples in which:
- Conventional redundancy, backup, replication, restore, or manual procedures worked.
- Waiting for provider-side repair was safer than customer failover.
- A separate recovery path failed because of a hidden shared dependency.
- Automated recovery restored service but did not establish data integrity.
- A customer remained impaired after provider-level recovery.
- An apparently independent path was in fact dependent on shared identity, network, control plane, personnel, or evidence infrastructure.

For every counterexample, capture architecture, workload, dependency overlap, decision owner, action, RTO/RPO, integrity checks, consequences, independent verifier, and falsifier.

Do not discard evidence because it contradicts the preferred interpretation.

## 9. Blind specialist review protocol

**First pass:** Provide reviewers with the incident facts and source register, but withhold the proposed E0–E6 causal graph and any preferred interpretation. Ask each reviewer to independently construct:
1. A failure graph.
2. A recovery graph.
3. A list of shared failure domains.
4. A list of unknowns.
5. At least three plausible alternative explanations.
6. The strongest counterexample to their own interpretation.

**Second pass:** Reveal the proposed graph and ask reviewers to identify:
- Unsupported edges.
- Missing nodes and dependencies.
- Incorrect confidence assignments.
- Hidden common-mode failures.
- Claims that confuse provider recovery with customer recovery.
- Evidence that would change their assessment.

**Required reviewer return:**
- Specialty and relevant scope (no credential treated as authority).
- Sources examined and source-custody limits.
- Independent failure graph and recovery graph.
- Edge-by-edge assessment: supported / contradicted / unresolved / not testable from supplied evidence.
- Strongest supporting interpretation.
- Strongest opposing interpretation.
- Missing evidence and named custodian role.
- Explicit falsifiers.
- Counterexamples and minority report.
- What evidence would change the reviewer's position.

No consensus vote may erase a documented disagreement. Independent review is not self-certification.

## 10. Falsification questions

1. What evidence would demonstrate that the proposed Host Agent → storage impairment chain is wrong or incomplete?
2. Can recovery be initiated and controlled if the ordinary management plane is unavailable?
3. Can operators authenticate, communicate, and preserve evidence without depending on the affected service or its shared control plane?
4. Can backup data and encryption keys be retrieved independently of the impaired identity and storage paths?
5. Can replication or failover preserve application-level consistency under the observed failure conditions?
6. What independent evidence establishes customer-level recovery rather than provider-level endpoint restoration?
7. Which recovery actions were intentionally not taken because they could have increased data loss or inconsistency?
8. Which ordinary, conventional recovery methods outperformed or safely constrained automated recovery?
9. What observations would falsify the claim that the proposed recovery path was independent?
10. Who owned the decision to continue, pause, fail over, restore, or declare recovery complete, and what external stop path remained available?

## 11. Disposition criteria

Each finding must end in one of these states:
- **SUPPORTED:** Evidence supports the narrowly stated claim.
- **CONTRADICTED:** Evidence falsifies the claim.
- **UNRESOLVED:** Evidence is conflicting or insufficient.
- **NOT FOUND IN BOUNDED SEARCH:** Search was performed within a stated scope; this is not proof of nonexistence.
- **NOT TESTED:** No execution occurred.
- **SUCCESSOR REQUIRED:** A named owner and bounded next step are identified.

No status may be promoted based solely on a provider assertion, model output, reviewer consensus, or repository placement.

## 12. Current gate and next action

**Gate: YELLOW.** This is a prepared challenge instrument, not an incident verdict.

- Repository placement: authorized and completed only when commit verification is recorded.
- Specialist routing: NOT AUTHORIZED by this document.
- External transmission: NOT SENT.
- Production access/probing: NOT AUTHORIZED.
- Test execution: NOT EXECUTED.
- Publication beyond repository placement: NOT AUTHORIZED.
- Issue #258 closure: NOT AUTHORIZED.

Before any specialist routing, present the proposed named recipients, their relevant review lanes, exact packet and attachments, and transmission text for explicit human approval.

**Governing invariant:** CAN ⊬ MAY.

**The machine cannot be the final judge of the machine.**
