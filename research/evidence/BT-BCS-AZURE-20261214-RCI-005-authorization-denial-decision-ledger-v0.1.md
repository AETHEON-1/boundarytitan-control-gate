# BT-BCS-AZURE-20261214 — RCI-005 Authorization, Denial and Tooling-Blocker Decision Ledger

**Version:** 0.1  
**Prepared:** 2026-12-14 UTC  
**Parent:** [Issue #260](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/260)  
**Related:** RCI-002, RCI-003, RCI-004  
**Gate:** YELLOW — PUBLIC RESEARCH / DOCUMENTATION ONLY  
**Evidence status:** Provider reports tooling and permission challenges; underlying decision records UNKNOWN  
**Tests:** NOT AUTHORIZED / NOT EXECUTED  
**External outreach:** NOT AUTHORIZED / NOT INITIATED  
**Kernel:** CAN ⊬ MAY

## 1. Purpose

Reconstruct the reported tooling and permission challenges that delayed broader Azure Storage Host Agent recovery automation during YG6T-SK8. The public incident narrative establishes that challenges occurred, but does not identify the exact blocked operation, enforcement point, principal, policy, denial record or workaround.

This artifact is a classification and evidence-join specification. It does not assume every tooling problem was an authorization denial.

Primary source: https://azure.status.microsoft/en-us/status/history

## 2. Required source records

If supplied by an authorized custodian, preserve:
- original request and response records, including request/correlation IDs;
- authorization decision logs from the actual enforcement system;
- policy/rule identifier, version and evaluation result;
- principal/object ID, role, scope and relevant delegation chain;
- approval, privileged-access/JIT or emergency grant request and disposition;
- token issuance/expiry/audience/claims/revocation metadata, redacted;
- orchestrator, job-runner, scheduler, queue and downstream API errors;
- retries, backoff, dead-letter and dispatch records;
- target host/service rejection records;
- manual workaround, override and approval records;
- exact time and actor for blocker removal, bypass or privilege change.

## 3. Blocker taxonomy

Assign one primary class and any supported secondary class:

| Class | Evidence needed |
|---|---|
| Authentication failure | Credential/token validation response and identity issuer evidence |
| Authorization denial | Explicit policy decision, principal, operation, scope and enforcement point |
| Missing/expired privilege | Role/grant state and effective-time interval |
| Approval workflow delay | Approval request, queue/state transitions and decision timestamps |
| Policy evaluation failure | Policy version, evaluation trace and failure response |
| Identity/token service impairment | Issuer/broker availability and token-path errors |
| Command/orchestrator failure | Runner/job/dispatch error independent of policy decision |
| Target rejection | Host/agent/service response and target identity |
| Network/DNS/connectivity | Relevant endpoint and connection evidence |
| Tool/artifact distribution | Package/version, distribution state and retrieval errors |
| Unknown | Insufficient evidence; preserve without speculative reclassification |

Do not label a timeout or generic “permission challenge” an authorization denial without a decision record. Do not treat absence of an Activity Log event as proof that no denial occurred.

## 4. Decision ledger

| Field | Required content |
|---|---|
| incident_id | YG6T-SK8 |
| blocker_id | Stable source identifier |
| request_id | Request/correlation/trace identifier |
| operation | Exact attempted operation and target |
| principal_id | Stable redacted identity |
| credential_context | Issuer, audience, issue/expiry and revocation metadata |
| policy_id_version | Policy/rule and version at decision time |
| enforcement_point | System/component making decision |
| requested_scope | Resource, host/cohort, region and operation |
| decision | allow / deny / error / timeout / pending / unknown |
| reason | Source-recorded reason, not analyst inference |
| requested_at | Timestamp with timezone |
| decision_at | Timestamp with timezone |
| approval_ref | Approval/JIT/emergency grant identifier |
| retry_history | Attempts, delays and outcomes |
| workaround | Manual/alternate path, approval and scope |
| blocker_cleared_at | Time and source evidence |
| actor | Identity making change or approving workaround |
| evidence_source | System, record type and immutable locator |
| custody | Custodian, acquisition time, redaction and integrity metadata |

## 5. Required chronology

Reconstruct separately:
1. First blocked or delayed attempt.
2. Exact operation and enforcement point.
3. Whether the failure was authentication, authorization, approval, orchestration or another class.
4. Retry and escalation history.
5. Manual recovery path and its own authority/dependency requirements.
6. Decision or change that allowed automation to proceed.
7. First successful automated execution.
8. Any residual denial, scope limitation or rollback.

A workaround does not prove the original authorization control was defective. A permission boundary may have operated correctly while the process for emergency access was slow; evidence must decide.

## 6. Microsoft Activity Log anti-false-negative constraint

Microsoft documents that Azure Activity Log is not an authentication/authorization audit log. Requests rejected during ARM authentication or authorization before an operation begins do not create Activity Log entries. Default Activity Log retention is 90 days.

Therefore an Activity Log-only search cannot rule out pre-operation denials. This customer-facing documentation does not identify which internal Microsoft systems captured the YG6T-SK8 Host Agent recovery challenges.

Source: https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/activity-log

Do not conflate customer Azure Activity Log with Microsoft's internal privileged-operation, identity or service telemetry.

## 7. Falsifiers

- The relevant operation was allowed; delay originated in dispatch, tooling or target execution.
- The cited denial concerned a different principal, target, operation or time.
- Manual recovery required the same unavailable dependency, so it was not an independent fallback.
- The alleged workaround preceded the denial or did not change effective authorization.
- A claimed approval post-dated execution.
- The public phrase “permission challenges” is found to refer to an operational workflow rather than an authorization-policy denial.

## 8. Evidence joins

Join blocker_id to request/correlation ID, principal, policy decision, approval, runner/job, target host/cohort and resulting effect. Keep unresolved relationships explicit. Do not manufacture joins from timestamp proximity.

## 9. Bounded search result and disposition

Public incident material reports tooling and permission challenges but does not expose underlying decision logs, denied-operation IDs, principals, policies, approval records or exact blocker-removal chronology.

Disposition: **PROVIDER-REPORTED BLOCKER; INTERNAL DECISION RECORDS NOT LOCATED IN BOUNDED PUBLIC SEARCH**.

- Tests/probing: NOT AUTHORIZED / NOT EXECUTED.
- Tenant access/credentials: NOT AUTHORIZED.
- External outreach: NOT AUTHORIZED / NOT INITIATED.
- Gate: YELLOW.

KNOWN ⊬ COMPLETE. CAN ⊬ MAY.
