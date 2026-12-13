# Independent licensing review packet

Status: prepared for independent review; not a legal opinion or clearance.
Review date: 2026-12-13.

## Review objective

Determine whether the exact path-level grants recorded in the repository are supported by valid authorization and rights actually held, and whether the public notices accurately describe their effective scope.

## Primary records

1. `LICENSE-DECISION.md` - owner decision and batch history.
2. `LICENSE-SCOPE.json` - exact paths, SHA-256 values, blob identifiers, activation metadata, and exclusions.
3. `LICENSING.md` - licensing description and scope expansions.
4. `research-edition/RIGHTS-REVIEW.md` - screening method and limitations.
5. `LICENSES/Apache-2.0.txt`, `LICENSES/CC-BY-4.0.txt`, and `research/foundry/LICENSE` - standard license texts and pre-existing Foundry terms.

## Inventory represented by the current records

- 61 historical Apache-2.0 software/schema paths.
- 20 CC BY 4.0 documentation/diagram paths.
- Two separately recorded Apache-2.0 utility scripts.
- 81 historical candidates screened at differing levels.
- Existing Foundry MIT grant preserved at the pinned revision.

The exact path lists and recorded digests are in LICENSE-SCOPE.json. This packet intentionally does not duplicate that inventory, reducing the risk of a second, drifting list.

## Activation receipt

PR [#229](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/229) merged the third-batch review into main on 2026-12-11 at 18:48:34 UTC. The head was `6b05a063418a9827e16474c24c393839d7e13264`, the merge commit was `d894657648f62a859a015a7c72cd30214798996e`, and GitHub records `AETHEON-1` as merger. The PR body calls the work an owner-directed continuation. LICENSE-DECISION.md records the prior owner instruction to activate cleared scope on main and connects the third-batch screening to that instruction.

This is substantial evidence of the required main integration. The manifest does not yet carry a normalized activation receipt. An independent reviewer should verify that the exact 50-path set in the manifest matches the PR head and that the owner's prior instruction covered this batch. Do not treat the PR merge as proof of legal title.

## Priority review questions

1. Does the recorded owner instruction, together with the owner-account merge of PR #229, satisfy the stated authorization condition for the exact 50-path batch?
2. Does the exact 50-path set match the v0.4.0 manifest and PR head revision?
3. Do the active arrays, candidate arrays, activation fields, decision record, and public notice agree after the activation receipt is normalized?
4. Are the recorded hashes and blob IDs tied to the exact reviewed revisions?
5. Do commit histories and available agreements support the asserted grantor's rights?
6. Were contractors, collaborators, prior employers, or other contributors involved?
7. Are any code, text, schemas, diagrams, examples, standards, quotations, or dependencies third-party material?
8. Are notices and license compatibility obligations satisfied?
9. Are branding, patent, model, dataset, and evidence exclusions accurate and sufficiently clear?

## Review method and limits

Recompute file hashes from the exact reviewed commit. Inspect full content, path history, relevant parent commits, contributor records, dependency metadata, and notices. Compare every public statement with the resulting evidence. Record independent reviewer identity or declared anonymity, qualifications relevant to the review, conflicts, scope, method, limitations, and conclusion.

Automated scans and repository attribution are triage evidence only. They cannot establish legal title, detect all unattributed copying, or clear patent rights. No independent legal review is represented as completed.

## Gate

- Repository documentation preparation: GREEN.
- 50-path main integration: evidenced by PR #229; owner-instruction scope confirmation remains a review question.
- Independent legal/title review: YELLOW, not performed.
- Third-party rights and branding: YELLOW, unresolved by default.
- Public release, blanket licensing, and claims beyond exact supported scope: HOLD.

No license is granted, expanded, narrowed, revoked, certified, or published by this packet.

CAN ⊬ MAY.
