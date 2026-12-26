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
| `EvidenceItem` | ID, source URI/class, title, collection time, freshness, hash, custodian, claim IDs | No native bytes, revision, retrieval route, parser lineage, partial/failure state or exact source span. |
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
