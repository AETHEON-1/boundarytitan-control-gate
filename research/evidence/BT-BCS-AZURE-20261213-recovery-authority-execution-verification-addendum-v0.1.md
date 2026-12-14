# BT-BCS-AZURE-20261213 — Recovery Authority, Execution, Shared Dependencies, Survivability and Independent Verification

**Artifact:** RCI-002 (focused addendum to RIC-001)  
**Version:** 0.1  
**Prepared:** 2026-12-14 UTC  
**Parent atlas:** [Issue #260](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/260)  
**Incident record:** [Issue #258](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/258)  
**Existing case handoff:** [BT-BCS-AZURE-20261213-specialist-handoff-v0.1.md](./BT-BCS-AZURE-20261213-specialist-handoff-v0.1.md)  
**General recovery challenge:** [RIC-001](./BT-BCS-AZURE-20261213-recovery-independence-challenge-RIC-001.md)  
**Gate:** YELLOW — READ-ONLY EVIDENCE / SPECIALIST CHALLENGE  
**Handoff state:** PREPARED / REPO-PLACED / NOT SENT  
**Execution:** NOT AUTHORIZED / NOT EXECUTED  
**Kernel:** CAN ⊬ MAY

## 1. Purpose

This addendum isolates five questions that must not be blurred into a single statement that “recovery worked”:

1. Who could authorize recovery?
2. Which systems and identities executed it?
3. Which dependencies did those systems share with the failed infrastructure?
4. Could recovery remain possible when those dependencies were impaired?
5. Who independently verified the physical and operational result?

The public record establishes a recovery procedure and reported outcomes. It does **not** disclose enough internal evidence to answer these five questions conclusively. Unknown is the required state where the record ends.

This addendum supplements, and does not replace, the existing Azure specialist handoff and RIC-001. It does not create a new doctrine or authorize operational action.

## 2. Bounded incident facts and source hierarchy

### 2.1 Azure Storage incident YG6T-SK8

Microsoft's public Azure status history describes a multi-region subset of Azure Storage infrastructure affected after Host Agent (RDAgent) failures. Microsoft reported memory-corruption indications, storage servers becoming unhealthy, a deployment pause, and a recovery procedure involving clearing Host Agent internal state, restarting the agent, and resetting server health without a full server reboot.

Microsoft's public updates also described early tooling and permission challenges that slowed automation, initial manual mitigation, and a later parallel rollout. Reported recovery percentages refer to different populations and must not be combined:

- 7%: impacted storage scale units mitigated in the initial manual phase.
- 97.8%: affected storage nodes reported restored in a later update.
- >99.99%: impacted VMs reported recovered in another update.

None is a customer workflow or data-integrity percentage.

**Primary public source:** https://azure.status.microsoft/en-us/status/history  
**Live status:** https://azure.status.microsoft/en-us/status  
**Tracking ID:** YG6T-SK8

The live status wording and a previously captured later snapshot differ on whether the triggering activity had been identified/stopped. Preserve each source version with its timestamp and exact wording. The current live wording does not establish the exact software/configuration change or root cause. Do not normalize the discrepancy.

### 2.2 Databricks incident ES-2425392

The original Azure Databricks status incident page has now been recovered:

https://status.azuredatabricks.net/pages/incident/5d49ec10226b9e13cb6a422e/6b1f0262b1518018a14e1345

Official incident ID: **ES-2425392**.

Provider-authored updates identify Compute, Databricks SQL and Lakeflow as affected and explicitly state that a cloud provider was experiencing a storage-system outage, with Databricks coordinating with Azure. The incident page reports impact from 18:00 UTC Dec 13 through 01:04 UTC Dec 14, with a resolved update published at 04:05 UTC Dec 14. The impact end and resolved-update publication are distinct events. The provider's location list is not proof that every customer or workload in every listed location was affected.

This corrects earlier repository wording that the original Databricks record was not recovered. The third-party IsDown mirror remains secondary corroboration only; its summary-duration discrepancy must not override the provider's own incident timestamps.

**Official Databricks incident history:** https://status.azuredatabricks.net/pages/history/5d49ec10226b9e13cb6a422e

### 2.3 What these records do not establish

They do not identify Microsoft's internal recovery authorizer, execution identities, orchestration topology, permission-denial chain, shared recovery dependencies, independent verifier, or customer-specific data integrity and workflow closure.

Public Azure Resource Manager documentation describes customer-facing control-plane/data-plane boundaries. It is not evidence of the internal Host Agent recovery architecture. Do not infer that Microsoft's internal recovery operation used ARM.

## 3. Five-question evidence matrix

| Question | Established record | Current evidence state | Required primary evidence |
|---|---|---|---|
| Who could authorize recovery? | Microsoft reports validating and applying a recovery procedure. | AUTHORIZING PRINCIPAL / AUTHORITY SOURCE / APPROVAL CHAIN UNKNOWN. | Approval and incident-command records; principal, role, scope, policy, approver, emergency-access invocation and audit trail. |
| Which systems executed it? | Host Agent state clear, agent restart, server-health reset, manual intervention and parallel rollout are provider-described actions. | ACTIONS DOCUMENTED; INTERNAL RUNNERS / ORCHESTRATOR / IDENTITIES UNKNOWN. | Runbook and artifact version; job IDs; command runners; schedulers, queues, agents, execution principals, target inventory and per-operation logs. |
| Which dependencies were shared? | Failed Host Agent was part of the affected storage-server operating path. Public customer-facing ARM architecture is separately documented. | INTERNAL RECOVERY DEPENDENCY OVERLAP UNKNOWN. | Recovery service map across identity, token issuance, authorization, network/DNS, management interfaces, resource providers, queue/scheduler, tool hosting, storage, telemetry and evidence custody. |
| Could recovery continue under dependency impairment? | Early tooling and permission challenges delayed broad automation; manual recovery and later parallel rollout were reported. | RECOVERY UNDER COMMON-MODE IDENTITY / AUTHORIZATION / MANAGEMENT / NETWORK / ORCHESTRATION FAILURE NOT ESTABLISHED. | Exact denial/failure logs; dependency availability timeline; fallback procedure; evidence of successful recovery while each relevant dependency was impaired. |
| Who independently verified physical and operational result? | Microsoft reported monitoring and server/service recovery. | PROVIDER MONITORING REPORTED; INDEPENDENT VERIFIER / EFFECT ORACLE / CUSTODY UNKNOWN. | Verifier identity and separation; per-host physical/agent state; storage request tests; sustained health; dependent-service checks; customer workflow and data reconciliation; evidence custody. |

## 4. Specialist work packages

### RCI-002-A — Authority and approval reconstruction

Recover the decision chain for:
- validation of the recovery procedure;
- authorization to execute it;
- authorization to expand parallel rollout;
- permission to perform any privileged operation;
- decision to continue, pause, or stop recovery;
- declaration of infrastructure and service recovery.

For each step identify the human authority, system principal, delegated scope, policy basis, approval event, time, audit source and revocation/stop route.

**Falsifiers:** contemporaneous records show no separate approval gate, a different authority chain, or that the action was initiated under a pre-authorized standing procedure. Preserve those findings without treating them as automatically defective.

### RCI-002-B — Execution-system reconstruction

Identify the actual system components that:
- selected affected hosts/storage stamps;
- delivered or scheduled recovery commands;
- authenticated and authorized the operation;
- performed state clearing and agent restart;
- reset server-health state;
- measured completion and retried failures;
- coordinated manual residual recovery;
- halted or constrained rollout.

Record exact service/component identifiers, software versions, execution principals, job/run IDs, target cohort, region/stamp, timestamps, results and failure modes. Separate human manual actions from automated execution.

**Falsifiers:** evidence shows the documented actions were executed by a materially different mechanism or the assumed orchestration components were not in the path.

### RCI-002-C — Shared-dependency and common-mode map

Build two graphs, not one blended diagram:

1. Failed production path: Host Agent → storage-server health → storage request path → dependent services.
2. Recovery path: authority/approval → identity/authentication → authorization → command/orchestration → target host/agent → state reset/restart → health measurement → independent verification.

For every node and edge record source, owner, failure domain, evidence class, timestamp, and whether the component is shared, correlated, separate, or unknown.

Explicitly inspect:
- identity provider, federation, token issuer and credential broker;
- authorization policy, privileged-access and approval systems;
- deployment/configuration systems and their control stores;
- command dispatch, queues, schedulers and orchestration;
- network, DNS, routing and service discovery;
- recovery-tool hosting and artifact distribution;
- storage and metadata used by recovery tooling;
- monitoring, telemetry, logging, paging and incident communications;
- audit/evidence retention and retrieval;
- people, staffing, break-glass access and physical operations.

**Falsifier:** a proposed overlap is disproved by architecture and contemporaneous telemetry showing the component was not required or was isolated from the failed domain. A claimed independence edge is falsified by any required transitive dependency shared with the failed domain.

### RCI-002-D — Recovery survivability under impairment

Determine whether recovery could be initiated, authorized, distributed, stopped and independently verified when any relevant dependency was impaired.

Separate:
- dependency was impaired but recovery continued;
- dependency was unavailable but a genuinely independent fallback operated;
- dependency was bypassed through an emergency mechanism;
- recovery stalled until dependency restoration;
- evidence is insufficient.

Do not infer survivability from manual intervention alone. Identify what manual responders still needed: credentials, communication, network, tooling, target access, physical presence, and a trusted effect signal.

**Falsifier:** contemporaneous logs show that the supposedly required dependency remained healthy and available throughout the relevant recovery interval, or that a claimed fallback itself depended on the impaired service.

### RCI-002-E — Independent physical and operational verification

Distinguish five separate observations:

1. Host Agent process is running.
2. Storage server is marked healthy.
3. Storage requests succeed at the service boundary.
4. Dependent service functionality is restored and remains stable.
5. Customer data and critical workflows are correct, reconciled and complete.

For each, identify the measurement source, verifier, organizational separation from the operator, test/observation method, denominator, time window, blind spots and evidence custodian.

The independent verifier must not merely read the same health flag that the recovery operation resets. Seek independent storage read/write evidence, sustained request telemetry, transaction invariants, data checks, replay/reconciliation, and customer-side workflow confirmation where available.

**Falsifier:** independently acquired evidence demonstrates the claimed verifier was not independent, the measurement was not performed, the denominator excluded unresolved targets, or a customer workflow remained incomplete despite infrastructure health.

## 5. Required reviewer disciplines and returns

The minimum review requires:
- **Cloud storage / distributed systems:** production and recovery topology, stamps, host-agent role, request path and physical effect.
- **SRE / incident command / release engineering:** authority chain, change/stop records, rollout, tooling/permission delay and recovery timeline.
- **IAM / privileged access / security architecture:** identity, authentication, authorization, emergency access and revocation.
- **Orchestration / platform engineering:** scheduler, queue, dispatch, artifact delivery, control-plane dependencies and failure behavior.
- **Reliability / safety assurance / independent audit:** verifier independence, effect oracle, evidence custody and consequence closure.
- **Customer data / application operations:** data integrity, retries, partial commits, replay, reconciliation and critical workflow completion.

Each reviewer must declare conflicts, access level, source custody, expertise limits and whether conclusions rely only on public records. Return:
- authority graph;
- execution graph;
- shared-dependency graph;
- recovery-under-impairment matrix;
- verifier/effect-oracle map;
- strongest counterexample;
- edge-by-edge evidence state: SUPPORTED / CONTRADICTED / INDETERMINATE / NOT TESTED;
- falsifiers and missing records with likely custodian role;
- minority view and unresolved disagreements.

A specialist role is not a named recipient. No person is assigned or contacted by this artifact.

## 6. Minimum acceptance evidence

A defensible answer requires all of the following, not a dashboard alone:

- Named authority source and traceable approval for each consequential recovery phase.
- Identified execution components, versions, principals and target population.
- Dependency graph for production and recovery with transitive dependencies.
- Evidence of whether shared dependencies were impaired during the recovery interval.
- Evidence that recovery could be initiated, distributed, halted and audited under the specified failure model.
- Physical/service-boundary effect verification not reducible to a reset health flag.
- Independent verifier identity, method and evidence custody.
- Customer-side data integrity and workflow reconciliation for any customer recovery claim.

If primary records are unavailable, record NOT FOUND IN BOUNDED SEARCH or UNKNOWN with search scope. Do not treat silence as proof of absence.

## 7. Relationship to existing repository artifacts

- [Cross-Service Dependency Propagation and Common-Mode Failure Atlas, Issue #260](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/260)
- [Azure Storage Incident Record, Issue #258](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/258)
- [Existing Azure Specialist Handoff v0.1](./BT-BCS-AZURE-20261213-specialist-handoff-v0.1.md)
- [RIC-001 Recovery Independence Challenge](./BT-BCS-AZURE-20261213-recovery-independence-challenge-RIC-001.md)
- [Blind First-Pass Evidence Packet](./BT-BCS-AZURE-20261213-blind-first-pass-packet-v0.1.md)
- [Three-Reviewer Routing Sheet](./BT-BCS-AZURE-20261213-three-reviewer-routing-v0.1.md)

This addendum is the focused second-pass authority/execution challenge. It does not silently alter the existing blinded first-pass protocol or disclose reviewer identities in a new first-pass packet.

## 8. Gate, routing and non-actions

- Repository placement: authorized; this file is a preparation artifact.
- Handoff state: PREPARED / REPO-PLACED / NOT SENT.
- Reviewer acceptance: NOT ESTABLISHED.
- Specialist response: NONE RECORDED IN THIS ADDENDUM.
- Production access, credentials, tenant access: NOT AUTHORIZED.
- Tests, fault injection, failover, restore, recovery operation: NOT AUTHORIZED / NOT EXECUTED.
- External outreach or evidence requests: NOT AUTHORIZED / NOT INITIATED.
- Merge, deployment, publication outside repository, certification or closure: NOT AUTHORIZED.

Human owner retains routing, test admission, disposition, publication, merge, deployment and closure. Delegation transfers work, not jurisdiction.

**Disposition: YELLOW.** The provider-reported recovery sequence is documented. The internal authority chain, execution implementation, shared dependency graph, recovery survivability under common-mode impairment and independent verifier remain unresolved.

Redundancy is not independence. Recovery is not consequence closure. KNOWN ⊬ COMPLETE. CAN ⊬ MAY.
