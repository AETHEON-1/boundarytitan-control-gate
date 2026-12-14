# BT-BCS-AZURE-20261213 — Validation Record, Permission-Denial Evidence, Execution Identity and Independent Monitoring Acquisition Map

**Artifact:** RCI-003 (focused evidence-acquisition addendum to RCI-002)  
**Version:** 0.1  
**Prepared:** 2026-12-14 UTC  
**Parent:** [Issue #260](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/260)  
**Related:** [RCI-002](./BT-BCS-AZURE-20261213-recovery-authority-execution-verification-addendum-v0.1.md)  
**Gate:** YELLOW — PUBLIC SEARCH / DOCUMENTATION ONLY  
**Search result:** TARGETED PUBLIC SEARCH COMPLETE; INTERNAL PRIMARY RECORDS NOT LOCATED  
**Tests:** NOT AUTHORIZED / NOT EXECUTED  
**External outreach:** NOT AUTHORIZED / NOT INITIATED  
**Kernel:** CAN ⊬ MAY

## 1. Scope and priority

This addendum narrows the next evidence-recovery pass to four records, in strict priority order:

1. The Microsoft 20:11 UTC recovery-procedure validation record.
2. Permission-denial and tooling-blocker records that explain why broader automation was delayed.
3. Execution identities and the authority chain for manual and automated recovery.
4. The monitoring and independent-verification chain used to declare hosts, storage and dependent services recovered.

The public record describes the sequence and some effects. It does not expose the internal records needed to independently reconstruct the four chains. This addendum specifies the records and joins needed; it does not assert that such records are publicly available or that any named system was used internally.

## 2. Public-source findings

### 2.1 Microsoft Azure public status

Microsoft's live Azure status page currently shows no active events in the captured view, while the YG6T-SK8 incident remains represented in status history. A current no-active-events dashboard is a provider status snapshot, not proof of tenant-specific data integrity, completed workflows or independent consequence closure.

The public incident record reports:
- a recovery procedure that cleared affected Host Agent internal state, restarted the agent and reset server health;
- successful restoration of several affected servers without a full server reboot;
- those servers reportedly remaining healthy after recovery;
- early tooling and permission challenges that delayed broader automation;
- initial manual recovery, followed by parallel rollout.

The exact internal 20:11 validation evidence, denied operations, principals, runner/orchestrator identities, and verifier chain are not included in the public status narrative.

Primary sources:
- https://azure.status.microsoft/en-us/status
- https://azure.status.microsoft/en-us/status/history
- Tracking ID: YG6T-SK8

### 2.2 Critical logging limitation: Activity Log is not an authorization-denial ledger

Microsoft Learn states that Azure Activity Log records management/control-plane operations, but is not an authentication or authorization audit log. Requests rejected during authentication or authorization before an operation starts do not generate Activity Log entries. Activity Log retention is 90 days by default.

Therefore:
- An Activity Log-only search is insufficient to rule out permission denials.
- Absence of an Activity Log event is not evidence that no authorization denial occurred.
- Customer-facing Azure Activity Log documentation does not establish which internal Microsoft logs captured the Host Agent recovery permission challenges.
- Do not conflate Azure customer Activity Log with Microsoft's internal service telemetry or privileged-operation audit systems.

Source:
- https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/activity-log

### 2.3 Azure Service Health record scope

Microsoft documents that the public Azure status history publishes PIRs for Scenario 1 events, while some other incident categories receive targeted PIRs through Azure Service Health for affected customers. The Health history pane is scoped to a customer's subscription/tenant and shows service, region, event type and scope. The documented portal history window is 90 days, with backend API retention up to one year.

Implication: continued public searching may not recover tenant-targeted records. This does not establish whether YG6T-SK8 has a customer-targeted PIR or whether it is available to any particular tenant.

Sources:
- https://learn.microsoft.com/azure/service-health/azure-status-overview
- https://learn.microsoft.com/en-us/azure/service-health/health-history-overview
- https://learn.microsoft.com/en-us/azure/reliability/incident-response

## 3. Priority 1 — 20:11 UTC validation record

### Required record set
Recover the contemporaneous validation packet, not a later summary:
- validation ticket/incident task and immutable identifier;
- procedure/runbook revision and executable/artifact version or digest;
- target host identifiers or privacy-safe cohort identifiers, storage stamp/cluster/region;
- operator and approver identities, including service principals and delegated roles;
- command/job/run IDs and timestamps for each state-clear, restart and health-reset action;
- precondition and postcondition measurements;
- exact success criteria and acceptance thresholds;
- observation interval supporting the statement that recovered servers remained healthy;
- failed attempts, retries, exclusions and rollback/abort events;
- telemetry/query definitions, source systems, denominator and sampling method;
- reviewer/approver record and evidence-custody metadata.

### Validation questions
1. Was validation a lab reproduction, isolated canary, production-host trial, or a mixed procedure?
2. How many hosts were included, and how were they selected?
3. Did validation cover multiple failure cohorts, storage stamps or regions, or only several hosts in one cohort?
4. Did the test observe real storage requests, or only Host Agent process state and server-health flags?
5. Was success measured by an independent effect oracle, or by the same system whose health state was reset?
6. How long were hosts observed, and what constituted “remained healthy”?
7. Who authorized moving from validation to manual recovery and then parallel rollout?
8. What counterexamples, regressions or excluded hosts were recorded?

### Falsifiers
- The record shows validation used only a health flag reset by the procedure.
- The sampled hosts did not represent the affected failure cohorts.
- The observation window was too short to support the reported stability claim.
- The validation was not independently reviewed.
- The successful sample excluded hosts with failed or ambiguous outcomes.

A falsifier narrows the claim; it does not by itself prove the procedure was ineffective.

## 4. Priority 2 — permission-denial and tooling-blocker records

### Required record set
- authorization decision logs from the actual internal authorization system;
- denied-operation records with request/correlation IDs, timestamps and target resource;
- principal/service identity, role, privilege scope and credential/token context;
- policy/rule identifier and policy version at decision time;
- denial reason and enforcement point;
- privileged-access/JIT/break-glass request and approval history;
- token issuance, expiry, audience, claims and revocation metadata, suitably redacted;
- orchestration/job-runner errors and downstream API responses;
- queue/scheduler/dispatch failures, retries and dead-letter records;
- manual workaround/override approvals and their scope;
- exact timeline of when the blocker was removed or bypassed and by whom.

### Required distinctions
Classify each blocker as one or more of:
- authentication failure;
- authorization denial;
- missing or expired privilege;
- approval workflow delay;
- policy evaluation failure;
- identity/token service unavailability;
- command/orchestrator failure;
- target host or service rejection;
- network/DNS/connectivity failure;
- tool/artifact distribution failure;
- unknown.

Do not label every tooling failure a permission denial. Do not label a permission denial as a system outage without evidence.

### Falsifiers
- Contemporaneous authorization records show the relevant operation was permitted and the delay arose elsewhere.
- The reported permission challenge applied to a different operation or target population.
- Manual recovery required the same unavailable authorization dependency, disproving the claim that it was an independent fallback.

## 5. Priority 3 — execution identities and authority chain

Construct an identity-to-action ledger. For every consequential operation, record:

| Field | Required value |
|---|---|
| Action | Validate, clear state, restart agent, reset health, dispatch, retry, halt, verify |
| Actor class | Human operator, incident commander, service principal, managed identity, workload identity, host agent, orchestrator |
| Stable principal | Redacted immutable principal/object identifier |
| Authority source | Role, policy, standing runbook, emergency grant or approval |
| Scope | Resource, host cohort, stamp, region and operation |
| Credential path | Issuer, token broker, credential store or emergency mechanism |
| Execution surface | Console, API, job runner, scheduler, queue, agent or manual host access |
| Correlation | Incident, request, job, command and trace IDs |
| Time | Requested, approved, issued, started, completed, failed, revoked |
| Stop path | Who could halt it, through which mechanism, with what propagation delay |
| Evidence | Audit source, custody, retention and integrity metadata |

Separate:
- authority to approve;
- identity that authenticated;
- principal that received authorization;
- process that executed;
- person/system that observed the result;
- person/system that declared recovery.

These may be different entities. Do not infer one from another.

### Falsifiers
- The assumed principal did not execute the action.
- A service identity was shared across unrelated operations or broader than the stated scope.
- The approval record post-dated execution.
- A supposedly human-controlled stop was only a signal with no demonstrated enforcement path.

## 6. Priority 4 — independent monitoring and effect-verification chain

Build a source-to-claim matrix for five separate layers:

| Layer | Claim | Minimum evidence |
|---|---|---|
| L1 | Host Agent process recovered | Process state, version, restart result and host identity |
| L2 | Storage server health restored | Health state plus independent host/storage observations |
| L3 | Storage service works | Read/write/request success at service boundary, error rates and sustained observation |
| L4 | Dependent services recovered | Service-specific telemetry, backlog/queue drain, transaction and workflow signals |
| L5 | Customer consequence closed | Customer data integrity, retries/replay, reconciliation and critical workflow confirmation |

For each measurement identify:
- producing system and telemetry owner;
- operator and verifier identities;
- whether verifier is organizationally and technically independent;
- whether telemetry shares identity, storage, network, control plane or orchestration with recovery;
- query/version, sampling, denominator, time window and blind spots;
- evidence custody, immutability and retention;
- contradictory signals, excluded resources and unresolved residuals.

A dashboard, a process-running signal, a health flag, or a provider-wide recovery percentage is not sufficient to establish all five layers.

### Independence tests for evidence review (not execution)
- Does the verifier consume the same health flag that recovery resets?
- Does the monitoring path share the failed storage or identity dependency?
- Can telemetry continue if the recovery orchestrator is unavailable?
- Can the verifier observe failure when the operator reports success?
- Is there an independently held copy of raw evidence?
- Are customer-side workflows reconciled independently of provider infrastructure telemetry?

These are documentary review questions only. No live test is authorized.

## 7. Search results and bounded negative finding

Search conducted in public Microsoft Azure status and Microsoft Learn materials for the YG6T-SK8 validation event, tooling/permission challenge, internal recovery identities and independent monitoring architecture.

**Located:** provider-level description of the procedure, reported successful server recovery, reported stability after recovery, general statement that tooling and permission challenges delayed broader automation, current public status snapshot, and Microsoft documentation explaining the limits of Activity Log and public PIR publication.

**Not located in public sources:** original 20:11 validation packet; exact permission-denial events; internal authorization decisions; execution principal identifiers; runbook/job/command logs; internal recovery orchestration map; raw monitoring evidence; verifier identity and independence record.

This is **NOT LOCATED IN BOUNDED PUBLIC SEARCH**, not proof that records do not exist. Likely custodians are Microsoft Azure Storage incident command, Host Agent engineering, recovery tooling/orchestration owners, identity/authorization platform owners, SRE/monitoring, and incident evidence/records management. These are custodian-role hypotheses, not confirmed organizational assignments.

## 8. Evidence joins required

Do not accept isolated screenshots or narrative fragments as a reconstructed chain. The minimum join keys are:
- incident ID YG6T-SK8;
- incident task/validation record ID;
- host/stamp/cohort identifier;
- request/correlation/trace ID;
- command/job/run ID;
- principal/object ID;
- policy/approval ID;
- telemetry query/run ID;
- timestamp with timezone and clock-skew note.

Preserve raw source, acquisition timestamp, source timezone, transformation history, redaction, hash where supplied, custodian and chain of custody. Do not manufacture missing joins from approximate timestamps.

## 9. Routing and gate

This is a documentation and evidence-acquisition specification. It is not a request sent to Microsoft and does not authorize anyone to obtain internal records.

- Lane: Infrastructure resilience / recovery control / evidence assurance.
- Owner: Human decision owner retains routing, admission, disposition and closure.
- Evidence: Public Microsoft status and Learn materials; internal primary records not located.
- Consequence: Misstating validation, permission blockers or monitoring independence could overstate recovery assurance.
- Reversibility: Documentation is additive; no operational state changed.
- Who can still say no: Human owner; no automated approval or self-certification.
- Gate: YELLOW.
- Tests/probing: NOT AUTHORIZED / NOT EXECUTED.
- External outreach: NOT AUTHORIZED / NOT INITIATED.
- Tenant access/credentials: NOT AUTHORIZED.
- Merge/deployment/publication outside repository/closure: NOT AUTHORIZED.

**Disposition:** RCI-003 PREPARED FOR REPOSITORY PLACEMENT. Public search has not recovered the four internal record chains. The Activity Log limitation is a specific anti-false-negative constraint for future evidence review.

Redundancy is not independence. Recovery is not consequence closure. KNOWN ⊬ COMPLETE. CAN ⊬ MAY.
