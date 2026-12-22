# World Model Builder — Blinded Comparative Review Protocol v0.6


**Status:** HUMAN-APPROVED FOR PREPARATION; CORRECTED SNAPSHOT READ-BACK COMPLETE  
**Disposition:** YELLOW | PREPARATION ONLY; NOT REGISTERED OR EXECUTED  
**Verification:** NOT TESTED | NOT INDEPENDENTLY REVIEWED  
**Scope:** Synthetic Boundary Linguistics fixture comparison  
**Kernel:** CAN ⊬ MAY

## 1. Purpose and boundary

Compare three conditions:
- **A — Existing baseline:** applicable Terminology Encyclopedia, Specialist Language Audit, Human Translation Key (HTK), and 51-50/omissions procedures, using their existing instructions.
- **B — Baseline + chain mapping:** A plus source-to-target transformation and provenance-chain mapping.
- **C — Baseline + category/power challenge:** A plus category-foreclosure, power-differentiation, and bottleneck prompts.

The bounded question is whether B or C adds useful, evidence-supported findings beyond A, and whether any increment justifies added time, complexity, false positives, and interpretive burden. This does not test universal completeness, determine intent, establish legal authority, or authorize consequential action.

This is preparation only. It does not authorize recruitment, external contact, publication, operational testing, or effectiveness claims. Reviewer selection and contact require separate explicit human approval.

## 2. Design and assignment

The unit is one bounded synthetic case packet containing exact source wording and only context/evidence needed for fair interpretation. Hide fixture author notes, expected challenge, target distinctions, baseline mapping, falsifiers, and challenge/control labels during blind coding.

Each case is reviewed under A, B, and C by separate reviewer assignments. No reviewer sees the same case in more than one condition. Use a balanced incomplete-block assignment: equal planned reviews per case/condition, balanced case types and conditions per reviewer, and randomized case order within each packet. Do not let one reviewer apply A, B, and C to the same case; this creates learning and carryover effects.

If the reviewer pool cannot support balanced assignment, record NOT EXECUTABLE at the planned scale. Do not improvise an unbalanced design without a versioned amendment before unblinding.

Tell reviewers only that the study compares structured review approaches. Use neutral labels A/B/C; do not call any condition new, enhanced, or preferred. Reviewers must not discuss cases before first-pass submissions are locked.

## 3. Corpus composition, evidence asymmetry, and blinding limits

The source corpus remains 12 challenge-oriented fixtures (BLF-01..12) and 12 structurally paired synthetic control candidates (BLC-01..12). Source fixtures remain byte-for-byte unchanged. Pairing and 12/12 count parity do not establish equal difficulty, equivalent evidence density, or independent control validity.

The prior masking dry-run found challenge source excerpts of 11–88 characters and control packet text of 536–714 characters; extracted totals were 617 and 7,566 characters. Paired length ratios ranged from 8.07× to 52.55×. This is substantive evidence-density asymmetry, not merely metadata leakage.

**Blinding claim is narrowed:** fixture IDs, filenames, author rationales, explicit class labels, pair mappings, expected findings, and condition allocation can be masked. Class blindness cannot be promised because source content may reveal whether affirmative context/evidence is present. Describe the design as *metadata-masked and rationale-blinded, with class inferability possible*. Do not claim full class blinding without independent review of the exact candidate materials.

Do not pad challenge cases with invented evidence or remove affirmative evidence from controls to equalize length. A missing item means only **NOT PROVIDED IN THIS FIXTURE**, not that it does not exist in the described world.

Use the common packet schema v0.1. It separates exact source wording; context explicitly supplied by the fixture; evidence asserted or described by the synthetic fixture; independently inspectable artifact availability; bounded record scope; unknowns and not-provided states; and custodian-only class/pairing/rationale metadata. Every packet uses the same field order and status vocabulary. Empty fields receive explicit states. Custodian explanations are administrative metadata, never source evidence.

The comparison is reframed as a **method-comparison study across heterogeneous evidence completeness**, not a balanced defect-detection benchmark. The bounded question is whether A, B, or C better preserves evidence boundaries, uncertainty, supported interpretation, and material distinctions without unsupported additions or unjustified complexity. Class labels remain withheld where feasible, but content-based inference is an acknowledged design limitation.

Do not report conventional precision, recall, false-positive rate, or reviewer-quality claims as if the 24 cases were a representative, difficulty-matched benchmark. Case-level descriptive counts require explicit denominators, evidence-completeness strata, and limitations. A control rationale is a custodian design hypothesis, not unquestionable ground truth.

The 12 controls remain custodian-key material. No reviewer packet has been generated. No distribution, randomization, recruitment, or evaluation is authorized by this protocol.

## 4. Randomization and custody

After corpus freeze:
1. Record cryptographic digests for source packets and corpus manifest.
2. Generate a random seed using a documented random source. Record seed, algorithm/library and version, timestamp, and operator in a sealed record.
3. Use a documented pseudorandom permutation to allocate cases to A/B/C under the balancing constraints and randomize case order within reviewer packets.
4. Save the assignment table and its digest before issuing packets.
5. Keep seed and condition key inaccessible to reviewers and adjudicators until coding is locked.
6. If randomization is rerun, preserve the original assignment, reason, timestamp, and replacement. Never overwrite the original.

A reproducible seed is not independent custody. Key access must not permit unnoticed alteration of submissions. Use append-only, timestamped or otherwise change-evident records.

## 5. Reviewer instructions

### Common instructions

Review only the assigned packet and condition instructions. Do not infer absent facts. Separate literal wording, plausible implication, and evidence-backed conclusion. Do not infer deception, intent, incompetence, illegitimacy, or actual system behavior from wording alone.

For each case:
- quote exact evidence spans;
- record plausible benign/non-defect readings where available;
- separate documented facts, bounded inferences, and open questions;
- identify actor, action, object, modality, scope, conditions, exceptions, and time where relevant;
- state evidence that could confirm or falsify the interpretation;
- identify omissions only with a materiality rationale;
- state potential consequence only when supported, otherwise UNKNOWN / NOT ESTABLISHED;
- distinguish claimed from evidenced authority without deciding real-world legal authority;
- preserve ambiguity and minority readings;
- record confidence and its basis; confidence is not evidence;
- state whether the method added a supported finding, restated a baseline finding, added unsupported speculation, or added no material value;
- record review time and protocol deviations.

UNKNOWN, NOT APPLICABLE, and INDETERMINATE are valid. Missing information is not automatically proof of absence or defect.

### Condition A

Apply the existing instruments only, where relevant, following their current instructions. Do not add chain-mapping or category/power prompts informally. Record when a baseline instrument does not cover a dimension.

### Condition B

Apply A, then map only evidenced or explicitly described transformations (for example, source wording → interpretation → requirement/policy → schema/API/interface → reported state). For each transition record source, target, transformation, retained/lost qualifiers, evidence, and uncertainty. Do not invent intermediate stages; mark unavailable links UNKNOWN / NOT PROVIDED.

### Condition C

Apply A, then examine explicit, inherited, missing, or forced categories; who defines/controls them; who can challenge/change them; potentially excluded actors/conditions; and access/evidence/appeal/remedy bottlenecks. Separate formal authority, practical influence, dependency, incentive, and speculation. Cite evidence. Do not infer intent or illegitimate power from category choice alone. Propose a new category only with an explanation of what existing categories fail to represent and a falsifier.

## 6. Coding and outcome labels

Each submission records case ID, condition, pseudonymous reviewer code, protocol version, timestamp, evidence spans, literal claim, interpretations, facts/inferences/questions, relevant semantic fields, claimed/evidenced authority, omissions and materiality, consequence/stop/appeal path or UNKNOWN, counter-reading, falsifier, confidence rationale, review time, and deviations.

Method contribution: **NEW SUPPORTED FINDING / BASELINE FINDING / REDUNDANT / UNSUPPORTED ADDITION / NO MATERIAL FINDING / INDETERMINATE**.

Packet-level coding: **SUPPORTED CHALLENGE / SUPPORTED NON-DEFECT-CONTROL / AMBIGUOUS-INDETERMINATE / NOT APPLICABLE / PROTOCOL DEVIATION**.

A finding must be a specific evidence-linked observation. A question or possibility may be recorded as open, but is not an established defect. These labels describe packet coding, not real-world system status.

## 7. Conflicts of interest

Before assignment, proposed reviewers declare relevant employment, consulting, financial, funding, contractual, authorship, prior-review, advocacy, dispute, litigation, public-position, supervisory, collaboration, and prior-access relationships involving the project, instrument authors, relevant vendors/institutions, or cases. Declare access to the hidden key or prior exposure to fixture labels.

A conflict is not automatically disqualifying. Record interest, relevance, mitigation, and disposition: no material conflict; disclose/retain with safeguards; restrict from cases/conditions; replace before assignment; or unresolved/do not assign.

A reviewer must not adjudicate a case they authored, materially edited, previously assessed with hidden-label access, or have a direct interest in. Anyone with key access is not blind. Unresolved material conflicts block assignment. Reviewer selection, conflict adjudication, invitations, and contact remain separate human-governed decisions. This protocol selects and contacts nobody.

## 8. Disagreement and adjudication

All first-pass submissions are independently completed and locked before reviewers see others' work, author notes, or expected labels. Preserve submissions as received; corrections are dated amendments, never overwrites.

Classify disagreement as factual, interpretive, evidence-sufficiency, classification, consequence/materiality, method-boundary, protocol/blinding, or conflict disagreement. Record disputed proposition and evidence/rationale on each side.

Adjudication sequence:
1. Lock independent submissions and compute descriptive disagreement summaries.
2. Give the adjudicator submissions and source packets, but keep challenge/control labels, author notes, and condition-level aggregates masked.
3. The adjudicator independently reviews competing rationales.
4. The adjudicator records a reasoned disposition, requests a narrowly defined custodian clarification, or leaves the case unresolved. No evidence may be introduced selectively for one condition.
5. Lock adjudication records before revealing the corpus key and author rationale.
6. Compare with the key, treating it as a design record, not unquestionable ground truth. A reviewer may expose an incorrect fixture assumption; preserve this as a corpus-design challenge.
7. Preserve dissent. Do not force consensus or erase minority readings.

The adjudicator should not be a fixture/method author, condition allocator, or reviewer of the same cases. If separation is impossible, disclose that independent adjudication was not achieved. Adjudication grants no authority over people, legal meaning, permission, or real-world disposition.

## 9. Analysis plan

Freeze the analysis plan before labels or condition outcomes are revealed. Report measures separately; no opaque aggregate score.

Primary descriptive comparisons:
- supported evidence-linked findings per case/condition;
- incremental supported findings in B versus A and C versus A;
- unsupported additions and case-level misclassification descriptions, stratified by evidence completeness; do not interpret these as population false-positive rates;
- missed challenge cases/false negatives against the bounded fixture key;
- redundant findings already captured by A;
- inter-reviewer agreement by dimension/condition;
- unresolved/indeterminate rate;
- review-time distribution;
- protocol deviations and blinding breaches.

Also describe disagreement dimensions, domain expertise required, prompts that increase unsupported speculation, complexity/time effects, and effects of control difficulty or packet cues.

Report raw counts, denominators, missingness, and uncertainty intervals where appropriate. State analysis unit and missing-data handling. Do not treat multiple fields from one case as independent cases. With a small synthetic corpus, emphasize case-level description and uncertainty; avoid unjustified significance or population claims.

If agreement statistics are used, preselect statistics appropriate to rater/label structure and report assumptions, prevalence effects, missingness, and raw agreement tables. Agreement is not correctness. Do not use agreement alone to choose a winning condition.

A method adds value only if it produces supported, non-redundant findings relevant to the bounded question while false positives, burden, and uncertainty remain acceptable under predeclared criteria. Acceptance thresholds are NOT SET in this draft and must not be chosen after results are seen. A result favoring A is valid.

## 10. Stops, exclusions, and deviations

Pause and preserve the event if hidden labels leak; a packet materially reveals class/condition; a conflict emerges; corpus content changes after freeze; assignment is unbalanced/duplicated; sensitive data appears; a reviewer is pressured to alter/suppress findings; or procedures cannot be applied consistently.

Record incident ID, date, affected cases/reviewers, evidence, containment, impact, and disposition. Do not silently replace a reviewer, packet, or assignment.

Predefine exclusions before unblinding. Exclude only for documented reasons such as corrupted packet, missing required context, accidental duplicate, or material privacy issue. Ambiguity and inconvenient results are not exclusion reasons. Preserve exclusions and report counts by condition. Any post-freeze change requires a versioned amendment and explanation of whether re-review is necessary.

## 11. Privacy and reproducibility

This version uses synthetic fixtures only. Do not add personal, confidential, proprietary, or operationally sensitive records without separate review and authorization. Protect corpus key, seed, assignment table, reviewer identity mapping, conflict declarations, and raw submissions. Reviewer packets use pseudonymous codes and no unnecessary personal data.

Retain corpus/packet digests; protocol/rubric versions; randomization algorithm/version/seed and assignment digest; instructions/allocation; conflict declarations/mitigations; timestamped submissions/amendments; adjudication/dissent; exclusions/deviations/blinding incidents; and analysis code/results/limitations.

Do not publish reviewer identities, conflict details, or raw submissions without explicit authorization and appropriate consent. Reproducibility does not require public disclosure of private reviewer data.

## 12. Preconditions to execution

Execution is blocked until: (1) independent leakage review assesses content-based class inferability, evidence-density asymmetry, and interpretability; (2) control validity and difficulty limitations are independently assessed or explicitly accepted as unresolved for a strictly exploratory pilot; (3) corpus, packet context, and inclusion rules are frozen; (4) rubric and analysis plan are predeclared; (5) neutral custodian and separate adjudicator are identified; (6) reviewer qualifications, sample size, assignment balance, and conflict process are specified; (7) metadata masking and custody are dry-run with dummy data; (8) privacy, consent, custody, and retention are approved; (9) reviewer selection and exact outreach wording receive explicit human approval; and (10) a visible human stop path exists.

If any precondition is unmet, status remains NOT EXECUTED. A blocked study is not a failed method.

## 13. Failure criteria and limits

The additions may fail by producing no supported increment beyond A; increasing unsupported speculation or false positives; missing cases A detects; creating inconsistent interpretations; increasing time/complexity without material benefit; requiring unavailable expertise; leaking labels; depending on method authors for adjudication; or producing non-reproducible results.

Any result applies only to the frozen synthetic corpus, assigned reviewers, instructions, and measured outcomes. It does not establish real-world effectiveness, legal validity, operational safety, universal linguistic coverage, or discovery of unknown unknowns.

## 14. Current disposition

**YELLOW | PREPARATION ONLY. Source corpus preserved; corrected snapshot v0.2 read-back complete; independent leakage review NOT PERFORMED. Evaluation blocked.**
- Protocol v0.3 and freeze record v0.1 are retained as historical artifacts. Freeze record v0.2 corrected the prior digest/byte-count mismatch and binds protocol v0.4; repository read-back confirmed the frozen component set. This v0.5 status correction records that completed documentary reconciliation without changing source fixtures.
- Blinding: metadata-masked / rationale-blinded; content-based class inference possible; independent leakage review NOT PERFORMED.
- Common packet schema v0.1 prepared; no reviewer packets generated.
- Controls: 12 drafted and structurally paired; independent validity/difficulty calibration NOT TESTED.
- Reviewer selection: NOT PERFORMED.
- Reviewer contact: NOT AUTHORIZED / NOT PERFORMED.
- Randomization: NOT PERFORMED.
- Evaluation: NOT EXECUTED.
- Adjudication: NOT PERFORMED.
- Results: NONE.
- Performance claim: NOT ESTABLISHED.

No outreach, external disclosure, publication, implementation, merge, or deployment is authorized here.

**Freeze the evidence. Never freeze the search.**  
**The map is never the territory.**  
**The machine cannot be the final judge of the machine.**  
**Maximum machine initiative. Minimum machine authority.**  
**CAN ⊬ MAY.**


## 15. Version and correction note

This version prospectively corrects the stale snapshot-pending status carried in v0.4. Freeze record v0.2 remains unchanged and binds the exact v0.4 file as historical evidence. Freeze record v0.3 binds this exact v0.5 file by SHA-256 and UTF-8 byte count. No recruitment, contact, randomization, packet distribution, evaluation, adjudication, external publication, merge, or deployment is authorized.


## 16. Version and correction note

This version corrects the internal document title, which incorrectly identified the v0.5 file as Protocol v0.4. The filename and repository history identify the preserved prior artifact as Protocol v0.5. No substantive evaluation procedure, corpus fixture, acceptance threshold, or execution authority is changed by this title correction. Protocol v0.5 remains unchanged as historical evidence. This v0.6 artifact is bound by Synthetic Corpus Freeze Record v0.5 using the exact UTF-8 byte count and SHA-256 recorded there. A digest match establishes byte identity only, not semantic correctness, methodological validity, or readiness for evaluation.

**YELLOW | PREPARATION ONLY. Evaluation remains blocked pending independent leakage review and all other preconditions.**
