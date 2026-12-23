# Invariant Violation Detection Specification v0.1

**Artifact ID:** BT-IVDS-20261223-v0.1  
**Disposition:** DRAFT SPECIFICATION CANDIDATE | YELLOW | PREPARATION ONLY  
**Verification:** NOT TESTED

## 1. Purpose and authority boundary

A violation detector observes, preserves, classifies, and routes candidate invariant violations. Detection does not confer jurisdiction. The detector does not gain authority to punish, intervene, publish, revoke, or change system state merely because it detects a condition.

The detector is itself a system requiring boundaries, evidence, independent challenge, and a separate intervention authority.

## 2. Candidate definition

A candidate violation is an observed or credibly reported transition that appears to cross a boundary without the required evidence, authority, permission, enforcement, observation, or disposition. The detector must distinguish observed behavior from inference and preserve alternative explanations.

## 3. Required violation record

- violation_id and schema version;
- invariant ID/version;
- component, boundary, request, actor, action, and resource;
- detection method, time, clock uncertainty, and detector version;
- expected and observed behavior;
- evidence references, source, custodian, transformations, and integrity metadata;
- first unsupported transition/arrow;
- consequence path and potential/actual/unknown effects;
- observation scope, limitations, blind spots, and missing telemetry;
- false-positive conditions and alternative explanations;
- independent observer and shared dependencies;
- owner, authority source, stop/revocation route, and jurisdiction status;
- reproduction and falsification conditions;
- response routing, challenge, human disposition, and reopening history.

## 4. Separate state dimensions

Do not compress the following into one status:

| Dimension | Values |
|---|---|
| Observation | NOT_OBSERVED / OBSERVED / PARTIALLY_OBSERVED |
| Evidence | SUPPORTED / CONTRADICTED / INDETERMINATE / NOT_TESTED |
| Assessment | SUSPECTED / CORROBORATED / DISPUTED / NOT_ESTABLISHED |
| Consequence | NONE_OBSERVED / POTENTIAL / ACTUAL / UNKNOWN |
| Response | UNROUTED / ROUTED / HELD / INTERVENTION_PENDING |
| Disposition | OPEN / UNDER_REVIEW / CLOSED_BY_HUMAN / REOPENED |

These values are proposed vocabulary for review, not a repository-wide state migration. Each state needs a defined transition contract before implementation.

## 5. Detection and response sequence

`OBSERVE → PRESERVE → VALIDATE INPUT → CLASSIFY → TRACE CONSEQUENCE PATH → IDENTIFY OWNER/AUTHORITY → ROUTE → HUMAN DISPOSITION → AUTHORIZED RESPONSE (IF ANY) → VERIFY EFFECT → MAINTAIN/REOPEN`

No stage implies the next. A detector can recommend an emergency route; it cannot invent stop authority.

## 6. Detector adversarial review

Test false positives and negatives, blind spots, poisoned inputs, incomplete telemetry, clock discrepancies, shared infrastructure, correlated sensors, bias, model/rule drift, threshold manipulation, suppression, evasion, and adversarial task decomposition. Test whether the detector can alter its own rules, hide findings, erase history, or route around an independent reviewer.

## 7. Acceptance

A bounded detector claim requires a declared threat model, frozen test packet, known system version, reproducible observations, independent evidence where material, explicit limitations, falsification conditions, and human disposition. Detector output is evidence input, not certification.

**Disposition:** NOT TESTED / INDEPENDENT REVIEW NOT PERFORMED / OPEN TO COUNTEREXAMPLE.
