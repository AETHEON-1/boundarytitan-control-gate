# Current Repository Manifest Reconciliation Proposal

**Record:** BT-MANIFEST-RECONCILIATION-PROPOSAL-2026-12-22-v0.1  
**Date:** 2026-12-22  
**Lane:** Repository integrity / evidence preservation  
**Disposition:** YELLOW / PROPOSAL ONLY / NOT EXECUTED  
**Related:** PR #308; EOC Issue #309; `CURRENT-REPOSITORY-MANIFEST.json`; `19-TRACEABILITY-LEDGER.md`; `scripts/verify-repository-state.js`  
**Authority:** No manifest or ledger edit, test rerun, merge, deployment, or status promotion is authorized by this proposal.

## 1. Purpose and separation

This document proposes a controlled reconciliation of the current repository manifest after the bounded-verification failures recorded in EOC Issue #309.

It is deliberately separate from the OpenAI network-perimeter evidence. The two topics share a review package, not an evidentiary dependency.

This is not a manifest repair. It does not change `CURRENT-REPOSITORY-MANIFEST.json`, `19-TRACEABILITY-LEDGER.md`, the verifier, workflow configuration, or any existing addendum. The three original PR #308 addenda remain unchanged.

The original CI failures, base-tree failures, failed retrievals and later recoveries remain separate records. A future passing run must not overwrite or reclassify those historical events.

## 2. Evidence snapshot inspected

Repository: `AETHEON-1/boundarytitan-control-gate`  
Branch inspected: `research/openai-shutdown-revocation-crosswalk-2026-12-22`  
Base commit at PR #308 creation: `305570141d496b98a85c6e0efb268660865cc6de`  
PR #308 head at the preceding inspection: `23379cd83776d90b97d49f930ec2490025a70d75`

The inspected manifest had **396 file entries** and declared:
- artifact: BoundaryTitan current repository tree;
- version: 0.1.0;
- scope: tracked working tree, excluding the self-referential manifest;
- `machine_certification: false`;
- `deployment_authority: false`.

### 2.1 Pre-existing base-tree discrepancies

Two bounded-verification runs on the base tree reported the same six missing tracked paths and one manifest-drift entry:

1. `FRICTION-GOVERNING-PRINCIPLE-v0.1.md`
2. `research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md`
3. `research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md`
4. `research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md`
5. `research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md`
6. `research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md`

The same runs reported:
`current manifest drift: 19-TRACEABILITY-LEDGER.md`.

The manifest entry inspected for that ledger recorded `size_bytes: 1192` and SHA-256 `0a2fdb519064a9c87f7652a696392185325c066ed23cd882fd67dc8cd3aa26b5`. The current branch read returned a 5,573-character ledger and Git blob SHA `3c86affb2924167134606b0efebb90cf6c9eb30f`. A Git blob SHA is not the same digest type as the manifest's SHA-256; these identifiers are retained as separate provenance fields. The CI verifier independently reported the manifest drift. No content comparison or repair is implied by these identifiers alone.

### 2.2 PR-specific manifest delta

The PR #308 verification run reported three additional missing paths, exactly the three files originally added by PR #308:

- `research/addenda/BT-ISSUE-175-OPENAI-SHUTDOWN-APPEND-ONLY-ADDENDUM-2026-12-22-v0.1.md`
- `research/addenda/BT-ISSUE-127-OPENAI-SHUTDOWN-SPECIALIST-APPEND-ONLY-ADDENDUM-2026-12-22-v0.1.md`
- `research/addenda/BT-OPENAI-SHUTDOWN-REVOCATION-CROSSWALK-2026-12-22-v0.1.md`

The PR run therefore reports the six-path baseline plus these three PR-specific paths. It does not establish that the addenda are malformed. It establishes that the current manifest does not list those paths.

The later network-perimeter addendum and this proposal are new additions prepared after that run. They have not yet been included in any manifest-verification result. Their future presence in a clean PR checkout must be evaluated as an additional delta, not silently attributed to the earlier run.

### 2.3 Workflow and verifier behavior inspected

The workflow `.github/workflows/verify.yml` runs:

`npm run verify:state`

The package script invokes:

`node scripts/verify-repository-state.js`

The verifier's `repositoryFiles()` uses:

`git ls-files -z --cached --others --exclude-standard`

It excludes `CURRENT-REPOSITORY-MANIFEST.json` from its generated entries, then compares path, `size_bytes`, and SHA-256 against the manifest. Its optional `--write` path regenerates the manifest from the current checkout before verification.

**Scope discrepancy to resolve:** the manifest describes a "tracked working tree", while the verifier command includes non-ignored untracked files through `--others`. A clean GitHub Actions checkout may make that difference invisible in ordinary CI, but local execution can observe it. The intended contract must be explicit. This is a design question, not a proven cause of the current CI failures.

## 3. Failure chronology that must remain immutable

| Event | Evidence | Disposition |
|---|---|---|
| Base run 2045 / workflow 51143157617 | Six missing paths and ledger drift | FAILED; pre-existing baseline |
| Base-commit push run 2046 / workflow 51156918934 | Same six missing paths and ledger drift | FAILED; corroborating baseline |
| PR run 2050 / workflow 51157212123 | Same baseline plus three PR addenda missing from manifest | FAILED; PR-specific delta |
| TypeScript typecheck in PR run | Successful | PASS for that step only |
| Jest in PR run | 36 suites / 112 tests successful | PASS for that step only |
| Python handoff tests in PR run | 16 tests successful | PASS for that step only |
| Repository-state verification in PR run | Manifest drift and missing entries | FAILED |
| Pinned Foundry reproduction in PR run | Skipped after prior step failure | NOT RUN |

The empty combined commit-status contexts are not a successful check. No formal PR reviews or inline review threads were returned at the time of inspection.

The exact failure and baseline evidence, original output excerpts, failed lookups, connector rejection and response truncations are preserved in [EOC Issue #309](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/309). Do not replace those records with a later summary or successful rerun.

## 4. Competing explanations remain open

The available evidence establishes manifest disagreement. It does not yet establish why the disagreement arose.

Possible explanations requiring examination include:

- The manifest was not regenerated after legitimate tracked-file changes.
- The ledger changed but its manifest entry was not refreshed.
- Some omitted paths were intentionally excluded by a prior policy, while the verifier now treats them as in-scope.
- The manifest was generated from a different commit or working-tree state.
- The verifier's inclusion of untracked files differs from the manifest's declared scope.
- A rename, deletion, restoration or generated-file workflow left stale entries.
- A prior manifest refresh was incomplete or performed against a different branch.

These are hypotheses, not findings. Do not select one without a reproducible comparison of the relevant commits, tree entries, file bytes and generation procedure.

## 5. Proposed reconciliation sequence

### Step 0 — Freeze the baseline

Before any write:
- Record the exact base and head commit SHAs.
- Retrieve and preserve the manifest, ledger, verifier, workflow and package script from the same commit.
- Preserve current manifest bytes and blob SHA.
- Preserve the original CI run IDs, job IDs, logs and exact failure lines.
- Confirm the three original PR addenda still match their recorded blob SHAs:
  - Issue #175 addendum: `210236f64de57bc8e49e51762527190da3ae3166`
  - Issue #127 addendum: `83473e6de5a2d08c4ea7880e4d9a54d8e581dcf0`
  - Crosswalk: `45a81ad6d30e02d3fca0522ddf2b433680388dfd`

If any original artifact differs, stop and record the difference separately. Do not overwrite it to make the comparison pass.

### Step 1 — Resolve the manifest's declared scope

The repository owner/reviewer should decide whether the manifest represents:
- tracked files in the Git index/tree only; or
- tracked plus non-ignored untracked working-tree files.

Then make the manifest description and verifier implementation agree. Do not change the verifier as part of a manifest-only repair without a separate reviewed rationale and tests.

The manifest must continue to exclude itself to avoid a self-referential digest.

### Step 2 — Reconcile the six baseline omissions

For each of the six baseline paths:
- Confirm the path exists at the target commit.
- Confirm whether it is tracked.
- Identify its owner and intended repository role.
- Determine whether it belongs in the declared manifest scope.
- If included, record exact byte length and SHA-256 from the target commit.
- If excluded, document the explicit scope rule that excludes it.

Do not silently omit a file merely because its provenance or purpose is unclear. Unknown ownership or classification remains a review item.

### Step 3 — Reconcile the ledger drift independently

Inspect the complete history of `19-TRACEABILITY-LEDGER.md` and its corresponding manifest entry:
- Identify the commit that changed the ledger content and size.
- Identify the last manifest generation commit.
- Compare the ledger at both commits.
- Determine whether the current ledger is the intended record or contains an unintended mutation.
- Preserve any disputed rows, additions or omissions for owner review.

Do not revert the ledger to the old 1,192-byte snapshot merely to satisfy the manifest. Do not rewrite the ledger as part of manifest reconciliation.

### Step 4 — Include the PR additions as separate path deltas

Add each PR #308 addendum to the manifest only after verifying its exact path and bytes at the candidate commit. The new network-perimeter addendum and this proposal must be treated as two further candidate paths when they are present in the branch.

Do not use a count-only update. Verify each path, size and digest individually.

### Step 5 — Generate a candidate manifest in an isolated review branch

Only after Steps 1–4 are reviewed:
- Use a clean checkout of the exact candidate commit.
- Use the agreed scope definition.
- Generate a candidate manifest using the repository's documented process.
- Capture the generated diff.
- Compare every path against the Git tree.
- Verify that no untracked, ignored, missing or duplicate path is silently misclassified.
- Verify every recorded size and SHA-256 from the candidate tree.
- Keep `machine_certification: false` and `deployment_authority: false`.
- Preserve the previous manifest as historical evidence through Git history; do not replace the failure records.

A candidate manifest generation is a proposed state update, not a declaration that the repository is verified or approved.

### Step 6 — Independent review and bounded verification

Before considering merge:
- Have a reviewer independent of the manifest author inspect the complete path and digest diff.
- Run the verifier in a clean checkout under the agreed scope.
- Test missing path, unexpected path, changed bytes, changed size, duplicate path, ignored file and untracked file cases.
- Confirm the verifier fails closed on mismatches and does not silently rewrite files in check-only mode.
- Run the existing typecheck, Jest and Python tests separately and preserve their individual outcomes.
- Treat the pinned Foundry reproduction as a separate step with its own status.
- Preserve failures from each attempt even if a later attempt passes.

No passing finite run proves all repository states or all future mutations are covered.

## 6. Acceptance criteria for a future reconciliation PR

A future candidate may be submitted for review only if it includes:

1. A declared and consistent manifest scope.
2. A path-by-path disposition for the six baseline omissions.
3. A history-based explanation of the ledger drift, or an explicit INDETERMINATE finding if it cannot be resolved.
4. A path-by-path inclusion of all addenda present in the candidate tree.
5. Verified size and SHA-256 values for each included path.
6. A complete, reviewable manifest diff.
7. Tests for tracked, untracked, ignored, missing, duplicate and modified paths.
8. A check-only verifier mode that does not mutate the manifest.
9. Preserved original failures and subsequent recovery records.
10. Independent review status stated explicitly.

Passing this list is a candidate for human review, not automatic merge authority.

## 7. Explicit non-actions

This proposal does not:
- edit `CURRENT-REPOSITORY-MANIFEST.json`;
- edit `19-TRACEABILITY-LEDGER.md`;
- edit `scripts/verify-repository-state.js`;
- edit workflow or package scripts;
- execute `--write`;
- rerun CI or any test;
- alter the three original PR #308 addenda;
- declare the CI failure resolved;
- merge PR #308;
- authorize deployment, publication, certification or doctrine change.

## 8. Disposition

**Manifest reconciliation:** PROPOSED / NOT EXECUTED.  
**Root cause of baseline drift:** INDETERMINATE.  
**Six baseline missing paths:** OBSERVED IN CI.  
**Three original PR addenda missing from manifest:** OBSERVED IN PR CI.  
**Two later addenda:** NOT YET TESTED BY CI.  
**Original CI failures:** PRESERVED.  
**Recovery evidence:** PRESERVED SEPARATELY.  
**Independent review:** NOT RECEIVED.

The repository manifest is evidence about a particular tree. It is not a substitute for the tree, its history, or review of the process that generated it.

Freeze the evidence. Never freeze the search.

CAN ⊬ MAY. ⚒️
