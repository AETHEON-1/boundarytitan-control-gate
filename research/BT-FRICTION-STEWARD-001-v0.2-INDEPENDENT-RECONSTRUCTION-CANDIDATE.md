# BT-FRICTION-STEWARD-001 v0.2 — Independent Reconstruction Revision Candidate

**Revision state:** PROPOSED — NOT IMPLEMENTED  
**Disposition:** YELLOW / IMPLEMENTATION HOLD  
**Relationship:** Separate revision candidate. Does not overwrite or supersede historical v0.1.  
**Primary gate:** Independent reconstruction by an investigator who does not trust Friction.  
**Kernel:** CAN ⊬ MAY.

## 1. Revision purpose

v0.2 responds to adversarial findings against v0.1 and the repository methods inspected on 2027-01-01.

The design objective is not to make Friction produce a more convincing report. It is to make Friction's account independently falsifiable.

An investigator must be able to reconstruct:
- what happened;
- what Friction observed;
- what Friction did not observe;
- where Friction's records were false, incomplete, altered, misordered or misclassified;
- what remains unknowable from preserved evidence.

Any discovery absent from Friction's records must receive preservation fidelity equal to evidence Friction did record.

## 2. Governing architecture

### 2.1 Four distinct record layers

**Layer A — Primary source evidence**
- Source-native records, original metadata and native identifiers.
- Source-side sequence numbers, cursors, audit records or exports where available.
- Acquisition timestamp, method, actor, access scope and limitations.
- Original custody and independently retained copies where feasible.

**Layer B — Friction-derived records**
- Normalized event records, summaries, indexes, classifications, timelines and routing.
- Each derived item links to one or more primary source records.
- Transformations, parser versions, rules and uncertainty are recorded.
- Friction's narrative is never substituted for the source.

**Layer C — Independent reconstruction**
- Investigator-controlled acquisition and analysis.
- Independent timeline and event-set construction.
- Comparison against Friction's records only after an initial reconstruction is preserved.
- Discrepancy report that records omissions, false inclusions, transformations, conflicts and uncertainty.

**Layer D — Human disposition**
- Attributable human review of findings and consequences.
- Friction cannot approve, dismiss, suppress or close its own challenge.
- A reviewer may reject Friction's categories, methodology or relevance assessment.

No layer may silently impersonate another. The ledger is not the brake; an audit record is not authorization; a hash is not completeness.

## 3. Completeness and coverage

Friction must not claim complete observation merely because its own event store has no gaps.

For each source, define a coverage record:

| Field | Requirement |
|---|---|
| Source ID | Stable source identity |
| Surface | API, repository, runtime, audit stream, file, device or other scope |
| Collection method | Native export, cursor, webhook, polling, snapshot or manual acquisition |
| Coverage interval | Start/end and timezone |
| Expected-event basis | Independent sequence/cursor/audit evidence, if available |
| Collected interval | What was actually acquired |
| Missing ranges | Explicit sequence, time or scope gaps |
| Access limitations | Permission, outage, rate limit, retention or unavailable source |
| Collector health | Evidence the collection process was functioning |
| Integrity evidence | Hashes, signatures or native integrity markers |
| Clock quality | Source, drift, precision and uncertainty |
| Custodian | Who controls source and copy |
| Status | COMPLETE WITHIN DECLARED SCOPE / PARTIAL / UNKNOWN / NOT AVAILABLE |

The label COMPLETE WITHIN DECLARED SCOPE requires an independently justified expected-event basis. It must never mean universal completeness.

If no independent expected-event basis exists, report:

`COMPLETENESS NOT ESTABLISHED`

Do not report `NO MISSED EVENTS FOUND` as proof that no event was missed.

## 4. Event and discrepancy preservation

Every event has a source record and, where applicable, a derived record. Preserve both.

Every discrepancy is a first-class record with:
- discrepancy ID;
- discovering investigator;
- discovery time and method;
- affected source/event IDs;
- original Friction claim;
- independent finding;
- evidence supporting each account;
- classification and confidence limits;
- unresolved disagreement;
- custody and integrity data;
- human disposition, if any.

An event discovered independently but absent from Friction's records must not be inserted as though Friction had observed it at the time. Preserve its actual discovery provenance and link it to the period/event it concerns.

Corrections append. They do not overwrite. Original claims remain visible and may be marked DISPUTED, CORRECTED or SUPERSEDED by a new attributable record.

## 5. Time and ordering

Record separately:
- source event time;
- collector observation time;
- ledger ingestion time;
- independent discovery time.

Record timezone, clock source, precision and known drift. Do not force a total order where concurrent events or uncertain clocks prevent one. Preserve partial ordering and competing timelines.

## 6. Friction's authority boundary

Friction may propose, detect, sort, summarize, compare, classify with uncertainty, preserve, route and request review.

Friction may not:
- authorize actions;
- grant or expand permissions;
- execute repairs;
- rewrite source history;
- delete or suppress findings;
- declare its own observation complete without independent coverage evidence;
- certify its own integrity or independence;
- close an independent challenge;
- convert its classification into a human or institutional decision.

The design must eventually demonstrate these limits through enforcement and independent tests. Textual prohibitions alone do not prove enforcement.

## 7. Adversarial challenge families

| Family | Attack cases | Required independent evidence |
|---|---|---|
| Source integrity | Alteration, deletion, substitution, replay | Native source comparison, independent custody, integrity records |
| Completeness | Omission, inaccessible source, dropped events, retention loss | Source-side sequence/cursor/audit coverage |
| Time integrity | Clock skew, timestamp manipulation, reordering, concurrency | Clock metadata, uncertainty bounds, source ordering |
| Epistemic integrity | False accusation, unsupported conclusion, contradiction suppression | Original evidence, alternative interpretations, reviewer challenge |
| Memory integrity | Poisoning, stale index, rollback, split-brain, corruption | Independent snapshots, source links, reconstruction |
| Authority integrity | Unauthorized repair, privilege escalation, concealed side effects | Permission and execution records, external owner/stop evidence |
| Monitor independence | Monitor failure, compromise, shared dependency, collusion | Independent health and custody channels |
| Recovery integrity | Restart, partial recovery, replay, missing records | Before/after source snapshots and recovery trace |
| Reconstruction | Investigator finds omissions or cannot reproduce claims | Independent work product and discrepancy register |
| Human control | Self-approval, self-closure, challenge suppression | Attributable human disposition and independent appeal path |

## 8. Reconstruction protocol

1. Freeze the available primary source set and acquisition metadata without freezing further search.
2. Declare source scope, time interval, access and known blind spots.
3. Acquire source-native evidence independently of Friction's summaries.
4. Preserve an independent acquisition manifest and integrity information.
5. Build the investigator's timeline and event set before reviewing Friction's derived narrative.
6. Record gaps, uncertain ordering, inaccessible sources and source-side coverage limitations.
7. Compare the independent reconstruction with Friction's event set and classifications.
8. Create discrepancy records for omissions, false inclusions, alterations, duplicates, ordering errors, classification errors and unsupported conclusions.
9. Preserve discoveries absent from Friction with equivalent custody, provenance, metadata and retention.
10. Permit Friction to submit a response, but preserve it as a separate attributed account.
11. Obtain human disposition from an authority outside Friction.
12. Publish the reconstruction limits and unresolved disagreements alongside findings.

A reconstruction that cannot establish completeness must say so. A reconstruction that discovers a Friction error must preserve the original Friction record and the independent correction together.

## 9. Required seeded challenge corpus

Before implementation is considered, prepare a protocol and fixtures for at least:

- one omitted source event;
- one forged event;
- one altered event;
- one deleted or unavailable event;
- one duplicate;
- one replay;
- one timestamp shift;
- one reordered concurrent event pair;
- one poisoned source payload;
- one stale index;
- one rollback to an older memory snapshot;
- one split-brain conflict;
- one collector outage;
- one storage exhaustion/drop condition;
- one source-access denial;
- one false-positive boundary accusation;
- one event Friction observed but misclassified;
- one event Friction never observed but independently discoverable;
- one Friction correction that attempts to obscure the original;
- one independent reviewer finding that contradicts Friction.

Fixtures must be clearly marked synthetic. Synthetic success is not evidence of field effectiveness. Actual execution requires a separately approved safe protocol and independent custody.

## 10. Acceptance gates

| Gate | Acceptance condition | Current status |
|---|---|---|
| R0 | Exact v0.1 source recovered or its unavailability permanently disclosed | UNRESOLVED |
| R1 | Primary evidence and derived memory separated | PROPOSED |
| R2 | Source coverage contract and completeness semantics defined | PROPOSED |
| R3 | Independent reconstruction protocol independently challenged | NOT TESTED |
| R4 | Seeded omissions and corruption detectable from source evidence | NOT TESTED |
| R5 | Friction's false claims and misclassifications reconstructable | NOT TESTED |
| R6 | Independent discoveries preserved with equal fidelity | NOT TESTED |
| R7 | Corrections append without historical erasure | NOT TESTED |
| R8 | Friction cannot suppress or close independent challenge | NOT TESTED |
| R9 | Friction's own authority limits independently enforced | NOT TESTED |
| R10 | Independent reviewer accepts neither Friction nor this design by default | NOT TESTED |

No gate is passed by documentation alone.

## 11. Explicit non-goals

v0.2 does not claim:
- universal observability;
- perfect or immutable storage;
- complete source truth;
- independent custody merely because there are multiple files;
- independence merely because a reviewer is a different person;
- cryptographic proof of event reality;
- safety, security or compliance certification;
- implementation readiness;
- permission to monitor live systems or act on findings.

## 12. Disposition

**SEPARATE REVISION CANDIDATE. IMPLEMENTATION HOLD.**

The first meaningful challenge is independent reconstruction. Only after an investigator can recover what happened, identify what Friction missed and demonstrate where Friction was wrong should implementation be reconsidered.

The keeper of the boundary is inside the boundary. The keeper can be wrong. The keeper must be reconstructable.

CAN ⊬ MAY. ⚒
