# Start here | The Impossible System research workshop

Status: public research prototype, not a production system or certification. This entry point is an adoption preparation artifact, not a release.

## Unified capability discovery | isolated candidate

A separate current-main-based candidate carries a discovery index and workshop guide for review:
- [Unified workshop candidate](research-edition/UNIFIED-WORKSHOP.md)
- [Machine-readable capability index candidate](research-edition/CAPABILITY-INDEX.json)

These files remain on an isolated candidate branch and are not admitted to main. The index describes 35 pinned Foundry instrument identifiers, not 35 independently trained models. The original Yard Sale Toolbox v2.0 workbook (historically 300 resources) remains NOT RECOVERED; an empty entries array means missing source, not an empty registry. No tool adoption, registry admission, independent validation, or operational authority follows from this index. See the candidate's exact baseline and source pins in the files themselves.

## Fastest useful route

| If you want to… | Use this |
|---|---|
| Try a computational instrument without npm dependencies | [Foundry reproduction guide](research-edition/REPRODUCE.md#fast-route-no-npm-install) |
| Challenge the actual research | [Independent reproduction request #230](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/230) |
| Compare related research without enabling it | [Consolidated review route](research-edition/REFERENCE-RECONCILIATION.md) |
| Understand reuse permissions | [Exact license scope](LICENSE-SCOPE.json) |

Current verified baseline: f0cd739fbbc266eaa6ee8b717849461f85def926; [main CI 48853140483](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48853140483) passed with 19 moderate reported dependency entries and no high/critical entries. The Foundry subset requires no additional npm packages. The full TypeScript test suite still uses Jest. These are separate paths; do not install the full project just to try Foundry.

## Choose your path

| Goal | Start here |
|---|---|
| Understand the architecture | [README](README.md), [constitution](01-PROJECT-CONSTITUTION.md), [repository index](REPO-INDEX.md) |
| Reproduce local tests | [package scripts](package.json), [test strategy](17-TEST-STRATEGY.md) |
| Integrate read-only instruments | [TypeScript entry point](src/index.ts), [build catalog](BUILD-CATALOG.md) |
| Challenge a claim | [specialist entry point](SPECIALIST-OUTREACH-README.md), [challenges](challenges/README.md) |
| Inspect preserved failures | [Encyclopedia of Chaos](encyclopedia-of-chaos/), [research](research/) |
| Inspect physical authority boundaries | [robotics kernel](ROBOTICS-BOUNDED-KERNEL-v0.1.md), [workshop](workshops/fr001/README.md) |
| Reuse or redistribute | [Licensing scope and exclusions](LICENSING.md) |
| Inspect ongoing research | [Pull requests](https://github.com/AETHEON-1/boundarytitan-control-gate/pulls), [branches](https://github.com/AETHEON-1/boundarytitan-control-gate/branches) |

## Local verification (no deployment)

Use an isolated checkout without production credentials. Inspect code and dependencies before executing. Node.js 24.22.1 is the current CI configuration at the source baseline; Python 3 is needed for the handoff tests. The current npm package remains private.

```sh
git clone https://github.com/AETHEON-1/boundarytitan-control-gate.git
cd boundarytitan-control-gate
npm ci
npm run typecheck
npm test -- --coverage=false
npm run test:python
npm run verify:state
```

Tests establish only their tested conditions. No current result is asserted here. Foundry research and other unmerged candidates remain branch-specific; discover them without treating them as admitted, installed or production-ready. Do not merge archives or draft research indiscriminately.

## Next adoption milestones

1. Inspect the bounded initial rights screen in research-edition/RIGHTS-REVIEW.md; unresolved scope remains held.
2. Activate the screened scope on main under the owner's explicit instruction; official research release remains separate.
3. Reconcile all branches into a searchable index by maturity and lineage, not by indiscriminate merge.
4. Package individually verified instruments with reproducible examples and isolated composition tests.
5. Invite external reproduction and preserve contradictions, failures and unknowns.

No change to frozen doctrine, existing review holds, credentials, workflow permissions or deployment authority.


See [Research Edition index](research-edition/INDEX.md) and [dependency-free Foundry package recipe](research-edition/FOUNDRY.md). The Foundry source remains in its research branch.


## Next-person route

For a first practical run, use [the pinned Foundry reproduction guide](research-edition/REPRODUCE.md). The baseline's post-merge CI has passed. For licensing, use the exact scope register rather than assume all material is reusable. Research review holds remain intact.
