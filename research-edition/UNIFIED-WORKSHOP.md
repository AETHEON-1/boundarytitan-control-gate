# Unified Open Workshop | Yard Sale Toolbox × Foundry

Status: isolated current-main-based integration candidate (2026-12-15). This is preparation only: no doctrine amendment, registry admission, release, license change, payment integration, or deployment. Independent review NOT PERFORMED. CAN ⊬ MAY.

## One entrance, separate custody

Start with a human need. Find existing capabilities before building. Prefer free/local/open-source, then durable free tiers, then inexpensive high-value alternatives, then paid tools only when necessary. Check actual license, costs, access, and applicability at use time. Reuse, compose, or build only to close an evidenced gap. PULL OUT → BOUND → USE → RETURN. Recommendation is not adoption.

- [Yard Sale Toolbox and Foundry discovery index](CAPABILITY-INDEX.json): 35 pinned instrument identifiers; the original frozen YST v2.0 registry (historically 300 resources) was not recovered. The empty YST entries array means missing source, not an empty registry. Keep existing one-in/one-out policy and displaced entries; do not invent, import, overwrite, or silently admit entries.
- [Toolbox hierarchy](../BOUNDARY-ASSISTANT-TOOLBOX-HIERARCHY-v0.1.md): frozen candidate taxonomy, not proof of tool availability.
- [Foundry](FOUNDRY.md) and [reproduction guide](REPRODUCE.md): actual dependency-free CLI subset; Git and Node 24 required, optional Python for calibration. Review source and run locally with synthetic inputs.
- [Research branch index](INDEX.md): discover other work without merging it. The Proving Ground candidate is indexed in [PR 211](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/211); its review hold remains.
- [Encyclopedia of Chaos](../encyclopedia-of-chaos/): preserve failed methods, counterexamples, and negative results.
- [HTK review surface](../REVIEW-SURFACE-HTK.md), [Boundary Atlas notes](../BOUNDARY-ATLAS-CONTEXT-NOTES.md): translate and cross-reference without claiming complete coverage.
- [Specialist challenge #230](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/230): external reproduction, counterexamples and correction.
- [Licensing](../LICENSING.md): exact grants only. No blanket license for the repository or external tools.

Historical components (Trash Pile, Scrap Yard, Junkyard Compiler, Multiverse of Humanity) remain cross-reference candidates until original records are reconciled. Private projects stay private; no inferred cross-project access.

## Pick a tool by the job

All entries are descriptive aliases of code at pinned commit `6619a885c9425930e3d1ebd8028391e67122a719`, not new tools or independently trained models. Identical implementations retain distinct IDs; no claim that their intended meanings are interchangeable. Input keys below are not complete type contracts: use source fixtures and inspect the implementation. No output grants authority.

| ID | Observed operation | Input keys |
|---:|---|---|
| 1 | Required fields | `required,supplied` |
| 2 | Unsupported declared edges | `edges,supported` |
| 3 | Reachable nodes | `edges,start` |
| 4 | Reachable nodes (distinct ID) | `edges,start` |
| 5 | Declared evidence kind | `kind,source,premises` |
| 6 | Explicit literal contradictions | `literals` |
| 7 | Declared omissions | `required,supplied` |
| 8 | Declared lineage reachability | `edges,start` |
| 9 | Candidate stop reachability | `edges,start,stops` |
| 10 | Requested scope gaps | `requested,declared` |
| 11 | Simulated grant/revoke trace | `events` |
| 12 | Declared coverage gaps | `required,supplied` |
| 13 | Unresolved fields | `required,supplied` |
| 14 | Fixed-code plain-language translation | `code` |
| 15 | Assumption challenge questions | `claim,assumptions` |
| 16 | Declared dependencies | `edges,start` |
| 17 | Required assumption labels missing from the supplied list | `required,supplied` |
| 18 | Finite Boolean quantifiers | `matrix` |
| 19 | Outside declared boundary | `observed,declared` |
| 20 | Declared graph intervention | `edges,start,remove` |
| 21 | Source ID count; independence unknown | `sources` |
| 22 | Source ID count; independence unknown (distinct ID) | `sources` |
| 23 | Exact JSON equality | `before,after` |
| 24 | Declared recovery paths | `edges,start` |
| 25 | License metadata gaps | `required,declared` |
| 26 | Declared nonnegative cost sum | `costs` |
| 27 | Declared matching candidates sorted by cost | `candidates` |
| 28 | Synthetic ordered pairs (up to 8 labels) | `values` |
| 29 | Declared gaps | `required,supplied` |
| 30 | Declared gaps (distinct ID) | `required,supplied` |
| 31 | New declared labels | `before,after` |
| 32 | Exact JSON equality (distinct ID) | `before,after` |
| 33 | Exact JSON equality (distinct ID) | `before,after` |
| 34 | Added and removed labels | `before,after` |
| 35 | Exact JSON equality (distinct ID) | `before,after` |

## Practical first run

After following the [Foundry fast route](REPRODUCE.md#fast-route-no-npm-install), run in its exported folder:

```sh
printf '%s\n' '{"command":"observe","input":{"id":1,"value":{"required":["length","units","material"],"supplied":["length","material"]}}}' | node cli.cjs
```

Expected: `detail` contains `units`, authority is `NONE`. This checks a supplied list; it cannot validate measurements or certify a physical build. Confirm units and measurements independently before cutting material.

For comparing declared costs, use ID 26 with `{"costs":[2,3]}` as the value; expected detail 5. For candidate comparison, ID 27 sorts supplied matching candidates by declared cost; it does not verify prices or choose a purchase. For multi-stage observations, existing recipe names are gaps, scope, evidence, quantifiers, recovery, coverage; see pinned source and contracts. Arbitrary semantic chaining is not established.

## Newcomer test card (unexecuted)

Start at [Open Workshop](../OPEN-WORKSHOP.md). A cut list requires length, material, and units. You have recorded length and material. Use the workshop to identify what is missing. Explain what you would still check before making the cut.

Participant receipt: record the first link chosen, first wrong turn or blocker, elapsed time, help received, command and actual output if reached, and your own explanation. If setup stops you, record where. No participant result has been recorded here.

## Human return and practical evaluation

Proposed adoption measures: time to first useful result; unaided teach-back; transfer to a new task; useful physical or digital output; reproducibility; cost avoided; dependence removed; human ability to refuse or stop. Record task, source commit, environment, inputs, expected and actual output, failures, limitations, owner, and review. Distinguish authored checks from independent review; do not promote usability or safety from green CI. Invite negative specimens. No personal data in public evidence.

The one-dollar proposition is voluntary support when someone finds utility, not a restriction on prior open-source grants. No checkout, payment destination, charge, subscription, or commercial launch is authorized by this record. Knowledge and usable capability are the intended return; measurable human benefit is not yet established.

## Integration receipt

Current-main base: `436421e1b665ff93f2051fec821518f134752d3a`. This candidate carries forward the two research-edition artifacts from PR #235 and updates the capability index's baseline field to this exact current-main commit. The Foundry source remains separately pinned at `6619a885c9425930e3d1ebd8028391e67122a719`; changing the repository baseline does not change that source pin.

The original Yard Sale Toolbox v2.0 workbook (historically 300 resources) remains NOT RECOVERED. The empty YST entries array represents unavailable source material, not an empty registry. No entries are invented, imported, overwritten, or admitted.

Preparation scope: two research-edition documents and one Open Workshop navigation revision. No runtime, credential, workflow permission, frozen taxonomy, Foundry source pin, license, payment, or deployment change. The candidate does not establish independent review, external reproduction, usability, or operational safety. Reopen for recovered registry source, missing or broken references, conflicting evidence, licensing-scope uncertainty, or independent negative specimens.

This branch is an isolated review candidate, not an integration decision. The existing PR #235 and PR #243 branches and pull requests are not modified.
