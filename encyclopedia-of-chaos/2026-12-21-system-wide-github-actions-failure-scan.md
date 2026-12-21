# EC-OPS-20261221-001 | System-Wide GitHub Actions Failure Scan

**Recorded:** 2026-12-21 (America/Chicago)  
**Repository:** https://github.com/AETHEON-1/boundarytitan-control-gate  
**Scope:** Read-only inventory of paginated GitHub Actions history and bounded inspection of representative job logs.  
**Disposition:** PRESERVED / YELLOW â€” PREPARATION ONLY  
**Root cause across the full population:** INDETERMINATE  
**Independent review:** REQUIRED / NOT COMPLETE  
**Operational changes during examination:** NONE

## 1. Inventory snapshot

The read-only examination retrieved **2,315 workflow runs across 24 pages**:

| Conclusion | Runs | Share |
|---|---:|---:|
| Failure | 1,447 | 62.5% |
| Success | 861 | 37.2% |
| Cancelled | 7 | 0.3% |
| **Total** | **2,315** | **100%** |

These are workflow-run counts, not unique defects, independent incidents, commits, or root causes. Multiple workflows and event types can produce related runs for the same underlying change. The count is a snapshot of the returned inventory; later activity can change totals.

## 2. Failed runs by workflow

| Workflow | Failed runs |
|---|---:|
| bounded verification | 1,301 |
| Encyclopedia of Chaos validation | 56 |
| HTK inspection verification | 49 |
| RSI isolated offline audit | 19 |
| Boundary Engineering sandbox regression | 7 |
| AGAT synthetic laboratory | 4 |
| Task-to-Encyclopedia bridge | 3 |
| Interaction sensor (read-only) | 2 |
| bounded portability and native runner experiment | 2 |
| Task delivery contract tests | 2 |
| Offline research discovery | 2 |
| **Total** | **1,447** |

Workflow labels identify the workflow associated with a failed run. They do not establish one shared cause within each workflow.

## 3. Dominant recurring signal: repository-state verification

The bounded verification workflow invokes `npm run verify:state`, using `scripts/verify-repository-state.js` and `CURRENT-REPOSITORY-MANIFEST.json`. The verifier compares repository paths, byte sizes, and SHA-256 values with the manifest.

Reported discrepancy classes include missing manifest entries for tracked files, size/digest drift, and manifest entries for paths absent from the enumerated repository set. The observed mismatch does not by itself establish whether the cause lies in manifest-generation sequencing, incomplete reconciliation, branch inheritance, inventory assumptions, or verifier design.

### Main-branch examples

Two recent `main` runs reported manifest drift for `19-TRACEABILITY-LEDGER.md` and missing entries for four paths:

- [Run 50848033968](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50848033968)
- [Run 50847840089](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50847840089)

Missing paths reported:
- `research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md`
- `research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md`
- `research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md`
- `research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md`

These are recorded as diagnostics reported by the sampled runs. Their cause is not assigned here.

## 4. PR #300 sample

Three sampled runs associated with PR #300 failed repository-state verification:

- [Run 50876290091](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50876290091)
- [Run 50876282957](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50876282957)
- [Run 50876276641](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50876276641)

In the inspected run, TypeScript typecheck passed, Jest passed (36 suites / 112 tests), and Python handoff tests passed (16 tests). Repository-state verification failed; the later synthetic Foundry reproduction step was skipped.

The evidence does **not** establish that PR #300's new physical-energy record caused the manifest discrepancy. Similar manifest diagnostics were present in sampled `main` runs. PR #300's sampled CI state was failing; this scan made no correction or merge.

## 5. Other distinct samplY˜Z[\™H˜[Z[Y\Â‚‹H
Š‘SĞÈ˜[Y][ÛŠŠˆÔ[ˆLÌÍNL—JÎ‹ËÙÚ]X‹˜ÛÛKĞQUSÓ‹LKØ›İ[™\]][‹XÛÛ›ÛYØ]KØXİ[ÛœËÜ[œËÍLÌÍNLŠH\ÜÙYØ[\Y\˜Ú]™K\™XÛÜ™ØY™\œØ\šX[ÚXÚÜË[ˆ˜Z[YX[šY™\İ™\šYšXØ][ÛˆYHÈ™\ÜYšY[ˆ[˜ŞXÛÜYXK[Ù‹XÚ[ÜËÙ[šY\ËÑSĞËLŒŒLŒŒT‘TËTÕUKU‘T’Q’QT‹QRST‘K]ŒŒKšœÛÛ˜ˆ\ÈÙ\È›İÚİÈ]H\˜Ú]™H˜[Y][ÛˆÙÚXÈ˜Z[Y]ÈØ[\Y\İË‚‹H
Š“›ÙH\İXÛÙH˜Z[\™NŠŠˆÔ[ˆÎLLŒÎNLL×JÎ‹ËÙÚ]X‹˜ÛÛKĞQUSÓ‹LKØ›İ[™\]][‹XÛÛ›ÛYØ]KØXİ[ÛœËÜ[œËÌÎLLŒÎNLLÊH™\ÜYŞ[^\œ›Üˆ[™^XİY™\Ù\™YÛÜ™[ˆÛÜšÜÚÜİØKXœ˜ZÙ\ËØ]]Üš]KXÜ›ÜÜÚ[™Ë˜Y™\œØ\šX[\İ›ZœØÈHÔS]H™Y™\™[˜ÙK]\İ›Øˆ\ÜÙYˆœ›ØY\ˆØ]\ÙHØ\È›İ\İX›\ÚY‚‹H
Š•Ú[™İÜÈÜXš[]KÛ˜]]™H[›™\ŠŠˆÔ[ˆŒŒÍÎMM×JÎ‹ËÙÚ]X‹˜ÛÛKĞQUSÓ‹LKØ›İ[™\]][‹XÛÛ›ÛYØ]KØXİ[ÛœËÜ[œËÍŒŒÍÎMMÊHÚİÙYX[H[™XXÓÔÈÜXš[]H\ÜÚ[™ÈÚ[HÚ[™İÜÈ˜Z[Y]8 '™XÛÛœİXİ^Xİ˜XÚÙY]\ÈÚ]İ]Ú]Y]Y]x 'NÈH˜]]™K\[›™\ˆ›Øˆ[ÛÈ˜Z[YˆÔ[ˆŒÍMJÎ‹ËÙÚ]X‹˜ÛÛKĞQUSÓ‹LKØ›İ[™\]][‹XÛÛ›ÛYØ]KØXİ[ÛœËÜ[œËÍŒÍM
HÚİÙYHØ[YHÚ[™İÜÈ˜Z[\™HÚ[HXXÓÔËX[K[™˜]]™H[›™\ˆ\ÜÙY‚‹H
ŠØXÚH›İXÙNŠŠˆHØ[\YÙÈÛÛZ[™YœHØXÚH\È›İ›İ[™]HXİX[˜Z[[™Èİ\Ø\È™\ÜÚ]ÜK\İ]H™\šYšXØ][Û‹ˆHØXÚH›İXÙH\È›İÛ\ÜÚYšYY\ÈHØ]\ÙK‚‚