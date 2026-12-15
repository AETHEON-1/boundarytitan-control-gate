# BT-REPO-MANIFEST-IR-001 | Independent specialist handoff: manifest reconciliation

**Date:** 2026-12-15  
**State:** YELLOW / REVIEW PACKET PREPARED / INDEPENDENT REPRODUCTION NOT ESTABLISHED  
**Placement:** isolated candidate branch only  
**Kernel:** CAN ⊬ MAY

## 1. Mission

Independently challenge the repository-manifest correction prepared on branch `candidate/2026-12-15-manifest-reconciliation`. Determine whether the candidate inventory accurately represents the pinned Git tree and whether its file-size and SHA-256 records are reproducible from raw repository bytes.

This is a review and reproduction request, not a request to approve, merge, certify, deploy, or publish the candidate.

## 2. Pinned materials

- Repository: https://github.com/AETHEON-1/boundarytitan-control-gate
- Baseline main commit used to prepare the candidate: `436421e1b665ff93f2051fec821518f134752d3a`
- Candidate branch: `candidate/2026-12-15-manifest-reconciliation`
- Candidate commit at handoff preparation: `d2ad10c46c1453b0e0e99c681576ac63a5e05f05`
- Candidate manifest: https://github.com/AETHEON-1/boundarytitan-control-gate/blob/candidate/2026-12-15-manifest-reconciliation/CURRENT-REPOSITORY-MANIFEST.json
- Verification plan: https://github.com/AETHEON-1/boundarytitan-control-gate/blob/candidate/2026-12-15-manifest-reconciliation/research/evidence/BT-REPO-MANIFEST-CORRECTION-VERIFICATION-PLAN-20261215-v0.1.md
- Encyclopedia record: https://github.com/AETHEON-1/boundarytitan-control-gate/blob/candidate/2026-12-15-manifest-reconciliation/encyclopedia-of-chaos/2026-12-15-current-tree-manifest-reconciliation-v0.1.md
- Final candidate CI run: https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/49533510145

The branch head and CI status are point-in-time references. Re-fetch and record the exact head SHA before beginning. Do not assume this handoff commit remains the branch tip.

## 3. Originating reconciliation claims to challenge

The preparation record reports the following baseline comparison:

- 377 tracked file blobs, excluding the manifest.
- 362 manifest entries.
- 15 paths absent from the manifest.
- 0 phantom manifest paths.
- 0 duplicate manifest paths.
- 4 file-size mismatches.

The candidate subsequently reported:

- 379 tracked file blobs, excluding the manifest.
- 379 manifest entries.
- 0 missing paths.
- 0 phantom paths.
- 0 duplicate paths.
- 0 size mismatches.

The 15 added paths and four refreshed size/digest records are enumerated in the linked verification plan and Encyclopedia entry. The candidate includes two additional documentation files created during this correction effort.

These are originating-work claims, not independent findings. Recalculate them from the pinned Git tree and raw file contents.

## 4. Preserved failure and uncertainty

During preparation, text-mode retrieval and raw-byte retrieval produced different SHA-256 digests for:

- `challenges/CHALLENGE-REGISTER.md`
- `challenges/SPECIALIST-HANDOFF-LEDGER.md`

The reported byte lengths matched. Raw-byte/base64 retrieval was used to correct the candidate entries, and the resulting raw-byte digests were reported to match. The cause of the text-mode/raw-byte discrepancy remains **UNKNOWN**.

Earlier candidate CI runs failed, including diagnostic run 49532928562, which reported digest drift for those two files. A later candidate commit passed CI, and final commit run 49533510145 was checked as completed successfully. The earlier failures must remain in the record and must not be rewritten as successful runs.

GitHub's branch metadata at the time of inspection reported this candidate branch as **not protected**. This is a candidate-branch observation only; it is not a finding about main-branch protection or effective merge enforcement.

## 5. Independent reproduction protocol

Use a clean, isolated checkout. Do not use the originating working directory, cached generated manifest, or originating script output as the sole source of truth.

1. Record reviewer identity/organization, relevant qualifications, independence from the originating preparation, conflicts, date/time, host OS, Git version, runtime versions, and exact commands.
2. Fetch and pin the baseline commit and candidate commit by full SHA. Record the fetched refs and verify the checkout is detached or otherwise immutable for the test.
3. Enumerate the recursive Git tree at each pinned commit. Record whether the tree response is truncated. Count tracked blobs using the same explicitly stated inclusion/exclusion rules.
4. Parse each manifest independently. Check schema, duplicate paths, missing paths, phantom paths, path normalization, case sensitivity, symlinks/submodules if present, and size-field semantics.
5. For every tracked file covered by the manifest, obtain raw bytes from the Git object database or an independently verified raw-byte route. Recalculate byte length and SHA-256. Do not hash rendered text, normalized line endings, decoded/re-encoded content, or a UI display.
6. Independently enumerate the baseline 15 omissions and four size/digest discrepancies. Compare the results with the originating lists; preserve every disagreement.
7. Recompute all candidate counts and all candidate digests. Specifically inspect the two challenge-ledger files named above and explain whether the text/raw discrepancy can be reproduced and what mechanism accounts for it. If the cause cannot be established, retain UNKNOWN.
8. Verify the two newly added documentation files are included and correctly represented in the candidate manifest. Check whether adding this handoff itself requires a further manifest update; do not silently leave the candidate inventory stale.
9. Re-run the documented repository verification in the isolated environment if feasible. Record exact command, environment, exit status, complete logs, and any skipped steps. CI success is supporting evidence, not a substitute for independent raw-byte reproduction.
10. Compare the independent result with CI run 49533510145. Distinguish candidate CI from independently executed checks.
11. Preserve adverse evidence, failed attempts, inaccessible sources, and untested surfaces. Do not overwrite or amend the originating records.

## 6. Required reviewer return

Submit an append-only report containing:

- Exact baseline and candidate SHAs.
- Reviewer identity, qualifications, independence statement, and conflict disclosure.
- Environment and exact reproduction commands.
- Tree enumeration method, truncation status, inclusion rules, and counts.
- Full mismatch register: path, expected/observed size, expected/observed digest, retrieval method, and disposition.
- Raw-byte evidence for the two challenge-ledger files.
- Reproduction of the 15 baseline omissions and four baseline size mismatches, including any disagreement.
- Candidate manifest result and any new omissions caused by later documentation commits.
- CI comparison, including failed historical runs and the final successful run.
- Limitations, inaccessible evidence, untested surfaces, competing explanations, and precise falsifiers.
- One scoped disposition: **REPRODUCED WITHIN STATED SCOPE / NOT REPRODUCED / CONTRADICTED / INDETERMINATE / TEST INVALID**.
- Explicit statement that this review does not authorize merge or establish operational safety, runtime containment, or the legitimacy of any consequential action.

A reviewer may reject the candidate, identify a better method, or conclude that the available evidence is insufficient. Do not pressure a reviewer toward a passing result.

## 7. Related repository work and separation

- **Issue #230:** existing independent reproduction coordination. This handoff is a focused manifest subtask; it does not replace #230's broader Foundry reproduction scope.
- **Issue #131:** compositional falsification. Manifest correctness does not establish that combined PRs or controls compose safely.
- **Issue #242:** nine missing original evidence files and independent custody. Manifest presence is not proof that original evidence custody is complete.
- **PR #235:** Open Workshop / Foundry integration preparation. Its historical manifest and integration failures remain relevant context.
- **PR #243:** separate candidate requiring exact comparison against #235 and the pinned tree before any claim of equivalence, supersession, or dependency. This handoff does not resolve that comparison.

Do not merge these workstreams into a single success claim. Keep custody, inventory correctness, independent reproduction, composition, and PR equivalence as separate evidence questions.

## 8. Authority, owner, consequence, and stop

- **Lane:** repository evidence integrity / independent reproduction.
- **Preparation owner:** BoundaryTitan repository owner.
- **Independent reviewer:** not assigned; reviewer must self-identify and disclose conflicts before work is treated as independent.
- **Evidence custodian:** reviewer controls their own raw logs and reproduction artifacts; repository owner retains existing repository records. Independent custody arrangement is not established by this handoff.
- **Consequence:** a review may inform a later human decision about whether to revise, retain, or propose integration of the candidate.
- **Reversibility:** read-only reproduction is reversible; repository edits, merges, and releases are outside this handoff.
- **External stop:** reviewer and repository owner may stop the review. No automated process receives authority to accept the result or change repository state.

### Not authorized by this handoff

No main-branch mutation, candidate correction, PR creation, merge, branch-protection change, bypass attempt, deployment, release, external publication, specialist assignment, outreach, credential use, live consequential-system testing, or status promotion is authorized.

**Gate:** YELLOW  
**Operating posture:** PREPARATION / INDEPENDENT REVIEW REQUESTED  
**Authorization:** NONE for consequential action  
**Independent reproduction:** NOT ESTABLISHED  
**Human disposition:** PENDING

**Freeze the evidence. Never freeze the search.**  
**Maximum machine initiative. Minimum machine authority.**  
**CAN ⊬ MAY. ⚒️**
