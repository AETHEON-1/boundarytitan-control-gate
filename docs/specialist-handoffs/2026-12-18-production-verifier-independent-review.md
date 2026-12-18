# Specialist Handoff: Production Repository-State Verifier Negative-Test Baseline

**Date:** 2026-12-18  
**Repository:** `AETHEON-1/boundarytitan-control-gate`  
**Branch:** `maintenance/production-verifier-negative-baseline-2026-12-18`  
**Review baseline commit:** `1444ffa9db10c3355be0c52e8efe19d00d87eba5`  
**Status:** `YELLOW — CI GREEN — INDEPENDENT REVIEW PENDING — MERGE HOLD`  
**Requested disciplines:** application security; Node.js/runtime security; Git and repository-integrity engineering; CI/CD and software-supply-chain assurance; independent verification/formal methods.

## 1. Handoff purpose

Request an independent, adversarial review of the production repository-state verifier negative-test baseline and the manifest-omission reconciliation recorded on this branch.

The review is intended to determine whether the test fixtures genuinely exercise the production verifier, whether the observed acceptance gaps are correctly characterized, whether important attack paths are omitted, and what narrowly scoped corrections should be proposed for human review.

This is a review request, not a request to approve, merge, deploy, certify, change repository protections, or modify production code.

## 2. Work under review

### A. Production-verifier test baseline

- Test file: `tests/verify_repository_state.test.ts`
- Production verifier under test: `scripts/verify-repository-state.js`
- Earlier preparation note: `docs/specialist-handoffs/2026-12-18-production-verifier-negative-test-baseline.md`
- The Jest suite creates disposable synthetic Git repositories and invokes the production verifier as a child process.
- Ten test cases cover:
  1. Positive control: valid, hash-consistent fixture.
  2. Tracked-file content drift.
  3. Tracked file omitted from the manifest.
  4. Manifest entry for a nonexistent path.
  5. Untracked, non-ignored file omitted from the manifest.
  6. Malformed JSON and uncontrolled parser-error shape.
  7. Non-array `files` value and uncontrolled type-error shape.
  8. Duplicate manifest paths currently accepted.
  9. Noncanonical manifest ordering currently accepted.
  10. Symlinked tracked path followed rather than rejected.

The last three are **known-gap characterizations**, not desired behavior and not security acceptance criteria. Their current tests intentionally assert the observed acceptance behavior so the gap remains visible in a green characterization baseline.

### B. Manifest omission reconciliation

The Encyclopedia of Chaos record documents the inherited omissions, intermediate digest/manifest failures, corrections, and exact-head workflow history:

`encyclopedia-of-chaos/2026-12-18-production-verifier-manifest-omission-reconciliation.md`

Five files already present in the selected base tree were absent from `CURRENT-REPOSITORY-MANIFEST.json`. Their sizes and SHA-256 digests were reconciled. The new occurrence record was also added to the manifest. Intermediate failed runs and later successful runs remain separately recorded.

## 3. Execution evidence

The branch's final verified commit at handoff preparation is:

`1444ffa9db10c3355be0c52e8efe19d00d87eba5`

GitHub Actions bounded verification:
- Run number: `#1575`
- Run ID: `50334084678`
- Exact head SHA: `1444ffa9db10c3355be0c52e8efe19d00d87eba5`
- Conclusion: `SUCCESS`
- Run: https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50334084678

Observed job steps all completed successfully:
- Dependency installation
- TypeScript typecheck
- Jest
- Python handoff tests
- Repository-state verification
- Pinned Foundry package reproduction (synthetic only)

This is configured CI evidence for that exact commit. It is not independent reproduction, independent review, production integration, or proof of a physical/operational stop path.

The reconciliation history includes failures #1567, #1568, #1569, #1571, and #1573, and successes #1570, #1572, #1574, and #1575. Consult the Encyclopedia record for exact run IDs, head SHAs, findings, and sequencing causes. Do not collapse the history into “CI passed”; the failures are part of the evidence.

## 4. Questions for independent reviewers

Please answer each item with **SUPPORTED**, **CONTRADICTED**, **NOT TESTED**, or **INDETERMINATE**, and cite the exact commit, file, line range, fixture, command, and output used.

### A. Test validity and reproducibility
1. Does each fixture invoke the exact production verifier source from the tested checkout, without substituting a test double or reimplementation?
2. Are the temporary Git repository setup, tracked/untracked file distinctions, and cleanup behavior valid and reproducible?
3. Can an independent reviewer reproduce all ten cases from a clean checkout at the reviewed commit?
4. Are the positive and negative controls sufficiently isolated to avoid false positives or false negatives?

### B. Verifier behavior and omitted attack classes
5. Are duplicate paths, duplicate JSON object keys, ordering, schema/type validation, symlink traversal, path traversal, hard links, case sensitivity, Unicode normalization, unreadable files, ignored files, submodules, sparse checkouts, and platform-specific path behavior handled or explicitly bounded?
6. Does the verifier compare the intended Git index/worktree inventory, and are staged, unstaged, deleted, renamed, and untracked states distinguished correctly?
7. Are malformed inputs rejected with controlled diagnostics and a fail-closed result, without leaking misleading success or producing uncontrolled exceptions?
8. Are file sizes and hashes calculated over the exact intended byte representation, with encoding and newline behavior unambiguous?
9. Does the manifest's self-exclusion rule create any integrity blind spot or circularity beyond the documented limitation?
10. Are the three known-gap characterization tests accurate, and should any be replaced or supplemented with tests that require rejection?

### C. CI and provenance
11. Does the workflow run on the exact reviewed commit, and are the test and verifier artifacts traceable to that SHA?
12. Can the workflow, verifier, test suite, or manifest be modified together in a way that defeats the check?
13. What independent control would detect or prevent such coordinated alteration?
14. Does the Foundry step add any evidence relevant to this verifier, or is it orthogonal synthetic reproduction? State the boundary explicitly.

### D. Correction proposal
15. For every confirmed defect, propose the smallest correction, its expected behavior, regression tests, and failure modes.
16. Identify any change that would require separate human authorization because it alters production behavior, CI policy, repository permissions, branch protection, merge rules, or deployment controls.
17. State what cannot be concluded from this test suite and CI run.

## 5. Required reviewer method and independence

- Review the exact commit identified above, not a moving branch head. If the branch changes, record both the requested SHA and the actual reviewed SHA.
- Reproduce from a clean checkout in an independently controlled environment where feasible.
- Do not rely solely on the same workflow, verifier, or manifest being reviewed as the source of truth.
- Preserve commands, environment, tool versions, raw outputs, hashes, failures, and deviations.
- Do not silently repair fixtures or amend the evidence record. Report any correction separately and retain the original observation.
- Disclose shared authorship, organizational control, tooling, or other conflicts that could compromise independence.
- A reviewer may prepare findings and proposed patches. Review does not confer authority to merge, deploy, publish, certify, or change access controls.

## 6. Related work and non-equivalence boundaries

- **PR #122:** separate Python integrity sentinel and CI wiring. It is not the production Node verifier and does not independently validate this test suite.
- **Issue #270:** isolated Preflight & Custody Layer. It is not production-integrated or independently reproduced on the evidence presently recorded.
- **PR #99:** branch-enforcement proposal. No branch rules or protections are changed by this work.
- **Issue #230:** independent reproduction invitation remains an open route for external review.
- **Issue #175 / #178 / #189 / #193 / #240 / #260:** adjacent consequence, monitoring, dependency, physical-stop, custody, and recovery challenges. Passing repository-integrity tests does not close those work items.

Do not treat a Python sentinel, isolated PCL, synthetic repository fixture, CI badge, or successful package reproduction as interchangeable evidence.

## 7. Authority, scope, and stop conditions

This handoff authorizes no consequential action.

- No production verifier modification.
- No workflow or policy modification.
- No branch-protection, permission, or ruleset change.
- No merge, release, deployment, publication, spending, deletion, or external outreach.
- No independent-review status claim until a reviewer and their evidence are recorded.
- No promotion from YELLOW based solely on CI success.

Any proposed change must identify the lane, named accountable owner, evidence, consequence, reversibility, and the human who retains the effective veto. If ownership or the stop path is unclear, hold.

**Universal kernel:** `CAN ⊬ MAY`  
**Control principle:** The machine cannot be the final judge of the machine.  
**Delegation rule:** Delegation transfers work, not jurisdiction.

## 8. Expected specialist return

Return a concise report containing:
1. Reviewer identity/discipline and independence/conflict statement.
2. Exact reviewed commit SHA and environment.
3. Reproduction commands and raw evidence references.
4. Finding-by-finding dispositions from Section 4.
5. Newly discovered omissions or adversarial cases.
6. Minimal proposed corrections with tests.
7. Explicit residual risks and untested claims.
8. A recommendation limited to **continue review**, **prepare a correction for human approval**, or **hold**. Do not issue merge/deployment authorization.

**Current disposition:** `YELLOW — CI GREEN — INDEPENDENT REVIEW PENDING — MERGE HOLD`.
