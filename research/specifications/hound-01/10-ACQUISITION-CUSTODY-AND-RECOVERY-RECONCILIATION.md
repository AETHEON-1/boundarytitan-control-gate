# HOUND-01 — Acquisition, Custody and Recovery Reconciliation

**Record:** HOUND-01-ACR-001 | **Version:** 0.1  
**Review basis:** Current repository source and contract inspection at prior PR head `a842ea965b0e10e068f84f51c6aa6e6d14c44485`; see source hashes below.  
**Disposition:** YELLOW | PREPARATION ONLY  
**Implementation:** NOT AUTHORIZED / NOT STARTED

## 1. Findings at a glance

1. The documented `EvidenceItem` concept is not a standalone TypeScript contract in the inspected `src` tree. Document 08 has been corrected to distinguish the documentation concept from executable records.
2. The Transparency actor-overlap counterexample was independently executed against the exact copied predicate expression. One of five cases failed: authority actors `{A,B}`, disposition actors `{A}`, expected FALSE, actual TRUE.
3. The repository contains `encyclopedia-of-chaos/implementation/retrieve.cjs`, but it is a local candidate-corpus validator and lookup tool. It does not acquire external source objects or provide durable custody.
4. Existing ControlEventRecord, TransparencyEvent, ReceiptEvidenceReference, EvaluationRecord and SpecialistHandoffPacket can represent most of the investigative sequence by reference. They do not guarantee original-source custody or full transformation lineage.
5. No generic runtime object-store interface was found in the inspected TypeScript tree. The storage/custody owner remains an unresolved dependency.
6. Interrupted retrieval can be represented as append-only intent, attempt and failure events only if an existing durable artifact custody mechanism is available. That mechanism is not established here.

## 2. Source inventory and provenance

| Source | Observed content | Limitation |
|---|---|---|
| `src/workflows/end-to-end-transparency.ts` (blob `f354b971406253920311280a47a4a03f7069e599`) | Actor-set predicate and lexical timestamp ordering | Source inspection plus copied-expression execution; not repository Jest execution |
| `src/types/end-to-end-transparency-contracts.ts` | TransparencyEvent and chain result fields | No source custody or identity-resolution contract |
| `src/types/control-event-record.ts` | ControlEventRecord fields | References only; no source object schema/storage |
| `src/types/consequence-receipt-v2-contracts.ts` | ReceiptEvidenceReference | Consequence-review evidence pointer, not general evidence store |
| `src/types/evaluation-record.ts` | EvaluationRecord and builder | Record constructor, not evaluator |
| `src/types/action-authority-evidence-packet.ts` | Authority/evidence reference packet | Declaration-only; not source acquisition |
| `src/types/specialist-handoff-contracts.ts` | SpecialistHandoffPacket | Review/handoff references, not source storage |
| `encyclopedia-of-chaos/implementation/retrieve.cjs` | Local candidate validation and deterministic lookup | No network, external acquisition, durable storage or source snapshots |
| `encyclopedia-of-chaos/implementation/README.md` | Documents local CLI and limitations | Explicitly says no network, credentials, database writes, signatures or immutable source digest |
| `workshops/fr001/evidence-contract.md` | Rich evidence and reproducibility fields | Descriptive workshop-specific protocol, not common executable interface |
| `ADR-004-APPEND-ONLY-EVIDENCE.md` | Append-only control-event pattern | Does not implement durable source-object storage |

## 3. Corrected documented-versus-executable boundary

The prior document 08 table described `EvidenceItem` as though it were a TypeScript interface. No standalone type by that name was located in the inspected source tree. The executable `ReceiptEvidenceReference` is not an alias for it and must not be substituted without preserving its narrower semantics.

Document 08 now records `EvidenceItem` as a documentation/catalog concept only. No code or schema was created to fill the gap.

## 4. Transparency counterexample: independently executed

The current expression uses `some(actor => !dispositionActors.has(actor))`. Five cases were run in a separate JavaScript isolate using the exact expression copied from the source. The partial-overlap case failed its expected ID-set disjointness result. Four other cases passed.

This reproduces the logic error in the expression, but is not a repository test-runner execution or an external independent review. The existing test covers only fully distinct actors. No source or test file was modified.

A set-disjointness fix would not prove identity or institutional independence. The output field's semantics and downstream consumers require independent challenge before any correction is authorized.

## 5. Existing retrieval prototype: reusable, but for a different boundary

`retrieve.cjs` has two relevant functions:

- `ingest(records, schema, registry)`: validates supplied records and returns an in-memory JSON clone.
- `retrieve(records, registry, options)`: filters and sorts already supplied candidate records by mechanism and simple text matches.

Its CLI reads local JSON files. It does not fetch URLs, discover external sources, preserve original source bytes, retain native metadata, manage revisions, write to durable storage or provide custody verification. Candidate source URLs and custody descriptions are strings, not source objects.

**Decision:** reuse only for local Encyclopedia-of-Chaos candidate lookup, if HOUND needs that capability. Do not call it a source adapter and do not stretch it into one.

## 6. Field-by-field custody and transformation map

| Required fact | Existing field(s) | Current adequacy |
|---|---|---|
| Event/trace identity | `ControlEventRecord.event_id`, `trace_id` | ADEQUATE for event correlation, not acquisition-attempt uniqueness |
| Actor/time | `actor_id`, `occurred_at` | PRESENT; trusted identity and clock semantics NOT ESTABLISHED |
| Original source identity | `subject_refs`, `source_reference`, generic refs | POINTER ONLY; native identity/revision NOT ESTABLISHED |
| Captured original bytes | No matching field in inspected contracts | MISSING |
| Byte length and digest | Optional `content_hash` on TransparencyEvent/ReceiptEvidenceReference | PARTIAL; byte domain, calculator, custody and durable object not bound |
| Native metadata/revision | No common fields in inspected contracts | MISSING |
| Custodian | `evidence_custodian_id`, `owner_refs` | LABEL ONLY; custody transfer/read-back not established |
| Transformation method | Event input/output refs | REFERENCE ONLY; tool/version/configuration absent |
| Exact source span | No matching field | MISSING |
| Derived artifact digest | Optional generic content hash | PARTIAL; source-to-output binding absent |
| Partial/lossy extraction | `uncertainty`, `unresolved_questions`, tested/untested surfaces | Can narrate uncertainty; no structured extraction completeness contract |
| Claim relation | `ReceiptEvidenceReference.claim`, EvaluationRecord.claim, evidence refs | Text/reference only; no general typed relation |
| Correction lineage | Append-only event pattern / superseding events in ADR-004 | Pattern exists; HOUND-specific lineage and storage reconciliation NOT ESTABLISHED |

The most important gap is not another registry. It is the absence of a verified object-custody owner and a durable reference that can be reopened and checked. Without that, a hash and event chain can preserve a claim about bytes without preserving the bytes themselves.

## 7. Minimum acquisition interface

One read-only adapter operation is sufficient at the boundary, with explicit modes:

- `DISCOVER`: return candidates inside a declared search scope; output is not acquired evidence.
- `RETRIEVE`: obtain a named candidate/source object inside declared bounds.

Required request semantics:
- investigation reference and unique attempt reference;
- provider reference and operation mode;
- exact target or bounded search scope;
- purpose and lane context;
- READ_ONLY operation;
- access reference where required, never inherited raw credentials;
- explicit time/size/page/result limits;
- privacy, licensing and retention restrictions by reference.

Required result semantics:
- explicit outcome, never empty success;
- provider, requested scope and observed scope;
- source/object identity and original-object reference or NOT_AVAILABLE;
- native media type and revision metadata when available;
- byte count and digest only for bytes actually captured;
- completeness: COMPLETE, PARTIAL, TRUNCATED or UNKNOWN;
- retrieval timestamp and clock limitation;
- adapter/version, warning/error class and retryability;
- uninspected remainder and next-page/continuation reference when available.

Minimum outcome distinctions: RETRIEVED_COMPLETE, RETRIEVED_PARTIAL, NOT_FOUND_WITHIN_SCOPE, ACCESS_DENIED, UNAVAILABLE, RATE_LIMITED, UNSUPPORTED, INTEGRITY_MISMATCH, SCOPE_LIMIT, INTERRUPTED, and INDETERMINATE.

This is a proposed contract boundary, not a new schema. The adapter cannot grant or widen access. The storage/custody domain must own captured bytes. That owner/interface has not been identified, so acquisition implementation remains blocked.

## 8. Partial retrieval and crash recovery semantics

An ordinary file write and an append-only event write are not one atomic transaction. The investigation record must make both orphaned artifacts and dangling references visible.

| Interruption point | Durable evidence expected if available | Result classification | Recovery rule |
|---|---|---|---|
| Before intent event is durable | No source access may begin | NOT_STARTED / BLOCKED | Do not call provider if request intent cannot be recorded |
| After intent, before provider call | Intent and attempt reference | NOT_STARTED or INDETERMINATE if process state uncertain | Reconcile attempt; do not infer source failure |
| Provider timeout before first byte | Intent and provider error if append succeeds | INTERRUPTED_NO_OBJECT | Not NOT_FOUND; retry only same scope under explicit policy |
| Partial bytes received but not durably staged | Intent and interruption event | INTERRUPTED_UNPRESERVED | Do not claim partial evidence preserved |
| Partial bytes durably staged | Partial object reference, actual byte count/digest, attempt ID | RETRIEVED_PARTIAL | Preserve as partial; record missing remainder and continuation limits |
| Complete bytes staged, completion event missing | Orphaned durable artifact plus prior intent | OBJECT_STAGED_UNLINKED | Never delete automatically; reconcile by attempt ID and verify bytes before appending a linking event |
| Intent exists, artifact write failed | Intent and storage-failure event if possible | STORAGE_FAILED | No evidence-preserved claim; retry storage only against the same staged bytes if available |
| Event references object that cannot be read back | Dangling reference and read-back failure | CUSTODY_UNVERIFIED | Do not mark COMPLETE; preserve failure and reopen custody review |
| Raw object saved, parser fails | Original object reference and parser failure event | RAW_PRESERVED_PARSE_FAILED | Acquisition may be complete while extraction is failed; keep stages separate |
| Extraction is lossy/truncated | Original object, derived artifact, parser/version and omitted-span record if available | DERIVATION_PARTIAL | Never overwrite raw object; mark derived output partial/lossy |
| Retry returns a new revision | New attempt/object/revision event | REVISION_CHANGED | Preserve both versions; never overwrite prior bytes |
| Event append fails after object save | Staged object and intent event | OBJECT_STAGED_UNLINKED | Reconciliation only; no silent success or deletion |
| Process restarts with unknown provider outcome | Intent and available provider/transport evidence | INDETERMINATE | No automatic scope expansion or credential substitution |

### Ordering and idempotency

Proposed safe sequence, conditional on an existing durable event and object-custody owner:

1. Persist a request/intent event before external retrieval. If this cannot be recorded, do not begin acquisition.
2. Assign a unique attempt reference and preserve exact scope and limits.
3. Stage captured bytes in the existing authorized custody domain; do not store them in a HOUND-owned parallel registry.
4. Read back the staged object and verify the actual captured byte count/digest.
5. Append a completion/partial/failure event linking the durable object reference and the acquisition attempt.
6. If the final event cannot be written, retain the staged object as an orphan candidate and reconcile later. Never delete it merely because the event is absent.
7. Treat parsing/extraction as a separate transformation event with input object ref, tool/version/configuration, output ref/digest, exact source spans and loss/omission report.

Retries use a new attempt reference. They preserve the original scope, access reference and limits. Access denial does not authorize alternate credentials. Rate limits do not authorize evasion. A changed source revision creates a new observed object/version. Unknown provider outcome remains INDETERMINATE.

This sequence is a design proposal. No durable store, transaction coordinator or recovery service has been implemented or identified.

## 9. Dependency and authority map

| Dependency | Role | HOUND relationship | Boundary |
|---|---|---|---|
| Existing source provider/connector | External read access | Adapter target | Provider-specific permission remains external; no inherited credentials |
| Existing evidence/object custodian | Preserve original bytes and native metadata | Required dependency, currently unidentified | HOUND does not own a parallel store |
| ControlEventRecord | Sequence and reference events | Reuse | Does not guarantee object existence |
| Transparency | Inspect supplied chain | Reuse with known predicate/time limits | Not an independent custodian or truth oracle |
| Lane Router | Candidate lane routing | Reuse | Not source discovery or permission |
| Encyclopedia retrieve.cjs | Local corpus lookup | Optional existing local lookup dependency | Not external acquisition |
| Inquisition / Omissions / Inverse / Converse | Challenge supplied evidence and coverage | Reuse | No source acquisition |
| ZPH | Inspect supplied permission records | Conditional reuse | Not live access enforcement |
| EvaluationRecord | Bounded evaluation capture | Reuse | Not evaluator or approver |
| HTK / Specialist Handoff | Translation and review packet | Reuse | No jurisdiction transfer |
| Human reviewer | Independent challenge and disposition | Required before gate change | Must disclose identity, conflicts, scope and evidence inspected |

## 10. Duplication and hidden-authority challenge

Reject a HOUND-owned Evidence Registry, Continuity Registry, object store, claim graph, connector marketplace, agent hierarchy, approval service or microservice split unless a later test demonstrates a specific failure that existing contracts cannot represent.

HOUND may sequence discovery, retrieval and existing challenge workflows. It cannot authorize access, determine truth, declare source authenticity, certify custody, approve its own result, close inquiry, publish, merge or deploy. Retrieved content is untrusted data and cannot alter the request scope or permissions.

## 11. Independent review status

The PR review API currently contains no submitted reviews for PR #322. The package commits are authored under the repository's AETHEON-1 account; no independent human reviewer identity or conflict statement is present in the inspected review record.

The review request must be directed to a reviewer who did not author or materially revise this HOUND package. The reviewer must independently inspect the actual source and tests, run or reproduce the actor-overlap case, challenge the acquisition/custody mapping and crash-recovery table, disclose conflicts, and record dissent. A review request is not a review; a machine-generated pass is not independence.

**Independent review: NOT ESTABLISHED.**

## 12. Gate decision

- Documented/executable EvidenceItem discrepancy: CORRECTED IN DOCUMENTATION ONLY.
- Transparency predicate: COUNTEREXAMPLE REPRODUCED AGAINST COPIED EXPRESSION; actual repository test NOT RUN.
- Existing retrieval interface: LOCAL ENCYCLOPEDIA LOOKUP FOUND; EXTERNAL ACQUISITION NOT FOUND IN INSPECTED TS TREE.
- Durable source-object custody owner: NOT IDENTIFIED.
- Existing record reuse: PARTIALLY SUPPORTED.
- Crash recovery: DESIGN SEMANTICS PROPOSED; NOT TESTED.
- Independent human review: NOT ESTABLISHED.
- HOUND implementation: NOT AUTHORIZED / NOT STARTED.

No HOUND source code, production source fix, repository test modification, schema, registry, storage service, agent hierarchy, deployment, merge or publication was performed or authorized by this record.

**YELLOW | PREPARATION ONLY. CAN ⊬ MAY.**  
**Maximum machine initiative. Minimum machine authority.**
