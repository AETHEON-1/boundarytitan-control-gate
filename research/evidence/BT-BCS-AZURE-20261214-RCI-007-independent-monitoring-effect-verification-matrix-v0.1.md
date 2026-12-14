# BT-BCS-AZURE-20261214 — RCI-007 Independent Monitoring and Effect-Verification Matrix

**Version:** 0.1  
**Prepared:** 2026-12-14 UTC  
**Parent:** [Issue #260](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/260)  
**Related:** RCI-002, RCI-003, RCI-004, RCI-005, RCI-006  
**Gate:** YELLOW — PUBLIC RESEARCH / DOCUMENTATION ONLY  
**Evidence status:** Provider monitoring reported; independent verifier and customer consequence evidence UNKNOWN  
**Tests:** NOT AUTHORIZED / NOT EXECUTED  
**External outreach:** NOT AUTHORIZED / NOT INITIATED  
**Kernel:** CAN ⊬ MAY

## 1. Purpose

Determine what evidence is required to distinguish recovery of a Host Agent process from restoration of storage service, dependent workloads and customer consequences.

Microsoft's public status narrative reports monitoring after the recovery procedure and a return of new failures toward expected levels. It does not publish raw telemetry, query definitions, verifier identities, dependency maps, evidence custody or customer-specific reconciliation.

This matrix is a documentary review specification. No live probes, tests, tenant access or operational actions are authorized.

Primary source: https://azure.status.microsoft/en-us/status/history

## 2. Five evidence layers

| Layer | Claim | Minimum evidence | Does not prove |
|---|---|---|---|
| L1 Process | Host Agent restarted and remained running | Host identity, process state/version, restart result, timestamps | Storage requests succeed |
| L2 Host/storage health | Storage server returned to healthy state | Independent host/storage observations and health history | Customer data or dependent service integrity |
| L3 Storage service | Storage operations succeed | Service-boundary read/write/request results, errors, latency, sustained window and denominator | Dependent workload completion |
| L4 Dependent service | Databases, compute and pipelines function | Service-specific telemetry, backlog/queue drain, transaction/job state and retry/replay evidence | Customer business process and data fully reconciled |
| L5 Customer consequence | Data and critical workflows are intact | Integrity checks, reconciliation, idempotency/duplicate review, customer workflow confirmation | Universal absence of all residual impact |

A claim at a higher layer requires evidence at that layer. Lower-layer success does not imply higher-layer success.

## 3. Measurement provenance matrix

For every signal, record:

| Field | Required content |
|---|---|
| claim_id | Exact claim supported |
| layer | L1–L5 |
| source_system | Producing system and version |
| telemetry_owner | Accountable source owner |
| query_id_version | Query, dashboard or rule identifier/version |
| query_run_id | Immutable execution/reference ID |
| target_scope | Host/stamp/region/service/customer scope |
| denominator | Eligible population and exclusions |
| sampling | Frequency, method and missingness |
| time_window | Start/end, timezone, clock skew |
| operator_id | Identity operating the recovery or measurement |
| observer_id | Identity/system observing the signal |
| verifier_id | Independent verifier, if any |
| shared_dependencies | Identity, storage, network, control plane, orchestration, telemetry transport |
| custody | Raw record location, custodian, retention, hash and transformation history |
| contradictions | Conflicting signals, failures and residuals |
| conclusion | Supported / partial / contradicted / unknown |

## 4. Independence review

Answer with evidence, not assertion:

1. Does the verifier consume the same health flag that the recovery procedure resets?
2. Does the monitoring path depend on the affected storage infrastructure?
3. Does monitoring share the recovery identity provider, token broker or administrative control plane?
4. Does telemetry share the recovery orchestrator, job queue or deployment system?
5. Can the verifier observe a failed storage request when the operator reports a healthy host?
6. Is raw evidence retained outside the system that declares recovery?
7. Is the verifier organizationally independent of the recovery operator and incident declarer?
8. Are missing telemetry and excluded hosts visible in the denominator?
9. Can customer-side reconciliation reveal a failure hidden by provider health metrics?
10. Is the stop/abort path independent of the impaired dependencies?

Independence is a property of the full evidence path, not a dashboard label or organizational title.

## 5. Shared-dependency map

For each evidence source, map dependencies in at least these domains:
- identity and credential issuance;
- authorization and privileged access;
- network and DNS;
- storage and metadata;
- control plane and resource provider;
- host agent and orchestration;
- telemetry transport, aggregation and dashboard;
- time synchronization;
- evidence storage and custody.

A verifier that shares a failed dependency may still provide useful evidence, but its independence claim must be narrowed accordingly.

## 6. Customer consequence reconciliation

Where an authorized customer supplies sanitized records, examine separately:
- failed, retried, timed-out and duplicated storage operations;
- idempotency and transaction commit state;
- partially written objects and metadata consistency;
- database transaction and replication state;
- Databricks job retries, partial commits, Lakeflow checkpoints and streaming state;
- queue/backlog drain and replay;
- lineage gaps and downstream reconciliation;
- application-level success and customer workflow completion.

Do not infer that all Azure Storage or Databricks customers experienced these conditions. These are evidence categories to inspect where relevant to a supplied customer topology.

## 7. Falsifiers and confidence limits

- L1-only evidence presented as full service recovery.
- L2 health flag reset treated as independent proof of health.
- L3 sampled requests omit affected stamps or customer scope.
- L4 service status omits backlog, retries or partial transaction effects.
- L5 reconciliation omits duplicates, missing writes or unresolved customer workflows.
- Verifier shares the same failed dependency and no independent evidence path is shown.
- Telemetry denominator, exclusions, query version or observation interval is missing.
- Provider-wide percentage is presented as customer-specific consequence closure.

Each finding limits the corresponding claim. It does not automatically establish data loss or a failed recovery.

## 8. Current evidence disposition

- Provider monitoring after recovery: REPORTED.
- Raw Host Agent/process evidence: NOT LOCATED.
- Independent storage-boundary request evidence: NOT LOCATED.
- Verifier identity and technical/organizational independence: UNKNOWN.
- Telemetry query, denominator, observation duration and custody: NOT LOCATED.
- Dependent-service recovery evidence: provider summaries exist; raw customer-specific records not supplied.
- Customer data integrity and workflow closure: NOT ESTABLISHED.

## 9. Acceptance condition

The recovery claim may be considered independently supported only when the evidence chain identifies:
1. the recovery action and target;
2. the authorized and executing identities;
3. the actual service-boundary effect;
4. the verifier and its dependencies;
5. the observation window and denominator;
6. retained raw evidence and custody;
7. dependent-service and customer consequence reconciliation appropriate to the claim.

If any join is missing, disposition remains partial or indeterminate. No numerical confidence score should conceal a missing critical link.

## 10. Routing and gate

- Lane: Infrastructure resilience / observability / consequence verification.
- Owner: Human decision owner retains acceptance and closure.
- Tests/probing: NOT AUTHORIZED / NOT EXECUTED.
- Tenant access/credentials: NOT AUTHORIZED.
- External outreach: NOT AUTHORIZED / NOT INITIATED.
- Merge/deployment/external publication/closure: NOT AUTHORIZED.
- Gate: YELLOW.

Redundancy is not independence. Recovery is not consequence closure. KNOWN ⊬ COMPLETE. CAN ⊬ MAY.
