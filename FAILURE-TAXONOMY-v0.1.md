# Failure Taxonomy v0.1

**Status:** WORKING CLASSIFICATION VOCABULARY | **Disposition:** YELLOW | PREPARATION ONLY

## Purpose

Classify observed operational failures. Keep three layers distinct: F-01 through F-35 in `16-THREAT-AND-FAILURE-MODEL.md` are threat scenarios; FM-001 onward in EC-MIKA are candidate failure mechanisms; FT-01 onward here are operational failure classes. One case may carry all three when supported, but a class label does not establish a causal mechanism. The Encyclopedia preserves individual cases; existing ControlEventRecord, EvaluationRecord and evidence references remain the record substrate.

## Classes

| ID | Class | Meaning | Not proof of |
|---|---|---|---|
| FT-01 | SOURCE / RETRIEVAL FAILURE | Source not located, reached, retrieved or read under declared scope. | Source nonexistence. |
| FT-02 | CALCULATION / TOOL FAILURE | Script, formula or measurement tool produces invalid output or fails its known-answer test. | Target-system defect. |
| FT-03 | RECORD / INTEGRITY-METADATA DIVERGENCE | Recorded identity, size, digest, inventory or revision differs from observed object. | Malicious tampering. |
| FT-04 | SCOPE / EXECUTION-CONTEXT MISMATCH | Tested object, checkout, environment, branch or version differs from declared scope. | Causation unless demonstrated. |
| FT-05 | SEQUENCING / ATOMICITY FAILURE | Related updates expose inconsistent intermediate state because they were not applied together. | Verifier defect. |
| FT-06 | TEST / EXPERIMENT FAILURE | Valid test execution fails its declared criterion. | Product failure if test/oracle invalid. |
| FT-07 | TEST INVALIDITY | Setup, oracle, inputs or measurement cannot support intended inference. | PASS or FAIL of target. |
| FT-08 | IMPLEMENTATION / RUNTIME FAILURE | Executable behavior violates an established requirement under a valid bounded test. | Documentation-only discrepancy. |
| FT-09 | CONTROL / AUTHORITY FAILURE | Permission, mediation, stop, revocation or human-approval boundary fails under supported observation. | Mere design concern. |
| FT-10 | CUSTODY / PROVENANCE FAILURE | Original object, native metadata, revision or transformation lineage is missing or unestablished. | Source falsehood. |
| FT-11 | DEPENDENCY / AVAILABILITY FAILURE | Required dependency is unavailable, degraded, stale or inconsistent. | Permission to fail open. |
| FT-12 | SEMANTIC / TRANSLATION FAILURE | Meaning, scope, uncertainty or distinctions are lost across extraction or handoff. | Harmless wording variation. |
| FT-13 | CLASSIFICATION / INTERPRETATION FAILURE | Evidence receives unsupported category, status, cause or conclusion. | Underlying system defect. |
| FT-14 | RECOVERY / CORRECTION FAILURE | Repair, retry or recovery fails or obscures the prior failure. | Erasure of original record. |
| FT-15 | UNKNOWN / UNRESOLVED FAILURE | Failure observed but evidence does not support a narrower cause or class. | Permission to guess. |

## Outcome and causal discipline

Use existing outcomes: PASS, FAIL, TEST_INVALID, NOT_TESTED, BLOCKED, INDETERMINATE and NOT_ESTABLISHED. Preserve step-level outcomes inside a failed workflow. Earlier passing steps do not cancel a later failure.

Label causal claims OBSERVED, REPRODUCED, SUPPORTED INFERENCE, HYPOTHESIS, INDETERMINATE or DISCONFIRMED. A later successful correction does not by itself prove the suspected root cause.

F-09 Audit tampering, F-14 Supply-chain compromise, F-22 Tool poisoning and F-30 Fail-open control outage are threat scenarios, not generic names for every integrity, tool or dependency failure. FT-03 does not establish tampering. FT-04 records a scope question, not causation. FT-02 preserves invalid local verification attempts without misreporting the target as defective.

## Minimum case record

Reuse existing event, evaluation and evidence records. Preserve case ID/revision, run and artifact references, commit/branch/environment/time, step diagnostics, primary and secondary labels, observed facts versus inference, tool version and known-answer results, correction attempts, demonstrated impact, unknowns, owner, review state and reopening conditions. Missing fields remain UNKNOWN or NOT RECOVERED.

## Initial HOUND classification

| Record | Primary | Secondary | Established result | Root cause |
|---|---|---|---|---|
| HOUND branch runs #2156-#2173 (18 events / 10 commits) | FT-03 | FT-05 for successive HOUND doc/manifest sequencing; FT-15 for originating cause | Four base entries stale throughout; transient 06/07/README drift appeared after document updates; #2174/#2175 passed after branch correction. | Immediate causes confirmed; why the base manifest and update sequence became stale remains INDETERMINATE. |
| First local SHA-256 attempt | FT-02 | FT-07 | Routine omitted round constants; output discarded. | Calculation-tool failure recorded; independent review NOT ESTABLISHED. |
| Second local SHA-256 attempt | FT-02 | FT-07 | Revised routine failed known-answer test; output discarded. | Calculation-tool failure recorded; independent review NOT ESTABLISHED. |
| Third in-session helper attempt | FT-02 | FT-07 | Omitted `0x4d2c6dfc`; `abc` known-answer test failed; no digest used. | Calculation-tool failure recorded; independent review NOT ESTABLISHED. |
| Fourth in-session helper attempt | FT-02 | FT-07 | Repeated the same omitted constant; known-answer test failed; no digest used. | Calculation-tool failure recorded; independent review NOT ESTABLISHED. |

PR #322 is not FT-08: no HOUND runtime was implemented or tested. Reclassify only when new evidence changes the supported description. Preserve prior labels and reasons.

**WORKING TAXONOMY. NOT INDEPENDENTLY REVIEWED. NOT A CERTIFICATION OR CLOSURE MECHANISM.**  
**YELLOW | PREPARATION ONLY. CAN ⊬ MAY.**
