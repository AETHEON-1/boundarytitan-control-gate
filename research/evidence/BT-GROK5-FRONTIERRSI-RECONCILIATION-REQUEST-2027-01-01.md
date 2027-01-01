# BT-GROK5-INDEPENDENT-AUDIT-001 — FrontierRSI v1.2 reconciliation outreach

**Record type:** Sent outreach / exact message copy  
**Disposition:** SENT; recipient receipt, response and acceptance not established  
**Research state:** Preliminary; no implementation authorized

## Dispatch metadata

- **Sent:** 2027-01-01 22:04:48 UTC
- **From:** michaelcates25@gmail.com
- **To:** frontier-rsi@abundant.ai
- **Subject:** Request for FrontierRSI v1.2 trial-level reconciliation and raw artifact provenance
- **Gmail message ID:** `1a2d348b841caf51`
- **Gmail thread ID:** `1a2d348b841caf51`
- **Gmail record:** https://mail.google.com/mail/?authuser=michaelcates25@gmail.com#all/thread-f:1886221592759676753
- **Recipient provenance:** The FrontierRSI official website lists `frontier-rsi@abundant.ai` as its contact address for contributors and collaborators: https://frontier-rsi.org/
- **Attachments:** None
- **CC/BCC:** None
- **Delivery/receipt:** Not independently established by the SENT label; no reply recorded in this dispatch operation.

## Purpose

Request trial-level reconciliation for all 2,016 v1.2 score records, reasons for the 105 `failed` statuses, identifiers and custody history for nine externally reported unavailable trajectories, a stable score-to-artifact mapping, status-schema clarification, and controlled independent access where public disclosure is not possible.

The request does not presume misconduct or invalidity. It distinguishes reproduction of score arithmetic from reproduction of the underlying execution evidence.

## Exact message as sent

Hello FrontierRSI team,

I am conducting an independent research audit of FrontierRSI v1.2, with particular attention to trial-level reproducibility, failure accounting, trajectory provenance and the relationship between published scores and underlying execution records.

The published v1.2 data snapshot contains 2,016 model-task trial records across 24 tasks and 21 model configurations. An independent recomputation of the published 30% reward-window scoring formula reproduced all 2,016 published reward values.

However, reproducing the score arithmetic does not establish the provenance or operational validity of every underlying trial.

The published trial records include 105 entries with a `failed` status, 16 refusals and one invalidated trial. An external audit also reports nine unavailable trajectories. In addition, some score-to-trajectory associations appear ambiguous when matching is performed using model, task and reward rather than a stable trial identifier.

I am requesting the underlying records and explanations necessary to resolve these discrepancies.

### 1. Complete trial register

Please provide a complete machine-readable register for all 2,016 model-task trial records, including:

- A globally unique, immutable trial or run identifier.
- Model name, exact checkpoint or model version, and configuration.
- Task identifier and task version.
- Execution status, using the original status vocabulary.
- Raw reward and final published reward.
- Start and completion timestamps, including timezone.
- Execution environment and harness version.
- Grader version and grading record identifier.
- Raw trajectory or artifact identifier.
- Retry, rerun, invalidation or replacement relationships.
- Any exclusions or post-run corrections.

Please identify whether a stable trial identifier exists in the original execution system and, if so, explain why it is not included in the published score snapshot.

### 2. Reconciliation of the 105 failed statuses

For each of the 105 records marked `failed`, please provide:

- The precise stage at which execution failed.
- The underlying failure classification.
- Error messages, logs and exit codes.
- Whether the agent began substantive task execution.
- Whether the failure was attributable to the agent, environment, infrastructure, grader, timeout, resource exhaustion or another cause.
- Whether a retry occurred and, if so, its identifier and outcome.
- Whether the record contributed zero reward, was excluded, or was otherwise treated specially.
- The policy used to distinguish failed execution from unsuccessful task performance.

Please do not aggregate these into a single failure category where the underlying causes differ.

### 3. Reconciliation of the nine unavailable trajectories

Please provide the stable identifiers for the nine trials whose trajectories were reported as unavailable in the external audit.

For each, please state:

- Whether the trajectory was originally captured.
- Whether it was retained in the original artifact store.
- Whether it was deleted, expired, moved, access-restricted or never successfully written.
- The date and reason for any loss or access restriction.
- Whether a hash, metadata record, partial trajectory or execution log remains.
- Whether the published score can be independently checked without the original trajectory.

Please distinguish an artifact that does not exist from one that exists but could not be retrieved by the auditor.

### 4. Stable score-to-artifact mapping

Please provide a mapping manifest connecting every published score record to its original execution record and raw artifact.

The mapping should use immutable identifiers, not model/task/reward matching or approximate numerical joins.

For each relationship, please provide:

- Published score-record identifier.
- Original trial identifier.
- Trajectory identifier.
- Artifact content hash.
- Grader execution identifier.
- Any intermediate transformation or aggregation record.

If an artifact has been transformed, compressed, redacted or reconstructed, please retain the original identifier and describe the transformation.

### 5. Distinction between execution status and task outcome

The external audit identified a separate Oddish metadata layer in which runner status and benchmark outcome appear to be represented by different fields.

Please clarify:

- The formal meaning of each status and outcome field.
- Whether `success` means successful execution, successful task completion, or both.
- How a trial can have successful runner status but an unsuccessful task outcome.
- How refusals, invalidations and infrastructure failures are represented across the two systems.
- Whether there is a documented authoritative mapping between the Oddish execution records and FrontierRSI score records.

Please provide the relevant schema and status-transition documentation.

### 6. Artifact custody and retention

Please describe the custody chain for original trial artifacts, including:

- The system that generated each trajectory.
- The original artifact store and retention policy.
- Whether artifacts were immutable after capture.
- Who or what could modify, replace or delete them.
- Whether access and modification events were logged.
- How artifact hashes were generated and verified.
- Whether the public snapshot was generated directly from the original execution records.
- Whether any records were reconstructed or manually corrected before publication.

Please provide available manifests, logs or attestations supporting these statements.

### 7. Reproduction and independent access

Please identify what materials an independent reviewer can access to verify:

- The original task execution.
- The trajectory and tool-call sequence.
- The grader's decision.
- The published reward calculation.
- The relationship between the original run and the published score.

If any materials cannot be disclosed publicly, please identify whether controlled access can be provided to an independent reviewer under appropriate confidentiality arrangements.

Please also identify any records that no longer exist, rather than treating unavailable records as though they were successfully reviewed.

### 8. Requested response format

A machine-readable CSV or JSON trial register, an artifact mapping manifest, the relevant schema documentation, and a concise written explanation of exceptions would be the most useful response.

For every requested item that cannot be supplied, please state:

1. Whether it ever existed.
2. Whether it still exists.
3. Why it cannot be supplied.
4. What alternative evidence is available.
5. Whether the absence affects reproducibility or interpretation.

The purpose of this request is not to presume that a missing record indicates misconduct, nor to presume that a published score is invalid. It is to establish whether each reported result can be traced to a specific execution, artifact and grading decision.

The governing distinction is straightforward: reproducing a score is not the same as reproducing the evidence that produced it.

Thank you for your consideration.

Regards,

Independent FrontierRSI v1.2 research audit
BT-GROK5-INDEPENDENT-AUDIT-001

## Boundary and custody status

- This file is a record of the message actually sent, not evidence of recipient receipt or substantive review.
- No benchmark data was modified.
- No research implementation, benchmark rerun, or external reviewer engagement was authorized by this dispatch.
- No repository action is implied by the email.
- This outreach record is separate from the audit's evidence and analysis.
- Preserve subsequent replies as separate records; do not overwrite this sent-message copy.

**Governing invariant:** CAN ⊬ MAY.
