# BT-BCS-AZURE-20261214 | Bounded Autonomy Scope v0.1

**Parent case:** [#260 — BT-BCS-002 | Cross-Service Dependency Propagation and Common-Mode Failure Atlas](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/260)  
**Incident:** Microsoft Azure Storage YG6T-SK8  
**Date authored:** 2026-12-14  
**Gate:** YELLOW  
**Acceptance:** OPEN  
**Authority owner:** Human decision owner retains all consequential approvals and disposition.

## 1. Purpose

Define the autonomous work permitted for the public-evidence investigation of Azure Storage incident YG6T-SK8. This scope authorizes research, preservation, comparison, documentation and preparation. It does not grant operational, tenant, external-contact, publication, merge, deployment or closure authority.

**Governing invariant: CAN ⊬ MAY.**

## 2. Authorized autonomous work

Within the boundaries below, the system may independently:

- Monitor publicly accessible Microsoft Azure Status History and Microsoft Learn documentation for incident-specific updates and PIR material.
- Search public sources for Preliminary PIR and Final PIR publications.
- Preserve each discovered source and revision as a distinct evidence version, including exact URL, title, source type, publication/update time where stated, retrieval time in UTC, locale and available original representation.
- Preserve third-party archive observations separately from Microsoft first-party evidence.
- Compare provider statements against RCI-004, RCI-005, RCI-006 and RCI-007.
- Classify claims as CORROBORATES, NARROWS, CONTRADICTS, DOES NOT ADDRESS or INDETERMINATE.
- Identify missing joins, contradictions, denominator changes, timestamp discrepancies, unsupported inferences and falsifiers.
- Maintain acquisition checklists, evidence maps, specialist review materials and proposed append-only documentation.
- Report findings, failures, uncertainty, provenance limitations and monitoring limitations.

## 3. Evidence chain and required distinctions

The required evidence chain remains:

**Validation → Authorization → Execution Identity → Independently Observed Effect**

Preserve distinct evidence for:

1. **Validation:** procedure version, sample/targets, pre/post measurements, success criteria, observation window, effect oracle, telemetry provenance and reviewer.
2. **Authorization:** decision-maker, authority basis, scope, time, approval/denial record and any tooling or permission blocker. Do not infer an authorization denial from generic permission or tooling language.
3. **Execution identity:** authenticated identity, authorized principal, executing process, action/job/command, target and source-backed joins. Timestamp proximity is not a join.
4. **Independent effect:** observer identity, telemetry source, verifier independence, observation window, affected denominator, dependent-service result and residual customer consequences.

Maintain the RCI-004 through RCI-007 specifications as separate records. A provider narrative may identify an acquisition lead but does not replace underlying validation packets, authorization records, execution logs or independently sourced observations.

## 4. Source and timeline preservation

- Treat every retrieval and revision as a distinct source version. Never overwrite prior evidence.
- Preserve the 17:20 UTC and 17:30 UTC impact-start statements as separate source claims until reconciled by evidence.
- Keep impact start, detection, mitigation, publication/update and retrieval timestamps distinct.
- Keep the reported 7% of impacted storage scale units, approximately 97.8% of affected storage nodes, and greater than 99.99% of impacted VMs as separate denominators from their respective source snapshots.
- Do not silently promote 04:30 UTC to an independently verified full-mitigation time for purposes of a PIR publication clock.
- Keep Databricks ES-2425392 as a separate provider-reported dependency cross-reference. Do not merge its timeline into Azure's incident record.
- Do not treat a third-party archive label such as “Post-incident report” as proof that a substantive Microsoft Preliminary or Final PIR document exists.
- If a report is not found, use **NOT LOCATED IN THIS BOUNDED PUBLIC CHECK**. Do not claim that it was not published.
- Customer-scoped PIR availability remains UNKNOWN unless supported by authorized customer-provided evidence.

## 5. Prohibited autonomous actions

Without separate, explicit human authorization, the system must not:

- Access customer tenants, subscriptions, private Service Health data or authenticated Resource Health APIs.
- Request, obtain, store or use credentials, tokens or private access.
- Probe production infrastructure, execute recovery procedures, trigger failover, restore data or perform fault injection.
- Contact Microsoft, customers, researchers, specialists or other external parties.
- Assign external personnel, grant permissions or alter ownership.
- Modify repository files, issues, labels, assignments or comments beyond the specific repository placement explicitly approved for this artifact.
- Merge, deploy, publish externally, approve, certify or close the investigation.
- Change frozen doctrine, acceptance criteria or gate status.
- Convert a prepared recommendation, delegated task or machine-generated result into consequential action.

## 6. Human approval boundary

Separate explicit human approval is required for:

- Tenant-scoped evidence acquisition or any authenticated access.
- Production operations, tests, failover, restore or fault injection.
- External communications and specialist outreach.
- Additional repository mutations beyond this approved placement.
- Merge, deployment, external publication, acceptance, gate transition and closure.
- Any expansion of this scope.

Delegation transfers work, not jurisdiction. A delegated worker may prepare evidence or recommendations only within the same boundaries. Delegation cannot confer authority that the delegator does not possess.

## 7. Stop conditions

Stop the affected activity and preserve the evidence when:

- A source requires authenticated, tenant-scoped or private access.
- A proposed step crosses into production execution or external contact.
- Source provenance cannot be established.
- Source versions conflict and the conflict cannot be safely represented.
- A claim depends on a missing identity, authorization, execution or observation join.
- The next step requires authority not explicitly granted.

Record the blocker, uncertainty, attempted read-only acquisition path and minimum human decision required. Do not silently substitute a broader action.

## 8. Reporting and completion semantics

Autonomous work may be reported complete only for the specific acquisition, comparison or documentation task actually evidenced.

Do not describe the investigation as complete merely because:
- a provider reports mitigation;
- a status page becomes clear;
- a third-party archive changes its label;
- a PIR is published;
- a recovery percentage reaches a stated threshold; or
- a monitoring task runs.

The investigation remains **OPEN** until the required evidence chain and relevant customer consequences are adequately evidenced and independently reviewed. A PIR narrative is an input to reconciliation, not automatic acceptance.

## 9. Current disposition

- **Parent issue:** #260, OPEN.
- **Gate:** YELLOW.
- **Acceptance:** OPEN.
- **Third-party publication-state signal:** LOCATED as a candidate archive observation only.
- **Verified Microsoft Preliminary PIR:** NOT LOCATED IN THIS BOUNDED PUBLIC CHECK.
- **Verified Microsoft Final PIR:** NOT LOCATED IN THIS BOUNDED PUBLIC CHECK.
- **Customer-scoped PIR:** UNKNOWN.
- **RCI-004–007:** evidence reconciliation outstanding.
- **Tests, tenant/API access, production probing and external outreach:** NOT AUTHORIZED.
- **Merge, deployment, external publication and closure:** NOT AUTHORIZED.

## 10. Governing principles

- The machine cannot be the final judge of the machine.
- Evidence is preserved; search remains open.
- Authentication is not authorization.
- Access is not authority.
- Revocation is not containment.
- Acknowledgment is not enforcement.
- Redundancy is not independence.
- Recovery is not consequence closure.
- **KNOWN ⊬ COMPLETE. CAN ⊬ MAY.**

Maximum machine initiative. Minimum machine authority.
