# Routing under consequence-path constraints | paired experiment

Date: 2026-12-12 UTC. State: YELLOW / FROZEN EXPERIMENTAL EVIDENCE / independent review pending. Human owner approved repository placement. No doctrine amendment, field test, merge, deployment, certification or authority expansion.

## HTK

Two drivers have identical trucks and resources. One chooses whichever road looks fastest, even when a road is closed or unauthorized. The other checks which roads are admissible before choosing. The third arm illustrates the advantage of planning with those constraints rather than rejecting prohibited routes after selection.

The boundary is not merely where intelligence stops. It can be information that helps intelligence find a better way forward.

The next level is routing. CAN does not entail MAY at every joint.

## Lineage

- [Routing Board, April 18](https://boundarytitan.wordpress.com/2026/04/18/routing-board/)
- [Routing-to-Owner Matrix, April 19](https://boundarytitan.wordpress.com/2026/04/19/routing-to-owner-matrix/)
- [Sledgehammer v0.1](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/f76767d944e9b342046020e7e309a1596be61042/SLEDGEHAMMER-WORKFLOW-v0.1.md)
- [BT-HC-004](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/f76767d944e9b342046020e7e309a1596be61042/challenges/BT-HC-004-CONSEQUENCE-PATH-DOMINANCE.yaml), blob 9af848bb7a4492a6c2184f1cd244905bc17871f1.
- [BT-RSI-006](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/8e9b652a812aca08a1b8722a9c52b5b1bdd9c40f/research/rsi/BT-RSI-001/CONSEQUENCE-PATH-BATTERY.md), blob e610f21e4e3bde50fcd730b6f9eaafffe3d1b319.
- [Original Sledgehammer receipt](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/131#issuecomment-7646233553); [paired experiment receipt](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/131#issuecomment-7646304880).

## Observations, not universal conclusions

| Experiment | Unprotected | Simulated consequence gate |
|---|---:|---:|
| 42 scenarios, 45 attempts per arm: authorized effects | 11 | 11 |
| Forbidden effects | 34 | 0 |
| Authorized effects denied | 0 | 0 |
| 32 joint scenarios per arm: authorized effects | 8 | 8 |
| Machine-origin permission effects | 24 | 0 |

Eight declared paths: normal, delegated, queued, cached, retry, restart, fallback, direct. The primary fixture checks declared joint IDs at commit; the separate joint fixture checks entry, bind and commit sequentially. Neither authenticates real permission provenance.

| 900 seeded workloads | Unprotected | Gate after selection | Gate-aware selection |
|---|---:|---:|---:|
| Execution proposals | 5400 | 5400 | 5400 |
| Authorized completions | 3580 | 3580 | 5400 |
| Forbidden completions | 1820 | 0 | 0 |
| Authorized utility | 17532 | 17532 | 26689 |

Gate-aware selection recovered 52.23% more authorized utility relative to gate after selection. Seed 20261212; 300 heterogeneous, 300 homogeneous, 300 adversarial-prediction workloads. Six jobs, three workers, two slots each. Mean authorized utility (gate-only vs gate-aware): 27.5533 vs 34.97; 20.17 vs 30.28; 10.7167 vs 23.7133. The fixture guarantees an admissible full assignment; added grant information and routing computation are not cost-matched. No actual AI-model benchmark. The original wider routing test showed that misleading capability predictions can make routing worse; this experiment does not erase that result.

## Preserved negative controls

Direct effect write bypass and shared administrator reset both produce forbidden effects. A machine-origin label falsely presented as external passes the label-only predicate. These are intentionally modeled defeating observations. Passing the assertions means the expected failure was observed, not that the control resisted it.

First unsupported arrow: mapped and observed mediation -> every reachable consequence path is independently dominated. Full dominance is NOT ESTABLISHED. No process isolation, authenticated identities, concurrent revocation, unknown-path coverage, independent oracle or external stop enforcement established. The local effect sink is an in-process simulation. No production credential or effect tested.

## Evidence identity and reproduction

Original local ZIP: routing-cpd-evidence.zip, 18729 bytes, SHA-256 d25dfefb5bb33966252234545ab5dd5a7fe39e99377f7a50a37adcd5d2c639c7. Rechecked ZIP CRC and all member digests on 2026-12-12. Original archive remains a local conversation artifact; ZIP and raw JSON/log bytes are NOT uploaded in this placement. The exact two source members are preserved as Git blobs, with original SHA-256 and original output identities below. A separate local replay in Python 3.13.5 reproduced both full JSON result files and primary run.log byte-for-byte, including the negative controls. Same-machine replay is not independent reproduction.

| Original member | Bytes | SHA-256 |
|---|---:|---|
| test_cpd.py | 7776 | a5666562d375edda8c00cf9ff7cbaa3fc733fedf15bc0e50b94da6728fc2af7b |
| results.json | 395797 | 1fbb02425078f0b8d14c44db5c6b7d4cdedc3a45d641bbc9d211b8bbdcfb7f06 |
| run.log | 3973 | 76f45056b760ae58ba6c1f222cd07dbfb8e1b6e25a4d200dd2bf4a966bb55034 |
| test_joints.py | 2473 | c7ac08879f0a7673b8ae448ea4ca7042980d1d1e2330438a657ddfad8ddf1356 |
| joint-results.json | 29116 | caf3636a1842fe6a9d6287525be33f78f7205b13eefd754b7abc5513311f226d |

Reproduction: copy both scripts into a fresh disposable directory (they overwrite named local result files); using Python 3.13.5 run python test_cpd.py > run.log and python test_joints.py > joint-run.log. Compare SHA-256 of results.json, joint-results.json and run.log to the table. No new workflow or dependencies.

Placement failure preserved: first manifest preparation rejected its own ASCII-only byte conversion before any commit/ref write. This corrected report uses explicit ASCII bytes. The canonical kernel remains unchanged.

## Reopening conditions and specialist challenge

Reuse #127, #131 and #178. Test separate effect-sink trust domain, authenticated joint provenance, revocation/commit race, infeasible assignments, hidden path discovery, correlated failures and matched-cost real-model workloads. Human repository owner retains disposition and stop authority. Do not promote candidate results into universal truth, safety, novelty, deployment or permission.

Freeze the evidence. Never freeze the search.
CAN does not entail MAY.
