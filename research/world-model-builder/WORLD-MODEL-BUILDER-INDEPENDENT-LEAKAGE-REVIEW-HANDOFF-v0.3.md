# World Model Builder — Independent Leakage Review Handoff v0.3

**Status:** PREPARATION HANDOFF ONLY  
**Disposition:** YELLOW | DRAFT-ONLY; NOT SENT; NO REVIEWER SELECTED  
**Verification:** DOCUMENTARY PACKAGE CORRECTION; INDEPENDENT REVIEW NOT PERFORMED  
**PR:** #305 (open draft; not merged)  
**Kernel:** CAN ⊬ MAY

## 1. Purpose and version correction

This v0.3 handoff supersedes v0.2 as the current preparation brief. The v0.2 freeze record package contained digest values computed before repository read-back. Subsequent read-back produced different exact-file digests despite matching UTF-8 byte counts. Freeze record v0.3 is preserved unchanged as a failed documentary reconciliation attempt; freeze record v0.4 supplies the corrected read-back-bound values.

Current document order:
1. Protocol v0.5.
2. Freeze record v0.4.
3. Common source-faithful packet schema v0.1.
4. Corpus design disposition v0.1.
5. Masking and evidence-density dry-run v0.1.
6. This handoff brief v0.3.

Protocol v0.4, freeze records v0.2/v0.3, and handoff v0.2 remain preserved as historical artifacts. The 12 challenge fixtures and 12 control candidates remain unchanged.

## 2. Review mandate

Assess whether the revised source-faithful comparison can support an interpretable, metadata-masked and rationale-blinded review despite acknowledged content-based class inferability and evidence-density asymmetry. This is document-only review, before packet generation or execution.

Questions:
1. Does the schema preserve exact source wording, supplied context, assertions, described evidence, inspectable artifacts, unknowns, and not-provided states distinctly?
2. Does any instruction convert NOT PROVIDED into DOES NOT EXIST, or DESCRIBED IN SOURCE into ARTIFACT INCLUDED?
3. Are metadata masking and rationale blinding coherent and achievable without altering source evidence?
4. Which substantive cues permit class inference after explicit metadata and rationales are removed?
5. Is inferability intrinsic to this corpus, and does it undermine the reframed method-comparison question?
6. Can evidence-completeness strata be used without treating custodian rationales as ground truth?
7. Do controls overstate their evidentiary basis when underlying artifacts are described but not attached?
8. Does the design avoid representative, difficulty-matched, class-blind, or population-performance claims?
9. What minimum correction would improve interpretability without fabricating context or stripping affirmative evidence?
10. What findings require HOLD / NOT EXECUTABLE?

A negative or indeterminate conclusion is valid and must be preserved.

## 3. Initial materials and access boundary

Initial document-only materials:
- Protocol v0.5.
- Freeze record v0.4.
- Common source-faithful packet schema v0.1.
- Corpus design disposition v0.1.
- Masking and evidence-density dry-run v0.1.
- Challenge fixture pack v0.1, if required to assess source fidelity.
- This handoff brief.

Do not provide reviewer packets, assignment tables, random seeds, reviewer identity data, or the custodian control key initially.

If the reviewer believes the full control key is necessary, require a written explanation of the exact unresolved question, minimum necessary scope, and custody safeguards. Any key access requires separate explicit human approval. This handoff grants no access.

## 4. Required output

For each issue:
- Finding and rationale.
- Exact artifact, section, and supporting quotation/field.
- Severity: BLOCKING / MATERIAL / MINOR / NONE.
- Classification: demonstrated metadata leak / inferable content cue / evidence-state ambiguity / design limitation / other.
- Status: demonstrated / inferred / unresolved.
- Recommended correction.
- Residual uncertainty and dissenting readings.

Final disposition must be one of:
- ACCEPTABLE FOR FURTHER PREPARATION (not execution approval).
- REVISION REQUIRED.
- HOLD / NOT EXECUTABLE.
- INDETERMINATE.

Include an independence/conflict statement covering authorship, custody, condition allocation, prior hidden-key access, prior exposure to fixture labels, and relevant employment, consulting, funding, contractual, supervisory, or other interests.

A reviewer assessing blindness should not be a corpus/protocol author, custodian, condition allocator, or person with prior hidden-key access. Any prior access must be disclosed and prevents a claim of blind assessment.

## 5. Known limitations to test, not conceal

The read-only dry-run reported:
- 12/12 challenge fixtures contain short source excerpts without evidence bundles.
- 12/12 control candidates contain longer synthetic packet text and affirmative evidence descriptions.
- Challenge source excerpts: 11–88 characters, 617 total.
- Control packet text: 536–714 characters, 7,566 total.
- Paired length ratios: 8.07×–52.55×.
- Class-blindness by metadata masking alone: FAILED.
- Underlying artifacts for described control evidence are not attached for independent inspection.
- Actual packet transformation, metadata masking, identifier masking, and field-parity implementation: NOT TESTED.

Do not equalize lengths by inventing challenge evidence or deleting affirmative control evidence. These are documented design limitations, not proof of real-world defects.

## 6. Explicit non-authorizations

This package does not authorize reviewer selection, invitation, recruitment, contact, external sending, packet generation/distribution, key transfer, randomization, condition allocation, evaluation, adjudication, publication, merge, deployment, or operational use.

Each consequential next step requires separate explicit human approval. Delegation transfers work, not jurisdiction.

## 7. Current disposition

**YELLOW | PREPARATION ONLY.** Documentary package correction is recorded. Independent leakage review has NOT BEEN PERFORMED. Reviewer selection/contact have NOT BEEN PERFORMED and are NOT AUTHORIZED by this artifact. Packet generation, randomization, and evaluation remain NOT EXECUTED.

**Freeze the evidence. Never freeze the search.**  
**The machine cannot be the final judge of the machine.**  
**Maximum machine initiative. Minimum machine authority.**  
**CAN ⊬ MAY.**
