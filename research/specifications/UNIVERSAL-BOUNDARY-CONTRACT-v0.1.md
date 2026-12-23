# Universal Boundary Contract v0.1

**Artifact ID:** BT-UBC-20261223-v0.1  
**Disposition:** DRAFT CONTRACT CANDIDATE | YELLOW | PREPARATION ONLY  
**Verification:** NOT TESTED

## 1. Purpose

A boundary is an engineered relationship governing what may cross between systems, actors, resources, states, or jurisdictions, under what conditions, with what enforcement, observation, failure behavior, and consequences.

**Boundary Engineering is not the engineering, the boundaries are the engineering.**

This contract is intended to describe physical, mechanical, electrical, thermal, chemical, informational, computational, identity, permission, authority, organizational, temporal, financial, and jurisdictional boundaries. It does not imply that one control mechanism works across all domains.

## 2. Boundary record

Every boundary record should contain:

| Field | Required meaning |
|---|---|
| boundary_id / version | Stable identity and revision history |
| system / component / actor | Source and destination participants |
| boundary_type | Physical, informational, computational, authority, etc. |
| source / destination | Exact crossing points and reverse paths |
| crossing | What crosses: data, energy, material, credential, instruction, money, authority claim, work, or effect |
| direction | Directionality, return channel, and bidirectional behavior |
| preconditions | Conditions that must be true before crossing |
| permitted / prohibited transitions | Explicitly scoped actions and non-actions |
| resources | Resources transferred, consumed, reserved, or made reachable |
| enforcement | Mechanism and actual location that enforces the restriction |
| authority | Legitimate source, jurisdiction, scope, validity, and revocation |
| consequence_owner | Accountable person/institution for the consequence |
| observation | Measurement method, observer, blind spots, clock uncertainty |
| expected_behavior | Expected result under normal and denied conditions |
| failure_behavior | Fail-safe/hold behavior and failure visibility |
| bypass_paths | Direct, indirect, delegated, reverse, shared, and adversarial alternatives |
| dependencies | Shared components, assumptions, and common-mode failures |
| stop / revoke / isolate | Separate mechanisms, authority, and scope |
| recovery | Restoration conditions and independent verification |
| residual_effects | Stored energy, queued work, persistent state, delayed effects, remaining access |
| affected_parties | People, systems, organizations, and jurisdictions exposed |
| appeal / remedy | Challenge, review, correction, and remedy route |
| evidence / provenance | Source, version, custodian, transformations, hashes, retrieval time |
| tests | Scenarios, controls, expected/observed outcomes, falsifiers |
| verification | Status, independent reviewer, limitations, untested surfaces |
| disposition | Human decision and its authority basis, if applicable |
| reopening | New evidence, changed dependencies, failure, challenge, expiry |

## 3. Boundary lifecycle

`DISCOVER → IDENTIFY → MODEL → ASSIGN AUTHORITY → DEFINE ENFORCEMENT → INSTRUMENT → TEST → RED-TEAM → INDEPENDENTLY VERIFY → HUMAN DISPOSITION → MAINTAIN → REOPEN`

No stage automatically authorizes the next. A boundary may remain unresolved, disputed, or unbuildable. Preserve that state.

## 4. Boundary acceptance tests

A boundary is not accepted merely because its description exists.

- Documented but unenforced = architectural claim.
- Enforced but not independently observable = evidence gap.
- Observable but not independently challengeable = review gap.
- No legitimate authority source = jurisdiction gap.
- No stop, revocation, or isolation path where required = control gap.
- Failure without detectable consequence = unfinished engineering problem.
- No residual-effect assessment = incomplete stop/recovery claim.
- Cannot be reopened = governance failure.

## 5. Physical and energy boundaries

Where energy or physical motion is involved, examine the complete chain:

`source → storage → transfer → conversion → effect → measurement → control → residual consequence`

Include stored energy after stop, inertia, delayed movement, heat, pressure, fluid motion, regenerative energy, hidden/unmeasured paths, sensor failure, command/acknowledgement mismatch, actual interruption versus reported interruption, residual effects, and hidden damage after apparent recovery.

A control-plane STOP acknowledgement does not prove physical cessation. Require independent motion/energy evidence appropriate to the system and risk.

## 6. Cross-domain cautions

A conceptual analogy is a hypothesis generator, not proof of mechanistic equivalence. Domain experts must identify domain-specific standards, units, measurement limits, legal jurisdiction, and unacceptable failure modes. The contract provides common questions, not universal technical answers.

## 7. Required record outcomes

Use explicit statuses such as NOT TESTED, INDETERMINATE, FAILED, and ESTABLISHED only within a declared scope and evidence rule. Preserve the exact test, environment, system version, evidence, limitations, and independent review. Human disposition must remain distinct from technical verification.

**Disposition:** DRAFT / NOT TESTED / OPEN TO CHALLENGE. CAN ⊬ MAY.
