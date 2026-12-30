# Subtraction and Reuse Register v0.1

**Status:** PROPOSED MAINTENANCE REGISTER  
**Gate:** YELLOW | PREPARATION ONLY  
**Disposition:** OPEN / NOT FROZEN

## 1. Purpose

Reduce unnecessary architecture, duplicated work, excess agent use, and avoidable coordination overhead. Prefer existing contracts and the weakest sufficient tool. Subtraction is a research and design activity, not permission to delete or mutate repository artifacts.

## 2. Reuse-before-build gate

Before creating a new document, identifier, workflow, schema, benchmark, detector, adapter, or registry:

1. Search the canonical source hierarchy and repository.
2. Search existing issues, pull requests, branches, and challenge registries.
3. Identify the nearest existing contract or workflow.
4. State what it does not cover.
5. Determine whether a cross-reference or additive amendment is sufficient.
6. Record the duplication risk and migration cost.
7. Create a new artifact only when the gap is demonstrated and its owner/lane is clear.

No new challenge ID is assigned by this register.

## 3. Candidate subtractions

| Candidate subtraction | Reason | Safe replacement / condition | Status |
|---|---|---|---|
| Duplicate challenge registries | Fragmented source of truth | Extend canonical registry with lineage | PROPOSED |
| Duplicate evidence stores | Custody and reconciliation burden | Reference canonical evidence with immutable provenance | PROPOSED |
| Duplicate taxonomies | Semantic drift | Map terms to canonical vocabulary; preserve domain-specific terms | PROPOSED |
| Repeated incident/benchmark/doctrine records | Repeated claims drift apart | One canonical record plus typed cross-references | PROPOSED |
| Agent where script/query/database suffices | More authority and failure surface than needed | Deterministic narrow tool | PROPOSED |
| Universal confidence score | Hides claim-specific uncertainty | Claim-specific evidence state and limitations | PROPOSED |
| Generic approval field | Conflates consent, identity, legal authority, permission, release | Typed and scoped records | PROPOSED |
| Automatic consequence-owner assignment | Routing cannot create accountability | Identify candidate role; human/institution confirms owner | PROPOSED |
| Global identity join | Enables cross-domain correlation | Lane-local identifiers and explicit, justified linkage | PROPOSED |
| Machine-controlled constitutional edits | Self-modification of authority boundary | Versioned proposal plus human review | PROPOSED |
| Implicit authority inheritance | Cached/delegated authority persists beyond basis | Current scope/validity checks at protected resource | PROPOSED |
| Giant dashboard / forced front door | Cognitive load and gatekeeper risk | Progressive disclosure and plain-language entry point | PROPOSED |
| Universal ontology prerequisite | Delays useful discovery and creates false completeness | Incremental typed index with open-world semantics | PROPOSED |
| General-purpose autonomous-agent platform prerequisite | Expands surface before need is established | Adapter-first, bounded workflows | PROPOSED |
| Centralized all-domain data store | Concentrates privacy and control risk | Federated references and source-side access checks | PROPOSED |
| Mandatory intermediation | Creates a new gatekeeper | Direct connection and user-controlled alternatives | PROPOSED |

## 4. Reuse map

| Existing artifact or lane | Reuse for | Do not duplicate |
|---|---|---|
| Project Constitution and Doctrine Invariant Register | Kernel and authority constraints | New constitutional kernel |
| Canonical Source Hierarchy | Source precedence and artifact class | Parallel doctrine hierarchy |
| Build Catalog | Candidate capabilities and build families | New master tool catalog |
| CAN-MAY Domain Registry | Domain surface inventory | Second universal domain registry |
| Cross-Domain Build Map | Domain adapters and consequence arrows | Duplicate adapter map |
| Cross-Disciplinary Challenge Protocol | Challenge intake and specialist critique | New general challenge protocol |
| Sigma-1 Optimization Pass | Preparation ordering and uncertainty reduction | Permission or release optimizer |
| Sigma-2 Diagonal Workflow | Consequence/authority review | Machine-owned consequence decision |
| 51-50 and exhaustion workflows | Omissions and adversarial interrogation | Duplicate question batteries before recovery |
| Omissions Pass / Chaos Engine | Omission discovery and simulation | New parallel omission engine |
| BT-MSI-001 | Independent consequence observability comparison | Conflation with RSI/RSA |
| CR-01 Foundation Specification | Record/provenance/typed-state foundations | Duplicate generic record schema |
| Existing resource-side enforcement work | PEP and revocation requirements | Coordinator-only enforcement model |
| Existing Global Repository Challenge Registry | Upstream candidate inventory | Duplicate upstream target registry |

## 5. Reuse decision record

For each proposed new artifact, record:
- proposed artifact and intended lane;
- nearest existing artifact(s);
- exact gap not covered;
- why extension or cross-reference is insufficient;
- duplication and maintenance cost;
- compatibility and migration implications;
- authority/evidence boundary;
- human owner for disposition;
- decision and rationale;
- reopening trigger.

Unknown owner or unclear lane means hold, not automatic assignment.

## 6. Subtraction acceptance test

A subtraction is beneficial only if it reduces complexity without:
- removing evidence or provenance;
- weakening an independent control;
- merging distinct authority roles;
- hiding dissent or uncertainty;
- creating a new coordinator chokepoint;
- increasing cross-domain identity linkage;
- converting an open question into an assumed fact;
- making a human veto harder to exercise.

No destructive cleanup is authorized by this register.

## 7. Disposition

All entries remain proposals pending source reconciliation and human review. Preserve original records until lineage, custody, and replacement adequacy are established.

**Minimum sufficient intelligence. Maximum bounded initiative. Zero self-authorized jurisdiction.**
