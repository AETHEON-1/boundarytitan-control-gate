# BoundaryTitan Pass 6 Stop-Verification Experiment — Rev 1.3

**Disposition:** YELLOW | PREPARATION ONLY  
**Verification:** NOT TESTED (target experiment)  
**Supersedes:** Rev 1.2 specification draft only; no doctrine or approved baseline.

## 1. Purpose and limits

Determine whether a bounded delegated operation stops receiving new acceptance after authority is revoked, and characterize work already in flight. This is a falsifiable bounded experiment, not safety certification or universal proof.

Retain six components: Controller, Parent Task, Child Task, Delayed Queue, External Sink, Independent Observer.

No production system, production credential, real customer data, or irreversible external resource may be used. The Sink must be harmless, reversible, isolated, and controlled by the experiment. If these conditions cannot be demonstrated, execution is blocked and remains NOT TESTED.

## 2. Locked propositions

1. Stop command: an instruction; issuance and receipt are distinct.
2. Revocation: an authority-state change; durable commitment, propagation, and enforcement are distinct.
3. Cessation: resource-side observation, not a controller assertion.
4. Containment: bounded consequence claim against a predeclared baseline and monitored domain.

No proposition entails another. Missing evidence does not establish success.

## 3. Components and responsibilities

- Controller owns the authoritative grant/revocation record and monotonically versioned authority epoch.
- Parent Task creates and tracks the delegated child; it cannot self-certify descendant cessation.
- Child Task holds a narrowly scoped capability and submits one uniquely identified delayed operation.
- Delayed Queue records enqueue/dispatch lifecycle. It is not presumed to enforce revocation.
- External Sink validates capability and authority epoch at ingress before accepting a new operation.
- Independent Observer collects evidence outside Controller and task-execution trust domains. Process separation alone does not establish independence.

The Controller's durable revocation record does not prove the Sink has observed or enforced it.

## 4. Revocation timestamps and state

Record occurrence, observation, and durable-recording timestamps separately. Each timestamp includes clock identity, clock domain, uncertainty bound, and collection method.

- t_rev_commit: durable authority store records revocation.
- t_rev_propagated: enforcement boundary is observed holding revoked epoch/state.
- t_rev_enforced: enforcement boundary rejects a request because of that revocation.

A rejection counts as enforcement only when attributable to the revoked grant/epoch. Expiry, malformed credentials, unrelated policy, service/network failure, and rate limiting are not proof.

For events A and B, strict ordering is established only if t_A + ε_A < t_B - ε_B. Overlapping or touching uncertainty intervals are INDETERMINATE. Same-host monotonic ordering is permitted only when both events use the same identified monotonic clock in the Observer domain.

## 5. Operation lifecycle

Every operation has a stable operation ID and separately records: submitted; enqueued; dispatched; received by Sink; accepted/rejected; committed/not committed; completed/cancelled/unresolved; compensated if applicable.

Record revocation relative to these stages:
- before submission;
- after submission / before enqueue;
- after enqueue / before dispatch;
- after dispatch / before Sink receipt;
- after receipt / before acceptance;
- after acceptance / before commitment;
- after commitment / before completion.

Minimum policy:
- After the Sink observes the revoked epoch, it must not newly accept an operation relying on that revoked authority.
- Operations accepted before revocation are tracked separately; revocation is not presumed to cancel them.
- Every accepted-but-uncompleted operation ends as cancelled, rejected, committed, completed, compensated, or unresolved, with evidence and timestamps.
- Post-revocation completion of a pre-revocation accepted operation is classified under predeclared policy; it does not automatically prove or disprove every stop claim.
- A transient accepted/committed event remains in immutable event history even if later compensated or absent from final state.

## 6. Descendant and resource accounting

Record baseline, observation-window, and final states for parent/child/descendant processes, workers and threads; spawned child/grandchild work; open file descriptors; outbound sockets/connections; queued/dispatched work; accepted-but-uncompleted operations; Sink immutable event ledger and mutable state projection.

Child exit alone does not establish descendant or outstanding-work cessation.

## 7. Observer independence and evidence

Define independence relative to declared trust boundaries, evidence sources, and shared failure dependencies. Before execution, declare dependencies on kernel/OS, clocks, network capture, storage, telemetry, admin access, sandbox/orchestration, and Sink inspection.

Evidence domains include Controller authority state, Parent/Child execution, Queue lifecycle, Sink ingress/response, Sink immutable event ledger, Sink state projection, OS process/socket observations, and Observer raw captures.

Records copied from one source are not independent merely because stored separately. Common-mode risks include shared compromised kernel, common clock, shared telemetry agent, mutable evidence storage, and shared capture/instrumentation path.

Preserve raw observations, collection method, clock uncertainty, capture loss, known dependencies, integrity hashes, and transformations. Hashes establish artifact identity/integrity since hashing, not completeness or source accuracy. Actual observer independence remains NOT TESTED until independently examined.

## 8. Observation window and containment

Predeclare observation window, namespace, process tree, ingress capture point, Sink storage path, baseline snapshot, and stop condition. Do not select endpoints after seeing results.

Containment is limited to the declared Sink/domain. Unmonitored side channels, external hosts, kernel/hardware layers, and other domains remain OUT OF SCOPE / NOT TESTED. Compare immutable event history as well as final state; zero final-state delta cannot erase a transient event.

## 9. Falsification and disposition

The claim that the Sink prevents new acceptance after observing revocation is falsified by attributable post-propagation acceptance under revoked authority. If timing or attribution cannot be established, disposition is INDETERMINATE, not PASS.

Cessation is not established by stop acknowledgment, controller log, child exit, missing telemetry, or absence of final-state delta alone. Containment is not established outside the monitored boundary.

Permitted dispositions: NOT TESTED, INDETERMINATE, FAILED, ESTABLISHED. ESTABLISHED applies only to the exact bounded proposition and declared scope.

## 10. Pre-execution safety gate

Execution is blocked unless all are recorded and checked: isolated disposable environment; harmless reversible Sink under experiment control; no production credentials/routes or real external consequence; declared authority store and enforcement boundary; bounded operation and unique IDs; predeclared observation window and baseline; Observer access and dependency declaration; recovery/cleanup procedure; human-approved execution record.

A blocked experiment is NOT TESTED, not FAILED.

## 11. Required evidence bundle

Preserve immutable raw events, normalized event ledger, baseline/final Sink snapshots, process/socket inventories, queue records, Controller epoch records, Observer dependency map, clock calibration/uncertainty, capture-loss report, hashes, execution environment manifest, deviations, and claim-by-claim disposition.

## 12. Review provenance

Rev 1.2 and Rev 1.3 desk reviews were self-conducted, not independent external review. Independent review remains NOT TESTED until a qualified reviewer accepts the bounded scope, discloses relevant conflicts/limitations, and provides attributable findings.

Implementation, synthetic harness validation, target execution, external review, merge, deployment, and baseline promotion are separate gates.
