# BT-FRSI-001 — FrontierRSI Evidence Reconciliation Protocol

**Status:** PROPOSED PROTOCOL — NOT EXECUTED  
**Version:** 0.1  
**Parent instrument:** BT-FRSI-001  
**Disposition:** YELLOW | PREREGISTRATION AND INDEPENDENT CHALLENGE REQUIRED

## 1. Objective

Establish whether FrontierRSI's published claims can be reconstructed from original evidence and whether the resulting conclusions remain within the demonstrated scope of the benchmark.

This protocol is an evidence examination, not a benchmark competition.

## 2. Evidence acquisition sequence

### E-001 — Version identity
Record exact repository URLs, commit identifiers, task versions, grader versions, scoring configurations, and publication dates.

### E-002 — Archive custody
Acquire the complete v1.2 trial archive where accessible. Record the original URL, retrieval method, retrieval time, file inventory, native metadata, cryptographic hashes, and any access or extraction failures.

Never substitute a later mirror or reconstructed archive without preserving its distinct provenance.

### E-003 — Trial inventory
Reconcile the archive against the expected task/model/trial structure. Record missing, duplicate, malformed, refused, failed, invalidated, and excluded records independently.

### E-004 — Score reconstruction
Reconstruct each trial score from the applicable raw measurements, task-specific formula, reference value, cutoff, scoring window, grader version, and adjudication status.

Preserve both the original and corrected result.

### E-005 — Aggregate reconstruction
Rebuild task scores, category contributions, model averages, and published leaderboard values. Document rounding, weighting, missing-data treatment, and every discrepancy.

### E-006 — Grader history
Compare historical grader revisions. Identify changes to task instructions, protected interfaces, runtime behavior, integrity checks, measurement procedures, scoring logic, and evaluation environments.

### E-007 — Reward-hacking adjudication
For every identified allegation, preserve:
- original trial and artifact;
- alleged exploit mechanism;
- relevant grader behavior;
- publisher ruling and rationale;
- score before and after adjudication;
- structural correction, if any;
- independent reproduction status;
- unresolved alternative explanations.

Do not assume the published examples exhaust the possible exploit space.

### E-008 — Independent review
Record the exact benchmark version reviewed, materials available, source coverage, reviewer independence basis, methods, reproduction scripts, findings, limitations, and unresolved objections.

A review of v1.1 is not automatically a review of v1.2.

### E-009 — Sensitivity analysis
Recalculate results under reasonable alternative scoring windows, category weights, and statistical assumptions. Keep the publisher's official result separate from exploratory alternatives.

### E-010 — Claim boundary
Map every material conclusion to its supporting evidence and identify claims that exceed the benchmark's tested scope.

## 3. Trial reconciliation record

Each trial record should contain, where available:

- archive record identifier;
- benchmark version;
- task identifier and task category;
- model identifier and model version;
- trial number;
- source artifact location;
- source and environment fingerprints;
- raw measurements;
- original grader version;
- original score;
- corrected grader version;
- corrected score;
- validity and adjudication status;
- exclusion or refusal reason;
- evidence custody record;
- reconstruction status;
- independent reproduction status;
- discrepancy identifiers;
- reviewer notes.

Unknown values remain explicitly unknown. Missing values must not silently become zero.

## 4. Discrepancy classifications

Use the following classifications:

- `UNRESOLVED`: evidence does not currently settle the issue.
- `REPRODUCED`: the stated result has been independently reproduced under documented conditions.
- `CONTRADICTED`: available evidence conflicts with the claim.
- `CORRECTED`: a prior record or interpretation has been superseded, with history preserved.
- `NOT LOCATED`: the requested evidence was not located through documented searches.
- `NOT ACCESSIBLE`: evidence is identified but could not be accessed.
- `NOT PROVIDED`: the relevant custodian has not supplied the requested evidence.
- `OUT OF SCOPE`: the claim cannot be tested by this instrument as currently defined.

These labels describe evidence status. They do not assign blame or confer authority.

## 5. Independent challenge questions

An independent reviewer should be able to answer:

1. What evidence would disprove the instrument's current conclusions?
2. Can the published leaderboard be reconstructed without relying on publisher-generated aggregate values?
3. Are all score-affecting grader changes represented in the historical record?
4. Could an unrecognized reward exploit produce a valid-looking result?
5. Are task weights and scoring windows defensible for the claims being made?
6. Do the tested tasks represent the capability category attributed to them?
7. What evidence would establish transfer beyond the evaluated models, tasks, or hardware?
8. What would be required to measure recursive compounding?
9. Does the independent reviewer have access to sufficient original evidence?
10. Can the reviewer reject the instrument itself without losing the ability to preserve and publish contradictory findings?

## 6. Independence requirements

The reviewer must disclose:
- relevant financial, professional, institutional, and authorship conflicts;
- access limitations;
- use of AI-assisted review;
- dependence on publisher-provided summaries or tooling;
- whether the reviewer independently acquired or reconstructed source evidence;
- whether another party reproduced the review.

Independence is a property to demonstrate, not a label to assume.

## 7. Recursive improvement boundary

This protocol does not claim to measure recursive compounding.

A separate experiment would be required to test whether inherited improvements produce additional capability beyond fresh-start, sham-inheritance, and appropriately resourced human-research controls.

Any such experiment requires a separate preregistered protocol, independent evaluation, preserved lineage, and explicit human authorization for consequential actions.

## 8. Preservation and reporting

Publish the evidence inventory, reconstruction method, discrepancy register, and limitations alongside any conclusions.

Preserve negative findings, failed retrievals, invalidated results, and reviewer disagreement.

Do not convert incomplete evidence into a positive or negative certification.

**Freeze the evidence. Never freeze the search.**

CAN ⊬ MAY. ⚒
