# Universal Architecture and Interface Contract v0.1

**Status:** PROPOSED SPECIFICATION / OPEN FOR CHALLENGE  
**Gate:** YELLOW | PREPARATION ONLY  
**Implementation:** NOT ESTABLISHED  
**Testing:** NOT TESTED  
**Independent review:** NOT PERFORMED  
**Kernel:** CAN ⊬ MAY

## 1. Purpose

Define a reusable architecture contract for BoundaryTitan, Friction, the proposed Chaos Directory / Universal Index, and bounded domain adapters. This document consolidates and cross-references existing work. It does not create a new constitutional layer, replace existing contracts, or claim that the architecture is implemented.

The architecture is a federation of bounded environments sharing evidence conventions and interfaces. It is not one central agent, one global identity system, or one authority plane.

## 2. Governing invariants

- The machine cannot be the final judge of the machine.
- Capability does not entail permission.
- Signal, output, confidence, identity, signature, routing, persistence, consensus, or a benchmark result does not confer authority.
- Delegation transfers work, not jurisdiction.
- No owner, no brake. No ledger, no trust.
- Redundancy is not independence. Recovery is not consequence closure.
- A stop signal, stop acknowledgement, physical interruption, and consequence containment are distinct claims.
- Evidence constrains factual claims; legitimate authority governs permission and consequence.
- The coordinator is not the protected resource's enforcement boundary.
- Human authorization cannot make an unsupported factual claim true; evidence cannot create permission.

## 3. Federated architecture

### 3.1 Human and institutional environment

People, affected parties, domain specialists, legitimate decision owners, consequence owners, reviewers, refusal and appeal rights. The system may help identify and explain these roles. It must not invent, appoint, or impersonate them.

### 3.2 Discovery environment

The proposed Chaos Directory / Universal Index discovers and connects people, expertise, organizations, knowledge, products, services, jobs, funding, problems, solutions, resources, and cross-disciplinary relationships.

It is a provenance-backed directory, not an owner, gatekeeper, certification authority, global identity authority, or mandatory intermediary. Discovery must preserve source attribution, freshness, uncertainty, correction, privacy, and direct-contact options. The public interface should remain simple; the research workbench may be complex.

The Chaos Directory is distinct from the repository's Encyclopedia of Chaos. The latter remains a separate repository area and is not renamed or absorbed by this proposal.

### 3.3 Investigation environment

Friction is the investigative interface and method: source-pinned, forensic, continuity-first, explicit about uncertainty, and able to search, question, challenge, map, compare, translate, synthesize, explain, and prepare bounded handoffs.

Friction is not a claim that the underlying model runtime has been replaced. Its output is not authority, verification, permission, or closure.

### 3.4 Evidence environment

Evidence Registry, provenance, source-to-claim relationships, contradiction and omission records, uncertainty, freshness, dissent, reviewer independence, correction history, and custody boundaries.

Distinguish source assertion, retrieval, observation, inference, hypothesis, validation, and unknown. A hash can establish integrity of hashed bytes, not completeness or truth of the evidence set.

### 3.5 Control environment

Use the existing BoundaryTitan control sequence:

Continuity → Machine Start Here → Decision Brake → Routing Board → Routing-to-Owner Matrix → Response Protocol.

Sigma-1 may optimize preparation order and evidence work. Sigma-2 retains consequence authority. Routing is not ownership. A queue is not permission.

### 3.6 Bounded operational environment

Where a system performs consequential operations, separate:
- coordinator / workflow engine;
- policy administration and policy decision functions;
- independently governed enforcement at the protected resource;
- protected resource and commit boundary;
- revocation and interruption paths;
- independent monitoring and evidence custody;
- recovery and consequence accounting.

**Resource-side enforcement is foundational.** Every consequential operation must encounter current enforcement at the protected resource. Coordinator approval, plugin requests, queued jobs, credentials, delegated capability, or prior decisions cannot substitute for current resource-side enforcement.

This is a requirement, not evidence that any current implementation satisfies it.

### 3.7 Opportunity environment

The proposed Opportunity Exchange connects problems, expertise, resources, funding, and people. Discovery must not become compulsory intermediation. Revenue must not silently control ranking, eligibility, visibility, or access. Direct contact and alternative routes must remain possible.

## 4. Interface contracts

Every cross-environment exchange should declare, as applicable:

1. **Identity and lane:** lane-local identifier, record type, source, and originating environment. Do not create a universal identity join by default.
2. **Claim and evidence:** exact claim, source references, provenance, observed/inferred distinction, counterevidence, and uncertainty.
3. **Scope and time:** resource, action, purpose, validity interval, freshness, and expiry.
4. **Authority separation:** capability, identity, authorization, decision owner, consequence owner, and reviewer are distinct fields and roles.
5. **Privacy:** data minimization, domain-local access, permitted linkage, retention, correction, and deletion rules.
6. **Dependencies:** typed references and explicit invalidation/reassessment behavior.
7. **State:** proposed, specified, reviewed, implemented, tested, independently verified, disputed, superseded. No automatic promotion.
8. **Failure:** missing, stale, conflicting, unavailable, or invalid evidence remains visible and cannot default to permissive interpretation.
9. **Stop and recovery:** named external authority, resource-side enforcement, revocation semantics, interruption evidence, residual work, recovery, and consequence owner.
10. **Receipt:** immutable event/provenance record. Receipt is not permission or proof of consequence closure.

## 5. Provisional universal action vocabulary

The vocabulary remains OPEN and PROPOSED. It is not a frozen ontology or an authority grant.

| Candidate | Intended meaning | Open overlap / question |
|---|---|---|
| OBSERVE | Record a bounded observation | May be a subtype of DISCOVER |
| DISCOVER | Find potentially relevant material or relationships | Distinguish from OBSERVE |
| QUESTION | Formulate a query or challenge | May be part of INVESTIGATE |
| INVESTIGATE | Gather and examine evidence | Composite or primitive? |
| CHALLENGE | Attempt falsification or expose unsupported premises | Preserve existing challenge workflows |
| CONNECT | Link records or people with provenance | Must not imply identity equivalence |
| ROUTE | Suggest a lane or responsible role | Must not assign ownership or authority |
| TRACE | Follow provenance, dependency, or execution paths | May overlap CONNECT |
| MODEL | Construct an explicit representation | May overlap SYNTHESIZE |
| COMPARE | Identify differences under declared criteria | Criteria and scope must be explicit |
| TRANSLATE | Render specialist evidence into another register | Preserve meaning and uncertainty |
| SYNTHESIZE | Combine bounded findings with lineage | Must preserve contradictions |
| EXPLAIN | Present evidence and limits in accessible form | Not persuasion or consent |
| TEST | Apply a declared test method | Not equivalent to verification |
| VERIFY | Check a bounded claim against independent criteria/evidence | Independence must be assessed |
| RECONCILE | Compare records and expose differences | Never silently overwrite |
| PRESERVE | Retain evidence and provenance | Preservation is not custody independence |
| CORRECT | Propose or apply a traceable correction under authority | Must preserve prior state |
| PROPOSE | Prepare an option or next step | Does not authorize execution |
| LEARN | Update a model or method from evidence | Must not rewrite constraints or authority |
| MONITOR | Observe changes over time | Detection is not intervention |
| ABSTAIN | Decline an unsupported or unauthorized conclusion/action | Must remain available under pressure |

Potential overlaps are intentionally unresolved: QUESTION / INVESTIGATE; OBSERVE / DISCOVER; TEST / VERIFY; MODEL / SYNTHESIZE; TRACE / CONNECT; MONITOR / LEARN. Determine whether terms are primitives, composites, workflow stages, or domain-specific operations before freezing any taxonomy.

Human/institutional acts such as consent, refusal, appeal, decision, authorization, accountability, and acceptance of consequences are not machine-owned action verbs. A machine may support these processes; it may not appropriate them.

EXECUTE and ENFORCE may appear as narrowly bounded technical operations only when separately authorized and independently controlled. DECIDE, AUTHORIZE, OWN, OVERRIDE, SELF-CERTIFY, and SELF-DEPLOY are not universal machine authorities.

## 6. Required architectural tests and review questions

- Can each lane function without a global identity join?
- Can discovery occur without compulsory intermediation or pay-to-rank?
- Can a source correct or withdraw its record without silently erasing history?
- Can affected people inspect, challenge, appeal, and refuse?
- Can a coordinator be bypassed without bypassing resource-side enforcement?
- Can a stale index expose metadata after source-side access changes?
- Can a queued, retried, delegated, or descendant action reach commit after revocation?
- Can independent reviewers detect omission, correlated telemetry, or evaluator capture?
- Can the system abstain without hiding the unresolved issue?
- Can a human still say no at the last effective point?

## 7. Reuse and source relationships

This specification extends rather than replaces:
- `01-PROJECT-CONSTITUTION.md`
- `02-CANONICAL-SOURCE-HIERARCHY.md`
- `03-DOCTRINE-INVARIANT-REGISTER.md`
- `05-SYSTEM-ARCHITECTURE.md`
- `06-DOMAIN-MODEL.md`
- `07-AUTHORITY-ROLE-MODEL.md`
- `11-DATA-MODEL.md`
- `13-PERMISSION-MODEL.md`
- `14-USER-WORKFLOWS-AND-UI.md`
- `BUILD-CATALOG.md`
- `CAN-MAY-DOMAIN-REGISTRY-v0.1.md`
- `CAN-MAY-CROSS-DOMAIN-BUILD-MAP-v0.1.md`
- `research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md`

Existing records remain authoritative within their declared scope. This proposal does not supersede them.

## 8. Disposition

YELLOW | PREPARATION ONLY. Proposed interfaces and action vocabulary require hostile review, omission review, source reconciliation, and human disposition. No implementation, live integration, testing, publication, deployment, or authority expansion is authorized by this specification.

**The map has no throne. The coordinator has no jurisdiction. CAN ⊬ MAY.**
