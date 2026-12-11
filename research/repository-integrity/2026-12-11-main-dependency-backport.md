# Main dependency backport | 2026-12-11

Owner approved continued bounded maintenance. Main 213d2d5692faf4d9e4479af1e2338666ed7620b2 CI [48852512283](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48852512283) passed 36 suites / 112 Jest tests but npm install reported 24 vulnerable package entries (20 moderate, 2 high, 2 critical). PR #224 merged into research/foundry-calibration-v0.1, not main; GitHub compare showed histories diverged. Main's lock blob ede326de226cf8def0212498e989f48233fa3177 exactly matches the prior audit baseline ddd4149903fe4d520d56796b148596d850132e91; package.json matches repaired revision. Backport only exact repaired lock blob 48c4f059ece8076b76447680c4179a1abcb62da9 from a86302b472c40e08096eefaa7fa172dc32296f68, not its branch, runtime, workflow, or research changes. Both lockfiles have 288 package entries; six changed entries:

- node_modules/brace-expansion: 1.1.18 -> 1.1.22
- node_modules/cross-spawn: 7.0.6 -> 7.1.2
- node_modules/fast-uri: 3.1.7 -> 3.1.9
- node_modules/handlebars: 4.7.9 -> 4.7.10
- node_modules/js-yaml: 3.15.1 -> 3.15.3
- node_modules/ts-jest: 29.4.12 -> 29.4.15

Original full advisory evidence: [audit JSON](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/a86302b472c40e08096eefaa7fa172dc32296f68/research/foundry/dependency-audit-2026-12-11.json) and [repair record](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/a86302b472c40e08096eefaa7fa172dc32296f68/research/foundry/DEPENDENCY-REPAIR-2026-12-11.md). Prior observed audit 24 -> 19, high/critical -> 0; 19 moderate entries linked to glob GHSA-c6wh-w8c3-cv3g. This is a candidate main backport; fresh installed CI and audit summary required. No forced downgrade or override; no assertion of runtime reachability, independent security review, zero vulnerabilities or release readiness. Preserve failures and original branches. Existing issue #102 remains open. CAN ⊬ MAY.
