# HOUND-01 — Independent Design Challenge

**Record:** HOUND-01-IDC-002  
**Version:** 0.1  
**Review mode:** Adversarial source-and-contract inspection  
**Disposition:** YELLOW | PREPARATION ONLY  
**Implementation:** NOT AUTHORIZED / NOT STARTED  
**Independence status:** Independent reviewer identity NOT ESTABLISHED; this is a separately structured challenge pass, not a claim of external independent review.

## 1. Challenge question

Can HOUND-01 be composed from existing BoundaryTitan records and workflows, with only the smallest missing source-acquisition boundary, while preserving source custody, transformation lineage, failure visibility and authority separation?

The challenge attempts to falsify the proposed composition. It does not presume that the current design is correct, that one universal transition model is needed, or that every apparent gap requires a new type.

## 2. Evidence inspected

Repository source and contract inspection at branch head `55c1aa5e867d60d52dc0579ddbbf033b19c8b00d` covered:

- `src/types/control-event-record.ts`
- `src/types/evaluation-record.ts`
- `src/types/end-to-end-transparency-contracts.ts`
- `src/types/consequence-receipt-v2-contracts.ts`
- `src/types/action-authority-evidence-packet.ts`
- `src/types/inquisition-engine-contracts.ts`
- `src/types/zombie-permission-hunter-contracts.ts`
- `src/types/specialist-handoff-contracts.ts`
- `src/workflows/end-to-end-transparency.ts`
- `src/workflows/inquisition-engine.ts`
- `src/workflows/lane-router.ts`
- `src/workflows/omissions-pass.ts`
- Existing tests for Transparency, Lane Router, Inquisition, ZPH and Specialist Handoff.
- `ADR-004-APPEND-ONLY-EVIDENCE.md`, `19-TRACEABILITY-LEDGER.md`, `02-CANONICAL-SOURCE-HIERARCHY.md`, `END-TO-END-TRANSPARENCY-v0.1.md`, `source-manifest.csv`, and HOUND-01 documents 03, 06 and 08.

This is a bounded source inspection. It does not establish runtime behavior beyond the cited source and existing tests, nor does it establish that no external archive or connector exists elsewhere.

## 3. Executive disposition

The proposed architecture is **PARTIALLY SUPPORTED, WITH MATERIAL CONTRACT GAPS**.

- Existing records can represent investigation event references, evaluation boundaries, human-review requirements, handoff questions and supplied-chain continuity.
- Existing records do not, as inspected, provide a complete native-source object/custody/transform lineage.
- The previously described `EvidenceItem` is not present as a standalone TypeScript contract in the inspected `src` tree. The code has `ReceiptEvidenceReference`, nested inside Consequence Receipt v2, plus event/evaluation references. A document/catalog reference to EvidenceItem must not be mistaken for an executable type.
- The minimum acquisition boundary remains a legitimate candidate gap, but its exact contract should be smaller than the broad field list in document 08.
- The Transparency actor-separation predicate has a concrete existential-versus-universal logic flaw for overlapping actor sets.
- Partial and interrupted retrieval need explicit durable terminal/continuation semantics. Empty arrays, absent events or generic UNKNOWN cannot distinguish all failure modes.
- No parallel evidence registry, independent claim graph, agent hierarchy, service split or HOUND source implementation is justified by this inspection.

**Gate result: NOT READY FOR IMPLEMENTATION.** Continue contract challenge and test design only.

## 4. Challenge A — minimum source-acquisition interface

### A.1 What is actually missing

The inspected TypeScript source tree has no common source discovery/retrieval adapter contract. Existing records can point to source/evidence references, but they do not define a uniform operation for bounded discovery, acquisition, or explicit acquisition outcomes.

The smallest defensible boundary is not a crawler framework, agent, connector marketplace or service. It is a narrow, read-only adapter contract with two distinct capabilities:

1. `discover(scope)` when the source/object is not already identified.
2. `retrieve(target, bounds)` when a candidate source/object is known.

A provider may expose one combined operation when the target is already supplied, but discovery and retrieval must remain distinguishable in the trace. Discovery is not retrieval; a search result is not the source object.

### A.2 Minimum request semantics

The request needs only enough information to constrain the operation:

- Investigation/request reference.
- Explicit source/provider and target or bounded discovery scope.
- Purpose and lane context.
- Read-only operation mode.
- Explicitly granted access context, where the provider requires it.
- Hard limits: time, size, page/result count or equivalent provider-specific bound.
- Privacy, retention and licensing restrictions that affect acquisition.

Do not copy every policy or permission object into the adapter request. Reference the governing record. The adapter must not mint, widen, inherit or reinterpret permission. No credential fallback or alternate-identity retry after denial.

### A.3 Minimum result semantics

The result must distinguish:

- Retrieved complete object.
- Retrieved partial/truncated object.
- Not found within the exact searched scope.
- Access denied.
- Source/provider unavailable.
- Rate limited.
- Unsupported representation/parser.
- Integrity mismatch.
- Scope/limit reached.
- Interrupted/incomplete.
- Indeterminate provider outcome.

It must preserve, when available:

- Source/provider identity and exact requested/observed target.
- Native object or durable original-object reference.
- Native media type, byte length and content digest for acquired bytes.
- Native revision/version/ETag or explicit UNKNOWN.
- Acquisition method/adapter version and time, including clock limitations.
- Custody identity and storage reference.
- Completeness and uninspected remainder.
- Warnings, error class and retryability as data, not instructions.

These are result semantics, not a demand for a large bespoke HOUND object. Reuse existing evidence and event records where technically adequate. If an existing record cannot hold a required value without semantic distortion, document the exact missing field before proposing a narrow extension.

### A.4 Rejected shortcuts

- A URL alone is not source identity or durable source custody.
- A digest alone proves neither authenticity, completeness nor trustworthy custody.
- A successful HTTP response does not mean the full object was retrieved.
- A search result snippet is not a preserved original.
- A mirror is not independent corroboration merely because its URL differs.
- NOT_FOUND is bounded to the declared query and provider, never global nonexistence.
- Access denial is not an invitation to search around the restriction.
- A provider error must not be normalized into an empty successful result.

**Challenge A disposition: PARTIALLY SUPPORTED.** A narrow acquisition boundary appears missing in the inspected TypeScript tree. The minimum result contract and exact reuse point remain unresolved.

## 5. Challenge B — Transparency actor-overlap counterexample

### B.1 Inspected predicate

The current implementation builds sets of actor IDs for AUTHORITY and HUMAN_DISPOSITION events, then reports separation when at least one authority actor is absent from the disposition actor set:

`authorityActors.size > 0 && dispositionActors.size > 0 && [...authorityActors].some(actor => !dispositionActors.has(actor))`

This is existential. Separation requires that no actor in the authority set overlaps the disposition set, which is a universal/disjointness condition.

### B.2 Counterexample

- Authority actors: `{A, B}`
- Human-disposition actors: `{A}`

The current predicate returns true because B is not in the disposition set. Yet A participates in both stages. The result overstates separation.

Additional cases that require tests:

| Authority actors | Disposition actors | Expected separation |
|---|---|---|
| `{A}` | `{A}` | FALSE |
| `{A,B}` | `{A}` | FALSE |
| `{A,B}` | `{C}` | TRUE only as ID-set disjointness, not proof of organizational independence |
| `{A}` | empty | FALSE / INDETERMINATE, never TRUE |
| empty | `{B}` | FALSE / INDETERMINATE, never TRUE |
| `{A}` | `{B}`, but A and B alias the same real principal | ID comparison alone is insufficient |

### B.3 Deeper limitation

Even a corrected set-intersection predicate proves only that the supplied actor identifiers are disjoint. It does not prove independent control, absence of shared beneficial control, common credentials, delegation, organizational subordination, conflict of interest or alias identity.

The current boolean name `authority_separated` compresses at least three distinct questions:
1. Are the supplied actor IDs disjoint?
2. Are the identities resolved and non-aliased?
3. Are the roles institutionally and operationally independent for this decision?

Do not silently expand the code into an identity-governance subsystem. A bounded result may need to say `ID_SET_DISJOINT`, `OVERLAP_DETECTED` or `INDEPENDENCE_NOT_ESTABLISHED`, but this is a design candidate, not an approved schema change.

**Challenge B disposition: LOGIC DEFECT IN CURRENT PREDICATE; broader independence remains NOT ESTABLISHED.** No code was changed and no new test was executed.

## 6. Challenge C — source custody and transformation lineage

### C.1 What existing records cover

- `ControlEventRecord` can link trace, actor, inputs, outputs, evidence, authority, owner and stop references.
- `TransparencyEvent` can link stages, actor, time, input/output/evidence/authority/owner references, unresolved questions and optional content hash.
- `ReceiptEvidenceReference` can carry evidence ID, claim, source reference, custodian, freshness and optional hash.
- `EvaluationRecord` can preserve claim, tested/untested boundary, evidence/event references, disposition and open questions.
- `ADR-004` requires append-only approval, permission, release, execution, revocation and audit records, with corrections represented as superseding events.
- `workshops/fr001/evidence-contract.md` defines richer evidence-capture expectations including source revision, execution context, clocks, raw observations, derived interpretations, missing data, custody and reopen triggers.

These are useful patterns. They are not all executable HOUND source-custody contracts.

### C.2 Material gaps

The inspected contracts do not themselves guarantee:

- Preservation of original native bytes or a durable immutable original-object reference.
- Native metadata and revision history.
- Distinction between the source object and a later export, excerpt, parsed text or screenshot.
- Exact source spans/page/record offsets for extracted claims.
- Parser/extractor identity, version, configuration and transformation output digest.
- Parent-child lineage when one source yields multiple derived artifacts or several sources are combined.
- Partial extraction, omitted ranges, decoding errors or parser loss.
- Custody transfer and verification of storage retrieval.
- Clock provenance, trusted ordering or replay detection.

A hash on a Transparency event is not a complete custody model. An event chain can be internally continuous while its source references are false, unavailable or incomplete.

### C.3 Minimum lineage rule

For every derived artifact or extracted claim, preserve a navigable chain:

`original source object → acquired representation → transformation/extractor → derived artifact or exact source span → claim/evidence reference → analysis event`

The chain must permit:
- Reopening the original object or explicitly stating that it is unavailable.
- Reproducing or challenging the transformation.
- Identifying which source ranges were not processed.
- Distinguishing original, handoff and reconstruction.
- Appending corrections without erasing the earlier result.

This should first be represented through existing input/output/evidence references and append-only events. Only after a concrete serialization failure is demonstrated should a narrow lineage field or record be added. Do not create a second registry.

**Challenge C disposition: MATERIAL GAP CONFIRMED IN INSPECTED TYPES; EXISTING EVENT REFERENCES REMAIN REUSABLE.** Durable custody implementation and external storage are NOT ESTABLISHED.

## 7. Challenge D — interrupted and partial retrieval

A source adapter that only returns success/failure is insufficient. The investigation must remain reconstructable when the provider, network, parser, storage or process stops at any point.

Required challenge cases:

| Case | Required observable outcome | Prohibited interpretation |
|---|---|---|
| Interrupted before any bytes | INTERRUPTED / NO_OBJECT, with request and failure event | NOT_FOUND |
| Interrupted after partial bytes | PARTIAL + byte count/digest for captured bytes + unreceived remainder | COMPLETE |
| Provider truncates response | TRUNCATED with provider signal or bounded inference | COMPLETE |
| Pagination stops at page limit | PARTIAL/SCOPE_LIMIT and next-page state if available | Exhaustive search |
| Same object changes during pagination | Revision mismatch or mixed-revision warning; preserve per-page identity | One coherent snapshot |
| Process crashes after bytes saved but before event write | Orphaned artifact detectable and reconcilable; no silent success | No retrieval occurred |
| Event write succeeds but artifact storage fails | Broken reference explicitly recorded | Evidence preserved |
| Parser fails after raw object saved | RAW_OBJECT_PRESERVED / PARSE_FAILED | Acquisition failed entirely or parse succeeded |
| Character decoding loses bytes | Raw bytes retained; derived text marked lossy/partial | Exact source reproduction |
| Retry returns a newer revision | New acquisition/revision event; do not overwrite old object | Same source version |
| Rate limit or access denial | Explicit provider result; bounded retry policy | Alternate credentials or scope expansion |
| Duplicate mirror | Duplicate/correlation warning | Independent corroboration |
| Clock skew or event reordering | Preserve observed timestamps and ordering uncertainty | Trusted total order |

### D.1 Crash consistency

There is a dangerous gap between storing source bytes and appending the event that references them, and the reverse. Either order can leave an orphan or dangling reference.

The design must define a recoverable two-sided reconciliation procedure. It must not pretend that an ordinary event log and ordinary file write are one atomic transaction. An unreferenced artifact is not automatically garbage; a missing artifact is not automatically evidence of no acquisition.

### D.2 Retry semantics

Retries must be idempotent only where source identity and revision allow it. A repeated request may return changed content. Preserve each observed revision and each retry outcome. Retry limits must be explicit; no retry can widen the original scope or authority.

**Challenge D disposition: FAILURE MATRIX REQUIRED BEFORE IMPLEMENTATION.** Current generic event references do not yet demonstrate interruption-safe custody or recovery.

## 8. Challenge E — can existing records represent the investigation without duplication?

| Investigation need | Existing record candidate | Challenge result |
|---|---|---|
| Intake and investigation trace | ControlEventRecord | Mostly reusable; no source-acquisition event vocabulary yet |
| Source object and custody | ReceiptEvidenceReference + ControlEventRecord | Insufficient alone for native object, revision and custody chain |
| Derived artifact lineage | ControlEventRecord input/output refs | References are reusable; transform metadata/source spans not established |
| Claim/evidence relation | ReceiptEvidenceReference, EvidenceItem references in docs | No standalone EvidenceItem TypeScript contract found in inspected `src`; typed relation semantics not established |
| Challenge questions | Inquisition outputs | Reuse; supplied inputs only |
| Omissions and coverage | Omissions Pass | Reuse; supplied surfaces only |
| Permission declaration inspection | ZPH | Reuse only for supplied permission records; not source access enforcement |
| Evaluation disposition | EvaluationRecord | Reuse as record builder; not evaluator |
| Event continuity | TransparencyEvent / TransparencyChain | Reuse with actor-overlap and time-order limitations |
| Human translation | HTK method and embedded ZPH shape | Reuse method; shared TypeScript contract not established |
| Specialist handoff | SpecialistHandoffPacket | Reuse contract; full workflow integration not established |

### E.1 Duplication risks

Reject these unless a demonstrated gap cannot be represented otherwise:

- A parallel Evidence Registry.
- A parallel Continuity Registry.
- A new claim graph or evidence graph service.
- A new agent/worker hierarchy.
- A source connector platform or microservice split.
- A HOUND-specific copy of Lane Router, Inquisition, Omissions, ZPH or Transparency.
- A new approval, review, certification or closure service.
- A second event ledger with competing authority.

### E.2 Provisional composition boundary

HOUND may own the investigation request, bounded source scope, sequencing of existing read-only workflows and a navigable investigation view. It should not own canonical evidence, permission, truth, approval or closure.

The investigation view may be a projection assembled from existing references. It is not a new authoritative registry. If it must persist, persist only the minimal request/sequence metadata through existing event patterns, and keep the source/evidence objects in their existing custody domain.

**Challenge E disposition: EXISTING RECORDS REPRESENT MOST OF THE ANALYTICAL AND REVIEW WORKFLOW, BUT NOT THE FULL SOURCE CUSTODY/TRANSFORMATION CHAIN.** A narrow extension may be justified; a parallel registry is not.

## 9. Consolidated failure-path challenge

Before implementation, tests must cover at least:

1. Scope denial and credential non-inheritance.
2. Provider timeout before/after first byte.
3. Partial response and truncated response.
4. Pagination and result-limit exhaustion.
5. Source revision drift during acquisition.
6. Parser failure after successful raw acquisition.
7. Lossy extraction and exact-span mismatch.
8. Artifact stored / event missing.
9. Event stored / artifact missing.
10. Retry and duplicate acquisition.
11. Mirror correlation mistaken for corroboration.
12. Clock skew, lexical timestamp trap and replay.
13. Actor overlap across multiple authority/disposition actors.
14. Actor alias and shared-control uncertainty.
15. Source instructions attempting to alter HOUND scope or permissions.
16. Human correction and superseding evidence without destructive overwrite.
17. Handoff with missing original object or incomplete lineage.
18. Reviewer disagreement and reopen after a prior disposition.

No tests in this list are claimed executed. These are challenge requirements, not an approved test battery.

## 10. Findings and required corrections to the design

| ID | Finding | Status | Required next step |
|---|---|---|---|
| IDC2-01 | Source acquisition boundary appears absent from inspected TS tree | PARTIALLY SUPPORTED | Search for existing external adapter/connector contracts before proposing new interface |
| IDC2-02 | EvidenceItem referenced in design docs is not present as standalone TS type in inspected src | OBSERVED | Correct architecture language; distinguish documented model from executable contract |
| IDC2-03 | Transparency actor-separation predicate can return true with overlapping actor sets | LOGIC DEFECT | Independent unit tests; separately define ID disjointness vs real independence |
| IDC2-04 | Transparency ordering trusts lexical timestamps | OBSERVED LIMIT | Challenge canonical time, skew, duplicate and replay behavior |
| IDC2-05 | Existing event/evidence references do not ensure native source custody | MATERIAL GAP | Define minimum original-object and custody semantics |
| IDC2-06 | Transform lineage and exact source-span references are not established | MATERIAL GAP | Define minimal derivation linkage, reuse event refs |
| IDC2-07 | Partial/interrupted retrieval lacks explicit recoverable lifecycle in existing contracts | MATERIAL GAP | Define failure and crash-consistency matrix |
| IDC2-08 | Existing analytical workflows are composable but bounded to supplied records | SUPPORTED | Compose without duplication; preserve scope statements |
| IDC2-09 | Existing records cannot yet represent every source-custody detail without extension | PARTIALLY SUPPORTED | Prove exact serialization gaps before adding fields/types |
| IDC2-10 | A parallel registry/service/agent hierarchy is not justified | SUPPORTED AS DESIGN RESTRAINT | Retain modular-monolith composition and existing custody ownership |

## 11. Gate decision

**Implementation gate: NOT SATISFIED.**

Before any implementation proposal:
1. Correct document 08 so it does not describe EvidenceItem as an executable TypeScript contract unless a real contract is located.
2. Run the actor-overlap counterexample as an isolated test against the current implementation, without modifying production source.
3. Inspect whether any existing adapter/connector or storage interface can satisfy bounded read-only acquisition.
4. Produce a source-custody/transform-lineage mapping against actual current record fields.
5. Produce a crash/partial-retrieval state table with explicit recovery and non-retry conditions.
6. Have a reviewer who did not author this design challenge its findings and counterexamples; record identity, conflicts and scope before calling that review independent.
7. Revisit AH-00 after counterexamples. Do not force all gaps into one transition abstraction.

No HOUND source code, source-code fix, new tests, schema change, service, agent, registry, deployment, merge or publication is authorized by this report.

**Authoring integrity note:** Four initial local SHA-256 helper attempts failed their known-answer checks: two omitted a round constant and two used an incorrect message-schedule index. All four were discarded before any repository blob or ref update. A separately rechecked helper with 64 round constants passed the standard `abc` known-answer test before manifest generation.

**YELLOW | PREPARATION ONLY. CAN ⊬ MAY.**  
**Maximum machine initiative. Minimum machine authority.**
