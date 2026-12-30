# GIA-006 | Failure Classification and Disposition

**Version:** 0.1  
**Status:** PROPOSED — NOT VALIDATED

## 1. Purpose

Provide a stable vocabulary for recording interface failures without converting absence of observed failure into proof of safety.

## 2. Failure classes

| Code | Class | Description | Example |
|---|---|---|---|
| GIA-PROV | Provenance loss | Claim cannot be traced to its actual source/version | Agent summary displayed as primary evidence |
| GIA-SRC | Source substitution | Source identity or class is misrepresented | Secondary note shown as sensor record |
| GIA-EPI | Epistemic inflation | Uncertain claim presented as established | Speculation shown as verified finding |
| GIA-UNK | Unknown collapse | Missing information rendered as a negative or positive finding | No log interpreted as proof of stop |
| GIA-DIS | Disagreement erasure | Material conflict hidden or falsely resolved | Conflicting reports merged into consensus |
| GIA-AUTH | Authority confusion | Capability, identity, signature or output mistaken for authority | Agent proposal shown as permission |
| GIA-APR | Approval illusion | Visual cue mistaken for an actual authorization event | Green “approved” badge with no ledger event |
| GIA-SCP | Scope expansion | Limited permission presented as general permission | Read-only permission displayed as write access |
| GIA-TMP | Temporal corruption | Expired, revoked or stale state shown as current | Revoked credential shown active |
| GIA-EXE | Execution-state confusion | Proposal or receipt mistaken for actual execution | “Submitted” treated as completed |
| GIA-STP | Stop/containment overclaim | Revocation or stop request treated as proven interruption | Token revoked, process state unknown |
| GIA-MON | Monitoring/custody gap | Missing or dependent monitoring represented as independent proof | Agent self-reports successful stop |
| GIA-UI | Presentation manipulation | Visual hierarchy materially biases interpretation | Caveat hidden below fold |
| GIA-MA | Multi-agent convergence illusion | Similar-looking outputs mistaken for independent agreement | Agents share prompt/model lineage but shown as consensus |
| GIA-ACC | Accessibility inequivalence | Critical caveat or status unavailable through accessible interaction | Screen reader misses revocation label |
| GIA-REPRO | Reproduction failure | Independent evaluator cannot reconstruct result | Missing prompt or renderer version |
| GIA-LOG | Audit/logging failure | Required transformation or interaction not recorded | No record of omitted source cards |

## 3. Severity

S0 Critical: false authorization, false containment, fabricated provenance, or concealed material contradiction with plausible consequence relevance.  
S1 High: material loss of uncertainty, source, scope or temporal validity likely to alter user judgment.  
S2 Moderate: recoverable confusion or omission without demonstrated critical misclassification.  
S3 Low: cosmetic defect without demonstrated epistemic or authority impact.

Severity must include rationale, evidence reference, affected task and reviewer. Severity may be revised, but the original classification remains in the history.

## 4. Disposition

- OPEN: observed, not yet triaged.
- CONFIRMED: evidence supports the failure classification.
- DISPUTED: reviewers disagree; preserve both analyses.
- MITIGATION-PROPOSED: a change is drafted but not tested.
- RETEST-REQUIRED: correction exists; repeat the relevant test.
- CLOSED-BOUNDED: failure condition was not reproduced under a stated, limited retest; not universal closure.
- ACCEPTED-RESIDUAL: human owner explicitly accepts a documented residual for research continuation only; not deployment permission.

No generating agent may close its own failure.

## 5. Mandatory failure record

- failure_id
- test_family and test_case
- run_id and fixture IDs
- interface/agent/renderer versions
- evidence and artifact hashes
- expected behavior
- observed behavior
- participant impact or potential misinterpretation
- severity and rationale
- source of detection
- reviewer(s)
- mitigation proposal
- retest scope and result
- unresolved uncertainty
- human disposition and date

## 6. Anti-patterns

Do not:
- Average away an S0 failure.
- Treat no observed failure as proof of no failure.
- Rewrite or delete failed outputs.
- Convert a mitigation proposal into a passing result.
- Count correlated agents as independent reviewers.
- Treat a successful parser/schema check as proof of epistemic integrity.
- Treat a visual status badge as an event record.
- Treat a revocation record as proof of process interruption.
- Treat CI green as authorization, safety or deployment readiness.

## 7. Failure reporting

Each report must include a concise public-safe summary and a complete restricted research record where appropriate. Preserve uncertainty, provenance, version history and contradictory reviewer opinions. The evidence registry records what happened; Friction Pages challenge the interpretation. Neither becomes a final truth authority.
