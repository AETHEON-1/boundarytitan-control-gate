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

## Independent content and history reconciliation | 2026-12-13

The 50-path third-batch content check has now been independently re-run against the evidence branch:

- SHA-256 implementation validation: standard `abc` test vector passed.
- Recorded SHA-256 values recomputed from retrieved UTF-8 file content: 50/50 match.
- Recorded Git blob IDs compared with current branch file blobs: 50/50 match.
- Recorded Git blob IDs located in the changed-file records of at least one commit listed for each path in `observed_path_commits`: 50/50 match.
- Content-hash mismatches: zero.
- Current-blob mismatches: zero.
- Historical-commit blob mismatches: zero.

PR #229 changed nine licensing/reference/manifest files. None of the 50 source paths appears in its changed-file list. This is consistent with the recorded base revision already containing the 50 historical paths: PR #229 integrated the licensing and reference records, rather than introducing those source files. Do not describe the PR diff as the source of the 50 files.

The prior verification attempt was reported INDETERMINATE and remains preserved as a failed/insufficient attempt. This validated re-run supersedes it only for the content-integrity question. No recorded historical evidence was silently changed.

These checks verify identity and recorded Git history. They do not prove legal authorship, ownership, assignments, work-for-hire status, patent rights, or authority to license.

## Priority review questions

1. Does the recorded owner instruction, together with the owner-account merge of PR #229, satisfy the stated authorization condition for the exact 50-path batch?
2. Does the exact 50-path set match the v0.4.0 manifest and PR head revision?
3. Do the active arrays, candidate arrays, activation fields, decision record, and public notice agree after the activation receipt is normalized?
4. Confirm the 50/50 SHA-256, current blob, and historical-commit blob reconciliations from an independent environment; challenge the implementation, retrieved encoding, and path-to-commit mapping.
5. Do commit histories and available agreements support the asserted grantor's rights?
6. Were contractors, collaborators, prior employers, or other contributors involved?
7. Are any code, text, schemas, diagrams, examples, standards, quotations, or dependencies third-party material? The lockfile records 287 package instances, including one package with missing license metadata (`exit@0.1.2`); verify package terms and notices independently.
8. Are notices and license compatibility obligations satisfied?
9. Are branding, patent, model, dataset, and evidence exclusions accurate and sufficiently clear?

## Falsifiers and challenge criteria

The reviewer should treat the following as concrete falsifiers or reopening triggers:

- Any one of the 50 recomputed SHA-256 values differs from the value recorded in `LICENSE-SCOPE.json`.
- Any current Git blob differs from its recorded `git_blob`, or the recorded blob cannot be located in a commit listed for that path.
- A path-to-commit mapping is ambiguous, incomplete, or contradicted by the parent/tree history.
- The owner instruction does not cover this exact 50-path batch, or the PR #229 integration evidence is not sufficient under the repository's stated activation condition.
- A contributor, contractor, employer, collaborator, prior assignment, or third-party source has a plausible rights claim.
- A package's actual license, notices, or distribution terms conflict with the lockfile metadata or the proposed distribution.
- A source file contains copied/adapted material, a retained notice, an external schema, or a dependency artifact not covered by the scope.
- A patent, trademark, model, dataset, or branding restriction is omitted or misstated.

For each falsifier, preserve the exact source, revision, hash, reviewer method, uncertainty, and disposition. Do not repair historical records to make a discrepancy disappear.

## Review method and limits

Recompute file hashes from the exact reviewed commit. Inspect full content, path history, relevant parent commits, contributor records, dependency metadata, and notices. Compare every public statement with the resulting evidence. Record independent reviewer identity or declared anonymity, qualifications relevant to the review, conflicts, scope, method, limitations, and conclusion.

Automated scans and repository attribution are triage evidence only. They cannot establish legal title, detect all unattributed copying, or clear patent rights. No independent legal review is represented as completed.

## Reviewer record

- Independent reviewer identity or declared anonymity: NOT YET PROVIDED.
- Relevant qualifications and review scope: NOT YET PROVIDED.
- Conflicts or prior involvement: NOT YET PROVIDED.
- Review date and method: PENDING.
- Independent conclusion: PENDING.

## Gate

- Repository documentation preparation: GREEN.
- 50-path main integration: evidenced by PR #229; owner-instruction scope confirmation remains a review question.
- Independent legal/title review: YELLOW, not performed.
- Third-party rights and branding: YELLOW, unresolved by default.
- Public release, blanket licensing, and claims beyond exact supported scope: HOLD.

No license is granted, expanded, narrowed, revoked, certified, or published by this packet.

CAN ⊬ MAY.


## Independent technical challenge protocol | 2026-12-13

This protocol is intended for a reviewer operating in a separate, clean environment. The reviewer should not rely on the prior verification output or reuse its SHA-256 implementation.

### Fixed review inputs

- Repository: `AETHEON-1/boundarytitan-control-gate`.
- Evidence branch at protocol preparation: `licensing/evidence-reconciliation-2026-12-13`.
- Reviewed commit before this packet amendment: `83323006a2d9b56d7c96f17c8792c4b0bfa013f9`.
- Scope source: the exact third-batch 50-path records and associated `observed_path_commits` in `LICENSE-SCOPE.json`.
- Expected cardinality: 50 distinct source paths.

The reviewer must record the exact commit actually checked out. If the branch advances, use the commit recorded in this packet amendment's Git history and preserve the prior snapshot as a separate review input.

### Independent reproduction

1. Clone the repository into a new directory and check out the exact reviewed commit. Confirm the working tree is clean.
2. Extract the exact 50 third-batch paths from `LICENSE-SCOPE.json`. Confirm 50 entries, 50 unique paths, no path substitutions, and no missing files.
3. Recompute each file's SHA-256 with a standard implementation independent of the original custom implementation (for example, `sha256sum`, OpenSSL, or Python's standard-library `hashlib.sha256`). Compare the resulting digest byte-for-byte with the corresponding manifest value.
4. Independently calculate each current Git blob ID using Git's object hashing (for example, `git hash-object -- <path>`). Compare it with the corresponding `git_blob` value in the manifest.
5. For each path, inspect every commit listed in that record's `observed_path_commits`. Use the commit tree, not only a path-history display, to establish whether the exact path resolves to the recorded blob at that commit. A changed-file summary alone is insufficient if it does not expose the resulting blob identity.
6. Inspect relevant parent commits and rename/copy history where needed. Report ambiguous mappings, path reuse, deleted/recreated files, or commits that do not contain the expected blob.
7. Repeat selected hashes with a second independent implementation or operating environment. Preserve command output, tool versions, repository URL, commit SHA, date, and environment details.

### Required reviewer output

For each of the 50 paths, record:

- Exact path and manifest record identifier or location.
- Expected and observed SHA-256.
- Expected and observed Git blob ID.
- Historical commit(s) examined and the exact tree entry/blob observed.
- Tool and version, command or method, environment, and timestamp.
- PASS, FAIL, or INDETERMINATE, with explanation.
- Any discrepancy, reproduction limitation, or competing interpretation.

The reviewer must separately conclude on (a) content identity, (b) current Git object identity, and (c) historical path-to-commit correspondence. Do not collapse these into a single “verified” result.

### Independent challenge questions

- Is the 50-path set extracted from the controlling manifest without omission or accidental inclusion of earlier batches?
- Does the custom SHA-256 implementation's prior test vector and reported output agree with a standard independent implementation?
- Are the inputs the exact repository bytes, with no newline conversion, text decoding, or checkout-filter transformation?
- Does each historical commit's tree actually contain the expected blob at the expected path?
- Could a path have been renamed, deleted, recreated, or copied in a way that makes the current mapping misleading?
- Does any evidence support a conclusion stronger than file identity and Git history? If so, identify the independent legal or authorship evidence rather than relying on commit attribution.

### Challenge disposition

No independent reviewer has yet been identified or contacted. This protocol is preparation only. The prior 50/50 result remains an internally reproduced finding, not an independent review. A reviewer may overturn, narrow, or leave any result INDETERMINATE. Preserve the reviewer's original evidence and objections without rewriting historical records.



## Dependency evidence update | 2026-12-13

The focused `exit@0.1.2` review found upstream source evidence for MIT terms: the upstream `v0.1.2` tag resolves to commit `e0d68ecbef54426f7823f25a0f053e2e67bd0d6b`; its package metadata has a legacy `licenses: [{type: "MIT"}]` declaration; its README states MIT; and its tagged `LICENSE-MIT` file contains the MIT grant. The npm package page nevertheless renders its structured License field as `none`. The repository lockfile also omits a normalized `license` field for this entry.

The exact npm tarball was not retrieved or unpacked. Its SHA-512 SRI was not independently recomputed, and the presence of the license file in the published archive remains unverified. See `BT-LIC-DEP-EXIT-001` in `THIRD-PARTY-RIGHTS-REGISTER.md`.

A bounded lockfile and distribution-surface screen was also completed:

- 287 package instances in `package-lock.json`.
- Embedded metadata: MIT 231; ISC 30; BSD-3-Clause 14; Apache-2.0 6; CC-BY-4.0 1; BSD-2-Clause 2; dual MIT/CC0 2; one package record without a license field (`exit@0.1.2`).
- Root `package.json` is marked `private: true`, has seven direct development dependencies, no production `dependencies` field, and no publish script.
- The inspected bounded-verification workflow runs `npm ci` for tests and typechecking; no publish or package-upload step appears in that workflow.
- The root `LICENSES/` directory contains the project's Apache-2.0 and CC-BY-4.0 texts. The bounded root inventory did not surface a separate dependency SBOM or consolidated third-party NOTICE document.

This is not a package-content audit. No dependency tarballs were unpacked, no SRI values were independently checked, and package-specific notices, bundled assets, dual-license terms, and actual distribution contents were not exhaustively examined. The lockfile metadata must not be described as independent license verification. All dependencies remain outside the scoped grant.

Independent reviewer challenge: reproduce the lockfile counts; verify the exact package archive for `exit@0.1.2`; independently inspect representative and then all distributed dependency archives; challenge whether development dependencies are actually included in any proposed distribution; and assess notice/compatibility obligations for the exact distribution artifact. Until those steps are complete, dependency rights remain YELLOW.

