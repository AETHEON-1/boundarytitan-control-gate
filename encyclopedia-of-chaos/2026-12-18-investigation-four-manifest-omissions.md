# Encyclopedia of Chaos — Investigation of Four Manifest Omissions

- Record ID: BT-REPO-MANIFEST-INVESTIGATION-2026-12-18-001
- Date: 2026-12-18
- Parent occurrence: BT-REPO-MANIFEST-OMISSIONS-2026-12-18-001
- Repository: `AETHEON-1/boundarytitan-control-gate`
- Investigated against: `c68eb573004714af71fd9e1019c776ac210c01bd`
- Branch: `fix/manifest-carpenter-article`
- Status: `INVESTIGATION PARTIALLY COMPLETE — MANIFEST CORRECTION NOT YET APPLIED`
- Gate: `YELLOW — MERGE HOLD`
- Kernel: `CAN ⊬ MAY`

## 1. Question

Why did GitHub Actions run #1554 report four tracked files missing from `CURRENT-REPOSITORY-MANIFEST.json`?

The investigation was limited to the four exact paths emitted by the validator. It reviewed their contents, Git blob identifiers, introduction commits, and the manifest's own update history. It did not conduct a new full-tree inventory or change the four source files.

## 2. Four files and introduction history

| Path | Git blob SHA-1 at tested commit | Introducing commit | Commit time (UTC) |
|---|---|---|---|
| `encyclopedia-of-chaos/2026-12-16-gemini-schema-inspection-failure-prep-009.md` | `5d94ad0b5b83f810c59e58067d2730ed5bd9cc2d` | `9259315529c80fe97f9e514c941eeec95ea5a661` | 2026-12-17 03:19:39 |
| `encyclopedia-of-chaos/2026-12-16-gemini-prep-010-010a-repeated-correction-failures.md` | `823132f41094b3c3e5ef1ebbc58726cce43e3211` | `65e42b0ffe0b9b34e169c676e5a743c218ef6302` | 2026-12-17 03:24:26 |
| `encyclopedia-of-chaos/2026-12-16-gemini-prep-011-final-correction-failure.md` | `1f2c75f486df531ec7b0c93b97ce1515344d5f56` | `146ae7072b91923d8979a63b388ba92c8ff18627` | 2026-12-17 03:27:04 |
| `docs/BT-PCL-IMPL-001-SPECIALIST-HANDOFF.md` | `08d79437ae1c6a7c91d1c0d5f18184b03319fb26` | `ad8f43e5e51e06baf63d393b2f5dca20edbf861d` | 2026-12-17 14:03:49 |

The Git blob identifiers above are the values returned by GitHub for the exact files at the tested commit. SHA-256 values and byte counts were not independently recomputed during this investigation.

## 3. Manifest chronology

The GitHub commit history for `CURRENT-REPOSITORY-MANIFEST.json` shows:

1. Commit `7d6fd284dd89a24a4d7a7d71849025abb0a3b622`, 2026-12-16 00:36:49 UTC, titled “Reconcile current-main repository manifest”. Its commit message records reconciliation of 377 tracked paths against the then-current tree.
2. Commit `ad60e7880a6c3dbfa7aac3390b201c6ce9dfb584`, 2026-12-16 00:44:22 UTC, titled “Add dated documentation reconciliation register”. Its diff adds the register's manifest entry and the register itself.
3. No later manifest update appears in the queried manifest-file history before the targeted repair branch was created from `99597cc177c72bc8436d56ce5c0fe3291f640cda` on 2026-12-18.

The four files were introduced on 2026-12-17, after the last observed manifest update on 2026-12-16. The tested base commit was created on 2026-12-18 and has the PCL handoff commit as its parent, so the four additions were part of the tested repository tree while the manifest remained at its earlier inventory state.

## 4. Proximate cause assessment

**Finding:** `MANIFEST NOT REGENERATED AFTER SUBSEQUENT TRACKED-FILE ADDITIONS`.

The chronology provides a direct, evidence-supported explanation for the four validator findings:

- The manifest was reconciled at a specific earlier tree state.
- Four additional tracked files were committed after that reconciliation.
- The manifest history shows no corresponding update after those additions.
- The later validator compared the newer tracked-file inventory against the older manifest and reported those four absent paths.

**Confidence:** HIGH for the proximate temporal mechanism.

**Root cause of the missed synchronization:** INDETERMINATE. The available Git history establishes that the manifest was not updated after these additions. It does not establish why no synchronization occurred, whether a human or automation was expected to perform it, or whether another workflow was intended to own that step.

This is a repository bookkeeping and synchronization gap. The evidence does not indicate that the four files are malformed, invalid, untracked, or ineligible. They are tracked files and were included in the validator's missing-path report.

## 5. Content and lane boundaries

The three Encyclopedia of Chaos files preserve the Gemini PREP-009, PREP-010/PREP-010A, and PREP-011 documentary failure sequence under parent record `CD-FAIL-GEMINI-SCHEMA-002`. They explicitly state that their placement in the Encyclopedia directory is documentary preservation and does not merge The Chaos Directory with BoundaryTitan or authorize broader project dependency or action.

The PCL specialist handoff concerns the isolated Preflight & Custody Layer under issue #270. It assigns no specialist, grants no repository or policy authority, and authorizes no production integration, CI enforcement, merge, release, deployment, certification, or gate promotion.

This investigation does not reinterpret or expand either lane. It only establishes why these tracked paths were absent from the repository inventory manifest.

## 6. Disposition by file

| Path | Tracked status | Content review | Manifest eligibility |
|---|---|---|---|
| PREP-009 Encyclopedia record | Tracked; validator reported missing | Reviewed | Eligible under existing tracked-file inventory rule |
| PREP-010/PREP-010A Encyclopedia record | Tracked; validator reported missing | Reviewed | Eligible under existing tracked-file inventory rule |
| PREP-011 Encyclopedia record | Tracked; validator reported missing | Reviewed | Eligible under existing tracked-file inventory rule |
| BT-PCL-IMPL-001 specialist handoff | Tracked; validator reported missing | Reviewed | Eligible under existing tracked-file inventory rule |

The existing generator enumerates tracked and eligible untracked files, excludes the manifest itself, and records path, byte size, and SHA-256. These four paths are tracked repository files and are not identified as excluded by the inspected generator rules. Their absence is therefore a manifest synchronization defect, not a basis for deleting or excluding the documents.

## 7. Bounded next action

The four omissions are now sufficiently understood to prepare a separate manifest-only correction on this isolated branch.

Before that correction is considered complete:

1. Recompute each file's exact UTF-8 byte size and SHA-256 from the tested Git content.
2. Add exactly these four paths to the manifest, preserving the generator's ordering and field conventions.
3. Do not modify the four source documents.
4. Preserve this investigation as an append-only record.
5. Run the repository's existing validator and full bounded CI workflow on the resulting commit.
6. If additional omissions or mismatches appear, preserve them as new findings rather than silently expanding the four-file repair.
7. Keep independent review and human release approval separate from CI.

This investigation record itself is a new tracked file and must also be included in the manifest. Its inclusion does not close the four omissions until the four entries are actually added and verification succeeds.

## 8. Evidence limits

- Four file contents were retrieved at the tested commit.
- Four Git blob SHA-1 identifiers were retrieved.
- Four introducing commits and UTC timestamps were retrieved from GitHub's path-specific commit history.
- Manifest update history was retrieved from GitHub.
- The relevant manifest update diff was inspected.
- The tested base commit metadata and parent were retrieved.
- SHA-256 and byte counts for the four omitted files were not recomputed here.
- No local checkout or independent reproduction was performed.
- No new CI run has verified a four-file correction.
- No independent reviewer has reviewed this investigation.
- The complete current tree has not been independently reconciled beyond the validator's reported findings.

## 9. State

**YELLOW — PROXIMATE CAUSE IDENTIFIED — FOUR-FILE MANIFEST CORRECTION READY FOR PREPARATION — MERGE HOLD.**

No merge, release, deployment, publication, certification, or status promotion is authorized by this record.

The manifest can record what exists. It cannot authorize what happens next.

`CAN ⊬ MAY`

**Freeze the evidence so nobody can quietly change what happened. Keep the search open so nobody can dictate what may be discovered.**
