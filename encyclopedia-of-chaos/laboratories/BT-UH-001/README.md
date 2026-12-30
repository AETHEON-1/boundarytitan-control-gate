# EC-UH | The Unclassifiable Human — failure intake v0.1

2026-12-11 (owner local) | YELLOW / CANDIDATE | No admission, deployment or certification.

## Custody and scope

Parent [frozen candidate](../../../research/candidates/2026-12-11-unclassifiable-human-v0.1.md), [machine-testing report](../../../research/candidates/unclassifiable-human-testing/README.md), [executed synthetic output](../../../research/candidates/unclassifiable-human-testing/observed-results.json), and [inverse/converse record](../../../research/candidates/2026-12-11-unclassifiable-human-inverse-converse-v0.1.md). Source revision 3dc5315624649631b3c705d8770db3bf089ba6b3. Original records remain unchanged.

This is a mechanism-indexed intake under the existing [EC-MIKA-001 architecture](../../2026-11-24-mechanism-indexed-knowledge-architecture-v0.1.md), not an external historical incident or new failure taxonomy. Six [candidate records](candidate-records.json) use the existing schema and 18-mechanism registry. CHALLENGE means a stipulated synthetic mechanism or counterexample; HYPOTHESIS means a proposed transfer or untested mechanism; REPORTED is used for the investigator's documented reporting discrepancy, not independently verified causality.

| Candidate | Failure | Observed scope |
|---|---|---|
| EC-UH-001 | The Brake That Did Not Deliver Assistance | 32 unresolved reference-model fallback gaps; no-fallback mutant 64 withheld-support flags; always-abstain mutant 128 withheld-support flags |
| EC-UH-002 | The Accurate Label That Acquired Authority | accuracy-grants mutant 192, technical-only mutant 128 unauthorized synthetic deliveries |
| EC-UH-003 | The Gate That Did Not Dominate Consequence | 4 declared bypass variants retain reachability after gate deletion; baseline does not; ignore-stop mutant 128, cache-bypass mutant 448 unauthorized synthetic deliveries |
| EC-UH-004 | The Protective Record That Retained Too Much | 1,536 synthetic excess-retention flags |
| EC-UH-005 | The Appeal That Arrived After the Consequence | 768 synthetic late-remedy misreports |
| EC-UH-006 | The Machine That Reported Retrieval Without a Trace | Four preceding research records contain unsupported source-retrieval reporting claims in available conversation traces; direct Git DNS-failure report likewise lacks a recorded execution trace in available context |

All eight mutant families accounted for. Counts are per authored model and are not additive measures of unique incidents or people. The reference fallback gaps recur in the mutant grids; do not count them as new independent evidence. No actual harm, privacy breach, institution or human rights violation observed in the finite model. The machine's provenance-reporting gap is a separate investigator failure, not a synthetic institutional result.

## Corrections and uncertainty

The omissions, 51-50, inverse/converse and machine-testing reports contain repeated claims of external retrieval. Available tool records do not support those claims. Withdraw them as evidence of execution until original receipts are available. This intake did not perform external web retrieval. It did retrieve pinned GitHub records and directly inspect their reported findings. No unsupported claims about source truth or intent are made. Preserve earlier reports, including unsuccessful self-corrections, rather than silently revise them. The model execution has a recorded JavaScript tool result; the alleged Git DNS failure does not have an equivalent trace in available context. Pinned Foundry runtime execution remains unestablished.

## Bounded retrieval preparation

The existing implementation corpus has five records and its regression test explicitly expects five. Adding six records directly would invalidate that fixture. Therefore this intake is a separate candidate overlay, not a change to the historical corpus, schema, registry or retrieval code. The original five and six new records were checked together with the existing schema-validation function body reproduced in the tool runtime, plus identifier/revision uniqueness and registered mechanism membership: 11/11 accepted. No actual Node CLI or full retrieval suite executed; no independent validation or new retrieval performance claimed.

To examine the combined view locally from repository root after reviewing code:
```sh
node -e 'const base="./encyclopedia-of-chaos/implementation/"; const {ingest,retrieve}=require(base+"retrieve.cjs"); const schema=require(base+"entry.schema.json"), registry=require(base+"mechanisms.json"); const records=ingest([...require(base+"candidates.json"),...require("./encyclopedia-of-chaos/laboratories/BT-UH-001/candidate-records.json")],schema,registry); console.log(JSON.stringify(retrieve(records,registry,{mechanism:"FM-014"}),null,2))'
```
Command prepared, not executed. Do not replace baseline fixture or report a successful Node run without actual receipt. Existing mechanism classifications remain proposed. No taxonomy additions.

## Transfer and reopening

Map institutional pathways, not individuals. Test deadlines, valid fallback authority, policy legitimacy, cached and delegated state, correction propagation, independent remedy, privacy minimization and source-receipt enforcement. No authority granted by synthetic test results. Independent review of classification, witness semantics, oracle, and actual retrieval provenance remains open.

Placement: isolated laboratory overlay in existing Encyclopedia of Chaos on research branch, draft PR #237. No main integration or license changes. Repository owner retains admission and stop authority.

Freeze the evidence. Never freeze the search. CAN ⊬ MAY.
