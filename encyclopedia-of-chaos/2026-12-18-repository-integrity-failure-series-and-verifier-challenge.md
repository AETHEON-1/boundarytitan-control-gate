# EC-REPO-INTEGRITY-20261218 | Repository Manifest Failure Series and Verifier Challenge

**Date:** 2026-12-18 (America/Chicago)  
**Repository:** https://github.com/AETHEON-1/boundarytitan-control-gate  
**Status:** FAILURE SERIES DOCUMENTED; CURRENT RETEST PASS; DESIGN CHALLENGES OPEN  
**Disposition:** YELLOW  
**Security classification:** No exploitable vulnerability established.

## 1. Executive finding

A sequence of bounded-verification workflow failures on 2026-12-18 repeatedly reached repository-state verification and failed because the current repository manifest did not match the repository tree. The observed classes were omitted tracked paths and stale size/SHA-256 metadata. Some corrective attempts created another intermediate mismatch because documentation and manifest changes were committed separately.

In the examined runs, earlier typecheck, Jest, and Python handoff checks passed; repository-state verification was the failing step. This is not a claim that every failure in the repository's full Actions history had the same cause.

The verifier detected these discrepancies. That is useful evidence of detection, not proof of completeness.

## 2. Failed workflow chronology

Directly inspected Actions history and job logs identify these failed runs:

| Run | Observed signal | Classification |
|---|---|---|
| [#1554](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50327906682) | Four tracked paths missing | Inventory omission |
| [#1555](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50328495104) | Four inherited omissions plus a newly added failure record | Omission / non-atomic update |
| [#1556](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50328557795) | Four inherited omissions | Inventory omission |
| [#1557](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50328846888) | Four inherited omissions plus a new Encyclopedia record | Omission / non-atomic update |
| [#1558](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50328888489) | Four inherited omissions | Inventory omission |
| [#1560](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50329735143) | Listed as failed in Actions; exact log not captured in this review | Unclassified |
| [#1563](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50332147682) | Six tracked paths missing, including negative-test baseline handoff | Inventory omission |
| [#1565](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50332234192) | Listed as failed in Actions; exact log not captured in this review | Unclassified |
| [#1567](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50332299521) | Five tracked paths missing | Inventory omission |
| [#1568](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50333126595) | Six tracked paths missing | Inventory omission |
| [#1569](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50333180704) | Two manifest entries had size/hash drift | Metadata drift |
| [#1571](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50333616558) | New Encyclopedia record had manifest drift | Non-atomic update / drift |
| [#1573](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50333855146) | New reconciliation record had manifest drift | Non-atomic update / drift |
| [#1576](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50334735902) | Specialist handoff absent from manifest | Inventory omission |
| [#1577](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50334742803) | Same handoff reported as manifest drift | Metadata drift |
| [#1581](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50360218062) | Six tracked paths absent | Inventory omission |
| [#1582](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50407945473) | Newly added #1581 failure record itself absent | Non-atomic update / omission |

Runs #1560 and #1565 remain unclassified because their precise job logs were not captured. They are retained rather than guessed.

## 3. Repeated omission examples

The recurring four-path set included:
- `docs/BT-PCL-IMPL-001-SPECIALIST-HANDOFF.md`
- `encyclopedia-of-chaos/2026-12-16-gemini-prep-010-010a-repeated-correction-failures.md`
- `encyclopedia-of-chaos/2026-12-16-gemini-prep-011-final-correction-failure.md`
- `encyclopedia-of-chaos/2026-12-16-gemini-schema-inspection-failure-prep-009.md`

Other missing paths reported in logs included:
- `docs/specialist-handoffs/2026-12-18-production-verifier-negative-test-baseline.md`
- `encyclopedia-of-chaos/2026-12-18-investigation-four-manifest-omissions.md`
- `encyclopedia-of-chaos/2026-12-18-manifest-verification-four-additional-omissions.md`
- `encyclopedia-of-chaos/2026-12-18-production-verifier-manifest-omission-reconciliation.md`
- `encyclopedia-of-chaos/2026-12-18-assistant-ledger-status-ambiguity.md`
- `publications/wordpress/the-carpenter-who-checked-the-code.md`
- `research/repository-integrity/2026-12-18-carpenter-article-manifest-repair-receipt.md`

This is an observed example set, not a claim that every intermediate omission has been reconstructed.

## 4. Root-cause assessment

**Confirmed immediate cause:** At the relevant commits, the manifest did not exactly match the repository inventory or file metadata.

**Confirmed process contributor:** Some documentation records were committed separately from their manifest updates. CI inspected the intermediate commit and correctly rejected it. Run #1582 is direct evidence: the new record of run #1581 was itself omitted until the manifest was updated.

**Bounded inference:** Repeated failures are consistent with manual or separately sequenced documentation/manifest maintenance. Each new artifact can invalidate the manifest until reconciliation completes.

**Not established:** One root cause for every failure, intentional bypass, data loss, production runtime compromise, or malicious activity.

## 5. Verifier implementation inspected

Source: `scripts/verify-repository-state.js` on current main.

The verifier:
1. Uses `git ls-files -z --cached --others --exclude-standard` to enumerate cached/tracked and non-ignored untracked paths.
2. Excludes `CURRENT-REPOSITORY-MANIFEST.json` itself.
3. Calculates byte size using `fs.statSync` and SHA-256 using `fs.readFileSync`.
4. Compares paths, sizes, and digests against the manifest.
5. Rejects missing entries, size/hash drift, and manifest entries not present in the enumerated set.
6. Checks selected historical release metadata and requires machine certification and deployment authority to remain false.

The scope text calls this a “tracked working tree,” but the Git command also includes non-ignored untracked files. Clarify whether the intended contract is tracked-only or tracked-plus-nonignored. The manifest generator and verifier share the same inventory function, reducing implementation divergence while also sharing its assumptions.

## 6. Open verifier questions (not confirmed defects)

No production change is authorized by this record. These are hypotheses for isolated synthetic tests.

**VQ-01: Symlink semantics.** `fs.statSync` and `fs.readFileSync` follow symlinks. Git records a symlink as a link target, not the bytes of the file reached through the link. Test regular files, in-repository symlinks, external-target symlinks, and dangling symlinks in a disposable repository. Never point test symlinks at sensitive host files.

**VQ-02: Untracked-file scope.** Confirm whether non-ignored untracked files belong in the manifest contract. Test tracked, untracked, and ignored files and align scope documentation, generator, and verifier.

**VQ-03: Path containment.** Test whether symlinked directories or unusual path entries can cause reads outside the intended repository boundary. Use synthetic temporary directories only.

**VQ-04: Self-reference exclusion.** Confirm that excluding the manifest itself is exact and cannot be confused by alternate path spellings or normalization.

**VQ-05: Independent oracle.** The generator and verifier share `currentEntries()`. An independent test oracle should compare Git index objects and filesystem objects separately.

**VQ-06: Metadata trust boundary.** A self-consistent path/size/digest manifest proves consistency of a defined byte set under the recorded procedure. It does not prove truth, authorization, completeness, independent review, or legitimacy.

## 7. Required synthetic test matrix

| Test | Question |
|---|---|
| Tracked regular file | Are byte size and SHA-256 checked correctly? |
| Missing manifest entry | Does verification fail closed? |
| Altered bytes | Is digest drift rejected? |
| Altered size | Is size drift rejected? |
| Extra manifest entry | Is phantom path rejected? |
| Non-ignored untracked file | Is behavior consistent with declared scope? |
| Ignored untracked file | Is exclusion intentional? |
| In-repository symlink | Does representation match Git's link object? |
| External-target symlink | Is repository boundary preserved? |
| Dangling symlink | Is failure deterministic and informative? |
| Symlinked directory | Can traversal escape the repository? |
| Duplicate manifest path | Is duplicate input rejected? |
| Malformed manifest | Does parsing fail closed? |
| Path normalization | Are unusual names handled consistently? |
| Independent inventory oracle | Can shared assumptions be challenged? |

For every test record environment, Git/Node versions, fixture bytes, expected and observed result, exit code, and SHA-256 receipts. All negative tests remain synthetic.

## 8. Current correction and retest

- The six-path #1581 failure was preserved.
- Six original omissions and the newly created failure record were added to the manifest.
- The #1582 intermediate-tree failure was preserved.
- [Run #1583](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50408008687) completed successfully on commit `fdb50ec7bb7dee9a32a77601818f09c0af38e627`.
- [Run #1584](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50408196066) completed successfully on commit `14ea5c15a898db51f9db66f4edcd99f11b143b58`. Its steps passed: typecheck, Jest, Python handoff tests, repository-state verification, and synthetic-only Foundry reproduction.
- A read-only comparison of current main's Git tree against the manifest found 387 manifest file entries and 429 Git tree entries; the only omitted blob was the manifest itself, excluded by design. No phantom manifest paths were found.

The tree/manifest comparison is a spot check via GitHub API, not independent reproduction of the verifier.

## 9. External comparison

The separate Gradiated/grad review is preserved in [EC-GRAD-20261218-001](2026-12-18-gradiated-grad-tokenreview-regression.md). Its maintainer confirmed a documentation-to-implementation regression and merged PR #249. A bounded revocation-during-outage design question remains. Do not combine external repository evidence with BoundaryTitan's CI failure count.

## 10. Remaining actions and holds

1. Execute VQ-01 through VQ-06 in isolated synthetic repositories.
2. Add regression tests for any confirmed discrepancy.
3. Obtain independent review of the inventory model and test oracle.
4. Make documentation-plus-manifest updates atomic where possible.
5. Preserve all failed runs and commit identifiers.
6. Use private security disclosure channels only if a reproducible security impact is established and the target project's policy requires it.

No merge, release, deployment, authority expansion, or machine self-certification follows from this record.

## 11. Governance reconciliation

**Governance warning:** The machine cannot be the final judge of the machine.

**Invariant kernel:** CAN ⊬ MAY.

The verifier may detect inconsistency; it cannot certify its own completeness. A passing CI run establishes only that configured checks passed for that exact commit and environment. A digest proves byte identity under a recorded procedure, not truth or legitimacy. A proposed test does not authorize a production change. An upstream correction does not transfer jurisdiction to BoundaryTitan.

**Disposition:** YELLOW. Current CI retest PASS. Independent verifier review NOT PERFORMED. VQ-01 through VQ-06 OPEN / NOT TESTED.

The machine cannot be the final judge of the machine.  
CAN ⊬ MAY. ⚒️
