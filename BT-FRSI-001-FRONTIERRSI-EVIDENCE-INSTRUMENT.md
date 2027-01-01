# BT-FRSI-001 — FrontierRSI Evidence Integrity and Independent Challenge Instrument

**Status:** PLACED ON REVIEW BRANCH — NOT MERGED  
**Disposition:** YELLOW | EVIDENCE RECONCILIATION INCOMPLETE | INDEPENDENT v1.2 CHALLENGE PENDING  
**Version:** 0.1  
**Governing invariant:** CAN ⊬ MAY  
**Instrument class:** Research / evidence integrity / independent challenge  
**Authority:** Observation and documentation only. No benchmark certification, external submission, implementation, or deployment authority.

## Approved research position

FrontierRSI has made substantial empirical progress toward measuring AI research and engineering capability.
Its v1.1 history demonstrates why independent challenge matters. Its v1.2 changes demonstrate that benchmark design remains revisable. Its published methodology openly acknowledges that recursive compounding has not yet been measured.
The next contribution should therefore be an evidence instrument, not a competing leaderboard.
The standard must apply to the benchmark, its publisher, its independent reviewers and BoundaryTitan itself.
Reality tests capability. It does not confer authority.
Evidence integrity is not reality integrity.
The machine cannot be the final judge of the machine.
CAN ⊬ MAY.
Freeze the evidence. Never freeze the search. ⚒

## 1. Purpose

Create a reproducible evidence instrument for examining benchmark claims, trial records, scoring, grader behavior, reward-hacking adjudication, independent review, and the limits of conclusions drawn from FrontierRSI.

This instrument does not attempt to rank models, replace FrontierRSI, or establish a competing measure of recursive self-improvement.

It asks whether the evidence supporting benchmark conclusions is complete, traceable, reconstructable, independently challengeable, and appropriately limited.

## 2. Research questions

1. Can published aggregate results be reconstructed from preserved trial-level evidence?
2. Can every score be traced to the exact task, trial, grader version, scoring configuration, and relevant environment?
3. Are failed, refused, invalid, invalidated, excluded, and corrected trials preserved and accounted for?
4. Can reward-hacking findings be independently reproduced, challenged, and traced through adjudication?
5. Are changes between benchmark versions documented sufficiently to identify what changed and why?
6. Does independent review cover the actual version and evidence being relied upon?
7. Do the conclusions remain valid under reasonable alternative scoring windows, weights, and statistical assumptions?
8. Which claims exceed the benchmark's demonstrated measurement scope?
9. Does the benchmark measure recursive compounding, or only performance on bounded tasks?
10. Can the instrument itself be independently challenged and shown to be wrong?

## 3. Scope

The initial examination covers:

- FrontierRSI v1.1 and its published review history.
- FrontierRSI v1.2 and its published methodology.
- Public task implementations and scoring configurations.
- Published trial archives and trial-level outcomes.
- Historical grader and scoring changes.
- Reward-hacking reports, rulings, reversals, and corrections.
- Independent review materials and reproduction scripts.
- Claims concerning recursive improvement and generalization.

The instrument must distinguish public evidence from private, unavailable, inaccessible, unverified, or unprovided evidence.

## 4. Preliminary evidence position

The following observations are carried forward from the initial investigation. They are not a completed independent audit.

| Evidence area | Current observation | Limitation |
|---|---|---|
| v1.2 task coverage | 24 tasks reported | Only 8 task implementations publicly inspected |
| Published trials | 2,016-trial archive located by reference | Archive not acquired or authenticated |
| Valid submissions | 1,895 reported | Raw trial-level reconciliation incomplete |
| Scoring configurations | 8 of 8 public task configurations matched published reference and cutoff values at displayed precision | Does not reconstruct raw scores or aggregate leaderboard |
| Reward hacking | Published examples and corrections identified | Complete trial-by-trial adjudication not independently reconstructed |
| Historical independent review | OBR review of v1.01 and v1.1 located | No v1.2 OBR review established |
| Recursive compounding | Publisher acknowledges it is not measured | No empirical compounding conclusion established |

A missing artifact is not evidence that the artifact does not exist.

## 5. Evidence integrity requirements

Every material claim must be traceable through the following distinctions:

1. **Original evidence:** source artifact, native metadata, original location, version, and custody.
2. **Handoff evidence:** exact transferred copy, transfer date, sender, recipient, and integrity fingerprint.
3. **Reconstructed evidence:** methods, code, assumptions, transformations, and reproducibility record.
4. **Independent challenge:** reviewer identity or documented independence basis, materials received, methods, findings, and unresolved objections.

A summary, leaderboard, reviewer conclusion, or model-generated explanation cannot substitute for the underlying evidence.

Preserve:
- successful and unsuccessful trials;
- refusals, invalidations, exclusions, and zero-scoring outcomes;
- original and corrected grader results;
- reward-hacking allegations and adjudication history;
- configuration and source revisions;
- raw measurements, logs, seeds, and environment metadata;
- missing artifacts and failed retrieval attempts;
- disagreements, corrections, and unresolved discrepancies.

Preservation does not imply endorsement.

## 6. Universal challengeability

The same standard applies to:

- FrontierRSI and its benchmark design;
- the benchmark publisher and its claims;
- independent reviewers and their methods;
- the evidence instrument and its classifications;
- BoundaryTitan and its own research conclusions.

No participant receives an exemption from independent challenge.

Reviewers must be able to reject the instrument's categories, methods, assumptions, conclusions, and relevance. Contradictory evidence must receive the same preservation protections as supporting evidence.

## 7. Required instrument outputs

The instrument must produce:

1. Version and source identity register.
2. Trial archive inventory and integrity manifest.
3. Trial-level score reconstruction ledger.
4. Grader and scoring revision history.
5. Reward-hacking adjudication ledger.
6. Exclusion, refusal, failure, and correction register.
7. Statistical sensitivity and weighting analysis.
8. Independent review coverage matrix.
9. Claim-to-evidence traceability matrix.
10. Unresolved discrepancy register.
11. Limitations and uncertainty statement.
12. Independent challenge and response record.

## 8. Interpretation boundary

A reproducible score is evidence about performance under a specified evaluation.

It is not, by itself, evidence of:
- general intelligence;
- reliable performance outside the evaluated task conditions;
- transfer to other models, hardware, or environments;
- sustained recursive improvement;
- autonomous research competence across arbitrary domains;
- safe or beneficial deployment;
- permission or authority to act.

Benchmark performance does not establish authority.

## 9. Explicit exclusions

This instrument does not:

- create a competing leaderboard;
- certify FrontierRSI or its publisher;
- certify an independent reviewer;
- claim that the benchmark is invalid;
- claim that the benchmark is complete;
- infer that inaccessible evidence does not exist;
- authorize autonomous experimentation or deployment;
- authorize external submission or communication;
- establish that recursive compounding has or has not been achieved.

## 10. Completion criteria

The evidence instrument cannot be represented as complete until:

- the relevant archive is acquired or its unavailability is precisely documented;
- archive integrity and provenance are assessed;
- trial-level results are reconciled against published scores;
- historical grader and scoring revisions are traced;
- reward-hacking rulings and corrections are reconstructed;
- reviewer coverage and independence limitations are documented;
- material discrepancies are preserved;
- an independent party can reproduce or challenge the findings;
- the instrument itself has undergone independent challenge.

A successful local reconstruction is not independent verification.

## 11. Current disposition

**YELLOW — RESEARCH PREPARATION; EVIDENCE RECONCILIATION NOT EXECUTED**

The initial investigation has identified substantial public evidence and several concrete audit pathways. It has not completed the trial archive reconstruction, authenticated the complete v1.2 evidence set, or obtained an independent v1.2 review.

Repository placement is recorded on the review branch. No implementation, benchmark execution, external submission, or merge is implied by this document.

**Governing rules:**

Reality tests capability. It does not confer authority.

Evidence integrity is not reality integrity.

The machine cannot be the final judge of the machine.

CAN ⊬ MAY.

Freeze the evidence. Never freeze the search. ⚒
