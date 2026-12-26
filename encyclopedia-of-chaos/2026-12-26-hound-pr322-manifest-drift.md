# EC-HOUND-PR322-20261226-001 | HOUND-01 PR #322 Repository-State Verification Failure

**Observed:** 2026-12-26 UTC / 2026-12-25 America/Chicago  
**PR:** [#322](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/322)  
**Branch head:** `cf982cb5d29e2884c6a9e41fb395abf3f07b9370`  
**Workflow:** [run #2169](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891946537)  
**Job:** [verify / 160435188184](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891946537/job/160435188184)  
**Status:** OPEN | YELLOW | PREPARATION ONLY  
**Primary class:** FT-03 RECORD / INTEGRITY-METADATA DIVERGENCE  
**Root cause:** INDETERMINATE

## Execution context

The pull_request workflow checked out synthetic merge commit `7345fd5aaddb2b54d3d0e7de1ec362cd5c778c93`, merging head `cf982cb5d29e2884c6a9e41fb395abf3f07b9370` into base `ee637f2e01d6cf0e97aa78ee37710ddf887dd364`.

- Checkout, Node setup, dependency installation: PASS.
- TypeScript typecheck: PASS.
- Jest: PASS, 36 suites / 112 tests.
- Python handoff tests: PASS, 16 tests.
- Repository-state verification: FAIL.
- Synthetic Foundry reproduction: SKIPPED after the failure.

## Exact diagnostic

`npm run verify:state` ran `node scripts/verify-repository-state.js` and exited 1:

```text
Repository state verification FAILED
- current manifest drift: 03-DOCTRINE-INVARIANT-REGISTER.md
- current manifest drift: 19-TRACEABILITY-LEDGER.md
- current manifest drift: public-outreach-log/README.md
- current manifest drift: source-manifest.csv
```

The log does not identify whether each entry differed in byte size, SHA-256, or both. That distinction remains UNKNOWN.

## Established and unknown

Established: the workflow tested the synthetic merge commit; the verifier reported four metadata mismatches; the three earlier test stages passed; the Foundry step did not run; no HOUND runtime was tested; no retry was initiated during this inspection.

Unknown: whether the four entries were already stale at base or became stale earlier; whether size, digest or both differ; whether checkout context contributed; whether other latent manifest drift exists; whether an independent verifier reproduces the findings.

No malicious modification, compromise, data loss or production consequence is established.

## Related invalid calculation attempts

The HOUND manifest reconciliation record preserves two discarded local SHA-256 attempts. The first routine omitted round constants. The second failed the standard known-answer test. Both are FT-02 calculation-tool failures and FT-07 invalid verification attempts, not evidence of repository corruption.

The corrected routine later passed the `abc` known-answer test. That does not establish that every pre-existing manifest entry was independently rehashed. The four #2169 mismatches remain unresolved and must not be overwritten by earlier partial read-back results.

## Classification

- Primary: FT-03 RECORD / INTEGRITY-METADATA DIVERGENCE.
- Secondary: FT-15 UNKNOWN / UNRESOLVED FAILURE.
- FT-04 SCOPE / EXECUTION-CONTEXT MISMATCH is an investigation question because CI used a synthetic merge commit; it is not asserted as the cause.
- Not FT-08 IMPLEMENTATION / RUNTIME FAILURE: no HOUND runtime exists in the inspected package.

## Preservation and follow-up

Preserve run #2169, its full job log and exact head/base/merge identifiers. Do not rerun or rewrite the failed result as a pass. Do not alter the four files or manifest entries until exact byte-level comparison establishes what differs. Keep PR #322 draft and unmerged.

A later read-only comparison should fetch the four objects at base, head and merge commits; compare byte lengths and independently computed SHA-256 values; compare those values with each manifest version; inspect file histories; and preserve any correction/retest as a separate event.

No retest, manifest rewrite or generator change is authorized by this record.

**The machine cannot be the final judge of the machine. CAN ⊬ MAY.**  
**Freeze the evidence. Never freeze the search.**
