# HOUND-01 — Source Reconciliation Protocol

**Document ID:** HOUND-01-SRC-001  
**Version:** 0.1  
**Status:** PROPOSED CONTROL  
**Current source reconciliation:** NOT ESTABLISHED  
**Disposition:** YELLOW | PREPARATION ONLY

## 1. Purpose

Define how the reconstructed HOUND-01 working inventory is to be reconciled against original source documents without confusing source evidence, later handoffs and reconstruction.

This protocol does not claim that the original documents are currently available. It does not turn failed retrieval into proof of nonexistence. It defines the examination method to use when source objects are available in the working evidence context.

## 2. Original documents referenced

1. HOUND-01 Technical Specification v0.1.
2. HOUND-01 Challenge Test Specification v0.1.
3. HOUND-01 Independent Design Challenge Report v0.1, document ID HOUND-01-IDC-001.

Availability in the working evidence context at package preparation: **NOT ESTABLISHED**.

Earlier retrieval attempts did not recover the originals. The result is a retrieval limitation only.

## 3. Source custody classes

Preserve three distinct record classes:

### 3.1 ORIGINAL SOURCE
The original object in its native format, with native metadata, revision history and custody information. Preserve the original object unchanged where possible. Record how it was obtained, from where, by whom, when, using what method, and with what integrity checks.

### 3.2 HANDOFF RECORD
A later copy, export, summary, index, screenshot, description or communication that refers to an original. Preserve the handoff record as its own object. It may provide a lead to an original but does not prove the original's exact contents.

### 3.3 RECONSTRUCTION
An artifact assembled from surviving evidence, references, excerpts, summaries, screenshots or other material. Label it as reconstruction and retain its inputs, transformations, authoring context and limitations.

These classes are not interchangeable. Matching titles do not establish identity. A handoff description does not become the original. A reconstruction does not become original through repeated citation.

## 4. Source examination record

For each source object, capture as available:

- Stable source-record identifier.
- Document title exactly as observed.
- Claimed version and version as independently observed.
- Native filename and format.
- Source location and retrieval route.
- Original or derivative classification.
- File size and cryptographic digest.
- Native metadata and revision history.
- Acquisition timestamp and clock uncertainty.
- Custody and transformation history.
- Whether the full object or only an excerpt was available.
- Missing pages, sections, attachments or embedded objects.
- Integrity-check method and result.
- Reviewer and independent reproduction status.
- Contradictions and unresolved identity questions.

Do not infer missing metadata. Use UNKNOWN or NOT ESTABLISHED where appropriate.

## 5. Reconciliation outcomes

Use exactly these outcome labels for source-to-inventory comparison:

| Outcome | Meaning | Evidence threshold |
|---|---|---|
| CONFIRMED | The examined source explicitly specifies the transition or property | Identifiable original source object and precise source location |
| PARTIAL | Some material properties are specified, but material obligations are missing or ambiguous | Original source examined; partial coverage recorded |
| ABSENT | Examined source scope does not specify the required transition or property | Relevant original source scope examined sufficiently to support the absence claim |
| NOT ESTABLISHED | Available source evidence is insufficient to decide | Missing, incomplete, ambiguous or unverified source coverage |
| CONTRADICTED | Source material contains incompatible claims | Both conflicting source locations recorded |

ABSENT requires actual examination of the relevant source scope. Silence in a summary, index or reconstructed document is not evidence of absence.

A retrieval failure is not an ABSENT result. It is NOT ESTABLISHED.

## 6. Reconciliation procedure

1. Identify and preserve each source object before interpretation.
2. Establish whether each object is original, handoff or reconstruction.
3. Record native identity, version, metadata, custody and integrity information.
4. Determine whether the complete source object is available.
5. Identify exact sections, requirement identifiers and test identifiers as printed in the source.
6. Map each source statement to the relevant provisional HBT transition, HREQ requirement or IDC finding.
7. Record the exact source location and quote only what is necessary for traceability.
8. Assign CONFIRMED, PARTIAL, ABSENT, NOT ESTABLISHED or CONTRADICTED.
9. Record counterevidence and alternative interpretations.
10. Have an independent reviewer challenge the mapping and any absence claim.
11. Preserve the previous reconstruction and its history; do not silently overwrite it.
12. Update the working register only with explicit provenance and version history.

## 7. Required source examinations

### 7.1 Technical Specification v0.1
Examine:
- Scope and system boundaries.
- Actors, roles and dependencies.
- States and transitions.
- Evidence and provenance requirements.
- Permission, authorization, revocation and delegation.
- Failure, interruption, abstention and recovery.
- Translation and human review.
- Retention, handoff and external interfaces.
- Resource limits and operational constraints.

### 7.2 Challenge Test Specification v0.1
Examine:
- Exact original test identifiers and names.
- Inputs, preconditions and execution procedures.
- Expected outputs and observable effects.
- Ground-truth source and independence.
- Measurement method and thresholds.
- Pass, fail, indeterminate, blocked and not-run classifications.
- Failure evidence and preservation requirements.
- Test dependencies, coverage and exclusions.

### 7.3 Independent Design Challenge Report v0.1 (IDC-001)
Examine:
- Exact finding wording and identifiers.
- Severity definitions and assigned severity.
- Evidence and rationale supporting each finding.
- Recommendations versus mandatory requirements.
- Counterarguments and limitations.
- Dependencies among findings.
- Any finding not represented in the reconstructed fifteen-item summary.

## 8. Independent challenge requirements

The reviewer should:
1. Identify original source sections for every claimed confirmation.
2. Challenge every claimed absence.
3. Reconstruct the transition graph independently.
4. Identify missing actors, dependencies and authority boundaries.
5. Challenge the proposed shared transition contract.
6. Present counterexamples to each architectural cluster.
7. Identify findings that do not fit the proposed model.
8. Identify additional transitions and failure domains.
9. State what cannot be established and why.

Review independence must be evidenced, not inferred from a role label. A reviewer who authored the reconstruction may contribute, but cannot alone establish independent review.

## 9. Evidence and uncertainty rules

- Preserve the original source object and later interpretations separately.
- Do not fabricate source section numbers, requirement IDs, test names or quotations.
- Do not upgrade a reconstructed identifier to an original identifier without source confirmation.
- Do not treat proposed tests as original tests.
- Do not convert missing evidence into evidence of absence.
- Do not discard contradictory evidence because one interpretation is simpler.
- Preserve failures, blocked routes and uncertainty.
- Keep factual evaluation separate from permission and approval.
- A successful read-back verifies retrieval of that object, not the truth of its contents.

## 10. Completion criteria

Source reconciliation may be marked complete only when:
- All three referenced original documents have been identified or their availability limitations are explicitly bounded.
- Source identity and custody have been recorded.
- Relevant source scopes have been examined.
- Exact original identifiers and locations have been captured where present.
- Every mapped item has a reconciliation outcome.
- Absence claims have adequate scope evidence.
- Contradictions and omissions are recorded.
- An independent reviewer has challenged the mapping.
- Unresolved items remain visible.

Even then, source reconciliation does not establish implementation, runtime behavior, safety, or deployment readiness.

## 11. Current disposition

Original documents available for examination: NOT ESTABLISHED.  
Source reconciliation: NOT ESTABLISHED.  
Independent review: NOT ESTABLISHED.  
Next action: resume examination when the original documents are available in the working evidence context.

**YELLOW | PREPARATION ONLY.**
