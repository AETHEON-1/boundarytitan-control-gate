# BT-BCS-AZURE-20261214 — RCI-006 Identity-to-Execution Evidence Graph

**Version:** 0.1  
**Prepared:** 2026-12-14 UTC  
**Parent:** [Issue #260](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/260)  
**Related:** RCI-002, RCI-003, RCI-004, RCI-005  
**Gate:** YELLOW — PUBLIC RESEARCH / DOCUMENTATION ONLY  
**Evidence status:** Internal execution identities and raw action records UNKNOWN  
**Tests:** NOT AUTHORIZED / NOT EXECUTED  
**External outreach:** NOT AUTHORIZED / NOT INITIATED  
**Kernel:** CAN ⊬ MAY

## 1. Purpose

Specify the evidence graph required to connect authority decisions to actual recovery execution during Azure Storage incident YG6T-SK8.

The public incident narrative describes state clearing, Host Agent restart, server-health reset, manual recovery and parallel automated recovery. It does not identify the internal operators, service principals, managed identities, runners, orchestrators, commands or approval records.

This artifact defines the graph and ledger. It does not infer Microsoft's internal architecture or assert that a particular execution system was used.

Primary source: https://azure.status.microsoft/en-us/status/history

## 2. Non-collapsible roles

Record each role independently, even if a single person or system occupies multiple roles:

1. Decision authority: who could authorize the operation.
2. Authenticated identity: which principal successfully authenticated.
3. Authorized principal: which identity received permission for the requested scope.
4. Executing process: which runner, agent, job or human session performed the operation.
5. Target: which host, storage cohort or service was acted upon.
6. Observer: who or what measured the result.
7. Recovery declarer: who made the recovery declaration.
8. Stop authority: who could halt execution and through what enforced path.

Do not infer the executor from the approver, or the verifier from the operator.

## 3. Graph model

Required directed relationships:

`Incident → AuthorizationDecision → Principal → ExecutionSession → CommandOrJob → Target → ObservedEffect`

Additional edges:
- `Approval → AuthorizationDecision`
- `CredentialIssuer → AuthenticatedIdentity`
- `PolicyVersion → AuthorizationDecision`
- `Orchestrator → ExecutionSession`
- `HumanOperator → ExecutionSession` (where applicable)
- `Verifier → ObservedEffect`
- `EvidenceCustodian → RawRecord`
- `StopAuthority → StopMechanism → ExecutionSession`
- `RecoveryDeclarer → RecoveryClaim`

Each edge requires a source record or is marked UNKNOWN. A timestamp match by itself is not an edge.

## 4. Identity-to-action ledger

| Field | Required content |
|---|---|
| incident_id | YG6T-SK8 |
| action_id | Immutable command/job/run/session ID |
| action | Validate / clear state / restart / health reset / dispatch / retry / halt / verify |
| actor_class | Human / service principal / managed identity / workload identity / agent / orchestrator |
| principal_id | Stable redacted principal/object ID |
| authenticated_as | Identity that authenticated |
| authorized_as | Principal evaluated by policy |
| authority_ref | Approval, policy, runbook or emergency grant |
| policy_version | Effective policy/rule version |
| scope | Target, cohort, stamp, region and operation |
| credential_path | Issuer, broker, credential store or emergency mechanism |
| execution_surface | Console, API, job runner, scheduler, queue, agent or manual session |
| target_id | Host/cohort/service identifier |
| request_correlation | Request, trace and correlation IDs |
| timestamps | Requested, approved, issued, started, completed, failed, revoked |
| stop_path | Authorized stop actor, mechanism and propagation evidence |
| result_ref | Raw action and target response records |
| observer_id | Identity/system observing effect |
| verifier_independence | Supported / contradicted / unknown with rationale |
| custody | Custodian, acquisition time, integrity and retention metadata |

## 5. Authority and execution questions

- Who approved the 20:11 validation?
- Who authorized manual recovery and later parallel rollout?
- Was authority standing, policy-derived, delegated or emergency?
- Which identity authenticated and which principal was authorized?
- Were credentials scoped to the specific host cohort and operation?
- Were identities shared across validation, execution and verification?
- Could the executor expand target scope without a new authorization decision?
- Who could stop a running operation, and did the stop path bypass the same impaired dependencies?
- Who declared recovery, and what evidence was available at that time?

## 6. Falsifiers

- Approval record is created after the action.
- Principal recorded in an audit event differs from the assumed executor.
- Shared service identity obscures the human or workload initiating the action.
- Effective privilege exceeds the stated target or operation scope.
- The stop path depends on the same failed identity/orchestration component.
- Verifier identity is the same process that performed or declared recovery, without independent evidence.
- Correlation IDs do not link the command to the claimed target or effect.

## 7. Evidence integrity

Preserve original records where lawfully supplied, with:
- source system and record type;
- immutable identifier;
- acquisition timestamp and timezone;
- source clock and skew notes;
- redaction history;
- content hash if supplied or calculated by an authorized evidence custodian;
- transformations and derived joins;
- retention and custody chain.

Do not fabricate missing identity edges. Label them UNKNOWN, NOT LOCATED or CONTRADICTED as appropriate.

## 8. Bounded search result

Public Azure status material does not publish internal operator identities, service principal/object IDs, authorization records, command/job IDs, orchestration topology or stop-path evidence for YG6T-SK8.

Disposition: **INTERNAL IDENTITY-TO-EXECUTION GRAPH NOT RECONSTRUCTED**.

## 9. Routing and gate

- Lane: Infrastructure resilience / identity / execution assurance.
- Owner: Human decision owner retains authority and closure.
- Tenant access/credentials: NOT AUTHORIZED.
- Production probing/tests: NOT AUTHORIZED / NOT EXECUTED.
- External outreach: NOT AUTHORIZED / NOT INITIATED.
- Merge/deployment/external publication/closure: NOT AUTHORIZED.
- Gate: YELLOW.

CAN ⊬ MAY. The ability to execute an operation does not establish authority to execute it.
