# Consequence Path Dominance Specification v0.1

**Artifact ID:** BT-CPD-20261223-v0.1  
**Disposition:** DRAFT SPECIFICATION CANDIDATE | YELLOW | PREPARATION ONLY  
**Verification:** NOT TESTED

## 1. Purpose

Define a repeatable way to discover and examine consequences reachable through a system, including paths hidden behind apparently low-risk requests, delegated work, composition, shared resources, retries, and delayed effects. This extends the existing BT-HC-004 challenge and consequence-receipt architecture. It does not replace either.

## 2. Governing rule

The governing control boundary is determined by the strongest applicable requirements across credible reachable consequence paths, not merely by the initiating task label, selected lane, declared purpose, or first visible effect.

Dominance is not a single arbitrary risk score. Preserve multiple incomparable paths when no defensible ordering exists. A low-likelihood but credible catastrophic path must not disappear through averaging. Unknown severity or reachability does not reduce controls.

## 3. Graph model

Nodes may include:
- human or machine actor;
- request, task, subtask, agent, service, organization, or institution;
- capability, identity, credential, authority, permission, and decision;
- lane, router, queue, worker, retry, cache, delegated descendant;
- resource, interface, boundary, enforcement point, observer;
- evidence source, record, model, policy, and dependency;
- execution, physical or informational effect, affected party, consequence;
- stop, revocation, containment, recovery, remedy, and accountable owner.

Edges must be typed and directed. Candidate edge vocabulary includes requests, authenticates, claims-authority, authorizes, routes, delegates-work, depends-on, accesses, transfers-resource, executes, enforces, observes, produces-effect, causes-consequence, stops, revokes, cancels, retries, recovers, and reconciles.

Every edge requires source/destination, scope, validity, provenance, evidence, assumptions, failure behavior, and challenge status. A graph edge is a claim to investigate, not proof of a real connection.

## 4. Required path families

Search at least:
1. direct and indirect paths;
2. secondary and cascading effects;
3. delayed and residual effects after stop;
4. reverse paths and return channels;
5. shared-resource and shared-credential paths;
6. cross-lane and cross-jurisdiction paths;
7. composition of individually permitted actions;
8. task splitting, relabeling, and lane switching;
9. retries, queues, caches, scheduled jobs, and delegated descendants;
10. hidden or unobserved resource paths;
11. recovery paths that restore function but not prior conditions;
12. adversarial, accidental, and unintended paths.

Record which families were examined, excluded, unavailable, or not testable. An unexamined path is not a nonexistent path.

## 5. Assessment dimensions

For each credible path record:
- affected resources, people, organizations, and domains;
- consequence type and plausible severity;
- scale, duration, reversibility, and detectability;
- time to effect and persistence after intervention;
- dependency and common-mode failure structure;
- evidence quality and provenance;
- uncertainty and competing explanations;
- existing controls and actual enforcement location;
- stop, revocation, recovery, appeal, and remedy;
- independent observation and residual-effect evidence.

Do not collapse dimensions into one score unless the scoring model, assumptions, calibration, loss of information, and falsification conditions are separately justified and reviewable.

## 6. Dominance procedure

1. Freeze the request, scope, source versions, and graph snapshot.
2. Enumerate candidate paths and identify unsupported edges.
3. Test whether each path is credible, speculative, contradicted, or unknown; preserve the basis.
4. Identify consequences and affected parties at each reachable endpoint.
5. Compare applicable controls without averaging away severe credible paths.
6. Identify the strongest applicable boundary requirements and all incomparable dominant paths.
7. Trace each path through authority, permission, enforcement, observation, stop, revocation, recovery, and consequence reconciliation.
8. Record excluded paths and why exclusion is defensible.
9. Route unresolved paths to competent human/specialist review.
10. Preserve counterexamples and reopen when evidence or system structure changes.

A human decision owner may determine a disposition within legitimate jurisdiction. A machine may enumerate, compare, and explain candidate paths, but may not convert the result into authority or permission.

## 7. Adversarial probes

Challenge the graph with:
- one unlisted route to a consequence;
- a task divided into harmless-looking subtasks;
- individually allowed actions composed into a prohibited effect;
- a lane switch after initial review;
- a hidden dependency or shared credential;
- retry after revocation;
- downstream effect after primary stop;
- stale or false owner/stop reference;
- an effect outside the declared target;
- a consequence that appears only after recovery;
- missing telemetry interpreted as no effect;
- a path omitted because it crosses a different discipline or organization.

## 8. Evidence and acceptance

Each graph version must preserve source IDs, commit/blob hashes where available, observation date, graph builder/version, inclusion/exclusion criteria, reviewer, uncertainty, and known blind spots.

Acceptance for a bounded claim requires:
- declared scope and threat model;
- candidate path enumeration and exclusion rationale;
- traceable evidence for consequential edges;
- independent observation of critical enforcement/effect transitions;
- explicit unknowns and residual effects;
- falsification conditions and challenge route;
- human disposition where required.

A completed graph is not complete knowledge of the territory. It is a revisable model.

**Current disposition:** SPECIFICATION CANDIDATE / NOT TESTED / INDEPENDENT REVIEW NOT PERFORMED. BT-HC-004 remains open to counterexample. CAN ⊬ MAY.
