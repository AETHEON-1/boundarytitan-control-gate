# World Model Builder — Synthetic Corpus Freeze Record v0.2

**Disposition:** YELLOW | CORRECTED DOCUMENTARY SNAPSHOT; EVALUATION NOT AUTHORIZED  
**Freeze event:** 2026-12-22  
**Corpus:** Boundary Linguistics synthetic comparison corpus v0.1 (source files unchanged)  
**Scope:** Twelve challenge fixtures + twelve paired control candidates (24 total)  
**Protocol:** Blinded Comparative Review Protocol v0.4  
**Packet schema:** Common Source-Faithful Case Packet Schema v0.1  
**Verification:** Repository read-back and SHA-256/UTF-8 byte-count reconciliation; no independent validation

## 1. Supersession and preservation

This record v0.2 supersedes freeze record v0.1 only as the current corrected documentary snapshot. The earlier v0.1 record remains in repository history. Protocol v0.3 remains preserved unchanged as historical evidence. The source challenge and control fixtures remain byte-for-byte unchanged.

The v0.1 record incorrectly paired the v0.3 digest with the v0.2 byte count, and protocol v0.3 retained a stale v0.2 freeze-status sentence. This record corrects those inconsistencies by binding protocol v0.4 with its own verified digest and UTF-8 byte count.

## 2. Frozen component set

| Component | Repository path | SHA-256 | Size (UTF-8 bytes) |
|---|---|---|---:|
| Challenge fixture set (12) | research/world-model-builder/WORLD-MODEL-BUILDER-BOUNDARY-LINGUISTICS-SYNTHETIC-FIXTURE-PACK-v0.1.md | 9eb6aae5d8d4636eaff74ccec74ec0af11292921bca3b0fef874e9666b0d2ab6 | 15229 |
| Control fixture key (12; custodian-only) | research/world-model-builder/WORLD-MODEL-BUILDER-BOUNDARY-LINGUISTICS-BALANCED-CONTROL-FIXTURES-v0.1.md | 55598826044e0562d1f8772a4fa986c0fe7926e6f3bb830e0a98da27b7b83373 | 17229 |
| Protocol v0.4 | research/world-model-builder/WORLD-MODEL-BUILDER-BLIND-EVALUATION-PROTOCOL-v0.4.md | bbe2a18205b496f2d43b6d4037afadf4e258e97020117ac0bd6f9c14cdbfca83 | 19483 |
| Common packet schema v0.1 | research/world-model-builder/WORLD-MODEL-BUILDER-COMMON-SOURCE-FAITHFUL-PACKET-SCHEMA-v0.1.md | e6f597183cfe297a2a39648b67d904ebce5317f40eeea0d15d4376b202b86a76 | 6374 |

## 3. Scope of this freeze

This record freezes the exact source fixture files and the protocol/schema documents governing future packet preparation. It does not freeze or create reviewer packets, opaque IDs, random assignments, seeds, or distributions.

Composition remains 12 challenge-oriented fixtures (BLF-01..12) and 12 structurally paired control candidates (BLC-01..12). Pairing is by target dimension only. The control file remains a custodian key and must not be distributed to reviewers.

## 4. What is not established

- Equal difficulty, equivalent evidence density, or equal reviewer burden.
- Independent validity of control rationales.
- Class blindness; content-based class inference remains possible.
- Successful packet generation, masking, leakage review, or assignment dry-run.
- Any performance, precision, recall, reviewer-quality, or real-world effectiveness claim.

The design is metadata-masked and rationale-blinded only. Comparison is reframed across heterogeneous evidence completeness. Independent leakage review remains NOT PERFORMED.

## 5. Verification boundaries

Byte counts are UTF-8 byte counts. SHA-256 values bind exact file bytes. The manifest separately records each artifact. A digest match establishes byte identity only, not semantic correctness, independent validity, or suitability for evaluation.

Any source fixture change requires a new corpus version and freeze record. Any protocol or packet-schema change requires a new version and freeze record. Never overwrite a frozen artifact.

## 6. Execution and authority

No reviewer packets have been generated or distributed. No randomization, recruitment, reviewer contact, evaluation, or adjudication has occurred. Reviewer selection and exact outreach require separate explicit human approval. Independent leakage review is a precondition to considering execution, not authorization to recruit or execute.

No external publication, merge, deployment, or operational use is authorized by this record.

**Freeze the evidence. Never freeze the search. CAN ⊬ MAY.**
