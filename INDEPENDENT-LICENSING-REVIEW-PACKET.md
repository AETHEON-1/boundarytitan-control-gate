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

## Priority discrepancy

The manifest's `active_apache_2_0` list contains 61 historical paths. Its activation language states that the additional 50 software paths activate only upon authorized integration of the relevant revision into main. LICENSE-DECISION.md describes the 50 as a third batch with conditional activation. The public LICENSING.md likewise describes v0.4.0 as conditional.

The records reviewed here do not independently establish the precise owner authorization event and integration event that satisfy this condition. The label `active` must therefore not be treated as self-authenticating proof. The owner must reconcile the exact revision, authorization, integration commit, effective date, and path set. Any correction to a legal grant or public notice requires explicit human authorization.

## Questions for independent reviewer

1. What exact owner instruction authorized the v0.4.0 third batch, and what revision did it identify?
2. Was that revision integrated into main, by which commit, and under what authorization?
3. Does the effective grant cover all 50 additional paths, only some paths, or none?
4. Do the active arrays, candidate arrays, activation fields, decision record, and public notice agree?
5. Are the recorded hashes and blob IDs tied to the exact reviewed revisions?
6. Do commit histories and available agreements support the asserted grantor's rights?
7. Were contractors, collaborators, prior employers, or other contributors involved?
8. Are any code, text, schemas, diagrams, examples, standards, quotations, or dependencies third-party material?
9. Are notices and license compatibility obligations satisfied?
10. Are branding, patent, model, dataset, and evidence exclusions accurate and sufficiently clear?

## Review method and limits

Recompute file hashes from the exact reviewed commit. Inspect full content, path history, relevant parent commits, contributor records, dependency metadata, and notices. Compare every public statement with the resulting evidence. Record independent reviewer identity or declared anonymity, qualifications relevant to the review, conflicts, scope, method, limitations, and conclusion.

Automated scans and repository attribution are triage evidence only. They cannot establish legal title, detect all unattributed copying, or clear patent rights. No independent legal review is represented as completed.

## Gate

- Repository documentation preparation: GREEN.
- 50-path activation semantics: YELLOW pending owner reconciliation.
- Independent legal/title review: YELLOW, not performed.
- Third-party rights and branding: YELLOW, unresolved by default.
- Public release, blanket licensing, and claims beyond exact supported scope: HOLD.

No license is granted, expanded, narrowed, revoked, certified, or published by this packet.

CAN ⊬ MAY.
