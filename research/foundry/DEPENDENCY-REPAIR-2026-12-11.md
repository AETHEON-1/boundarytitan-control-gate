# Dependency repair 2026-12-11

Issue #102; base ddd4149903fe4d520d56796b148596d850132e91. Diagnostic failures: runs 48730049964 and 48730100922 (nonzero audit exit aborted shell); corrected run 48730136034 captured before/after and candidate lockfile, but its manifest failed. Full advisory evidence in dependency-audit-2026-12-11.json.

Non-forced npm audit fix --package-lock-only --ignore-scripts candidate: 24 -> 19 reported package entries, critical 2 -> 0, high 2 -> 0, moderate 20 -> 19. Root dependency declarations unchanged. Six transitive version updates: brace-expansion 1.1.18 -> 1.1.22; cross-spawn 7.0.6 -> 7.1.2; fast-uri 3.1.7 -> 3.1.9; handlebars 4.7.9 -> 4.7.10; js-yaml 3.15.1 -> 3.15.3; ts-jest 29.4.12 -> 29.4.15. Remaining glob GHSA-c6wh-w8c3-cv3g (<=14.0.5) propagates through 18 dependent entries. npm suggests breaking Jest downgrade; rejected as unverified. Remaining work: investigate supported patched glob-compatible test stack or test-runner migration, compare complete suite and audit; no forced upgrades. Actual exploitability, Windows exposure and CI reachability remain unverified. Candidate installation/regression results must be checked on pinned head. No merge, release, independent review or security certification. Human owner retains disposition.

CAN ⊬ MAY.
