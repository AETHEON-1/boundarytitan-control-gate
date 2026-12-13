# Authorship and provenance ledger

Status: evidence register template and bounded repository summary. Not a finding of legal authorship or ownership.
Review date: 2026-12-13.

## Purpose

Record the provenance of each material contribution without converting commit metadata, account identity, or AI assistance into a conclusion about legal authorship or title.

## Existing repository evidence

LICENSE-SCOPE.json records path-specific SHA-256 values, Git blob identifiers for screened files, observed path commits, and observed author labels. The recorded observed author is generally the GitHub account `AETHEON-1`.

That metadata supports a limited statement about repository history. It does not independently establish the natural person who created each expression, work-for-hire status, assignment, joint authorship, third-party permissions, or patent ownership.

The rights review describes 81 historical candidates as screened, with differing review depth. It explicitly states that independent title verification was not performed.

## Contribution record schema

| Field | Required evidence |
|---|---|
| Contribution ID | Stable identifier |
| File/path and revision | Exact path, commit, and blob SHA |
| Contributor | Person or organization, as confirmed |
| Contribution type | Original text, code, diagram, revision, review, imported material |
| Date and source | Commit, signed record, issue, or contemporaneous source |
| Human direction | Task or instruction, where relevant |
| AI assistance | Tool/model if known, dates, affected portions, human review and edits |
| Third-party input | Source, license/permission, retained notice |
| Assignment or employment basis | Agreement or other evidence, if applicable |
| Reviewer | Independent reviewer and scope of review |
| Uncertainty | Missing records, disputed attribution, or unresolved rights |
| Disposition | Pending, supported, disputed, excluded, or independently reviewed |

Do not invent contributor names, dates, assignments, or AI-use details. Use `UNKNOWN` or `NOT RECORDED` when evidence is absent.

## AI assistance recording rule

Record AI assistance as part of the production history where known. Do not treat a model's output, model identity, prompt, or an account's commit as proof of human authorship, machine authorship, ownership, or legal entitlement. Preserve the human contribution and review history separately from tool-generated material.

## Current limitations

- No independent legal title review is recorded.
- No complete contributor agreement or assignment audit is established by the current manifest.
- GitHub author metadata is not a substitute for contributor confirmation.
- No claim is made that AI-assisted portions have a settled legal status in every jurisdiction.
- No patent clearance is claimed.

CAN ⊬ MAY.
