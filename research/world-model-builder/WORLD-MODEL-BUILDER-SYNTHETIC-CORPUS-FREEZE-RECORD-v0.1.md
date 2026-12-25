# World Model Builder — Synthetic Corpus Freeze Record v0.1

**Disposition:** YELLOW | DOCUMENTARY SNAPSHOT FROZEN; EVALUATION NOT AUTHORIZED  
**Freeze event:** 2026-12-22  
**Corpus:** Boundary Linguistics synthetic comparison corpus v0.1  
**Scope:** Twelve challenge fixtures + twelve paired control candidates (24 total)  
**Protocol:** Blind Evaluation Protocol v0.3  
**Verification:** Repository read-back and digest registration; no independent validation

## 1. Frozen component set

This record binds the exact source versions below as one corpus/protocol snapshot. Any content change requires a new freeze record/version; do not silently replace a component.

| Component | Repository path | SHA-256 | Size (bytes) |
|---|---|---|---:|
| Challenge fixture set (12) | `research/world-model-builder/WORLD-MODEL-BUILDER-BOUNDARY-LINGUISTICS-SYNTHETIC-FIXTURE-PACK-v0.1.md` | `9eb6aae5d8d4636eaff74ccec74ec0af11292921bca3b0fef874e9666b0d2ab6` | 15229 |
| Control fixture key (12) | `research/world-model-builder/WORLD-MODEL-BUILDER-BOUNDARY-LINGUISTICS-BALANCED-CONTROL-FIXTURES-v0.1.md` | `55598826044e0562d1f8772a4fa986c0fe7926e6f3bb830e0a98da27b7b83373` | 17229 |
| Blind evaluation protocol | `research/world-model-builder/WORLD-MODEL-BUILDER-BLIND-EVALUATION-PROTOCOL-v0.3.md` | `e725f56e8644bdd489f35afa389ed3cb1ef9f5ff9d49df36b425a365c044152f` | 17155 |

**Composition:** 12 challenge-oriented fixtures (BLF-01..12) and 12 structurally paired non-defect control candidates (BLC-01..12). One-to-one pairing is by target dimension. The control file is a custodian key and must not be distributed in reviewer packets.

## 2. What is frozen

- Exact source bytes and hashes for the three components above.
- Corpus count and pairing map as described in the control-key file.
- Protocol version, comparison conditions A/B/C, masking/randomization requirements, reviewer instructions, conflict process, adjudication sequence, analysis categories, and stop rules.

## 3. What is not established

- Equal difficulty, equal evidence density, or equivalent reviewer burden.
- Independent validity of the control rationales.
- Successful packet masking or absence of class cues.
- Feasibility of balanced reviewer allocation or sample size.
- Reviewer qualification, independence, or absence of conflicts.
- Randomization, blind review, adjudication, performance, or real-world effectiveness.

The control set is structurally paired but may be easier than the challenge set because it supplies rich affirmative evidence. Count parity is not empirical balance. The unchecked calibration and dry-run steps remain blockers to evaluation.

## 4. Change control

The snapshot is immutable by convention and digest. Corrections, additions, or deletions require a new versioned component and new freeze record. Preserve this record and the prior snapshot. Do not rewrite history or promote the corpus to a validated benchmark based on internal checks alone.

## 5. Authorization

- Reviewer selection: NOT PERFORMED.
- Reviewer contact: NOT AUTHORIZED / NOT PERFORMED.
- Randomization: NOT PERFORMED.
- Evaluation: NOT EXECUTED.
- Independent review: NOT PERFORMED.
- External publication: NOT AUTHORIZED.
- Merge/deployment: NOT AUTHORIZED.

**YELLOW | PREPARATION ONLY.** The freeze records evidence, not permission to execute.

**Freeze the evidence. Never freeze the search.**  
**The map is never the territory.**  
**The machine cannot be the final judge of the machine.**  
**CAN ⊬ MAY.**
