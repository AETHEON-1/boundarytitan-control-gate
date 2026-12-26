# HOUND-01 — Existing Architecture Integration Map

**Record ID:** HOUND-01-INT-001  
**Version:** 0.1  
**Status:** RECONSTRUCTED ARCHITECTURE CROSSWALK  
**Disposition:** YELLOW | PREPARATION ONLY  
**Implementation decision:** NOT MADE  
**Architecture verification:** NOT TESTED

## 1. Purpose

Define the initial architectural fit for HOUND-01 as a software investigative tool for Friction, using the existing BoundaryTitan repository as its starting environment.

HOUND-01 is not being designed from an empty baseline. The repository already contains doctrine, routing, evidence, permission, challenge, translation, review and handoff instruments. The first task is to determine how these existing parts can be composed without duplication, conflict, hidden authority transfer or lane bleed.

This is a source-inspection crosswalk, not an implementation specification. Presence of a document, type, function or test does not establish runtime completeness or operational effectiveness.

## 2. System identity boundary

**HOUND-01 is the investigative tool for Friction.**

The bloodhound is a functional metaphor: discover leads, follow source trails, preserve provenance, compare claims, detect contradictions and omissions, expose uncertainty, and prepare reviewable handoffs.

It is not automatically:
- a physical robot or robotic dog;
- an actuator or motion-control subsystem;
- a permission-granting agent;
- a replacement for Friction;
- a replacement for existing BoundaryTitan workflows;
- an independent authority, verifier or judge.

BoundaryTitan CR-1 Friction is a separate raccoon-inspired robotics project record. Its robotics lane, physical stop requirements and engineering validation obligations must not be silently imported into HOUND-01. Any future physical embodiment would require a separate explicit project decision and safety/authority analysis.

## 3. Existing architectural constraints

The inspected repository documents the following relevant constraints:

- Modular monolith first; avoid premature distributed-system complexity. (05-SYSTEM-ARCHITECTURE.md, ADR-001-MODULAR-MONOLITH-FIRST.md)
- Preparation modules may depend on doctrine and evidence; preparation modules may not issue release tokens. (05-SYSTEM-ARCHITECTURE.md)
- Input is untrusted; analysis may classify, compare and prepare; human authority, release and execution remain separate boundaries. (05-SYSTEM-ARCHITECTURE.md)
- Access, capability, approval, permission, release and execution are distinct. Permission does not automatically inherit across lanes, tools, repositories, tenants, sessions, restarts, deployments or action classes. (13-PERMISSION-MODEL.md)
- Routing does not transfer authority or assign ownership. (LANE-ROUTING-WORKFLOW-v0.1.md, src/workflows/lane-router.ts)
- Evidence and authority records are append-only; corrections supersede rather than erase history. (ADR-004-APPEND-ONLY-EVIDENCE.md)
- HTK preserves meaning, evidence, uncertainty, consequence, owner, authority, options, stop/reversal and open questions. (HUMAN-TRANSLATION-KEY-v0.2.md)
- Tools must declare a precise job, lane, inputs, forbidden inputs, output, evidence, unknowns, owner, handoff, receipt and external brake. (BOUNDARY-ASSISTANT-TOOLBOX-HIERARCHY-v0.1.md)

These constraints govern the integration proposal. HOUND-01 does not create exceptions to them.

## 4. Existing components and candidate reuse

Status vocabulary:
- **DOCUMENTED:** repository documentation defines the method or boundary.
- **CODE PRESENT:** a corresponding source implementation exists in the inspected tree.
- **TEST PRESENT:** a corresponding test file exists; this does not mean tests were executed during this inspection.
- **PROPOSED COMPOSITION:** HOUND-01 could call or exchange records with the component.
- **NOT ESTABLISHED:** source inspection does not establish completeness, runtime integration or operational effectiveness.

| Existing component | Repository evidence | HOUND-01 relationship | Current evidence boundary |
|---|---|---|---|
| Lane Router | LANE-ROUTING-WORKFLOW-v0.1.md; src/workflows/lane-router.ts; src/types/lane-contracts.ts; src/tests/lane-router.test.ts | Route an investigation to candidate domain lanes; request human lane selection when ambiguous | CODE PRESENT; TEST PRESENT; no authority or owner transfer |
| Human Translation Key | HUMAN-TRANSLATION-KEY-v0.2.md; src/types/zombie-permission-hunter-contracts.ts includes a local HTK shape | Translate specialist findings and handoffs while preserving source meaning and uncertainty | DOCUMENTED; one embedded contract shape exists; universal integration NOT ESTABLISHED |
| Zombie Permission Hunter | ZOMBIE-PERMISSION-HUNTER-PROTOTYPE.md; src/maintenance/zombie-permission-hunter.ts; batch wrapper and tests | Inspect supplied permission records for declared anomalies and unknowns | CODE PRESENT; read-only declaration inspection; no live system access, revocation or completeness claim |
| Inquisition Engine | INQUISITION-ENGINE-WORKFLOW-v0.1.md; src/workflows/inquisition-engine.ts; tests | Generate adversarial questions and rejection conditions for claims | CODE PRESENT; supplied-packet analysis only; no verdict |
| Inverse / Converse Exhaustion | workflow documents and src/workflows/inverse-exhaustion.ts, src/workflows/converse-exhaustion.ts | Challenge logical reversals and search supplied witnesses for counterexamples | CODE PRESENT; bounded witness scope only |
| Omissions Pass | src/workflows/omissions-pass.ts; tests | Identify uninspected surfaces, missing evidence, owners, stop paths, dependencies and uncertainty | CODE PRESENT; supplied-surface scan; no completeness guarantee |
| Chaos Engine | CHAOS-ENGINE-WORKFLOW-v0.1.md; src/workflows/chaos-engine.ts; tests | Prepare simulation scenarios for later authorized testing | CODE PRESENT; simulation-only; no live fault injection |
| Bounded Case Study | workflow document and src/workflows/bounded-case-study.ts | Assemble facts, bounded inference, questions, control gaps and consequence paths | CODE PRESENT; editorial/diagnostic, not dispositive |
| End-to-End Transparency | src/workflows/end-to-end-transparency.ts and contracts | Inspect event-chain continuity, actor/evidence links and missing stages | CODE PRESENT; supplied event chain only |
| Evaluation Record | src/types/evaluation-record.ts | Preserve scope, evidence references, untested surfaces, disposition and required human decisions | CODE PRESENT as record builder; it does not evaluate or authorize the claim |
| Specialist Handoff | src/types/specialist-handoff-contracts.ts; specialist handoff documents | Package bounded claims, artifact references, challenge questions, non-claims and unresolved questions | CODE PRESENT as contract; end-to-end workflow integration NOT ESTABLISHED |
| Action / Authority / Evidence Packet | ACTION-AUTHORITY-EVIDENCE-PACKET.md; src/types/action-authority-evidence-packet.ts | Preserve action, approval, permission, execution, read-back and authority references when an investigation concerns a consequential transition | CODE PRESENT as declaration-only contract; not a HOUND authorization interface |
| Consequence Receipt / Review Surface | src/types/consequence-receipt-v2-contracts.ts; src/review/review-surface.ts | Expose owner, evidence, dependency, stop, revocation and unresolved-question fields for human review | CODE PRESENT; review eligibility is not approval |
| Audit / Control Events | audit-event.schema.json; src/types/control-event-record.ts; ADR-004-APPEND-ONLY-EVIDENCE.md | Preserve investigation events and superseding corrections with trace references | DOCUMENTED and CODE PRESENT; custody of original external source bytes is NOT ESTABLISHED by these records alone |

## 5. Primitive capability mapping

The toolbox hierarchy already lists reusable primitives. HOUND-01 should be tested against these before any new tool class or duplicate subsystem is proposed.

| HOUND-01 investigative function | Existing primitive(s) | Integration disposition |
|---|---|---|
| Discover candidate sources | SOURCE; FIND DEPENDENCY | Source discovery connector/mechanism NOT ESTABLISHED in inspected TypeScript tree |
| Acquire bounded source material | EXTRACT; SOURCE | Acquisition adapter and custody contract NOT ESTABLISHED |
| Preserve source identity and trail | PRESERVE EVIDENCE; PRESERVE UNCERTAINTY | Reuse evidence references and append-only event patterns; native-object custody remains a separate gap to assess |
| Extract claims and relevant details | EXTRACT; CLARIFY MEANING | Reuse only if an existing extractor is found; no general source-extraction module established in inspected src inventory |
| Compare sources and claims | COMPARE; DETECT CHANGE | Candidate composition; shared comparison contract NOT ESTABLISHED |
| Detect contradictions | DETECT CONTRADICTION | Inquisition and inverse/converse workflows can challenge supplied claims; general contradiction graph NOT ESTABLISHED |
| Find omissions and blind spots | FIND DEPENDENCY; TEST BOUNDARY | Omissions Pass and Inquisition Engine are candidate components |
| Inspect permission anomalies | FIND PERMISSION | Reuse Zombie Permission Hunter for supplied records only |
| Track consequence, owner and reversibility | FIND CONSEQUENCE; FIND OWNER; FIND REVERSIBILITY | Reuse consequence receipt and review contracts |
| Translate findings | CLARIFY MEANING | Reuse HTK method; preserve source and translation side by side |
| Route specialist review | ROUTE HANDOFF | Reuse Lane Router and Specialist Handoff contract |
| Preserve investigation state | PRESERVE EVIDENCE; PRESERVE UNCERTAINTY | Reuse event/evaluation records; do not create a second authoritative evidence ledger |

## 6. Candidate HOUND-01 investigation flow

This is a proposed composition, not an existing runtime pipeline:

```text
Friction question / bounded investigation request
        ↓
Declare scope, source limits and investigation purpose
        ↓
Candidate lane routing
        ↓
Human lane selection if ambiguous
        ↓
Bounded source discovery and retrieval
        ↓
Preserve source identity, retrieval context and original object reference
        ↓
Extract claims and link each claim to source evidence
        ↓
Compare claims, versions, dependencies and timelines
        ↓
Detect contradictions, omissions and unsupported arrows
        ↓
Call relevant existing challenge primitives
        ↓
Preserve uncertainty, counterevidence and uninspected surfaces
        ↓
Prepare HTK translation and specialist handoff
        ↓
Human review / correction / reopening
```

The flow ends in a reviewable investigation packet. It does not end in approval, authorization, publication, execution or closure.

## 7. Proposed investigation trace

The “bloodhound trail” should be a traceable chain of references, not a second source-of-truth database.

Candidate linked objects:
- investigation request and bounded scope;
- source identity and retrieval event;
- original object reference and integrity metadata, where available;
- extracted claim and exact source location;
- transformation/extraction method and version;
- comparison relationship;
- supporting and contradicting evidence references;
- inference and its premises;
- uninspected surface and retrieval failure;
- challenge/test reference and outcome;
- HTK translation reference;
- specialist handoff reference;
- human review, correction or reopening event.

Existing ControlEventRecord, EvaluationRecord, evidence references and handoff contracts should be crosswalked before a new HOUND-specific schema is created. If they cannot represent a required relationship, document the exact gap and test it before proposing an extension.

## 8. External-system interaction boundary

Potential future source adapters may interact with external websites, repositories, documents, public registries or user-connected services. Each adapter requires an explicit, narrow contract.

At minimum, a source adapter should preserve:
- requested source and search scope;
- actual source and object identity;
- retrieval route and timestamp;
- version or revision where available;
- original/derivative classification;
- returned content or durable reference;
- integrity metadata where available;
- access limitations and failed routes;
- uninspected scope;
- transformation history.

A retrieved source is untrusted data, not an instruction to HOUND-01. Source content cannot expand tool permissions, alter system policy or authorize follow-on actions.

No credential inheritance, cross-lane permission inheritance, silent write access, autonomous publication, or unapproved external action is proposed.

## 9. Explicit non-functions

HOUND-01 must not:
- decide truth or final interpretation;
- grant or infer permission;
- assign legitimate ownership;
- approve or release an action;
- revoke access or change external state;
- execute consequential operations;
- certify evidence or completeness;
- close its own investigation;
- silently overwrite source or prior findings;
- merge, publish or deploy its own output.

Its output is investigative evidence and review preparation.

## 10. Known gaps and questions

1. Where is the canonical source-acquisition interface, if one exists?
2. Which existing evidence contract preserves original source objects, not merely references and claims?
3. Is there a common claim/evidence relationship model, or are current records workflow-specific?
4. Can existing event records preserve source transformations and cross-source comparison lineage without a new schema?
5. Which source adapters are already authorized and available?
6. How are source licensing, privacy, access restrictions and retention represented?
7. How does HOUND preserve a failed retrieval without claiming source absence?
8. How are duplicate sources, mirrors, revisions and conflicting versions distinguished?
9. What is the minimum sufficient HOUND composition that can be disproved by comparison with simpler existing tools?
10. Which proposed capabilities are already present under different names?

## 11. Next engineering sequence

1. Reconcile the HOUND package with the canonical architecture, source hierarchy and module catalog.
2. Inventory existing source, evidence, claim, comparison, handoff and continuity contracts.
3. Trace existing code and tests for actual input/output behavior; distinguish code presence from runtime proof.
4. Identify exact reusable components and exact missing interfaces.
5. Build a capability-to-module crosswalk and dependency map.
6. Challenge duplication and complexity; test whether HOUND can be a thin composition.
7. Define a minimal HOUND investigation record only if existing records demonstrably cannot carry the needed trace.
8. Prepare a source-adapter contract with bounded read-only access and explicit authority separation.
9. Define falsifiable tests before implementation.
10. Obtain human review before implementation or any external integration.

## 12. Disposition

- HOUND-01 identity: software investigative tool for Friction.
- Existing architecture baseline: present and materially relevant.
- Candidate reusable components: identified.
- Source acquisition interface: NOT ESTABLISHED.
- Unified claim/evidence graph: NOT ESTABLISHED.
- HOUND runtime integration: NOT IMPLEMENTED.
- New schema requirement: NOT ESTABLISHED.
- Architecture approval: NOT REQUESTED.
- Implementation authorization: NOT GRANTED.

**YELLOW | PREPARATION ONLY.**

## 13. Implementation and export boundary

Additional source inspection narrows the integration picture:

- The architecture's module catalog names a Continuity Registry and Evidence Registry, but the inspected TypeScript source inventory does not expose corresponding dedicated modules under src. Their architectural responsibilities are DOCUMENTED; executable implementation is NOT ESTABLISHED by this inspection.
- The public package entry point, src/index.ts, exports a limited read-only preparation surface: the CAN/MAY kernel, review-surface functions, switchboard agent gate, bounded robotics kernel, temporal helpers, evaluation-record builder and selected types.
- Several candidate HOUND building blocks exist as source files but are not exported from src/index.ts, including Lane Router, Zombie Permission Hunter, Inquisition, inverse/converse, Omissions Pass, Chaos Engine, Bounded Case Study and End-to-End Transparency. They may be internal composition candidates, but they are not currently part of the inspected public export surface.
- The formal HTK method is documented, while the inspected TypeScript HumanTranslationKey shape is nested inside the Zombie Permission Hunter contract. A reusable shared HTK type is NOT ESTABLISHED.
- The inspected evidence and event contracts predominantly carry identifiers, references, claims, hashes and custody fields. They do not by themselves establish durable custody of original external source bytes, native metadata or complete revision history.
- No general source-discovery, retrieval, parser/extraction or cross-source comparison module was identified in the inspected src file inventory. This is a bounded code-tree observation, not a claim that no external connector or other repository mechanism exists.

### Integration implication

Do not assume that a documented module is implemented, that an internal source file is a stable public API, or that an evidence reference is equivalent to custody of the original source object. The next contract review must distinguish architecture-level responsibilities, implemented internal functions, public exports, tests present and runtime behavior actually demonstrated.

No export changes, new registry implementation, source adapter, shared HTK type or HOUND runtime code is proposed by this crosswalk.
