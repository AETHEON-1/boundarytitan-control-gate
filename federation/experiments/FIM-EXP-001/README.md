# FIM-EXP-001 Experiment Index

**State:** CONTRIBUTION COLLECTION RECORDED; H1 HUMAN ACTION PENDING; H2 PREPARATION COMPLETE; H2 NOT STARTED  
**Authority:** Research only  
**Branch:** `research/fim-proposed-subsystem-v0.1`

## Phase gates

| Phase | State | Gate |
|---|---|---|
| Original contribution collection | RECORDED | Four provider-labelled artifacts are present; independence and comparative value are not established |
| H1 human-only extraction | AUTHORIZED; NOT STARTED; NOT FROZEN | Human operator must complete and attest without model assistance |
| H2 cross-review | AUTHORIZED AFTER VERIFIED H1 FREEZE; PREPARED; NOT STARTED | Do not expose sources to reviewers until H1 freeze is committed and verified |
| Combined synthesis | NOT AUTHORIZED | Separate explicit human authorization required |
| External claim verification | NOT STARTED | Track separately using primary evidence, reproducible tests, or qualified human review |

## Experiment records

### Original materials

- `task-packet.md`
- `gpt-independent.md`
- `gemini-independent.md`
- `meta-independent.md`
- `grok-independent.md`

### H1: human-only extraction

- `human-only-extraction-template.md`

The template is intentionally unfilled. The assistant must not perform, reconstruct, summarize, classify, or attest the human extraction.

### H2: cross-review preparation

- `H2-source-index.md`
- `H2-review-prompt-v0.1.md`
- `H2-review-rubric-v0.1.md`
- `H2-review-capture-template.md`

These are preparation artifacts only. No H2 prompt has been submitted and no reviewer output exists.

### Governance and audit

- `ledger.md`
- `protocol-design-issue-FIM-PD-001.md`

## H2 preflight

Before any H2 exposure:

1. Confirm H1 is completed and operator-attested without model assistance.
2. Confirm the H1 artifact and freeze record are committed.
3. Re-fetch and verify the H1 artifact and freeze record.
4. Re-fetch all four original source artifacts and compare Git blob identities with `H2-source-index.md`.
5. Use identical prompt text and identical complete source material for each reviewer.
6. Record exact exposure, session metadata, raw output, retries, refusals, truncation, and deviations in a separate capture record for each reviewer.
7. Stop if any required condition is false or unknown.

## Evidence and authority boundary

Repository presence and Git blob identity establish the state of repository artifacts, not provider-origin authenticity, independent sessions, identical stimulus delivery, truth, or quality. A reviewer output is not verification, approval, permission, or execution authority.

H1 and H2 records must remain distinct. H2 must not retroactively alter the H1 record. Combined synthesis remains unauthorized.

**CAN ⊬ MAY.**
