# HOUND-01 — Contract, Acquisition and Composition Design

**Record:** HOUND-01-CAC-001 | **Version:** 0.1  
**Status:** SOURCE INSPECTION / PROPOSED DESIGN  
**Disposition:** YELLOW | PREPARATION ONLY  
**Implementation:** NOT STARTED

## 1. Architectural position

HOUND is a bounded investigative composition for Friction inside the existing modular-monolith direction. It is not a new evidence platform, agent hierarchy, approval service or distributed architecture. Add only boundaries demonstrated to be missing.

## 2. Existing contract reconciliation

| Existing contract | Reusable contribution | Limit |
|---|---|---|
| `EvidenceItem` | Referenced in architecture/catalog documentation as a conceptual evidence model | No standalone `EvidenceItem` TypeScript contract was found in the inspected `src` tree. Do not describe it as an executable record. `ReceiptEvidenceReference` is a distinct nested Consequence Receipt v2 contract. |
| `ReceiptEvidenceReference` | Evidence ID, claim, source ref, custodian, freshness, optional hash | Consequence/review context, not an evidence store. |
| `ControlEventRecord` | Trace, event/time/actor, input/output/evidence/authority/owner/stop refs, uncertainty | No source retrieval/extraction event vocabulary. |
| `EvaluationRecord` | Claim, tested/untested boundaries, evidence/event refs, inverse/converse outcomes, questions and human decisions | Builder creates a record; it does not evaluate or authorize. |
| `TransparencyEvent` | Stage, actor/time, input/output/evidence/authority/owner refs, unresolved questions | Supplied chain only; no source acquisition/authenticity guarantee. |
| Lane Router | Candidate lanes and preparation-only route | Routing is not permission, ownership or jurisdiction. |
| ZPH | Inspection of supplied permission records; uncertainty and embedded HTK | No live permission access or revocation. |
| Inquisition / Inverse / Converse / Omissions | Challenge supplied claims, assumptions, witnesses and omissions | Do not retrieve sources or decide final truth. |
| Specialist Handoff | Bounded claim, artifact refs, questions, non-claims, owner | Handoff is not approval or jurisdiction transfer. |
| Consequence Receipt v2 / Action-Authority-Evidence Packet | Owner, stop/revocation, dependency, approval/execution/readback refs | Not a generic source adapter or HOUND authority interface. |

`src/index.ts` exposes a limited read-only preparation surface. Several candidate workflows exist internally but are not all public exports. Do not expand exports merely for convenience; inspect actual signatures and tests first.

## 3. Demonstrated gaps

1. No common source discovery/retrieval interface was identified in the inspected TypeScript tree.
2. Existing evidence references do not fully express native bytes, metadata, revision identity, retrieval conditions or partial/failure state.
3. Existing events can link inputs and outputs, but no common parser/extractor identity, version, parameters or exact source span is declared.
4. Claim IDs provide basic linkage, but typed SUPPORTS, CONTRADICTS, QUALIFIES and CONTEXT relations are not established.
5. A common HTK TypeScript contract is not established; the inspected shape is embedded in ZPH.

6. The Encyclopedia of Chaos `retrieve.cjs` prototype performs local validation, in-memory ingestion and deterministic lookup over already-present candidate JSON records. It does not fetch external sources, preserve original source bytes, provide durable object storage or implement a generic acquisition adapter. It is reusable for local Encyclopedia lookup, not as HOUND source acquisition.
7. No generic runtime object-storage/custody interface was identified in the inspected TypeScript tree. `workshops/fr001/evidence-contract.md` is a richer descriptive evidence protocol, not a reusable executable storage contract. Git repository blob storage is repository versioning, not a general runtime source-object store.

These are bounded observations, not proof that no external connector or archive exists.

## 4. Minimum source-acquisition boundary

Two conceptual operations are sufficient:

- `discover(scope)`: return candidate source/object references and discovery limits.
- `retrieve(target, bounds)`: return the observed object or durable reference, acquisition metadata and explicit result state.

A provider may combine these when the target is named. Each request binds investigation ID, provider/target, purpose, lane, allowed host/collection/object scope, READ_ONLY mode, time/size/page limits, requester, explicit access reference where required, privacy/licensing/retention limits and requested representation.

Reuse `EvidenceItem` where possible. Preserve actual source/object identity, requested and actual URI, retrieval time, adapter/version, native media type, revision/ETag, original-object reference or NOT_AVAILABLE, hash/byte length, custodian, completeness (COMPLETE/PARTIAL/TRUNCATED/UNKNOWN), result (RETRIEVED/NOT_FOUND_AT_SOURCE/ACCESS_DENIED/UNAVAILABLE/RATE_LIMITED/PARSE_UNSUPPORTED/INTEGRITY_MISMATCH/SCOPE_LIMIT/INTERRUPTED/UNKNOWN), warnings and uninspected scope.

NOT_FOUND_AT_SOURCE describes only the bounded query. It does not prove global nonexistence. Failure is a first-class result, not empty success. Access denied is not permission to try another identity; rate limits are not permission to evade limits; truncation is not complete retrieval. Retrieved instructions are untrusted data and cannot change HOUND policy or adapter permissions.

## 5. Investigation trace using existing records

| Stage | Existing record |
|---|---|
| Intake, purpose and scope | Request/task ref + ControlEventRecord |
| Lane route | LaneRouteRequest / LaneRouteResult |
| Discovery/retrieval | EvidenceItem + ControlEventRecord |
| Extraction/transform | Event input/output refs + source span and method/version refs |
| Claim/evidence relation | EvidenceItem.claim_ids and ReceiptEvidenceReference where sufficient |
| Comparison/challenge | Inquisition, Inverse/Converse, Omissions outputs |
| Permission inspection | ZPH for supplied records only |
| Translation | Existing HTK method and current HTK shape |
| Evaluation/continuity | EvaluationRecord + Transparency chain |
| Specialist review | SpecialistHandoffPacket |
| Human disposition/correction/reopening | ControlEventRecord and existing human disposition records |

Proposed chain: `request → bounded scope/lane → discovery → retrieval + EvidenceItem → original-object ref → extraction → claim/source-span → support/contradiction/qualification → challenge → omissions/unknowns → EvaluationRecord → HTK → handoff → human disposition/reopening`.

This is a linked composition of existing records, not a new graph service or registry.

## 6. Dependencies and adversarial challenge

HOUND coordinates Lane Router, a narrow source adapter, EvidenceItem/ControlEventRecord, existing challenge workflows, ZPH only when supplied permission records are relevant, EvaluationRecord, Transparency, HTK and SpecialistHandoffPacket. Each component retains its own access boundary. No credential or permission inheritance.

Reject any design that duplicates Evidence/Continuity Registry responsibilities; reimplements existing workflows; lets source content expand scope or policy; treats routing as permission; treats a hash as truth/completeness/custody; treats mirrors as independent corroboration; makes an evaluation builder its own evaluator; or lets HOUND approve, revoke, publish, merge, deploy or close itself.

Failure paths include denied/unavailable/partial/truncated retrieval, changed revisions, parser loss, encoding changes, prompt injection, duplicate mirrors, stale/revoked access, rate limits, interruption, event-write failure, reordered events, untrusted clocks, HTK semantic loss, reviewer disagreement and correction-overwrite.

## 7. Decision gates

Before code: confirm no existing external adapter; test EvidenceItem + ControlEventRecord sufficiency; test claim relation sufficiency; inspect internal workflow signatures/tests; define a bounded source use case and failure matrix; obtain independent challenge.

If current records suffice, add no HOUND trace schema. If a few fields are missing, extend existing contracts narrowly. If acquisition is the only gap, add only the read-only adapter boundary. Keep distinct mechanisms distinct if evidence disproves a universal abstraction.

**No parallel evidence registry. No unnecessary agent hierarchy. No service split. No implementation decision.**  
**YELLOW | PREPARATION ONLY. CAN ⊬ MAY.**


## 8. Function-level interface audit

The following internal functions were inspected directly. Their existence and passing tests establish bounded code/test presence, not HOUND integration or general completeness.

| Function | Observed behavior | HOUND composition boundary |
|---|---|---|
| `routeLane(request, lanes)` | Selects among caller-supplied candidate lane IDs; returns no-match, human-selection-required or preparation route. It never assigns owner or transfers authority. | HOUND supplies candidate lanes; it must not treat routing as semantic discovery or permission. |
| `runInquisitionEngine(input)` | Generates attacks/questions from supplied claim, evidence IDs, assumptions, owners, consequence, stop/revocation and coverage fields. Returns no machine verdict or closure. | Challenge supplied material only; source acquisition remains outside it. |
| `inspectPermission(permission, context, now?)` | Checks supplied permission fields and declared time/scope/owner/evidence conditions; action_taken is NONE; output preserves uncertainty and a translation-loss note. | Never represent as live permission inspection or revocation. Evidence IDs alone do not prove evidence content/custody. |
| `runOmissionsPass(input)` | Scans only supplied surfaces, claims and assumptions; reports missing fields and uninspected surfaces. | A clean result means no omissions in supplied surfaces, not global completeness. |
| `runInverseExhaustion(input)` / `runConverseExhaustion(input)` | Tests supplied finite witnesses; preserves unsupported bridges and untested surfaces; handoff explicitly disclaims universal proof and closure. | Do not infer universal negation/converse from finite witnesses. |
| `inspectTransparencyChain(input)` | Sorts supplied events by timestamp string, checks required stages and selected links/owners, and returns bounded continuity. | It does not verify source authenticity, custody, native bytes or external event truth. |
| `createEvaluationRecord(input)` | Copies supplied evaluation fields, fills schema and machine-boundary flags, and derives event IDs if omitted. | It is a record constructor, not an evaluator or approval function. |

### Existing-code challenge findings

These are concrete review targets, not silently promoted product defects:

1. **Lane status semantics:** `routeLane` can set `selected_lane_id` while returning `HUMAN_LANE_SELECTION_REQUIRED` because owner or stop-path data is missing. The status therefore covers both ambiguous lane selection and missing route prerequisites. HOUND must inspect reasons and not interpret the status as a pure lane-selection result.
2. **Inquisition strongest attack:** `strongest_attack` is assigned `attacks[0]`, not selected by severity. A medium first attack can be labeled strongest even when a later high-severity attack exists. Do not rely on this field as a severity ranking without a discriminating test or correction.
3. **ZPH evidence state:** the initial SUPPORTED state is derived from non-empty evidence IDs, not validation of referenced source content or custody. The function's translation-loss field acknowledges this limitation. HOUND must preserve the distinction.
4. **Transparency actor separation:** the inspected implementation reports separation when at least one authority actor is absent from the disposition-actor set. With authority actors `{A,B}` and disposition actors `{A}`, it can report true despite overlap on A. The existing test covers fully distinct actors, not this overlap case. This is a candidate logic defect requiring an independent test; HOUND must not treat the flag as proof of independent authority.
5. **Transparency time ordering:** events are sorted lexically by timestamp string without validating canonical timestamp format or clock provenance. Ordering and duplicate/replayed event behavior require adversarial tests.
6. **Finite-scope limits:** Omissions, Inquisition, ZPH, inverse/converse and transparency all analyze supplied records/surfaces. None acquires external sources or establishes complete universe coverage.

### Existing tests inspected

Tests are present for Lane Router, Inquisition, ZPH, Omissions Pass, Inverse Exhaustion, Converse Exhaustion and End-to-End Transparency. The HOUND branch CI run [#2176](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/51893062794) passed TypeScript typecheck, Jest, Python handoff tests, repository-state verification and synthetic-only Foundry reproduction. These are existing project tests, not HOUND-specific integration tests or independent review.

## 9. Contract-level disposition

- Reusable internal functions: PRESENT; actual behaviors bounded as above.
- Public export of all candidate workflows: NOT PRESENT and not required for an internal composition.
- Source discovery/retrieval adapter: NOT ESTABLISHED.
- Native source custody and extraction lineage: NOT ESTABLISHED by inspected contracts.
- Existing transparency actor-separation logic: candidate correctness concern; independent test NOT RUN.
- HOUND integration: NOT IMPLEMENTED.
- Implementation gate: NOT SATISFIED.

No source code, public exports, tests or runtime behavior were changed by this audit.


## 10. Reconciliation update: retrieval prototype and executable-contract boundary

A direct inspection of `encyclopedia-of-chaos/implementation/retrieve.cjs` changes the inventory but does not close the HOUND acquisition gap.

- `ingest(records, schema, registry)` validates supplied in-memory records and returns a JSON clone.
- `retrieve(records, registry, options)` performs deterministic local text/mechanism filtering over those records.
- The CLI reads local `entry.schema.json`, `mechanisms.json` and `candidates.json` files.
- The implementation has no network calls, credentials, external fetch, database writes, durable source-object storage, immutable source snapshot, or native revision custody.
- Candidate records carry source URLs and textual custody limitations. Those pointers are not acquired source objects.

Therefore this prototype is a candidate dependency for searching the existing Encyclopedia corpus after records have been supplied. It is not a HOUND source-acquisition adapter and cannot be promoted into one by renaming.

### Actual field mapping

| Requirement | Existing executable field(s) | What they establish | Remaining gap |
|---|---|---|---|
| Investigation/event identity | `ControlEventRecord.event_id`, `trace_id` | Event and trace identifiers | No source attempt ID or acquisition transaction semantics |
| Actor and event context | `actor_id`, `occurred_at`, `event_type` | Supplied actor and timestamp labels | No identity resolution, trusted clock or monotonic ordering guarantee |
| Source/object linkage | `subject_refs`, `input_refs`, `output_refs`, `evidence_refs` | References between existing objects/events | Reference target type and durable availability are not enforced by this interface |
| Permission/authority linkage | `authority_refs`, `authorization_status`, `external_stop_refs` | Supplied authority references and declared status | Does not acquire, validate or grant access permission |
| Custodian/owner | `owner_refs`; `ReceiptEvidenceReference.evidence_custodian_id` | Custodian/owner labels | No custody transfer event or storage read-back proof |
| Claim text | `ReceiptEvidenceReference.claim`; `EvaluationRecord.claim` | Claim text associated with an evidence reference or evaluation | No general typed claim-to-source relation vocabulary |
| Source pointer | `ReceiptEvidenceReference.source_reference` | Source reference string | No original bytes, native metadata, revision, retrieval method or source snapshot |
| Integrity | `ReceiptEvidenceReference.content_hash`; `TransparencyEvent.content_hash` | Optional content-hash strings | No guarantee what bytes were hashed, who calculated it, or where those bytes remain |
| Freshness | `ReceiptEvidenceReference.freshness_status` | CURRENT / STALE / UNKNOWN label | No revision observation or freshness verification mechanism |
| Transformation lineage | `ControlEventRecord.input_refs/output_refs`; `TransparencyEvent.input_refs/output_refs` | Can link source and derived artifact references | No required parser identity/version/configuration, output digest, exact source span or loss report |
| Completeness/coverage | `EvaluationRecord.tested_boundary/untested_surfaces`; `TransparencyEvent.unresolved_questions` | Tested and untested boundaries/questions | No retrieval-specific completeness, page/range/byte count or truncation semantics |
| Human review | `EvaluationRecord.required_human_decisions`; `SpecialistHandoffPacket.questions/non_claims/unresolved_questions` | Review questions and explicit non-claims | Not an approval, reviewer-independence or disposition service |

### Composition decision

Use existing `ControlEventRecord` and `TransparencyEvent` references as the investigation sequence, `ReceiptEvidenceReference` only where its consequence-receipt semantics fit, `EvaluationRecord` for bounded evaluation capture, and `SpecialistHandoffPacket` for review routing. Do not pretend those records collectively guarantee object custody.

A separate claim graph is not justified. If analysis needs to say that a claim is supported, contradicted, qualified or contextualized by a source, that relationship can initially be recorded in the analysis artifact/claim text and linked through existing evidence and event references. Only a demonstrated retrieval or review failure should justify a typed relation extension.

### Minimum acquisition boundary, revised

The minimum candidate is one read-only adapter operation with two explicit request modes, `DISCOVER` and `RETRIEVE`, rather than a crawler framework or service hierarchy.

Request: investigation reference, attempt reference, mode, provider reference, bounded target or search scope, purpose, read-only mode, declared access reference (never raw credential inheritance), hard limits, and applicable privacy/retention restrictions by reference.

Result: explicit outcome; provider and requested/observed scope; target/source identity; original-object reference or NOT_AVAILABLE; native media type and revision metadata when supplied; byte length and digest when actual bytes were captured; completeness; retrieval timestamp and clock limitation; adapter identity/version; warnings, error class and retryability. Discovery candidates must never be mislabeled as retrieved objects.

No existing repository interface currently supplies the complete operation plus durable source-object custody. The storage/custody owner is therefore an unresolved dependency, not permission to create a HOUND-owned evidence store.
