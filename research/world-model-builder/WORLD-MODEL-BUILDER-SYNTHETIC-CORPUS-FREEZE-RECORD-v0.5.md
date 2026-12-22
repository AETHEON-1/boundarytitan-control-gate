# World Model Builder — Synthetic Corpus Freeze Record v0.5

**Disposition:** YELLOW | CORRECTED DOCUMENTARY SNAPSHOT; EVALUATION NOT AUTHORIZED  
**Freeze event:** 2026-12-22  
**Corpus:** Boundary Linguistics synthetic comparison corpus v0.1 (source files unchanged)  
**Scope:** Twelve challenge fixtures + twelve paired control candidates (24 total)  
**Protocol:** Blinded Comparative Review Protocol v0.6  
**Packet schema:** Common Source-Faithful Case Packet Schema v0.1  
**Related handoff:** Independent Leakage Review Handoff v0.3  
**Verification:** Exact repository read-back, UTF-8 byte-count check, and SHA-256 reconciliation; no independent validation

## 1. Supersession and preserved documentary failures

This record v0.5 supersedes freeze record v0.4 only as the current corrected documentary snapshot. Freeze records v0.2, v0.3, and v0.4 remain unchanged as historical artifacts.

Freeze record v0.3 correctly recorded the repository-read-back SHA-256 for Protocol v0.5 as `47d39cecb9aa0037922ac9b8d48b35a0b5e5f6e883cf105907732a10749fbdcf`. Freeze record v0.4 later embedded the stale value `7172f218717c11933b09051e3e8aced0777ab430d03ba341f943d0523efbbae0`, despite the manifest and exact read-back continuing to identify `47d39cecb9aa0037922ac9b8d48b35a0b5e5f6e883cf105907732a10749fbdcf` for the 19,604-byte Protocol v0.5 file. The reason the stale value re-entered v0.4 is not established.

Protocol v0.5 also carried an internal title identifying itself as v0.4. Protocol v0.6 corrects that title and documents the correction; Protocol v0.5 remains unchanged. This record binds the exact Protocol v0.6 bytes below. No source challenge or control fixture was changed.

## 2. Read-back-bound component set

| Component | Repository path | SHA-256 | Size (UTF-8 bytes) |
|---|---|---|---:|
| Challenge fixture set (12) | research/world-model-builder/WORLD-MODEL-BUILDER-BOUNDARY-LINGUISTICS-SYNTHETIC-FIXTURE-PACK-v0.1.md | 9eb6aae5d8d4636eaff74ccec74ec0af11292921bca3b0fef874e9666b0d2ab6 | 15229 |
| Control fixture key (12; custodian-only) | research/world-model-builder/WORLD-MODEL-BUILDER-BOUNDARY-LINGUISTICS-BALANCED-CONTROL-FIXTURES-v0.1.md | 55598826044e0562d1f8772a4fa986c0fe7926e6f3bb830e0a98da27b7b83373 | 17229 |
| Protocol v0.6 | research/world-model-builder/WORLD-MODEL-BUILDER-BLIND-EVALUATION-PROTOCOL-v0.6.md | a864857b75e506504e5d1320177f9ee98b1e0c11ee96c84522d5b8d4b3a9f109 | 20415 |
| Common packet schema v0.1 | research/world-model-builder/WORLD-MODEL-BUILDER-COMMON-SOURCE-FAITHFUL-PACKET-SCHEMA-v0.1.md | e6f597183cfe297a2a39648b67d904ebce5317f40eeea0d15d4376b202b86a76 | 6374 |
| Independent leakage review handoff v0.3 | research/world-model-builder/WORLD-MODEL-BUILDER-INDEPENDENT-LEAKAGE-REVIEW-HANDOFF-v0.3.md | 9cd36700a9e2d3d5755d60cb92b11754887cb9ce3a7a1600d13f131515dbccf9 | 6207 |

## 3. Scope and limitations

This record binds the exact source fixtures and documentary specifications listed above. It does not create or freeze reviewer packets, opaque IDs, random assignments, seeds, or distributions.

The 12 challenge fixtures and 12 control candidates are structurally paired by target dimension only. Pairing and count parity do not establish equivalent difficulty, evidence density, or independent control validity. Class blindness is not established; content-based inference remains possible. The controls describe synthetic evidence, but underlying artifacts are not attached for independent inspection.

SHA-256 and byte-count matches establish byte identity of the listed files only. They do not establish semantic correctness, independent validity, methodological suitability, or real-world effectiveness.

## 4. Verification boundaries

The listed digests and byte counts are calculated against exact repository-read-back text. Any source fixture change requires a new corpus version and freeze record. Any protocol, schema, or handoff change requires a new version and corresponding documentary reconciliation. Never overwrite a frozen artifact.

## 5. Execution and authority

No reviewer packets have been generated or distributed. No randomization, recruitment, reviewer contact, evaluation, or adjudication has occurred. Reviewer selection and exact outreach require separate explicit human approval. Independent leakage review is a precondition to considering execution, not authorization to recruit or execute.

No external publication, merge, deployment, or operational use is authorized by this record.

**Freeze the evidence. Never freeze the search. CAN ⊬ MAY.**
