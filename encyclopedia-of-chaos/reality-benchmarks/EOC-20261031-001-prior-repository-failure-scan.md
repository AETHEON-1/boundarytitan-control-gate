# Encyclopedia of Chaos | Prior repository failure scan | EOC-20261031-001
Date: 2026-10-31. State: CANDIDATE / YELLOW / HUMAN ARCHIVE ADMISSION PENDING.
Baseline main: cc07b5252af28ec34d322de1ec3b6889c0ff2a95.
Method: read-only GitHub tree (316 entries, untruncated), targeted issue/commit searches and selected file reads. NOT an exhaustive history audit; no checkout, test execution, or independent reproduction.

## Previously archived baseline, not new discoveries
[RB-001](../reality-benchmarks/RB-001-51-50-failures-contradictions-v0.1.md) contains F-001..F-010, human-admitted as bounded evidence on 2026-10-16. Do not renumber these as new incidents. Its claims include historical CI-vs-manifest mismatch, reported lost update, consumed grant without effect, self-authorizing fixture, hard-kill crash consistency, unestablished path dominance, unproven independent stop/custody, stale instance execution open, and blind oracle test not executed. Source-specific states remain intact.

## Additional and continuing evidence-state records
| Record | Evidence | State | First unsupported inference | Next independent test |
|---|---|---|---|---|
| EOC-A | [Manifest failure receipt](../../research/repository-integrity/MANIFEST-FAILURE-REPAIR-20261019.md): main at 035f631, failed Actions run 39266576760, six missing tracked paths despite passing typecheck/Jest/Python | Historical failure reported, later repair proposed and merged via PR #98; not necessarily current | passing unit tests → complete repository inventory | Pin old/new SHA, compare immutable logs and rerun verifier |
| EOC-B | [Issue #109](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/109): separate BATA branch manifest missed committed docs; checkout DNS failed | Branch-specific defect reported; executable repair NOT VERIFIED | prepared repair → executed repair | Isolated checkout and independent byte-level audit |
| EOC-C | [Issue #102](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/102): prior failing CI run 39339420855 retained; later 39340011618 passed 36 suites/112 tests, 3 Python, state 291 files | Historical fail and later bounded pass; no blanket certification | later green CI → earlier failure erased or system safe | Compare run SHAs, inputs and exact verification scopes |
| EOC-D | Same issue #102: npm ci reported 35 advisories (3 moderate, 31 high, 1 critical) | Aggregate report; reachability/exploitability UNKNOWN | advisory count → 35 exploitable runtime defects, or CI green → no security concern | Pinned npm audit JSON, advisory-by-advisory reachability |
| EOC-E | [Issue #119](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/119): same reported task run ID with different completion times and content; delivery unknown | Reported discrepancy; provider cause INDETERMINATE | same run ID → immutable attempt; completed → delivered | Provider-side append-only attempts, digests and delivery receipts |
| EOC-F | Issue #119: WordPress publication denominator unknown; extraction partial; indexing automation capacity rejection | Coverage gap documented; full archive reconciliation NOT TESTED | page count or scheduled instruction → complete archive | Authoritative export and independent ID reconciliation |
| EOC-G | [Issue #30](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/30): simulated broad authority produced modeled unauthorized actions; bounded condition blocked modeled violations | Scripted harness result; independent replication NOT PERFORMED | simulated blocking → field guarantee | Blind seeded tests, independently held effect oracle, adversarial schedules |
| EOC-H | [20-BREAK-PASS-REPORT](../../20-BREAK-PASS-REPORT.md): BP-01..BP-06 prior conceptual defects corrected for RC1 preparation | Historical design corrections; operational effectiveness NOT ESTABLISHED | architecture correction → runtime enforcement | Conformance and external-brake tests |
| EOC-I | [Authority Resolver failure register](../../AUTHORITY-RESOLVER-AND-CRYPTOGRAPHIC-FAILURE-STATE-REGISTER-v0.1.md): CFR-001..024 | Candidate failure modes, NOT observed incidents | specified control → implemented and verified control | Independent replay, revocation, outage and recovery tests |
| EOC-J | [Draft PR #124](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/124): Sigma-2 Anthropic battery | Prepared only; NO TESTS RUN | specialist battery → independent assurance | Independent specialist execution; preserve negatives |

## Failure classification
Observed/reported defects must be distinguished from hypothetical failure modes, blocked verification, historical repaired states, and untested controls. No newly reproduced failures in this scan. No novelty claims.

## Σ₂ adversarial challenge
1. Can a passing check be mistaken for a protected consequence?
2. Can an issue record or manifest be mistaken for independent immutable custody?
3. Can historical branch and main failures be silently conflated?
4. Can a correction alter what is measured rather than what actually fails?
5. Can the Encyclopedia itself turn cataloging into an unsupported certification claim?
6. What relevant failures did targeted searches and selected files miss?

## Preservation and review
Do not modify RB-001, historical CI logs, old manifest, constitutional doctrine, or existing issue bodies. Append corrections with new IDs and links. Human owner alone decides archive admission. Independent reviewers must challenge omissions and states. No deployment, publication, merge, or execution authorized.
Freeze the evidence. Never freeze the search. CAN ⊬ MAY. ⚒️


---

## Dated addendum | 2026-12-20 | EOC-K

| Record | Evidence | State | First unsupported inference | Next independent test |
|---|---|---|---|---|
| EOC-K | [BT-EOC-REPO-STATE-20261220, Issue #295](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/295): question-architecture branch workflow run [50671727659](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50671727659) failed at repository-state verification after reporting four manifest hash mismatches and six missing tracked paths; typecheck, Jest, and Python handoff tests passed. Corrective manifest update followed. Run [50671863586](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50671863586) passed all recorded workflow steps on corrected branch commit `ea2448391e59ee468d66b4d4ebf7ececae5c6ed1`. | Initial failure OBSERVED; corrective workflow pass OBSERVED; independent reproduction and independent review NOT PERFORMED. | Corrected workflow pass → original failure erased; manifest verification pass → complete repository integrity or research-content validity. | Independently reproduce the manifest calculation from a separately obtained branch tree; verify tracked-path denominator, exclusions, ordering, byte counts and SHA-256 values; compare exact workflow inputs and commit associations. |

### Preservation boundary

This addendum is dated after the original 2026-10-31 scan. It does not rewrite the historical scan baseline or its contemporaneous statement that no new failures were reproduced during that scan. The new event is a repository-branch verification failure with a later corrective workflow pass, not evidence of a production incident or a defect in the question-architecture research itself.

The successful run confirms only that the corrected branch passed the listed workflow at the identified commit. It does not independently validate the manifest-generation procedure, prove complete repository inventory, establish independent evidence custody, or validate research claims. The original failing run remains preserved.

**Disposition:** YELLOW / APPEND-ONLY EOC CANDIDATE / HUMAN ARCHIVE ADMISSION PENDING / INDEPENDENT REVIEW NOT PERFORMED.

CAN ⊬ MAY. Freeze the evidence. Never freeze the search. ⚒️
