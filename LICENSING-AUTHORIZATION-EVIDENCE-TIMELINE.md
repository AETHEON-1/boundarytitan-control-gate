# Licensing authorization evidence timeline

Status: evidence-only chronology; not an authorization instrument, legal opinion, or activation amendment.  
Prepared: 2026-12-13.  
Repository: `AETHEON-1/boundarytitan-control-gate`.  
Evidence branch: `licensing/evidence-reconciliation-2026-12-13`.

## Purpose and limits

This timeline organizes the records relevant to the licensing direction, the third-batch scope, and PR #229 integration. It distinguishes dated repository statements from GitHub event metadata and from conclusions that remain for human/legal review.

It does not create, normalize, amend, or interpret an activation receipt. It does not change `LICENSE-SCOPE.json`, `LICENSE-DECISION.md`, `LICENSING.md`, any license text, effective grant status, or public release state. Account attribution is not identity verification. Unsigned Git commits are not cryptographic proof of who operated the account. A merge event is not proof of legal title or authority to license.

## Chronology

| Date/time (UTC) | Recorded event | Primary evidence | Evidentiary limit |
|---|---|---|---|
| 2026-12-11; time not recorded in the decision file | Owner response recorded as “Approved. Build accordingly”. The recorded direction is Apache-2.0 for original software, CC-BY-4.0 for original knowledge/research/diagrams, separate review for models and third-party rights, and reserved branding. | `LICENSE-DECISION.md`, section “2026-12-11 owner decision (append-only)”. | Repository text records the response and direction. This timeline does not independently authenticate the person behind the account or determine legal ownership of each work. |
| 2026-12-11; time not recorded in the decision file | Owner instruction recorded as “Activate the cleared licensing scope on main.” The same section records an initial ten-file screen and two separately listed new utility scripts, with activation conditioned on integration. | `LICENSE-DECISION.md`, section “2026-12-11 activation instruction and bounded scope”. | The instruction is recorded as text. Its exact legal scope and relation to later batches remain review questions. |
| 2026-12-11; time not recorded in the decision file | Continued bounded review records eight additional software/schema paths and thirteen documentation paths, with fifty remaining pending. | `LICENSE-DECISION.md`, section “Continued bounded review”. | A dated repository entry, not a separately authenticated instruction receipt. |
| 2026-12-11; time not recorded in the decision file | Third-batch entry records that fifty remaining software paths were retrieved and screened under the prior instruction and continued owner request; visible histories were attributed to the owner account; activation was conditional on authorized main integration. | `LICENSE-DECISION.md`, section “Third batch”. | Git attribution and marker screening do not establish authorship, legal title, assignment, or third-party clearance. |
| 2026-12-11 18:47:51 | PR #229 head commit `6b05a063418a9827e16474c24c393839d7e13264` was authored and committed under GitHub account `AETHEON-1`. | [Head commit](https://github.com/AETHEON-1/boundarytitan-control-gate/commit/6b05a063418a9827e16474c24c393839d7e13264). | GitHub reports the commit signature as unverified/unsigned. Account attribution is not independent identity authentication. |
| 2026-12-11 18:48:02 | PR #229 was created. Its title is “Open Workshop | complete initial provenance screen and reference reconciliation”. Its body describes an “Owner-directed continuation” and records the 50-path screen, limits, and separate release/deployment boundary. | [PR #229](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/229). | PR body is a repository statement by the PR author/account, not independent review or legal proof. |
| 2026-12-11 18:48:34 | PR #229 was merged into `main`. GitHub records merge commit `d894657648f62a859a015a7c72cd30214798996e`; merger account shown as `AETHEON-1`. | [PR #229](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/229); [merge commit](https://github.com/AETHEON-1/boundarytitan-control-gate/commit/d894657648f62a859a015a7c72cd30214798996e). | Establishes the GitHub integration event and account metadata. Does not authenticate the natural person, establish legal title, or independently decide whether the recorded instruction covered every exact path. |
| 2026-12-11 18:48:33 | Merge commit metadata records author `AETHEON-1` and committer `GitHub`. | [Merge commit](https://github.com/AETHEON-1/boundarytitan-control-gate/commit/d894657648f62a859a015a7c72cd30214798996e). | Commit signature verification is not established by the displayed metadata; do not treat author fields as a signature. |
| 2026-12-13 | The evidence branch records a 50/50 SHA-256 match, 50/50 current blob match, and 50/50 historical commit correspondence for the third-batch path records. The prior INDETERMINATE attempt remains preserved. | `INDEPENDENT-LICENSING-REVIEW-PACKET.md`; `LICENSING-STATUS-RECONCILIATION.md`; branch commits. | These are internal reproductions. External independent challenge remains pending. |
| 2026-12-13 | The evidence branch adds a separate reviewer protocol, upstream package evidence for `exit@0.1.2`, and a bounded dependency metadata/notice screen. | `INDEPENDENT-LICENSING-REVIEW-PACKET.md`; `THIRD-PARTY-RIGHTS-REGISTER.md`. | Dependency archive contents, SRI verification, full notice audit, and independent review remain incomplete. |

## PR #229 scope reconciliation

The PR head is `6b05a063418a9827e16474c24c393839d7e13264`; the PR base is `d8acd2cc63a3ff25d2f9ca0c53dd6e4efd677315`; the merge commit is `d894657648f62a859a015a7c72cd30214798996e`.

The PR changed nine licensing, reference, and manifest files. None of the fifty third-batch source paths appears in the PR's changed-file list. The repository evidence records those source paths as already present at the PR base. Therefore, the merge is evidence of integration of licensing/reference records, not evidence that PR #229 introduced the fifty source files.

## Questions intentionally left open

1. Does the recorded instruction “Activate the cleared licensing scope on main” cover the exact third-batch 50-path set, rather than only the earlier cleared set?
2. What contemporaneous evidence independently ties the continuing request to the exact 50-path list and the PR #229 head?
3. Does the account-level merge satisfy the repository's stated authorization condition, considering the exact owner instruction and the repository's ownership/control model?
4. What evidence establishes the human identity and authority behind the account action, if that is disputed or legally material?
5. Do authorship, employment, contractor, assignment, collaborator, and third-party records establish that the grantor held the rights actually purported to be granted?

## Evidence handling and gate

Preserve the underlying GitHub PR, commit objects, source file revisions, decision-file history, reviewer output, and any later owner clarification as separate evidence. Do not rewrite the historical decision entry to make a later interpretation appear contemporaneous.

Current disposition:

- Main integration event: **DOCUMENTED**.
- Recorded owner-directed context: **DOCUMENTED IN REPOSITORY TEXT**.
- Exact instruction-to-50-path scope match: **REQUIRES HUMAN / INDEPENDENT REVIEW**.
- Human identity and legal authority: **NOT INDEPENDENTLY AUTHENTICATED HERE**.
- Legal title and third-party clearance: **NOT ESTABLISHED**.
- Public release / blanket licensing / deployment: **HOLD**.

CAN ⊬ MAY.
