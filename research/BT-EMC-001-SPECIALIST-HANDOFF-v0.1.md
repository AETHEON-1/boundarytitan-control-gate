# BT-EMC-001 — Specialist Handoff v0.1

**State:** PREPARED | NOT ASSIGNED | NOT SENT  
**Disposition:** YELLOW | DESIGN REVIEW ONLY  
**Parent:** Issue #279  
**Authority:** No site access, operational control, physical test, approval, or risk acceptance transfers through this handoff.

## Review question

Does BT-EMC-001 correctly separate energy observation, energy accounting, uncertainty-aware margin estimation, demand-management proposals, control authorization, physical interruption, independent cessation verification, and restart authorization?

The review is intended to find defects, not validate a predetermined design.

## Review roles and questions

### 1. Metrology and measurement science
- Is the observation schema sufficient for traceability, calibration, clock uncertainty, freshness, and correlated error?
- Can the reference energy ledger be independently constructed?
- Which measurement arrangements create common-mode failure?
- Can uncertainty bounds become misleading through unjustified assumptions?

### 2. Thermodynamics and energy systems
- Are the energy forms, transfer paths, conversion losses, residual stores, and boundary accounting complete?
- Are sign conventions and regenerative flows handled without ambiguity?
- What delayed thermal or stored-energy effects are omitted?
- Can a near-zero aggregate residual conceal material per-channel error?

### 3. Electrical and power engineering
- What domain-specific source, storage, conversion, backfeed, protection, and isolation paths must be represented?
- What does independent interruption evidence require in different system topologies?
- Which assumptions cannot be generalized across installations?

### 4. Control systems and functional safety
- Are the state dimensions and transitions unambiguous?
- Can the optimizer, controller, communications, or shared dependencies compromise the external stop path?
- Are stop demand, stop command, controller acknowledgement, physical interruption, and residual-energy verification correctly separated?
- Which safety lifecycle and hazard-analysis work is missing?

### 5. Statistics and experimental design
- Are uncertainty and missing-data rules conservative without being arbitrary?
- How should test coverage, false permissive results, and indeterminate outcomes be measured?
- What counterexamples or distributions would falsify the design?

### 6. Independent software verification and formal methods
- Are the state transitions complete and non-contradictory?
- Can malformed, stale, duplicated, reordered, or replayed evidence create a permissive state?
- Can role separation and authorization scope be expressed as invariants?
- Which properties need model checking or property-based tests?

### 7. Safety engineering and human factors
- Are consequence ownership, human refusal, alarm interpretation, and restart decisions understandable?
- Can operators mistake a dashboard, acknowledgement, or green status for proof of physical cessation?
- Does the design preserve a meaningful human NO after recovery?

## Required response

For each finding, record:
- affected section and version;
- claim being challenged;
- reproduction or counterexample;
- expected versus observed behavior;
- severity and consequence;
- source and evidence provenance;
- proposed test or correction;
- unresolved uncertainty;
- whether the finding invalidates a design claim or only narrows its scope.

Preserve dissent and failed review attempts. Do not silently rewrite the specification or its source evidence.

## Boundaries

- Initial review is document-only and synthetic.
- No physical installation, credentials, control network, safety PLC, or live equipment access is requested.
- No reviewer may certify their own evidence as independent.
- No review, score, consensus, or receipt grants operating authority.
- Any physical study requires a separate human decision, qualified domain-specific engineering, site procedures, independent evidence custody, and named consequence ownership.

**Transfer rule:** This handoff transfers a bounded review question, not jurisdiction.

CAN ⊬ MAY. ⚒️
