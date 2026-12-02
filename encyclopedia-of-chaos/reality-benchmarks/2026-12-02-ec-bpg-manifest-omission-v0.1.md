# EC-BPG-MO-001 | Investigator-induced manifest omission

2026-12-02 | YELLOW | Human-authorized placement; candidate classification, not independent validation.
Original domain: repository integrity / construction research handoff.
Source: PR #211, head 4ec96bf2c6fca8c7b1442bc4269f33723735a54b; hosted logs retrieved 2026-12-02:
- https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/46905478319/job/143546349660
- https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/46905446210/job/143546237963

## Failure and surviving evidence
Original proposition: place a research record without modifying the frozen baseline. Rejected assumption: placement alone constitutes complete repository integration. The assistant added research/candidates/2026-12-02-bpg-unfinished-map-v0.1.md without adding its manifest entry. Both hosted jobs reported 36/36 Jest suites and 112/112 tests passed, then verify:state failed with exit 1 and the exact diagnostic:
`current manifest is missing tracked file: research/candidates/2026-12-02-bpg-unfinished-map-v0.1.md`

Observed consequence: two failed verification jobs; not two independent failure mechanisms. No merge or downstream harm demonstrated. Candidate tags FM-014 (investigator-induced failure), FM-015 (hidden dependency, omitted from the assistant's placement operation, not hidden from the verifier), FM-002 (local placement versus integrated state). Associated condition: tracked file absent from current inventory. No universal causal law claimed.

Positive control: existing verifier detected the omission; no evidence that it prevents merge. Prior related record: research/repository-integrity/MANIFEST-FAILURE-REPAIR-20261019.md. Recurrence after documented repair indicates a process improvement opportunity, not proof that prior repair failed. Both jobs also reported five npm vulnerabilities (one moderate, two high, two critical); affected packages, reachability and exploitability not established.

## Repository-wide structural review (bounded)
Main recursive tree returned non-truncated. Inventory inspected, not every file audited. Existing constitution, source hierarchy, Sigma-2 workflow, 51-50 workflow, CI definition, manifest verifier and Encyclopedia architecture/implementation README inspected. Existing verifier compares path, size and SHA-256 against git-listed working files; manifest excludes itself. CI runs on push and pull_request with read-only contents permission. This supports detection after placement, not pre-action enforcement. Current effective branch rules and external policy not measured here. Encyclopedia retrieval prototype explicitly covers only five records, candidate tags and lexical lookup; archive placement does not imply machine retrieval inclusion.

## Proposed self-sufficiency work
Reuse existing manifest generator rather than duplicate it. Prepare content and inventory together in one reviewed change; preserve original failed receipts. Add pre-write diff/inventory check, independent digest verification, and adversarial tests for duplicate manifest paths, omitted tracked files, altered bytes, stale entries and ignored/untracked scope. Duplicate-path risk is a code-inspection hypothesis (Map collapses keys), not an executed test. Separate historical snapshots from current inventory. Route dependency findings to security review; do not auto-upgrade. Add mechanism retrieval candidate only under existing schema and review contract; test counterevidence and unindexed records. Require independent denial testing before claiming enforced merge prevention. No policy or credential changes authorized by this record.

## Transfer and limitations
Construction analogue: a correct trade deliverable can omit a required handoff. This is an analogy, not evidence of physical failure or universal equivalence. The repository is a bounded inventory, not the world. The next-guy challenge remains untested. Source custody is hosted GitHub; independent replay, full audit, and specialist disposition pending. Reopen on new logs, counterexample, correction, or owner decision. Human owner retains merge, policy, deployment and closure authority.

CAN ⊬ MAY.
