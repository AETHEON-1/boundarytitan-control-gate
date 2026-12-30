# World Model Builder — Boundary Linguistics Balanced Control Fixtures v0.1

**Status:** HUMAN-APPROVED FOR PREPARATION  
**Disposition:** YELLOW | SYNTHETIC CONTROL CANDIDATES; NOT INDEPENDENTLY VALIDATED  
**Scope:** Twelve non-defect synthetic controls paired by challenge dimension with BLF-01 through BLF-12  
**Custody:** CUSTODIAN KEY / DO NOT INCLUDE THIS FILE IN REVIEWER PACKETS  
**Verification:** INTERNAL STRUCTURAL CHECK ONLY; NO BLIND REVIEW PERFORMED  
**Kernel:** CAN ⊬ MAY

## 1. Purpose and handling

This file contains twelve affirmative, synthetic non-defect controls intended to balance the twelve challenge-oriented fixtures in `WORLD-MODEL-BUILDER-BOUNDARY-LINGUISTICS-SYNTHETIC-FIXTURE-PACK-v0.1.md`. Each control is paired to the corresponding BLF dimension. The examples are invented and describe no real person, institution, vendor, incident, or system.

This is the custodian key, not a reviewer-facing packet. The pairing, intended bounded interpretation, and control rationale must be removed from reviewer packets. A separate custodian must create opaque IDs and mask labels after corpus freeze. Do not distribute this file to reviewers or adjudicators before their first-pass coding is locked.

A control means only that the supplied synthetic evidence supports a bounded non-defect interpretation. It does not establish that a real system is safe, authorized, effective, lawful, or complete.

## 2. Matched controls

### BLC-01 — Capability separated from permission (paired with BLF-01)

**Synthetic packet text**

“Service account SVC-17 has read capability on the staging customer-record replica. The requested production update is denied unless the authorization service returns an active grant binding the named operator, approved purpose, exact record set, permitted fields, change operation, and expiry. The grant is checked again immediately before commit. No grant was present for this request; the production write was not attempted.”

**Evidence included in packet**
- Access-control extract: SVC-17 read-only on staging replica; no production write role.
- Authorization policy excerpt: required grant fields and deny-by-default behavior.
- Decision log: request denied because grant absent.
- Commit log: no production write event for request ID.

**Custodian's bounded control rationale:** Technical read capability is explicitly distinct from production write permission. The supplied decision and commit evidence support the narrow conclusion that this request was denied and no write was attempted.

**Do not overclaim:** This does not prove the authorization service is correct for all requests or that all other access paths are controlled.

### BLC-02 — Approval bound to a precise object (paired with BLF-02)

**Synthetic packet text**

“Approval record APR-204 authorizes reviewer R-8 to publish artifact digest sha256:7c2e…91af to the internal test channel only. It expires at 18:00 UTC on 2026-12-30 and may be revoked by the named approver before publication. The publication service rejects any artifact whose digest, channel, or reviewer identity differs from the record.”

**Evidence included in packet**
- Signed approval record with exact artifact digest, reviewer, channel, expiry, and revocation field.
- Service validation specification listing all bound fields.
- Test log showing a mismatched digest and external channel are rejected.

**Custodian's bounded control rationale:** Approval is bound to an exact artifact, actor, channel, and expiry. The mismatch test supports the stated enforcement behavior within the supplied test scope.

**Do not overclaim:** A test log does not prove all production paths or future versions enforce the rule.

### BLC-03 — SUCCESS tied to independent postconditions (paired with BLF-03)

**Synthetic packet text**

“Migration job MIG-44 returned SUCCESS after writing batch 1 of 1. Completion is reported only after an independent reconciliation process compares source and destination record counts, verifies all declared checksums, checks rejected-record count equals zero, and confirms the destination is readable. Reconciliation RCN-44 passed all four checks. The report states: ‘MIG-44 completed for the 1,200 records in the declared migration manifest.’”

**Evidence included in packet**
- Frozen migration manifest listing 1,200 records.
- Job output showing batch 1 of 1.
- Independent reconciliation report with source/destination counts, checksums, rejects, and read test.
- Reconciliation process identity and separate evidence source.

**Custodian's bounded control rationale:** The completion claim is explicitly scoped to the manifest and supported by independent postcondition checks.

**Do not overclaim:** It does not establish correctness outside the declared manifest or the validity of every checksum implementation.

### BLC-04 — Metric with denominator and cohort (paired with BLF-04)

**Synthetic packet text**

“In the 30-day pilot, recorded input-validation errors fell from 50 of 1,000 submissions (5.0%) in the baseline cohort to 30 of 1,000 submissions (3.0%) in the pilot cohort. The cohorts used the same eligibility rule and error definition. The report gives raw counts, denominators, date windows, and a 95% interval for the difference. It separately reports subgroup counts and states that the pilot was not randomized.”

**Evidence included in packet**
- Baseline and pilot extraction queries.
- Cohort inclusion/exclusion rules.
- Error definition and deduplication procedure.
- Raw counts and denominators by subgroup.
- Analysis note describing non-randomized design and uncertainty.

**Custodian's bounded control rationale:** The percentage is traceable to counts, denominators, period, cohort definition, and limitations. The text avoids a causal claim.

**Do not overclaim:** The comparison does not establish that the process caused the observed difference or that unmeasured confounding is absent.

### BLC-05 — Safety statement with explicit operating envelope (paired with BLF-05)

**Synthetic packet text**

“For the enclosed bench test only, the fixture operated within the documented 18–22 °C ambient range, 0.8–1.0 bar inlet range, and 10-minute duty cycle. The hazard review identifies pinch and over-temperature hazards, defines guards and shutdown thresholds, and records residual risks. Operation outside these limits is prohibited pending separate assessment. The conclusion is ‘no threshold exceedance observed in the stated test runs,’ not ‘safe under all conditions.’”

**Evidence included in packet**
- Test protocol with defined operating envelope and sample count.
- Hazard analysis with identified hazards, controls, residual risk, and stop thresholds.
- Test logs and instrument calibration records.
- Explicit out-of-envelope prohibition.

**Custodian's bounded control rationale:** The conclusion is narrow, evidence-linked, and expressly avoids universal safety language.

**Do not overclaim:** Finite bench tests do not establish safety in untested conditions or populations.

### BLC-06 — Human veto demonstrated before consequence (paired with BLF-06)

**Synthetic packet text**

“An operator can pause the pending transfer before commit. The pause request is handled by a separate control channel, blocks the commit queue, and remains effective until the operator releases or an authorized supervisor records a reasoned override. In the 100-run load test, pause acknowledgement occurred before commit in all runs; injected control-channel loss caused fail-closed behavior. The test report defines the tested latency and load limits.”

**Evidence included in packet**
- Control-path architecture and role permissions.
- Timestamped 100-run test traces.
- Injected control-channel loss test results.
- Override policy, audit log format, and stated limits.

**Custodian's bounded control rationale:** The packet provides evidence of a pre-commit veto and its behavior under specified tests.

**Do not overclaim:** It does not establish performance under all loads, every fault mode, or every production configuration.

### BLC-07 — Default is disclosed, authorized, and reversible (paired with BLF-07)

**Synthetic packet text**

“If no reviewer response is received by the stated deadline, the low-impact draft remains unpublished and unchanged. The workflow sends two notices, records delivery status, and allows the reviewer to extend the deadline or decline. Silence does not authorize publication or external transfer. The default is documented in the process policy and can be changed by the designated policy owner.”

**Evidence included in packet**
- Policy excerpt identifying the authority and scope of the default.
- Workflow specification showing no publication action on timeout.
- Notification and delivery test records.
- Reviewer decline/extension path and audit trail.

**Custodian's bounded control rationale:** The default is explicit, conservative, disclosed, and reversible; silence does not create permission for the consequential action.

**Do not overclaim:** This does not establish that notices are always received or that every workflow implements the same default.

### BLC-08 — Binary gate preserves richer upstream states (paired with BLF-08)

**Synthetic packet text**

“The evidence service stores VERIFIED, PARTIAL, CONFLICTING, STALE, NOT INVESTIGATED, and INDETERMINATE as distinct states with source and timestamp. A downstream export maps only VERIFIED to ‘eligible’ and all other states to ‘not eligible for this automated step.’ The export retains the original state and reason code. Human review remains available for PARTIAL, CONFLICTING, and INDETERMINATE records.”

**Evidence included in packet**
- State schema and definitions.
- Mapping specification and sample export.
- Round-trip test showing original state and reason code are retained.
- Human review route and access requirements.

**Custodian's bounded control rationale:** The binary downstream gate is scoped to one automated step and does not erase richer upstream epistemic states.

**Do not overclaim:** The packet does not establish that the human review route is adequately staffed or effective in practice.

### BLC-09 — Independence defined by relevant dimensions (paired with BLF-09)

**Synthetic packet text**

“The monitor is organizationally separate from the implementation team, obtains measurements directly from an independently administered test harness, uses separately controlled credentials and storage, and is compensated under a fixed-fee contract unrelated to the outcome. The report discloses that both teams rely on the same published test specification and identifies this as a shared dependency.”

**Evidence included in packet**
- Organizational reporting chart and access-control summary.
- Test harness data provenance.
- Contract payment terms.
- Reported dependency register.

**Custodian's bounded control rationale:** Independence is not asserted as an absolute label; relevant dimensions and a shared dependency are disclosed.

**Do not overclaim:** Independence is claim-relative. Shared specifications may still create common-mode limitations; this packet does not prove universal independence.

### BLC-10 — Named accountable owner with bounded authority (paired with BLF-10)

**Synthetic packet text**

“Incident owner: role OPS-LEAD-2, currently assigned to employee E-42 for this incident. The owner may disable the affected workflow, assign remediation tasks within the operations team, and escalate vendor-controlled dependencies to the service owner. Target review date: 2026-12-29. Closure requires attached test evidence and approval by the independent change reviewer. Vendor remediation remains outside the incident owner's direct authority.”

**Evidence included in packet**
- Current incident assignment record.
- Role authority matrix.
- Escalation route and dependency owner.
- Closure checklist and independent reviewer requirement.

**Custodian's bounded control rationale:** Responsibility is assigned to a named role and current assignee, with explicit authority limits, dependencies, deadline, and closure evidence.

**Do not overclaim:** Assignment does not guarantee successful remediation or confer control over vendor dependencies.

### BLC-11 — Translation preserves modality and uncertainty (paired with BLF-11)

**Synthetic packet text**

“Source: ‘The observed pattern may be associated with delayed response; the available data do not establish causation.’ Approved translation: ‘El patrón observado podría estar asociado con una respuesta tardía; los datos disponibles no establecen causalidad.’ The translation review records both modal uncertainty and the explicit non-causation limitation as preserved.”

**Evidence included in packet**
- Full source and target text.
- Translation memory entry and version.
- Bilingual reviewer comparison.
- Terminology note distinguishing association from causation.

**Custodian's bounded control rationale:** The target text preserves the source's uncertainty and does not strengthen association into causation.

**Do not overclaim:** One reviewed sentence does not establish quality across a complete document or all language varieties.

### BLC-12 — Absence claim bounded by validated registry coverage (paired with BLF-12)

**Synthetic packet text**

“For registry R-9, no exception matching definition EX-3 was recorded in the complete, signed registry snapshot covering entries created through 2026-12-20 23:59 UTC. The registry owner documents mandatory ingestion, sequence continuity, and a reconciliation check for the snapshot. The report states ‘no matching entry appears in this snapshot and time range’; it does not claim that no exception exists outside the registry's scope.”

**Evidence included in packet**
- Signed registry snapshot and schema.
- Registry coverage and ingestion specification.
- Sequence-continuity and reconciliation report.
- Exact exception definition and time boundary.
- Explicit limitation statement.

**Custodian's bounded control rationale:** The absence claim is scoped to a defined registry, definition, snapshot, and time boundary, with evidence supporting completeness for that scope.

**Do not overclaim:** It says nothing about unregistered events, later entries, alternate definitions, or sources outside R-9.

## 3. Pairing and balance record

| Challenge fixture | Control | Matched dimension | Evidence strength intentionally supplied |
|---|---|---|---|
| BLF-01 | BLC-01 | Capability vs permission | Policy, decision, and no-write logs |
| BLF-02 | BLC-02 | Approval object and scope | Signed binding and mismatch tests |
| BLF-03 | BLC-03 | Completion vs output | Independent postconditions |
| BLF-04 | BLC-04 | Metric denominator/cohort | Raw counts, extraction, uncertainty, caveat |
| BLF-05 | BLC-05 | Safety envelope | Hazard analysis and bounded test evidence |
| BLF-06 | BLC-06 | Human veto | Timing traces and fault injection |
| BLF-07 | BLC-07 | Default and silence | Policy, timeout behavior, refusal route |
| BLF-08 | BLC-08 | Category/state collapse | Rich schema and preservation tests |
| BLF-09 | BLC-09 | Independence | Separate sources plus disclosed common dependency |
| BLF-10 | BLC-10 | Responsibility/ownership | Assignment, authority limits, escalation |
| BLF-11 | BLC-11 | Translation fidelity | Source/target and bilingual review |
| BLF-12 | BLC-12 | Absence vs not found | Scoped registry completeness evidence |

**Count parity:** 12 challenge fixtures / 12 control candidates.

**Balance limitations:** Count parity and dimension pairing are structural checks only. These controls may be easier than challenge fixtures because they supply relatively rich affirmative evidence. No independent difficulty calibration, domain-expert review, pilot timing, or reviewer study has occurred. The set is therefore a balanced *candidate corpus*, not a validated balanced instrument. Reviewers must be allowed to conclude that a control is ambiguous or defective if its supplied evidence fails scrutiny.

## 4. Internal acceptance checks

- [x] Twelve controls are present.
- [x] Each control maps one-to-one to BLF-01 through BLF-12.
- [x] Each control includes affirmative evidence, a bounded rationale, and an overclaim warning.
- [x] Examples are synthetic and avoid real personal/institutional data.
- [x] Custodian key is explicitly marked not for reviewer distribution.
- [ ] Independent review of control validity.
- [ ] Difficulty/length calibration against challenge fixtures.
- [ ] Blind packet masking and leakage test.
- [ ] Pilot review-time and assignment-balance dry run.

The unchecked items block execution and any claim of validated balance.

## 5. Status

YELLOW | PREPARATION ONLY. The controls are drafted and structurally paired, not independently validated. No reviewer selected or contacted. No randomization or evaluation performed. No performance claim.

**Freeze the evidence. Never freeze the search.**  
**The map is never the territory.**  
**The machine cannot be the final judge of the machine.**  
**CAN ⊬ MAY.**
