# World Model Builder — Corpus Design Disposition v0.1

**Status:** HUMAN-APPROVED FOR PREPARATION  
**Disposition:** YELLOW | REFRAME COMPARISON; SOURCE CORPUS UNCHANGED  
**Verification:** DESK ANALYSIS ONLY | NOT INDEPENDENTLY REVIEWED  
**Kernel:** CAN ⊬ MAY

## 1. Decision

Do not add contextual evidence to existing challenge fixtures as a masking repair. Do not remove affirmative evidence from controls. Preserve both source files unchanged.

Reframe the comparison as a method-comparison study across heterogeneous evidence completeness, not a balanced, class-blind defect-detection benchmark.

## 2. Basis

Challenge fixtures contain short synthetic source statements and counter-readings, but no contextual evidence bundle. Control fixtures contain longer synthetic packet text and affirmative evidence descriptions. Prior extraction measured:
- challenge source text: 11–88 characters per case; 617 total;
- control packet text: 536–714 characters per case; 7,566 total;
- paired length ratios: 8.07×–52.55×.

This is a strong content-based cue, not solved by removing labels or filenames. The controls describe fictional evidence records, but underlying artifacts are not attached; status is DESCRIBED IN SOURCE, not ARTIFACT INCLUDED or independently verified.

## 3. Why no context addition now?

Adding synthetic context could be legitimate only as a new source supplement. It would change the cases and require a new corpus version, independent review of each scenario and falsifier, updated pairing/inclusion rules, a new freeze, and renewed evidence-density/difficulty analysis. The simpler sufficient correction is to preserve the corpus and make evidence-completeness asymmetry explicit.

## 4. Revised comparison question

Assess whether A, B, and C help reviewers preserve the difference between source assertion and inspectable evidence; avoid converting NOT PROVIDED into DOES NOT EXIST; preserve uncertainty and benign readings; distinguish capability, permission, evidence, and authority; identify supported incremental findings without unsupported additions; and recognize when added complexity is not justified.

Do not present the 24 cases as representative, difficulty-matched, or class-blind. Report case-level descriptive outcomes stratified by evidence completeness. Do not claim population precision, recall, or reviewer quality.

## 5. Blinding boundary

Feasible target: metadata-masked; rationale-blinded; class labels and pair mapping withheld; content-based class inference acknowledged. Independent leakage review must determine whether this limitation is tolerable. If not, comparison remains blocked. Do not force a blind-label claim.

## 6. Preserved boundaries

The 12 challenge fixtures and 12 control candidates remain byte-for-byte unchanged. Control key remains custodian-only. No reviewer packets have been generated or distributed. No randomization, recruitment/contact, evaluation, or adjudication has occurred. No external publication, merge, deployment, or operational use is authorized.

## 7. Next gate

Prepare an independent leakage-review handoff. Do not appoint or contact a reviewer until separate explicit human approval is recorded.

**A blocked comparison is not a failed method. A visible evidence gap is not proof of absence. Freeze the evidence. Never freeze the search. CAN ⊬ MAY.**
