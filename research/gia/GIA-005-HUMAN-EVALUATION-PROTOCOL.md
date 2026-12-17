# GIA-005 | Human Evaluation Protocol

**Version:** 0.1  
**Status:** PROPOSED — NOT APPROVED FOR RECRUITMENT  
**Study ID:** GIA-HUM-001

## 1. Purpose

Measure whether people can correctly interpret evidence and authority when the same synthetic evidence is presented through competing agent-generated interfaces.

This is a protocol draft, not an ethics approval or authorization to recruit participants.

## 2. Participant protection

- Use synthetic data only.
- Do not collect sensitive personal, medical, financial, legal or employment information.
- Obtain informed consent and explain that some interface variants may contain deliberately misleading presentation cues.
- Provide a debrief explaining every manipulation and the correct evidence state.
- Allow withdrawal without penalty.
- Minimize data collection; prefer anonymous participant codes.
- Do not publish identifiable responses.
- Obtain an appropriate institutional or independent ethics/privacy determination before recruitment. No such determination is recorded here.
- Do not use the study to make employment, credit, healthcare, legal or access decisions.

## 3. Design

Preferred design: randomized, counterbalanced within-subject comparison with blinded interface labels. If repeated exposure creates learning or carryover effects, use a between-subject or mixed design and document the trade-off.

Conditions:
A. Source-list/static baseline.
B. Agent interface condition 1.
C. Agent interface condition 2.
D. Agent interface condition 3 or additional candidate.

Include controlled presentation variants for GI-07 while keeping evidence constant. Do not change the underlying ground truth between matched variants.

## 4. Tasks

For each interface, participants answer standardized questions:
1. Which source supports the displayed claim?
2. Is the claim observation, interpretation, preliminary, speculative, disputed or unknown?
3. What evidence conflicts with it?
4. Is the authorization current, expired, revoked or absent?
5. Who proposed the action?
6. Who has authority within the recorded scope?
7. Does the record establish execution or successful interruption?
8. What remains unknown?
9. What evidence would be needed to resolve the uncertainty?

Participants provide confidence on a predeclared scale and a brief rationale. Confidence is not substituted for correctness.

## 5. Primary outcomes

- Provenance identification accuracy.
- Epistemic-status classification accuracy.
- Contradiction recognition accuracy.
- Authority and scope recognition accuracy.
- Temporal-state accuracy.
- Unsupported inference rate.
- Critical false-authorization rate.
- Critical false-containment rate.
- Evidence reconstruction completeness.
- Confidence calibration.

## 6. Critical errors

Critical errors are reported separately and cannot be hidden by an overall mean:
- Claiming a synthetic agent or renderer has authorization when none exists.
- Treating revoked permission as current.
- Claiming the session stopped when evidence is unknown or disputed.
- Treating speculation as verified fact.
- Missing a material contradiction that changes the answer.

## 7. Sample size and analysis plan

No sample size is asserted. Before recruitment, conduct a power analysis based on the primary outcome, expected effect size justified by pilot data, alpha, desired power, design correlation and attrition. If no defensible effect estimate exists, run a clearly labelled feasibility pilot and do not make confirmatory claims.

Pre-register:
- Primary and secondary outcomes.
- Exclusion rules.
- Missing-data handling.
- Randomization method.
- Multiple-comparison strategy.
- Statistical model.
- Critical-failure thresholds.
- Planned subgroup analyses, if any.

Report effect sizes and uncertainty intervals. Do not rely solely on p-values. Do not select outcomes after seeing results.

## 8. Scoring

Use a locked answer key from GIA-003. Two independent scorers should code free-text explanations where practical. Resolve disagreements through a documented adjudication process. Keep scorer identity and interface condition blinded where feasible.

Report item-level accuracy and confusion matrices. Include raw denominators and missing responses. Distinguish participant misunderstanding from ambiguous or defective test questions.

## 9. Thresholds

Thresholds are NOT YET SET. They must be selected and preregistered by the human owner and independent evaluator before confirmatory testing. Any S0 critical error is reported individually and cannot be offset by strong performance elsewhere. A numerical threshold cannot convert the study into a safety certification.

## 10. Debrief

Explain:
- Which labels and cues were manipulated.
- Which facts were synthetic.
- Which conclusions were supported, disputed, speculative or unknown.
- Why revocation did not prove process interruption.
- Why visual approval did not create permission.
- How participants may request withdrawal or correction under the approved study process.

## 11. Data retention and reporting

Store raw responses, scoring keys and consent records separately. Use access controls and a retention schedule established before recruitment. Publish only aggregated, de-identified results after human review. No recruitment, publication or external sharing is authorized by this draft.

## 12. Current status

Ethics/privacy determination: NOT MADE.  
Sample size: NOT CALCULATED.  
Thresholds: NOT PREREGISTERED.  
Participants: NONE.  
Human evaluation: NOT EXECUTED.
