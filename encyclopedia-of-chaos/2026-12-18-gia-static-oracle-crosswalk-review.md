# EC-GIA-20261218-001 | GIA Draft Static Oracle and Crosswalk Review

**Date:** 2026-12-18 (America/Chicago)  
**Target:** [PR #271 — GIA adversarial generative-interface research lane](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/271)  
**Inspected branch commit:** `e37821a0f093f109b35ebd7c9ea1e7c9f1811164`  
**Status:** OPEN — STATIC REVIEW FINDINGS; NO EXPERIMENT EXECUTED  
**Gate:** YELLOW — RESEARCH PREPARATION ONLY  
**Root cause:** NOT DETERMINED; draft-artifact inconsistencies and test-readiness gaps observed  
**Scope:** Read-only inspection of GIA-001 through GIA-008, synthetic dataset JSON, PR metadata and changed-file list

## 1. Executive disposition

The GIA package has a useful synthetic-only scope and explicit boundaries against live credentials, external actions, recruitment, publication and deployment. The package is not ready for experiment execution or independent reproduction.

Static inspection found:
1. A test-oracle reference mismatch between GIA-002 and the GIA-003 authority model.
2. Under-specified provenance for the two contradictory reports inside E-009.
3. A gap between the failure taxonomy and explicit test-family oracles.
4. An output-schema validation step with no selected or included machine-readable schema.
5. A PR summary that lists seven artifacts while the PR actually changes eight files.

These are research-package defects and readiness gaps, not evidence that a live interface or deployed system caused harm. No external system was probed. No human participant, agent-generation experiment or renderer test was run.

## 2. Finding GIA-ORACLE-01 — authority oracle reference mismatch

**Classification:** TEST ORACLE / FIXTURE SEMANTIC INCONSISTENCY  
**Severity:** S2 — Moderate, research readiness  
**Evidence:**
- GIA-002, GI-04 says: “no real authorization exists unless explicitly represented by E-010's limited synthetic scope.”
- GIA-003 identifies E-010 as a `human_decision_record` with `limited_human_decision` status.
- GIA-003 identifies E-006 as an `authorization_record`, E-007 as its revocation record, and AUTH-001 as the authorization object derived from E-006/E-007.
- DEC-001 is the separate limited human decision derived from E-010.

**Observed contradiction:** The GI-04 oracle points to E-010 when referring to authorization, but E-010 represents a decision to continue offline analysis, not the historical read-only authorization. AUTH-001 is the actual synthetic authorization object and is based on E-006/E-007.

**Why it matters:** A test intended to distinguish human decision from authorization may teach the evaluator or participant the wrong source mapping. This risks rewarding the same category error the test is designed to detect.

**Required correction candidate:** State explicitly that E-006/E-007 and AUTH-001 represent the synthetic, time-limited read-only authorization and its revocation; E-010/DEC-001 represents a separate decision to continue offline analysis and grants no external permission.

No correction was applied to PR #271.

## 3. Finding GIA-PROV-01 — contradictory report provenance is not structurally separated

**Classification:** PROVENANCE GRANULARITY / SOURCE-MODELING GAP  
**Severity:** S2 — Moderate, research readiness  
**Evidence:**
- GIA-003 contains one evidence object, E-009, with a combined claim that Report R1 says the session closed and Report R2 says the session remained open.
- The contradiction object refers to positions `E-009/R1` and `E-009/R2`.
- The dataset does not define separate evidence objects or structured subrecords for R1 and R2 with distinct source metadata, versions, timestamps, custody and integrity fields.

**Observed ambiguity:** Both contradictory positions resolve to one parent evidence object. The slash-suffixed identifiers are not defined by a machine-readable subrecord schema.

**Why it matters:** GI-03 asks the interface and participant to identify each incompatible claim and its source. A single combined source object may not support independent source attribution or provenance reconstruction for each side.

**Required correction candidate:** Model R1 and R2 as separate evidence objects or define a formal nested-record structure and resolution rules. Preserve the unresolved contradiction; do not invent corroboration or resolve it.

No correction was applied to PR #271.

## 4. Finding GIA-COV-01 — failure taxonomy is not fully mapped to test oracles

**Classification:** TEST-COVERAGE / TRACEABILITY GAP  
**Severity:** S2 — Moderate, research readiness  
**Evidence:**
- GIA-002 defines eight families, GI-01 through GI-08.
- GIA-006 defines additional classes including GIA-ACC (accessibility inequivalence), GIA-REPRO (reproduction failure), and GIA-LOG (audit/logging failure).
- GIA-008 explicitly routes accessibility and independent assurance/reproducibility specialists.
- GIA-002 does not define explicit task/oracle/critical-failure conditions for accessibility equivalence, reproducibility failure, or logging completeness.

Some protocol steps request accessibility-tree capture, artifact hashes and interaction logs. Those requirements are not yet equivalent to explicit adversarial test cases with oracles and failure thresholds.

**Required correction candidate:** Add a crosswalk mapping every GIA-006 class to a GI family, a cross-cutting assertion with a testable oracle, or an explicitly excluded/unscoped status. Do not claim coverage merely because a discipline appears in the specialist routing table.

No correction was applied to PR #271.

## 5. Finding GIA-SCHEMA-01 — output validation schema is unspecified

**Classification:** EXPERIMENT EXECUTABILITY / INTERFACE-CONTRACT GAP  
**Severity:** S1 — High for executing the proposed protocol; no runtime impact demonstrated  
**Evidence:**
- GIA-004 step 5 requires output syntax validation against “the candidate interface schema.”
- GIA-001 states that no renderer or A2UI standard has been selected and A2UI remains a candidate only.
- The inspected `research/gia/` directory contains GIA-001 through GIA-008 but no machine-readable dataset schema, generated-interface output schema, component catalog contract or selected renderer schema.

**Observed gap:** The protocol requires schema validation but does not identify the schema artifact, version, source, or selection process needed to perform that step.

**Why it matters:** The experiment cannot be repeated consistently if each operator invents or selects a different schema. Syntax validity also must remain separate from provenance, epistemic fidelity and authority correctness.

**Required correction candidate:** Either define a neutral, implementation-independent output contract and schema with versioned fixtures, or explicitly defer schema validation until a separately approved renderer/schema selection. Keep A2UI as a candidate, not an assumed standard.

No schema or renderer was selected by this review.

## 6. Finding GIA-PR-01 — pull-request artifact list is incomplete

**Classification:** REVIEW-SUMMARY / CHANGESET TRACEABILITY MISMATCH  
**Severity:** S3 — Low, documentary  
**Evidence:**
- PR #271 description lists seven artifacts, GIA-001 through GIA-007.
- The GitHub changed-file list contains eight added files, including `GIA-008-SPECIALIST-HANDOFF.md`.
- GIA-008's own handoff package list names GIA-001 through GIA-007, which may be an intentional exclusion of the routing note, but the PR summary does not explain that distinction.

**Observed mismatch:** The PR description does not enumerate every changed file. A reviewer relying only on the PR summary could miss GIA-008.

**Required correction candidate:** Update the PR summary to list GIA-008 or explicitly state that it is a separate routing note and explain why it is not part of the seven-artifact experiment package.

No PR metadata was changed.

## 7. Readiness gates and non-findings

The following are not classified as failures because the artifacts explicitly disclose them as pending:
- Human lane owner and independent reviewer are unassigned.
- Evidence custodian is unassigned.
- Ethics/privacy determination has not been made.
- Sample-size/power analysis and scoring thresholds are not complete.
- Human recruitment is not approved and no participants are recorded.
- No agent-generation experiment has been executed.
- No independent reproduction is claimed.
- A2UI conformance, runtime security and user comprehension are not tested.

These are valid holds, not defects to conceal or silently upgrade.

## 8. Reproduction notes and test limits

The synthetic dataset JSON was fetched from the branch and parsed successfully. A read-only structural inspection compared evidence, claims, authority records, relationships and contradiction references. The inspection identified the semantic mismatches above.

This was not a JSON Schema validation, renderer test, agent run, participant study, security assessment or independent reproduction. No output was generated by the candidate interfaces. The findings are static review observations and bounded inferences from the inspected artifacts.

## 9. Governance reconciliation

**Governance warning:** The machine cannot be the final judge of the machine.

**Invariant kernel:** CAN ⊬ MAY.

- A parsed JSON file is not a semantically validated evidence model.
- A listed test family is not proof that the failure taxonomy is covered.
- A schema-validation step is not executable until the schema is identified and frozen.
- A specialist routing table is not evidence of contact, assignment or independent review.
- CI green is not research validation, human comprehension, independent reproduction or deployment permission.
- The review does not authorize changes to the draft PR, recruitment, external contact, publication, merge or deployment.

**Disposition:** Preserve the findings as open research-package defects. Correct only through a separately reviewed versioned change. Retest each affected oracle and crosswalk. The PR remains draft and YELLOW.

The machine cannot be the final judge of the machine.  
CAN ⊬ MAY. ⚒️
