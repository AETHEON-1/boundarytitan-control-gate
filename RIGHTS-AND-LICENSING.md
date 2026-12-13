# Rights and licensing | scope guide

Status: informational index; not a license grant, legal opinion, title determination, or release authorization.
Review date: 2026-12-13.

## Controlling records

Read these records together and preserve their distinct functions:

- [LICENSE-DECISION.md](LICENSE-DECISION.md): owner decisions and recorded authorization history.
- [LICENSE-SCOPE.json](LICENSE-SCOPE.json): exact path lists, hashes, exclusions, and activation metadata.
- [LICENSING.md](LICENSING.md): public-facing description of the scoped licensing plan and prior grants.
- [research-edition/RIGHTS-REVIEW.md](research-edition/RIGHTS-REVIEW.md): bounded provenance screening and its limitations.
- [LICENSES/](LICENSES/): copies of standard license texts. A license text alone does not establish that a particular file was validly granted.

## Scope currently described by the records

The current scope records identify:

- 61 historical software/schema paths for Apache-2.0.
- 20 documentation/diagram paths for CC BY 4.0.
- Two separately authored Foundry utility scripts with Apache-2.0 notices.
- An existing, separately scoped MIT grant for the Foundry at the pinned revision recorded in LICENSE-SCOPE.json.

The 81 historical paths have a bounded repository screening record. That screening is not independent legal title verification, patent clearance, or proof that every contributor or third-party right has been cleared.

## Activation receipt located

The initial review treated the 50-path activation condition as lacking a normalized receipt. Further inspection located direct integration evidence:

- PR [#229](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/229) was merged into `main` on 2026-12-11 at 18:48:34 UTC.
- The PR head was `6b05a063418a9827e16474c24c393839d7e13264`; the merge commit was `d894657648f62a859a015a7c72cd30214798996e`.
- GitHub records the merge actor as `AETHEON-1`.
- The PR description calls the work an “Owner-directed continuation.”
- LICENSE-DECISION.md records the earlier owner instruction to “Activate the cleared licensing scope on main,” and describes the 50-path batch as prepared under that instruction and the continued request to execute useful work.

This is substantial evidence that the authorized-integration condition was satisfied for the 50-path batch. It is materially stronger than file presence or an active-array label. The remaining documentation defect is that LICENSE-SCOPE.json does not carry a direct activation receipt linking the batch, owner instruction, PR, merge commit, and effective date in one place. The authorization's precise scope should remain traceable to the owner decision and PR record; do not silently broaden it.

## Exclusions and limitations

Unless separately and validly licensed, the scoped grants do not include:

- Unlisted files, branches, future files, or whole-repository rights.
- Third-party material, quotations, standards text, datasets, model weights, or external dependencies.
- Trademarks, logos, trade dress, and branding assets.
- Evidence and custody records where the manifest excludes them.
- Patent rights or rights not actually held by the grantor.

Commit attribution to an account is provenance evidence, not a legal title determination. Automated marker scans cannot establish the absence of unattributed copying or undisclosed agreements.

## Safe use

1. Inspect the exact file path and revision before reuse.
2. Preserve third-party notices and dependency terms.
3. Do not describe the repository as wholly Apache-licensed, wholly CC-licensed, or blanket-licensed.
4. Preserve the PR #229 activation receipt and link it to the exact 50-path set in any future manifest correction.
5. Route suspected rights conflicts to the owner and qualified independent counsel; preserve the conflicting evidence.

CAN ⊬ MAY.
