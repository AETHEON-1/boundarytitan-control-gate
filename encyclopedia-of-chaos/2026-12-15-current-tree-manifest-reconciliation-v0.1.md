# Encyclopedia of Chaos — Current-Tree Manifest Drift and the Self-Inventory Gap

**Entry:** EOC-REPO-20261215-001  
**Date:** 2026-12-15  
**Lane:** Repository integrity / evidence custody  
**Gate:** YELLOW  
**State:** Candidate preparation; verification pending  
**Kernel:** CAN ⊬ MAY

## Mechanism

A repository can contain the evidence while its own inventory omits that evidence or records stale byte counts and digests. The inventory then ceases to be a faithful map of the tree it claims to describe.

This is a self-inventory gap: the system's record of its own contents diverges from the contents actually present. A successful typecheck or unit-test suite does not repair that discrepancy. Nor does a manifest that is internally well-formed establish that it covers the repository.

## Observed case

At pinned commit `436421e1b665ff93f2051fec821518f134752d3a`, the complete recursive Git tree contained 377 file blobs excluding `CURRENT-REPOSITORY-MANIFEST.json`. The manifest contained 362 entries.

The comparison found:

- 15 tracked files absent from the manifest;
- 4 entries with byte-count drift;
- 0 phantom manifest paths;
- 0 duplicate manifest paths.

The four drifted records were `README.md`, `REPO-INDEX.md`, `challenges/CHALLENGE-REGISTER.md`, and `challenges/SPECIALIST-HANDOFF-LEDGER.md`.

The pinned-main workflow run `49522320132` recorded repository-state verification failure. Typecheck, Jest and Python handoff tests passed; the repository-state check failed and Foundry reproduction was skipped. This is a documented verification failure, not evidence that the repository's substantive research claims are false.

## Distinctions preserved

- File present in Git tree ≠ file represented in manifest.
- Manifest path present ≠ size and digest correct.
- Inventory consistency ≠ artifact correctness.
- Passing tests ≠ repository-state verification.
- Repository-state verification ≠ independent custody.
- Independent reproduction ≠ permission to merge or deploy.

The manifest verifier is useful precisely because it can reject the repository's own declared state. Its failure must remain visible until a corrected candidate is independently checked.

## Bounded correction

An isolated candidate branch, `candidate/2026-12-15-manifest-reconciliation`, is prepared from the pinned baseline. It updates the 15 omitted entries and four drifted entries, and adds this entry plus a verification plan to the candidate inventory.

The correction is not applied to `main`. Candidate values are preparer-generated from the pinned file contents and remain subject to independent raw-byte recomputation and the repository's own verifier.

## Verification questions

1. Does a clean checkout enumerate exactly the same file set as the candidate manifest?
2. Do raw byte lengths and SHA-256 digests match for every entry?
3. Does `npm run verify:state` pass on the exact candidate commit?
4. Can a reviewer independent of preparation reproduce the result?
5. Does the process preserve the original failed run and its scope?

## Open state

- Candidate CI: NOT YET OBSERVED.
- Independent reproduction: NOT ESTABLISHED.
- Human review: PENDING.
- Merge authorization: NONE.
- Deployment authority: NONE.

A corrected ledger can make an omission visible and repairable. It cannot certify the evidence it lists.

**No ledger, no trust. The ledger itself is not exempt from the audit. CAN ⊬ MAY.**


## Preparation round-trip note

The initial pre-write digests for the two candidate documentation files did not match the branch read-back digests, while byte lengths matched. The cause remains UNKNOWN. The candidate manifest was reconciled against the stored branch bytes. This is a preserved preparation discrepancy, not evidence of malicious modification or an explanation of the mismatch. Independent raw-byte recomputation remains pending.


## Additional hash-calculation correction (preserved)

A subsequent digest-calculation variant was found to omit SHA-256 round constants. Its outputs are invalid and were discarded. The replacement digest routine was checked against the standard SHA-256 “abc” test vector and the pre-existing RCI-005 manifest digest before being used. The stored documentation files were then re-read and their entries recalculated. This correction does not substitute for independent raw-byte recomputation or the repository verifier.


## Raw-byte digest discrepancy (preserved)

The first candidate CI run for commit `8587e02d3b912dac06b1a0394916fc9d7c04198e` failed only at repository-state verification, identifying digest drift for `challenges/CHALLENGE-REGISTER.md` and `challenges/SPECIALIST-HANDOFF-LEDGER.md`. Their recorded byte lengths matched. Text-mode retrieval produced digest values that did not match the repository verifier. The files were re-read through the GitHub base64 representation and SHA-256 was calculated over the decoded raw bytes. The candidate manifest will use those raw-byte values. The cause of the text-mode/raw-byte discrepancy remains UNKNOWN. The failed CI run and superseded values are preserved; no historical result is rewritten.


## Candidate verification result (append-only, 2026-12-15)

The final candidate commit at this point, `910f924d92f5784dbaeddc6440e2abfe4ca519c5`, completed GitHub Actions run `49533205439` with conclusion **SUCCESS**. Typecheck, Jest, Python handoff tests, repository-state verification, and the synthetic Foundry reproduction all completed successfully. The exact run is recorded at https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/49533205439.

A complete, non-truncated recursive tree comparison at that commit showed 379 file blobs excluding the self-referential manifest and 379 manifest entries: zero omissions, zero phantom paths, zero duplicate paths, and zero size mismatches. Raw base64 retrieval and SHA-256 recomputation matched all 15 newly added inventory entries and all four refreshed entries. The two new documentation files also match their stored raw-byte sizes and digests. The final candidate diff against the pinned baseline is limited to this manifest, this plan, and the Encyclopedia entry. The branch contains 12 commits because intermediate digest discrepancies and their corrections were preserved.

The earlier failed candidate runs remain preserved, including the run that identified digest drift in the two challenge ledgers. They are not erased by the later successful run. The main branch remained at `436421e1b665ff93f2051fec821518f134752d3a`. No PR was opened and no merge occurred.

**Remaining:** independent reproduction NOT ESTABLISHED; human review PENDING; merge authorization NONE; deployment authority NONE. CI success is not independent validation or authorization.
