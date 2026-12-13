# Licensing status reconciliation | v0.4.0

Date: 2026-12-13
Status: YELLOW | activation receipt should be normalized
Repository: AETHEON-1/boundarytitan-control-gate

## Initial observation

The current LICENSE-SCOPE.json contains 61 entries in `candidate_apache_2_0` and 61 entries in `active_apache_2_0`. Its activation text says that the additional 50 exact software paths activate only upon authorized integration of the relevant revision into main. LICENSE-DECISION.md describes those 50 paths as a third batch with conditional activation.

This initially appeared to be a status-control mismatch: an active array was not accompanied by an explicit activation receipt.

## Additional integration evidence located

Further repository inspection found:

- PR #229, “Open Workshop | complete initial provenance screen and reference reconciliation.”
- Head commit: `6b05a063418a9827e16474c24c393839d7e13264`.
- Base commit: `d8acd2cc63a3ff25d2f9ca0c53dd6e4efd677315`.
- Merge commit: `d894657648f62a859a015a7c72cd30214798996e`.
- Merged into `main` at 2026-12-11 18:48:34 UTC.
- GitHub records the merge actor as `AETHEON-1`.
- PR body describes the work as an “Owner-directed continuation.”
- LICENSE-DECISION.md records the prior owner instruction to “Activate the cleared licensing scope on main,” and the third-batch entry states that the 50 paths were screened under that prior instruction and continued owner request.

This is direct evidence of integration and an owner-account merge, with a contemporaneous record connecting the work to the prior owner direction. It substantially supports satisfaction of the stated integration condition. It is not merely inferred from file presence.

## Corrected finding

The evidence no longer supports describing the 50-path integration event as missing. The more precise finding is:

**The 50-path batch has a documented owner-directed main integration receipt in PR #229, but LICENSE-SCOPE.json does not explicitly link its activation fields to that receipt.**

The active list is therefore not shown to have outrun the recorded integration event. The manifest's status-control weakness is the missing normalized receipt and effective-date cross-reference, not proven unauthorized activation.

The owner instruction's scope and the legal sufficiency of the grant remain matters for human/legal review. The repository screen itself does not establish independent legal title, patent clearance, or third-party rights.

## Recommended record correction

A future, explicitly authorized manifest-only correction should add an append-only activation receipt containing:

1. Exact 50-path batch identifier and exact path set (already in the manifest).
2. Owner instruction reference in LICENSE-DECISION.md.
3. PR #229 URL, head SHA, base SHA, merge SHA, merge actor, and merge timestamp.
4. Effective date/time represented consistently with the controlling decision.
5. Explicit statement that the grant reaches only original rights actually held and does not alter exclusions or earlier grants.

Do not change license texts, expand the path set, revoke prior grants, or imply independent legal clearance as part of this receipt correction.

## Change control

This branch prepares evidence and explanatory documentation only. LICENSE-SCOPE.json, LICENSE-DECISION.md, LICENSING.md, standard license notices, and effective grant status remain unchanged. Any change to those controlling records or public licensing notices requires explicit human authorization after review.

No blanket licensing, official release, deployment, or independent legal certification is asserted.

CAN ⊬ MAY.


## Verification update | 2026-12-13

The earlier INDETERMINATE content-hash attempt is preserved as an insufficient verification attempt. A subsequent independently validated SHA-256 implementation passed the standard `abc` test vector and recomputed all 50 third-batch source files from the current evidence branch:

- SHA-256 matches: 50/50.
- Current Git blob matches against `git_blob`: 50/50.
- Historical commit changed-file records contain each path's recorded blob in at least one commit listed by that path: 50/50.
- Content or blob mismatches: zero.

PR #229 changed nine licensing/reference/manifest files; none of the 50 source paths appears in that PR's changed-file list. The 50 source paths were already present at the PR base. The PR is evidence of licensing-record integration, not evidence that it introduced those source files.

The repository lockfile contains 287 dependency package instances with embedded license metadata: MIT 231, ISC 30, BSD-3-Clause 14, Apache-2.0 6, CC-BY-4.0 1, BSD-2-Clause 2, dual MIT/CC0 2, and one missing declaration (`exit@0.1.2`). These metadata values are not independent license-text or compatibility verification. Dependencies remain excluded from the grant.

## Updated evidence state

- Repository manifest: expected to be refreshed for the three amended evidence documents; CI re-run pending.
- 50-path content integrity: GREEN, 50/50 SHA-256 matches.
- Current Git blob identity: GREEN, 50/50 matches.
- Historical blob-to-commit correspondence: GREEN, 50/50 matches.
- PR #229 integration evidence: SUBSTANTIATED; exact owner-instruction scope remains for independent human review.
- Dependency license metadata: YELLOW; one missing metadata declaration and no independent compatibility review.
- Authorship, legal title, assignment and patent rights: YELLOW, not independently verified.
- Third-party rights clearance: YELLOW, not performed.
- Independent legal review: NOT PERFORMED.
- Merge to main, public release, and deployment: HOLD.

No controlling license scope, owner decision, standard license notice, or historical source record was changed by this reconciliation.

CAN ⊬ MAY.


## Follow-up reconciliation | 2026-12-13

The prior “one missing metadata declaration” finding is now more precisely bounded. The lockfile omits a normalized `license` property for `exit@0.1.2`, but the upstream `v0.1.2` tag contains legacy package metadata identifying MIT, a README statement identifying MIT, and a `LICENSE-MIT` file. The npm package page's structured License field displays `none`. The exact published tarball was not retrieved or inspected; archive contents and lockfile SRI remain unverified. See `BT-LIC-DEP-EXIT-001` in `THIRD-PARTY-RIGHTS-REGISTER.md`.

A fresh lockfile parse reconfirmed 287 package instances and the prior metadata distribution: MIT 231, ISC 30, BSD-3-Clause 14, Apache-2.0 6, CC-BY-4.0 1, BSD-2-Clause 2, dual MIT/CC0 2, and one package record without a `license` or `licenses` property (`exit@0.1.2`). Root `package.json` is private, declares seven development dependencies, and has no production dependency field. The inspected verification workflow uses `npm ci` for tests and typechecking. This is a bounded metadata/distribution-surface screen, not verification of all package archive contents or notice obligations.

### Evidence-only authorization chronology

A separate `LICENSING-AUTHORIZATION-EVIDENCE-TIMELINE.md` now records the owner-direction entries, PR #229 head/base/merge metadata, integration timestamp, and unresolved questions. It is a chronology only. It does not normalize or amend an activation receipt, change the legal scope, or determine the sufficiency of the recorded instruction.

The timeline preserves this distinction: PR #229 merged nine licensing/reference/manifest files; none of the 50 third-batch source paths appears in its changed-file list because the paths were already present at the PR base. The PR is evidence of licensing-record integration, not source-file introduction.

### Current follow-up state

- Independent 50-path challenge protocol: PREPARED; reviewer not identified or contacted.
- 50-path content/hash/blob/history findings: prior internal result remains 50/50; external reproduction PENDING.
- `exit@0.1.2`: upstream MIT source evidence FOUND; published archive and SRI NOT VERIFIED.
- Dependency metadata inventory: REPRODUCED, 287 instances.
- Dependency archive/notice/compatibility audit: INCOMPLETE; no complete SBOM or notice bundle produced.
- Owner-direction and PR #229 chronology: DOCUMENTED; exact instruction-to-50-path scope remains for human/independent review.
- Authorship, assignments, legal title, patent rights, and third-party clearance: NOT ESTABLISHED.
- Independent legal review: NOT PERFORMED.
- `LICENSE-SCOPE.json`, `LICENSE-DECISION.md`, `LICENSING.md`, license texts, and effective grant status: UNCHANGED by this follow-up.
- Main merge, publication, release, and deployment: HOLD.

CAN ⊬ MAY.
