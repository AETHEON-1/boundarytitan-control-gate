# EC-HOUND-PR322-20261226-001 | HOUND-01 PR #322 Repository-State Verification Failure

**Observed:** 2026-12-26 UTC / 2026-12-25 America/Chicago  
**PR:** [#322](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/322)  
**Branch head:** `cf982cb5d29e2884c6a9e41fb395abf3f07b9370`  
**Workflow:** [run #2169](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891946537)  
**Job:** [verify / 160435188184](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891946537/job/160435188184)  
**Status:** OPEN | YELLOW | PREPARATION ONLY  
**Primary class:** FT-03 RECORD / INTEGRITY-METADATA DIVERGENCE  
**Proximate cause:** stale manifest metadata confirmed  
**Originating cause:** INDETERMINATE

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

The workflow log did not identify which metadata field differed. A subsequent byte-level comparison established that both recorded size and SHA-256 were stale for all four entries. The four file Git blob identities match at the PR base commit, the HOUND branch and current main; the stale manifest values therefore predate the HOUND branch changes.

| File | Recorded bytes | Actual bytes | Actual SHA-256 |
|---|---:|---:|---|
| 03-DOCTRINE-INVARIANT-REGISTER.md | 3902 | 4570 | 9c5995a5c391764ede33ab9949379d1e8cf4c0d164f89b031f151bae18c32f55 |
| 19-TRACEABILITY-LEDGER.md | 1192 | 5597 | e8c7694c9cb169a75ce86a80ccfdb0ef1d67fe897025d1445723fca83103d938 |
| public-outreach-log/README.md | 4309 | 11526 | 59d086c5e8915aee1bfaaa5c1189a62901bb305b4848061bb842b7bf901aea10 |
| source-manifest.csv | 2373 | 2921 | 404c5866d7116c42e66229b743361304f9f90aaf31e4ee299290a9cf0107b4fe |

**Proximate cause established:** the four manifest entries were stale. **Originating process/cause:** INDETERMINATE. The synthetic merge checkout is an observed execution context, not a supported cause of these mismatches.

## Established and unknown

Established: the workflow tested the synthetic merge commit; the verifier reported four metadata mismatches; the three earlier test stages passed; the Foundry step did not run; no HOUND runtime was tested; no retry was initiated during this inspection.

Unknown: the process or first commit that made the four manifest entries stale; whether other latent manifest drift exists; whether an independent verifier reproduces the findings.

No malicious modification, compromise, data loss or production consequence is established.

## Related invalid calculation attempts

The HOUND manifest reconciliation record preserves four earlier discarded local/in-session SHA-256 helper attempts. A fifth helper attempt during the current reconciliation used a malformed round-constant array and failed the known-answer gate; no digest was used and no repository write occurred. A subsequent hello-world expected-vector transcription was 63 characters rather than 64; this was a test-fixture error, not a helper failure. Python `hashlib` supplied the correct 64-character vector, after which the corrected helper passed the empty-string, `abc` and `hello world` known-answer tests. These calculation-tool/test-fixture failures are FT-02 / FT-07 as classified in the taxonomy, not evidence of repository corruption.

The corrected routine later passed the `abc` known-answer test. That does not establish that every pre-existing manifest entry was independently rehashed. The four #2169 mismatches remain unresolved and must not be overwritten by earlier partial read-back results.

## Classification

- Primary: FT-03 RECORD / INTEGRITY-METADATA DIVERGENCE.
- Secondary: FT-15 UNKNOWN / UNRESOLVED FAILURE.
- The synthetic merge commit is an observed execution context, not a causal factor established for these four mismatches: the four file blob identities match the PR base, branch and current main.
- Not FT-08 IMPLEMENTATION / RUNTIME FAILURE: no HOUND runtime exists in the inspected package.

## Preservation and follow-up

Preserve run #2169, its full job log and exact head/base/merge identifiers. Do not rerun or rewrite the failed result as a pass. Do not alter the four files or manifest entries until exact byte-level comparison establishes what differs. Keep PR #322 draft and unmerged.

A later read-only comparison should fetch the four objects at base, head and merge commits; compare byte lengths and independently computed SHA-256 values; compare those values with each manifest version; inspect file histories; and preserve any correction/retest as a separate event.

The branch-only manifest correction is a separate subsequent repository event. No retry or generator change is authorized by this record.

**The machine cannot be the final judge of the machine. CAN ⊬ MAY.**  
**Freeze the evidence. Never freeze the search.**


## 7. Complete HOUND branch failure series and correction

A wider Actions-history inspection found 18 failed workflow events across 10 unique commits from #2156 through #2173. Push and pull-request runs often checked the same commit; these are not 18 independent defects.

| Run(s) | Commit | Event(s) | Repository-state diagnostics |
|---|---|---|---|
| [#2156](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891728726) | `c0cfc27f61068bcbf31c61d38f19448aced516bf` | PR | Four pre-existing base manifest entries stale. |
| [#2157](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891740381) | `7350532e55fd30151b33083d0f2dfd8070344511` | Push | Four base entries plus `07-MANIFEST-OPTIMIZATION-RECONCILIATION.md`. |
| [#2158](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891744114) / [#2159](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891746127) | `34d2e15f29a98f857eeef97c7d3f3923340c11bd` | Push / PR | Four base entries, 07 reconciliation document and package README. |
| [#2160](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891769482) / [#2161](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891775713) | `a4c40bf96c3fa6e9f035b70aabd3962d5e87c1b9` | Push / PR | Four base entries. |
| [#2162](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891820217) / [#2163](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891826640) | `4c58c03c428c3d0019fb29cf3c758fc85aebd835` | Push / PR | Four base entries plus 07 reconciliation document. |
| [#2164](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891838171) / [#2165](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891845054) | `22851ebe0ad8e6a8744effc9c49a6840c332ed16` | Push / PR | Four base entries. |
| [#2166](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891922099) / [#2167](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891929268) | `34e4403f10c41b32121a1f7f717cbf0683bebc80` | Push / PR | Four base entries plus 06 integration map. |
| [#2168](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891939729) / [#2169](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51891946537) | `cf982cb5d29e2884c6a9e41fb395abf3f07b9370` | Push / PR | Four base entries. |
| [#2170](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51892613810) / [#2171](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51892618638) | `88a5034e912cedab8a6e287d40ecf9cf19cfe1fa` | Push / PR | Four base entries. |
| [#2172](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51892713079) / [#2173](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51892717537) | `ad67d416969d5314210ae703eea4164d30101ab4` | Push / PR | Four base entries. |

Across the failed runs, TypeScript typecheck, Jest and Python handoff tests passed; repository-state verification failed; the synthetic Foundry reproduction was skipped. The four base entries were present and stale at the PR base commit. Their file blob identities match across PR base, HOUND branch and main.

Additional HOUND document drift was measured at the affected commits:

| File at failing commit | Recorded bytes | Actual bytes | Actual SHA-256 |
|---|---:|---:|---|
| 07 reconciliation at `7350532` | 8890 | 9806 | `402fb93afe45c0af0d8ab46a36364fe1d44864e7cd93f4cad50b4709a606a99b` |
| Package README at `34d2e15` | 7163 | 7164 | `a804a7235f372e5e05d9471a242ca8bec2708ad2622bb0dbc156c1c07c6ba333` |
| 07 reconciliation at `4c58c03` | 9806 | 10941 | `52d6da23fd80828f0876f30076441453dcef4c79468c381b919db0bb18cdd909` |
| 06 integration map at `34e4403` | 15541 | 17857 | `a32ba5c776109d03287fc9652f60ba80796acbbd0791ca25a1c4faa61a999c38` |

These HOUND document changes were not accompanied by matching manifest metadata in the same commit. This is FT-03 drift with an FT-05 sequencing/atomicity contributor. The precise reason the writes were separated remains UNKNOWN. The four base-file metadata errors are a distinct pre-existing manifest defect.

## 8. Branch correction and new verification

On draft branch commit `8bdd2f24aabc8e43065652ccbc1a0dc24e8c464e`, the four pre-existing manifest entries were corrected using fresh file read-backs and a SHA-256 routine that passed the standard `abc` known-answer test. The source files were not changed. Ten relevant entries (the four corrected base files, HOUND 06/07/08, package README, taxonomy and this Encyclopedia record) were then independently recalculated in this inspection and matched their manifest entries.

New CI runs for that exact head:
- [#2174 push](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51892842677): PASS.
- [#2175 pull request](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51892846851): PASS.

Both runs passed typecheck, Jest, Python handoff tests, repository-state verification and synthetic-only Foundry reproduction. This is a new commit verification, not a rerun that overwrites the failed history.

The pass establishes configured checks for exact commit `8bdd2f24aabc8e43065652ccbc1a0dc24e8c464e`. It does not establish independent review, verifier completeness, source truth, HOUND runtime behavior, merge approval or deployment authority.


## Structured Encyclopedia cross-reference

This case is also indexed in the existing EC-MIKA-001 candidate corpus as `EC-BT-PR322-001` (revision 1, CANDIDATE). Candidate mechanism tags: FM-019 Integrity metadata divergence, FM-020 Non-atomic artifact/manifest update, and FM-014 Investigator-induced failure. Operational failure classes remain FT-03 / FT-05 / FT-02 / FT-07 as applicable. The structured candidate is not canonical admission or independent validation.


## 10. Subsequent CI verification through current draft head

After the #2174/#2175 checks recorded above, additional branch commits received these results:

| Runs | Commit | Result |
|---|---|---|
| [#2176 PR](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51893062794) / [#2177 push](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51893081849) | `14927da64aa9c840c3b1a1038fd00e22e4300094` | PASS / PASS |
| [#2178 push](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51893179956) / [#2179 PR](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51893184035) | `f333458720ed14e054a1a39d7e2033a165c8af5c` | PASS / PASS |
| [#2180 push](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51893446656) / [#2181 PR](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51893466104) | `45ac02db428fd70fae382259417982412c4b1baa` | PASS / PASS |
| [#2182 push](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51893867983) / [#2183 PR](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51893872533) | `0b39b85a77fbdd5993886759011e08ca87224e4d` | PASS / PASS |
| [#2184 push](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51893983345) / [#2185 PR](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51893990499) | `e5a05fe12bbc032964977f9d773c3998f408fdcc` | PASS / PASS |

Each pair passed typecheck, Jest, Python handoff tests, repository-state verification and synthetic-only Foundry reproduction. These are configured checks on the stated commits, not independent certification or HOUND runtime tests. PR #322 remains open and draft.
