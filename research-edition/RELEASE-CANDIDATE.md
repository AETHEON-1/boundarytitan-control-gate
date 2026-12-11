# The Impossible System | Research Edition 0.1.0-rc.1

Prepared 2026-12-11. Candidate research distribution only, not an official GitHub release, tag, deployment or universal certification. Core source baseline 571aae2e6dd6d80c55000eb02b4c7b41e8bf0096; Foundry source 6619a885c9425930e3d1ebd8028391e67122a719. The integration commit must be recorded from GitHub once admitted; this document does not invent a future hash.

Contents: scoped licenses and rights ledger, unified branch/open-PR index, canonical baseline navigation, reproducible Foundry export recipe, demonstrations, original upstream failure records. No external evidence is relicensed. Existing research candidates remain in their branches. Package source is pinned, not automatically imported into main. Preserve historical RC1 release hashes unchanged.

Acceptance: current tree manifest and CI pass; verify package exporter and demo against exact pinned source; reconcile any discrepancy, report current rights scope and limitations; preserve known dependency findings (prior Foundry 19 moderate, not a fresh audit); obtain external reproduction and explicit owner release disposition. No deployment or publication claim follows from local verification. Proposed version is independent of the historical architecture RC1 version. The user requested preparation, not publishing an official release.

Known limits: no independent title or field validation; no blanket license; research branch review holds unchanged; package source test run predates new export recipe; package execution needs actual checkout and is not claimed yet.

CAN ⊬ MAY.

Packaging correction: optional nonessential modules, including the NetworkX comparison, excluded from the zero-install bundle. Git blob header hashing uses an explicit NUL byte; mixed-license metadata retains both grants. Added read-only CI reproduction step; actual result remains separate from this document.

## Subsequent verification receipt (supersedes earlier pending execution statements)

PR #227 merged at 41e2ea797026dee06ad28057b99e14f3f5ec1b5b, exact tree bed876b9e0c6b386dede36ed0de2b4401d15e94f. Pre-merge run 48849420580 and post-merge run 48849589384 completed successfully; post-merge step results include typecheck, Jest, Python, current-tree verification and pinned Foundry reproduction. Pre-merge logs recorded 36 suites / 112 Jest tests, 3 Python handoff tests, 356 verified manifest entries, 11 exported files and 8/8 new demonstrations. Historical classifier failure remains; independent review not performed. See [reproduction handoff](REPRODUCE.md) and [main CI](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48849589384). Candidate remains preparation only; no official release/tag or deployment.

## Further maintenance evidence

Main d8acd2cc63a3ff25d2f9ca0c53dd6e4efd677315 from PR #228 passed post-merge verification [48850490820](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48850490820). Rights screening of the initial inventory continued; see LICENSE-SCOPE.json and RIGHTS-REVIEW.md. The branch reference reconciliation is a separate evidence surface, not semantic closure. External specialist reproduction remains outstanding. Formal release and production deployment remain separately controlled. No official release created.

## Current review frontier (2026-12-11)

PR #229 integrated at d894657648f62a859a015a7c72cd30214798996e; [main CI 48851369949](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48851369949) passed. Scope v0.4.0: 63 Apache-2.0 paths including two utility scripts and 20 CC BY 4.0 paths; zero remaining in original 81 historical candidate screening inventory. Existing Foundry MIT grant retained; independent legal title review and unlisted rights remain open. [Consolidated review route](REFERENCE-RECONCILIATION.md) now separates exact reference equivalence, candidate evidence, executable work and authority. [Independent reproduction request #230](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/230) remains open, no independent reviewer response observed. This maintenance adds documentation only; prior source revisions remain reproducible. Official release and deployment remain separate decisions.

## Dependency and adoption checkpoint

PR #232 integrated at f0cd739fbbc266eaa6ee8b717849461f85def926; [main CI 48853140483](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48853140483) passed. Install log: 19 moderate entries, zero reported high/critical; 36 Jest suites / 112 tests passed. Root project has 288 lockfile package entries, including root entry, and glob 7.2.3; four direct consumers are @jest/reporters, jest-config, jest-runtime and test-exclude. Removing glob alone would invalidate their declared ranges. Six representative Jest files were inspected for native-runner migration feasibility; simple assertions coexist with arrayContaining/any asymmetric matchers and schema fixtures requiring Ajv. No runner migration or parity claim; preserve all 36 original suites. Reuse existing dependency issue #102. The compact no-npm Foundry route is separate, and the expanded CI now calls the existing upstream aggregation battery, not a parallel implementation. Scope: preparation and usability, not official release, independent review or deployment.
