# World Model Builder — Masking and Evidence-Density Dry-Run v0.1

**Status:** PREPARATION VALIDATION RECORD  
**Disposition:** YELLOW | CLASS-BLIND MASKING NOT PASSED; REFRAMED DESIGN PENDING INDEPENDENT REVIEW  
**Verification:** READ-ONLY SOURCE ANALYSIS; NO PACKET GENERATION  
**Source head:** 3280569e4914add9ffd4343618d63afdc7bb473c  
**Source corpus:** Challenge fixture pack v0.1 + control fixture key v0.1  
**Kernel:** CAN ⊬ MAY

## 1. Scope and non-actions

This dry-run re-fetched the two frozen source files and tested their structure, source text lengths, evidence-description density, visible metadata, synthetic identifiers, and the proposed common schema's masking requirements.

No reviewer packets were generated. No packet transformations were written to disk or repository. No opaque IDs, randomization, assignments, or reviewer-facing materials were created. No reviewer was selected or contacted. No recruitment, distribution, evaluation, or adjudication occurred.

## 2. Structural checks

| Check | Result | Evidence |
|---|---|---|
| Challenge fixture count | PASS | 12 BLF sections located |
| Control candidate count | PASS | 12 BLC sections located |
| Pair count parity | PASS | 12 structural pairs; pairing is by target dimension |
| Challenge benign counter-readings | PASS | Present in all 12 challenge sections |
| Control rationale fields | PASS | Present in all 12 control sections |
| Control overclaim warnings | PASS | Present in all 12 control sections |
| Source-context equivalence | NOT ESTABLISHED | Challenge fixtures contain no evidence bundle; controls contain affirmative evidence descriptions |
| Independent control validity | NOT TESTED | No independent review |

These are structural checks, not validation of difficulty or truth.

## 3. Length and evidence-density measurements

Challenge source excerpt lengths: **11–88 characters**, **617 characters total**.

Control packet-text lengths, including the evidence list: **536–714 characters**, **7,566 characters total**. Within the control total, synthetic packet prose accounts for **5,012 characters** and evidence-list text for **2,542 characters**.

Paired control/challenge length ratios:

| Pair | Challenge chars | Control chars | Ratio |
|---:|---:|---:|---:|
| 01 | 88 | 710 | 8.07× |
| 02 | 11 | 578 | 52.55× |
| 03 | 67 | 698 | 10.42× |
| 04 | 40 | 653 | 16.32× |
| 05 | 46 | 714 | 15.52× |
| 06 | 38 | 641 | 16.87× |
| 07 | 71 | 622 | 8.76× |
| 08 | 46 | 598 | 13.00× |
| 09 | 47 | 553 | 11.77× |
| 10 | 52 | 610 | 11.73× |
| 11 | 62 | 536 | 8.65× |
| 12 | 49 | 653 | 13.33× |

The control text is between 8.07× and 52.55× the paired challenge source excerpt. The difference is material. It cannot be corrected by metadata removal alone.

## 4. Metadata and identifier findings

The source files contain explicit metadata that must not enter reviewer-facing content:
- Challenge IDs BLF-01..12; target distinctions; expected challenge; benign counter-reading; falsifier; baseline mapping; potential increment.
- Control IDs BLC-01..12 and explicit pairing labels; evidence headings; custodian rationales; overclaim warnings.

Synthetic identifier inventory found in control packet/evidence text:
**SVC-17, APR-204, R-8, MIG-44, OPS-LEAD-2, E-42, R-9, EX-3.**

These are fictional identifiers, not personal data. If future packets are generated, identifiers must be consistently pseudonymized where they reveal source identity or create recognizable cross-field cues. Do not replace them now because no packet set is being generated.

## 5. Class-cue test

**Class-blindness test: FAILED / NOT ACHIEVABLE BY METADATA MASKING ALONE.**

The current source material carries a direct evidence-density cue:
- 12/12 challenge fixtures provide a short source statement without an evidence bundle.
- 12/12 controls provide a longer synthetic packet text and affirmative evidence list.
- The controls explicitly describe evidence artifacts/records; the underlying artifacts are not attached for independent inspection.

A reviewer may infer the intended class from substantive content even after all labels and author notes are removed. This is not merely a filename leak. It is an intrinsic feature of the current source corpus.

The appropriate correction is not to fabricate challenge evidence or strip control evidence. The protocol now claims metadata masking and rationale blinding only, acknowledges content-based class inference, and reframes the research question around method performance across heterogeneous evidence completeness.

## 6. Common-schema checks

The common schema v0.1 specifies a 14-field envelope, common field order, explicit empty states, separate source and custodian layers, and distinct evidence states:
- ASSERTED IN SOURCE
- DESCRIBED IN SOURCE
- ARTIFACT INCLUDED
- NOT PROVIDED
- NOT ESTABLISHED
- NOT TESTED
- NOT APPLICABLE

The schema correctly prohibits treating DESCRIBED IN SOURCE as ARTIFACT INCLUDED and NOT PROVIDED as DOES NOT EXIST.

**Schema implementation test: NOT EXECUTED.** No actual packet was constructed. The schema is a design specification only. Exact source-excerpt preservation, field parity, metadata removal, and identifier masking must be tested on a non-distributed dummy transformation after independent review and explicit approval.

## 7. Determination

- The original class-blind masking objective is **NOT PASSED**.
- Metadata masking and rationale blinding are **SPECIFIED, NOT TESTED**.
- The source corpus remains unchanged and frozen as evidence, not certified as a valid benchmark.
- The comparison is reframed as a method-comparison study across heterogeneous evidence completeness.
- No additional synthetic context was added to the challenge fixtures.
- Independent leakage review remains **NOT PERFORMED** and is required before any execution gate is considered.

If independent review concludes that content-based class inferability invalidates the revised question, the study remains HOLD / NOT EXECUTABLE. Do not force the design through.

## 8. Preserved failures and limits

This report preserves the prior class-cue failure and evidence-density measurements. It does not establish control validity, difficulty equivalence, reviewer performance, method superiority, real-world effectiveness, or completeness.

During preparation of the corrected manifest, an initial temporary SHA-256 helper failed its known-answer test before any repository write. That implementation was discarded; the corrected helper passed the standard abc known-answer vector before digest registration. No incorrect digest was committed.

No reviewer packets generated or distributed. No reviewer recruitment/contact. No randomization or evaluation. No merge, deployment, or external publication.

**Freeze the evidence. Never freeze the search. CAN ⊬ MAY.**
