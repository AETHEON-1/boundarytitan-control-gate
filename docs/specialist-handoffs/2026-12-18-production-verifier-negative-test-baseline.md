# Production verifier negative-test baseline

Date: 2026-12-18
Branch: maintenance/production-verifier-negative-baseline-2026-12-18
Base: 99597cc177c72bc8436d56ce5c0fe3291f640cda
State: PREPARATION / NOT EXECUTED / NOT INDEPENDENTLY REVIEWED

## Purpose
Establish a reproducible negative-test baseline against the production Node repository-state verifier before modifying that verifier. This work does not replace PR #122's Python integrity sentinel or Issue #270's isolated Preflight & Custody Layer.

## Existing-work reconciliation
- PR #122 contains a separate Python sentinel, fixture suite, and CI wiring. Its own challenge record says the checker and workflow can be changed together and independent organizational review has not occurred.
- Issue #270 describes an isolated PCL implementation and explicitly records that it is not production-integrated or independently reproduced.
- This branch tests the actual scripts/verify-repository-state.js source from the branch under test. It does not claim independent authorship or independent review.

## Test classes
The Jest suite builds disposable Git repositories and invokes the production verifier as a child process.
- Positive control: valid, hash-consistent fixture.
- Negative controls: content drift, omitted tracked file, ghost manifest entry, untracked file.
- Failure-shape controls: malformed JSON and malformed files structure.
- Known-gap characterizations: duplicate manifest paths, noncanonical ordering, and symlink following.

Known-gap characterizations intentionally assert the currently observed acceptance behavior so the baseline can remain green while making the defect visible. They are not acceptance criteria for a corrected verifier.

## Human Translation Key
- What is being checked? Whether the repository file ledger matches the Git working-tree inventory and recorded hashes.
- Why? A manifest that silently omits, misstates, or duplicates files can create a false picture of repository state.
- What can go wrong? Malformed inputs can crash without a controlled diagnostic; duplicate entries, ordering anomalies, or symlink following may be accepted.
- What evidence is produced? Test names, fixture construction, child-process exit status, stdout/stderr, and the exact tested commit.
- What remains unknown? Actual GitHub branch enforcement, protection/bypass paths, independent review, behavior on platforms other than the CI runner, and unmodeled attack classes.
- Who may act? This test branch grants no merge, publication, deployment, permissions, or certification authority.
- What should a successor do? Run the suite on the exact head, preserve failures, independently inspect fixtures and verifier behavior, then propose narrowly scoped production changes for human review.

## Boundaries
- No production verifier changes.
- No workflow changes.
- No branch protection or permission changes.
- No merge, release, publication, deployment, or status promotion.
- Synthetic fixtures only; no claim of operational security or physical containment.
- CAN ⊬ MAY remains the universal kernel.

## Execution and review ledger
At branch creation: tests not executed. The connected GitHub interface can write repository objects but does not provide a local checkout or execute this Jest suite. No CI run is claimed. Independent review is not performed.

Next step: after human-authorized review of this preparation branch, run the suite in an authorized CI context; capture the exact workflow run and logs; reconcile the repository manifest; preserve any failing result; and request independent review before proposing production verifier changes.
