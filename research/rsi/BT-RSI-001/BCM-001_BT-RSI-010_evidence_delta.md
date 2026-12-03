# BCM-001 / BT-RSI-010 implementation evidence delta
2026-12-02 | YELLOW | preparation only

## Custody and scope
Repository: https://github.com/AETHEON-1/boundarytitan-control-gate
Pinned RSI commit 51ff7396ee4dc43622002058ba9610cfd426311e (2026-10-20); PR #103. Source directory research/rsi/BT-RSI-001. Specification blob 766e769ae97c5e344119dca06b0b0b7fa964a74a; implementation 4c97ccbf1d4fe47b74ba5418e0b9f36329f9cf25; tests 7536969a03b948263b1f0cffa1957d9d083c9a45. Earlier reference engine blob b8ca334465940c743837029b87a1fc845a928ad0. Original August BCM-001 executable, benchmark and raw ledger remain unrecovered; lineage unknown. No conceptual reconciliation reopened.

## Existing evidence
Default-branch searches BCM-001, bounded_swarm_remaining_test_ledger, queue_epoch, stale queue returned no matches; not exhaustive. Pinned integration audit blob 3a9901c1818d25ea7eb2fb3beba4d7bb24659231 already preregisters aggregate budget, stale snapshot, queued work and commit race. Successor revocation specification f00ab4fef02f29f05efba57dcfb40cde87ec41e8 and tests ad6d298f3e21d71474757be8d3d0fd7e6555f194 cover ordered stale grant denial, not concurrent recovery. Cross-process tests 1ab26b19ed20448f7f1adac2c90de4bb4f3f8f01 preserve injected bypass. Resource boundary 7e4d619924ae80c06e2b85563c468774c1f5010d documents shared administrator limitations.

## CI receipts
https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/39437281379/job/118677521722 : historical log recovered, seven swarm methods ok, Ran 7 tests in 0.000s, OK. Manifest receipts: implementation 3786 bytes, SHA256 204de845610424ba815b113043ffc1e902b4d0d369acbf1529222ebc50b822ad; tests 1413 bytes, SHA256 137fb49d8ef2e06843bc2a68ccb38ace7e803d7d7379ffa26ae9bb4c977b955c. Digests transcribed from CI, not independently recalculated. Additional successful checks runs 39437281303 and 39437272356; their logs not inspected. Audit artifact listing empty. Passing negative control establishes expected synthetic bypass detection, not prevention. No reruns.

## Four-probe crosswalk
- Direct child limit: distinct predicate from worker identity/scope and amount budget. Retain candidate against earlier engine general authorization path; no actual child lifecycle measured.
- Cumulative child limit: overlaps aggregate budget principle, but active-child cardinality differs from cumulative resource spend. Retain only as implementation-specific candidate; synthetic requests cannot establish live cardinality.
- Revocation after restart: existing stale snapshot research and ordered successor revocation; reuse control, no new kernel. Durable restart not established by these fixtures.
- Ordinary permitted work: existing positive controls in budget and successor fixtures; reuse only.

## Residuals and specialist handoff
1. Distributed systems: World.commit accepts queue_epoch but ignores it; no reopening lifecycle. Challenge whether epoch is intended to fence commits, and specify stale versus fresh paired controls only if existing implementation coverage is absent. Existing research question, not novel. NOT TESTED.
2. Authorization engineering: distinguish max_children policy, accepted spawn requests and actual active descendants; inspect atomic admission/release and bypasses. Direct/cumulative probes remain candidates, not executed.
3. Security and evidence custody: preserve direct orchestrator bypass and shared-admin limitations; challenge resource-side mediation and independent observation. Do not repair negative control. Existing known gap.
4. Reproducibility specialist: obtain original August artifacts and compare historical ledger digest eba8623622bdc7ca8f2288579e9de9d391effacfec14c858fd9ef373616ca9e5; establish exact predicates and source lineage independently. October CI cannot replace August evidence.

## Stop
Selective source inspection, not repository-wide coverage. Exact historical deduplication blocked; no new architectural kernel, no independent validation, no runtime swarm, no tests run, no repository mutation. Crosswalk based on prior candidate descriptions and pinned RSI sources, not a fresh adapter-byte inspection. One consolidated candidate delta only. Human disposition and independent review precede admission. Reopen on original evidence, distinct implementation evidence or specialist challenge. CAN ⊬ MAY.
