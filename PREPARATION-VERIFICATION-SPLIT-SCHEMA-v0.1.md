# Preparation / Verification Split Schema v0.1

**Status:** YELLOW | PREPARATION ONLY  
**Artifact class:** Specification refinement / repository transfer  
**Date:** 2026-12-29  
**Implementation status:** NOT IMPLEMENTED  
**Validation status:** NOT VALIDATED  
**Authority status:** NO ACTION AUTHORIZED

## Purpose

Separate model-assisted preparation and synthesis from evidence verification, custody accounting, and external authority. A well-formed summary of an incomplete corpus must not appear to close an audit.

A large context window expands processing throughput. It does not establish epistemic coverage, corpus completeness, independent truth verification, or jurisdiction.

## Integrated schema

| Dimension | Question | Allowed Values / Tracking | Boundary Note |
|---|---|---|---|
| Claim disposition | What does the examined evidence say about the claim? | SUPPORTED, CONTRADICTED, INDETERMINATE, NOT TESTED | Evaluated strictly against the scoped, available record; cannot certify corpus completeness or universal truth. |
| Test pathway validity | Did the verification mechanism itself run cleanly and as intended? | VALID, TEST INVALID, NOT RUN | TEST INVALID flags a broken harness, parser, setup, or other verification pathway. It is not evidence that the claim is false. VALID describes pathway execution, not infallibility of the conclusion. |
| Evidence custody | Is the underlying source located, accounted for, preserved, and independently checked? | Tracked externally, e.g. source hash, manifest status, provenance pointers, missing-path markers, and independent check status | Cannot be inferred from synthesis quality, a generated index, or model agreement. |
| Authority / action | Is a state transition or external action permitted? | NONE unless explicit human-owner authorization is separately recorded | Authority is an external gate, not an evidence score. A correct draft, patch, or analysis remains a proposal absent authorization. CAN ⊬ MAY. |

## Preparation / verification roles

### Preparation engine

A model may, within the supplied inputs and task scope:

- Draft candidate indices, entity lists, and apparent contradictions.
- Produce cross-document synthesis, crosswalks, summaries, and candidate hypotheses.
- Format diffs, provenance pointers, and uncertainty callouts for review.
- Stage proposals, patches, memos, or interactive prototypes in non-authoritative form.
- Identify apparent gaps and request further source material without representing the corpus as complete.

### External verification boundary

Independent tooling, reviewers, and the human owner remain responsible for:

- Confirming source-corpus scope and completeness, missing files, and ingestion or parser fidelity.
- Checking claims against primary artifacts and assigning explicit dispositions.
- Independently testing the verification mechanism and recording invalid or unrun pathways.
- Tracking source custody, hashes, manifests, provenance, and missing-path markers.
- Reviewing synthesized outputs and approving any consequential state transition or external action.

## Disposition semantics

- **SUPPORTED:** Supported within the examined evidence and stated scope. Not universal truth and not a completeness certification.
- **CONTRADICTED:** Contradicted within the examined evidence and stated scope. Preserve the conflicting artifacts and scope.
- **INDETERMINATE:** The examined evidence does not resolve the claim.
- **NOT TESTED:** No claim test was performed.
- **VALID:** The specified verification pathway executed as intended. This does not make its conclusion infallible or independently correct.
- **TEST INVALID:** The verification pathway failed to operate as intended, including harness, parser, or setup failures. Preserve the failure as a diagnostic record; do not recast it as NOT TESTED, a neutral absence of testing, or claim refutation.
- **NOT RUN:** The test pathway was not executed.

Claim disposition and test-pathway validity are separate dimensions. Evidence custody is separately tracked. Authority is external to all evidence and test scores.

## Guardrails: “Freeze the Evidence, Never Freeze the Search”

1. **Append-only deltas:** Synthesized summaries and indices are derived views, never replacements for the frozen source record. Preserve original artifacts and record changes as attributable deltas.
2. **Visible omissions:** Use explicit markers such as NOT PROVIDED, NOT LOCATED, UNVERIFIED, NOT ACCOUNTED, or NOT TESTED where applicable. Do not bridge gaps with smooth narrative or inference.
3. **Non-convergent checks:** Multi-pass analysis, repeated model output, or cross-model agreement is not proof of completeness, independent verification, or authorization.
4. **Scope visibility:** Every disposition must identify the evidence scope examined and must not imply that the full corpus was reviewed unless that has been independently established.
5. **Failure preservation:** Invalid test pathways, parser failures, omissions, uncertainty, contradictions, and failed checks remain visible and attributable. Preservation does not imply endorsement.

## Assumptions, gaps, and boundaries

- **Assumption:** Preparation-only posture, YELLOW | PREPARATION ONLY. Model outputs feed downstream review; they do not perform authorized state transitions.
- **Unresolved:** Concrete schema encoding, custody-hash tooling, corpus-completeness controls, and independent test-harness execution remain outstanding.
- **Not established:** No external archive, source corpus, parser, manifest, test harness, or claim has been verified by this artifact.
- **Not asserted:** No implementation, testing, validation, repository-wide adoption, or production behavior is claimed.
- **Authority boundary:** No action is authorized by evidence disposition or pathway validity. Human-owner direction and consequence ownership remain external.

## Governing boundary

> A derived view may improve access to evidence. It may not silently replace evidence, erase uncertainty, certify completeness, or inherit authority.

**CAN ⊬ MAY.**  
**Freeze the evidence. Never freeze the search.**

This document is a preparation-level specification artifact only.