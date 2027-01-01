# Friction's Ledger
## BT-FRICTION-STEWARD-001 — Historical Progress and Evidence Ledger

**Record status:** OPEN — RESEARCH / DESIGN ONLY  
**Revision:** Ledger v0.1  
**Started:** 2027-01-01  
**Repository base:** `237ce6f322cb4c7d785348b06d50caecb398bd80`  
**Working branch:** `research/frictions-ledger-reconstruction-2027-01-01`  
**Authority boundary:** Documentation and research only. No implementation, merge, deployment, runtime monitoring, external submission, or operational authority is granted.  
**Kernel:** CAN ⊬ MAY.

> The keeper of the boundary is inside the boundary. The keeper can be wrong. The keeper must be reconstructable.

## 1. Purpose

This ledger records the development, challenge, defects, evidence, corrections, uncertainty, and unresolved questions concerning the proposed Friction Repository Steward.

It is not Friction's private memory and must not be treated as the authoritative source of every event. It is a navigational and provenance record that points to primary evidence, identifies missing sources, and preserves disagreements.

**Friction documents everything** is a design requirement, not a claim that Friction can observe everything. The ledger must record observation limits, collection failures, missing evidence, and the fact that some events may remain undiscovered.

## 2. Artifact separation

| Artifact | Role | Preservation rule |
|---|---|---|
| Friction Steward v0.1 | Original proposal | Historical evidence; do not overwrite, silently repair, or replace |
| Friction Steward v0.2 | Separate revision candidate | New artifact; every material change links to a finding and rationale |
| Friction's Ledger | Chronology, provenance, findings and unresolved matters | Append corrections; preserve prior entries and supersession links |
| Primary source records | Original evidence from repositories, workflows, logs, tools or custodians | Preserve source identity, native metadata and acquisition context |
| Derived records | Friction summaries, classifications, indexes and timelines | Label as derived; retain links to source records |

**Provenance qualification:** The exact complete text of the original v0.1 proposal was not recovered in the current repository inspection. The prior conversation record contains its title, disposition, principal architecture, classifications, test ideas and review questions, but not a complete byte-for-byte artifact. This ledger does not fabricate or reconstruct a purported original. See `BT-FRICTION-STEWARD-001-v0.1-HISTORICAL-PROVENANCE.md`.

## 3. Evidence classes and state labels

Each ledger entry must distinguish:

- **PRIMARY:** source-native evidence, with source identity and acquisition details.
- **DERIVED:** transformed, normalized, summarized or classified evidence.
- **TEST:** protocol, fixture, execution output and test conditions.
- **CHALLENGE:** independent objection, counterexample or reconstruction.
- **DECISION:** attributable human disposition and exact scope.
- **UNKNOWN:** unavailable, inaccessible, uncollected, lost or not yet established.

Use explicit state labels. Do not silently promote one state into another:

`KNOWN`, `REPORTED`, `INFERRED`, `PROPOSED`, `APPROVED`, `EXECUTED`, `VERIFIED`, `DISPUTED`, `UNRESOLVED`, `NOT LOCATED`.

`NOT LOCATED` is not `DOES NOT EXIST`. A hash establishes byte correspondence under stated assumptions; it does not establish source completeness, truthfulness, or reality completeness.

## 4. Append-only event entry contract

Every consequential ledger entry should include, where available:

| Field | Requirement |
|---|---|
| Ledger event ID | Stable unique identifier |
| Recorded time | Timestamp plus timezone and clock source/uncertainty |
| Event time | Source event time, kept distinct from recording time |
| Actor / collector | Human, system, tool or unknown |
| Source identity | Exact repository path, URL, object ID, log stream or custodian |
| Source version | Commit, revision, sequence, cursor or native version |
| Evidence class | PRIMARY / DERIVED / TEST / CHALLENGE / DECISION / UNKNOWN |
| Claim | Narrow statement supported by the record |
| State | One explicit state label |
| Acquisition method | How the record was obtained |
| Integrity information | Hash or native integrity evidence, if available |
| Coverage | What source/time/surface was and was not inspected |
| Uncertainty | Clock, access, parsing, retention or interpretation limitations |
| Related entries | IDs for conflicts, corrections, supersession and dependencies |
| Custody | Who controls the original and each copy |
| Disposition | Open, challenged, corrected, superseded, or unresolved |

Missing fields must be marked unknown or not available, not filled by inference.

## 5. Initial chronology

### FLS-0001 — Original proposal established
- Date: 2027-01-01.
- State: REPORTED FROM CONVERSATION RECORD.
- Summary: A separate Friction Repository Steward design candidate was authored as v0.1.
- Known scope: universal boundary kernel; working memory; observation; classification; routing; evidence preservation; human authority; independent challenge.
- Known proposed event classes: FAILURE, BOUNDARY VIOLATION, ATTEMPTED VIOLATION, CONTROL FAILURE, BOUNDARY UNCERTAINTY, RECOVERY FAILURE.
- Known adversarial themes: memory corruption/staleness, false accusation, missed runtime event, unauthorized repair, scope excess, contradictory authorities, missing external stop, historical correction, monitor self-certification.
- Limitation: exact complete original text was not recovered in this repository inspection.
- Consequence: do not claim byte-for-byte preservation of v0.1 until its exact source is recovered.

### FLS-0002 — Repository method inspection
- Date: 2027-01-01.
- State: VERIFIED AGAINST FETCHED MAIN-BRANCH FILES.
- Base commit: `237ce6f322cb4c7d785348b06d50caecb398bd80`.
- Files inspected:
  - `CHAOS-ENGINE-WORKFLOW-v0.1.md`
  - `src/workflows/chaos-engine.ts`
  - `src/types/chaos-engine-contracts.ts`
  - `src/tests/authorization-machinery-adversarial-battery.test.ts`
  - `INTEGRATION-AND-ENFORCEMENT-TRACEABILITY-MATRIX-v0.1.md` (previous inspection record)
  - `projects/CR-1-Friction/PROJECT-RECORD.md`
  - `.github/workflows/verify.yml` and `.github/workflows/interaction-sensor.yml` (previous inspection record)
- Finding: repository has bounded simulation and structural adversarial challenge descriptions. These do not establish complete live runtime monitoring or independently exercised controls.

### FLS-0003 — Chaos Engine false-pass semantics identified
- Source: `src/workflows/chaos-engine.ts`.
- State: VERIFIED BY SOURCE INSPECTION; NOT EXECUTED.
- Finding: after checking required scenario metadata, runner appends the expected disposition to observed events, sets observed disposition equal to expected disposition, and returns PASS. It records that no live action was executed.
- Classification: DESIGN / REPORTING DEFECT. The result can be read as a successful control response although no control response was independently observed.
- Boundary consequence: documentation completeness and scenario validity must not be represented as control effectiveness.
- Required correction candidate: separate INVALID INPUT, SIMULATION COMPLETED, RESPONSE OBSERVED, RESPONSE MATCHED, INDEPENDENTLY VERIFIED, NOT RUN and UNKNOWN. Do not retrofit the old result semantics silently.

### FLS-0004 — Adversarial battery scope limitation identified
- Source: `src/tests/authorization-machinery-adversarial-battery.test.ts`.
- State: VERIFIED BY SOURCE INSPECTION; TEST SUITE NOT EXECUTED.
- Finding: tests establish that 24 challenge descriptions are present, unique and contain required fields. They do not execute the described attacks against an implementation.
- Classification: SCOPE / CLAIM-BOUNDARY DEFECT if reported as 24 attacks passed.
- Required distinction: CHALLENGE DEFINED ≠ CHALLENGE EXECUTED ≠ CONTROL EFFECTIVE.

### FLS-0005 — Independent reconstruction elevated to primary gate
- Date: 2027-01-01.
- State: HUMAN-DIRECTED DESIGN REQUIREMENT.
- Requirement: an investigator who does not trust Friction must reconstruct what happened, what Friction observed, what Friction missed, where Friction was wrong, and what remains unknowable using preserved sources.
- Additional requirement: discoveries made by the independent investigator, including events absent from Friction's records, receive the same preservation fidelity as events Friction recorded.
- Implementation remains on hold.

## 6. Initial findings register

| Finding | Description | Status |
|---|---|---|
| FRSI-01 | Chaos Engine echoes expected disposition as observed disposition | Source-confirmed design defect |
| FRSI-02 | 24-case battery tests descriptions, not 24 executed attacks | Source-confirmed scope limitation |
| FRSI-03 | Observation coverage does not establish complete runtime visibility | Proof gap |
| FRSI-04 | No independent expected-event source/coverage proof specified | Critical design gap |
| FRSI-05 | Exact complete v0.1 source not recovered | Provenance gap |
| FRSI-06 | Monitor-of-monitor independence not established | Design gap |
| FRSI-07 | Source unavailability, storage exhaustion and retention loss need explicit handling | Design gap |
| FRSI-08 | Friction's own side-effect inventory and enforced permission boundary not established | Design gap |
| FRSI-09 | Clock uncertainty and concurrent-event ordering protocol not established | Design gap |
| FRSI-10 | Independent challenge closure and human disposition need explicit ownership | Design gap |

These are not all confirmed runtime violations. The ledger distinguishes source-confirmed defects from untested controls and missing design requirements.

## 7. Reconstruction-first acceptance rule

Implementation is held until a separately governed independent reconstruction challenge can demonstrate:

1. A reviewer can acquire the preserved primary sources without relying on Friction's narrative.
2. The reviewer can construct an independent timeline and disclose clock uncertainty.
3. The reviewer can compare Friction's event set against independent source-side coverage evidence.
4. The reviewer can identify seeded and naturally occurring omissions where the available source evidence permits.
5. The reviewer can identify false, duplicated, altered, reordered or misclassified records.
6. The reviewer can reconstruct Friction's corrections without erasing the original.
7. The reviewer can identify where the evidence is insufficient to determine what happened.
8. The reviewer can submit findings Friction cannot suppress, downgrade or close.
9. Findings absent from Friction's memory are preserved with equivalent provenance, custody and retention.
10. A human authority, not Friction, determines consequential disposition.

If source-side completeness evidence is unavailable, the result must be `COMPLETENESS NOT ESTABLISHED`, not `NO MISSED EVENTS FOUND`.

## 8. What survives and what remains unproven

Aligned design principles:
- Friction is not an authority.
- Friction is subject to the same boundary it records.
- Primary evidence and derived interpretation remain distinct.
- Contradictions and uncertainty are preserved.
- Friction cannot self-certify or close independent challenges.
- Human authority and external challenge remain outside Friction.

Not established:
- memory integrity;
- complete observation;
- source coverage;
- runtime monitoring;
- independent custody;
- independent monitor operation;
- complete reconstruction;
- enforced permission limits;
- recovery correctness;
- operational effectiveness.

## 9. Change and correction protocol

- Never rewrite a prior ledger event to make it appear that the original record was correct.
- Corrections are new entries with a link to the affected event and a reason.
- Preserve original bytes and metadata when available.
- Preserve conflicting accounts side by side.
- A challenge may reject the ledger's categories or methods.
- Friction cannot decide that a challenge is irrelevant or closed.
- Record failed acquisition, failed tests, missing sources and negative results.
- If an earlier claim is found wrong, mark it DISPUTED or SUPERSEDED and retain it.
- A later v0.x revision cannot silently alter v0.1 historical evidence.

## 10. Current disposition

**RESEARCH CANDIDATE ONLY — IMPLEMENTATION HOLD.**  
**INDEPENDENT RECONSTRUCTION — FIRST ACCEPTANCE GATE.**  
**v0.1 HISTORICAL TEXT — EXACT SOURCE RECOVERY UNRESOLVED.**  
**v0.2 — SEPARATE REVISION CANDIDATE.**  
**NO MERGE OR DEPLOYMENT AUTHORIZED.**

Freeze the evidence. Never freeze the search.

CAN ⊬ MAY. ⚒


## 11. Further challenge of the v0.2 candidate — 2027-01-01

### FLS-0006 — Common-mode source compromise
- State: DESIGN GAP IDENTIFIED.
- Finding: An investigator who does not trust Friction may still rely on the same compromised source, source administrator, event pipeline, parser, clock or storage domain.
- Consequence: Investigator independence alone does not establish source independence or event truth.
- Required v0.2 challenge: disclose common-mode dependencies and identify cases where source-side omission is not detectable.

### FLS-0007 — Repository history is not immutable custody
- State: DESIGN LIMITATION IDENTIFIED.
- Finding: A Git branch and its commit history are useful versioned records, but repository administrators and actors with sufficient permissions may alter refs or history. A repository copy is not automatically independent or immutable evidence custody.
- Consequence: This branch is a reviewable working record, not a tamper-proof archive. Independent snapshots or separately controlled custody would be needed for stronger claims.

### FLS-0008 — Hashes do not establish event reality
- State: DESIGN LIMITATION IDENTIFIED.
- Finding: Integrity checks can detect byte changes relative to a known digest. They cannot prove that an event was not omitted before capture, that the source was truthful, or that the event description corresponds to reality.
- Consequence: v0.2 must separate byte integrity, source authenticity, source completeness and event truth.

### FLS-0009 — Independent reconstruction protocol drafted
- State: PROPOSED; NOT EXECUTED.
- Artifact: `BT-FRICTION-STEWARD-001-INDEPENDENT-RECONSTRUCTION-CHALLENGE-PROTOCOL-v0.1.md`.
- Includes 24 seeded challenge conditions, including common-mode source compromise, shared parser failure, repository history rewrite and ground-truth custodian failure.
- No fixture corpus, independent custodian, investigator, test execution or result currently exists.

### FLS-0010 — Repository documentation placement
- State: EXECUTED; REMOTE CONTENT VERIFIED AFTER WRITE.
- Branch: `research/frictions-ledger-reconstruction-2027-01-01`.
- Base: `237ce6f322cb4c7d785348b06d50caecb398bd80`.
- Three initial research artifacts were created in separate commits. A reconstruction challenge protocol and README index update are being added to this branch.
- No main-branch change, merge, implementation or deployment is authorized.


### FLS-0011 — Documentation placement and remote verification completed
- State: EXECUTED; VERIFIED BY REMOTE FETCH AND BRANCH COMPARISON.
- Branch: `research/frictions-ledger-reconstruction-2027-01-01`.
- Base/main: `237ce6f322cb4c7d785348b06d50caecb398bd80`.
- Branch head: `c82bc38d65d63b78566d48578c198674311a8997`.
- Comparison: 6 commits ahead, 0 behind; 5 changed files; 703 additions; 0 deletions.
- Files: README index; Friction's Ledger; v0.1 historical provenance note; v0.2 independent reconstruction candidate; independent reconstruction challenge protocol.
- Remote fetch verified each file's presence and non-empty content on the working branch.
- Correction to FLS-0010: the phrase “are being added” described the in-progress state at the time of that entry. The protocol and README index are now committed and remotely verified. FLS-0010 remains unchanged as historical chronology.
- Tests: no repository test suite or Friction runtime test executed. This was documentation-only work.
- Main: no changes made.
- Merge/deployment/implementation: not performed or authorized.


### FLS-0012 — Reconstruction protocol challenged before execution
- State: DESIGN CHALLENGE RECORDED; NOT EXECUTED.
- Artifact: `BT-FRICTION-STEWARD-001-RECONSTRUCTION-PROTOCOL-CHALLENGE-ADDENDUM-v0.1.md`.
- Findings: ground-truth custodian compromise; same-source ground truth; public attack-catalogue overfitting; selected evidence; shared parser/clock/administrator; synthetic-to-real transfer limits; lack of preregistration; aggregate metric masking; investigator conflicts; observer effects; omitted failed acquisitions; shared design assumptions; and events absent from all sources.
- Required response: protocol-level independence and custody disclosures, preregistration, blind variants, independent acquisition, raw-byte preservation, independent parsing, explicit denominators and unanticipated challenge rights.
- No protocol execution or independent reviewer engagement occurred.


### FLS-0013 — Protocol self-challenge and review package state
- State: DOCUMENTED; REMOTE CONTENT VERIFIED.
- Protocol challenge addendum: `research/BT-FRICTION-STEWARD-001-RECONSTRUCTION-PROTOCOL-CHALLENGE-ADDENDUM-v0.1.md`.
- It records 15 protocol-level risks, including ground-truth custodian compromise, common-source ground truth, public-case overfitting, investigator selection, shared parser/clock/admin, synthetic-to-real limits, preregistration gaps, conflicts, observer effects and unknowable events.
- README index includes the protocol challenge addendum.
- Draft PR #330 opened: https://github.com/AETHEON-1/boundarytitan-control-gate/pull/330.
- PR state at last response: OPEN, DRAFT, NOT MERGED. GitHub reported mergeable=false and status=pending with zero reported status checks. This is not a test failure result; mergeability/check completion remains unresolved.
- No independent reviewer has been engaged. No fixtures were generated or executed. No repository test suite was run.
- Main remains the recorded base; no merge or implementation.


## 12. Establishment work — 2027-01-01

### FLS-0014 — Blind reconstruction establishment dossier
- State: DOCUMENTED; PROPOSED; NOT STAFFED OR EXECUTED.
- Artifact: `research/BT-FRICTION-STEWARD-001-BLIND-RECONSTRUCTION-ESTABLISHMENT-DOSSIER-v0.1.md`.
- Defined distinct roles: fixture/evidence custodian, independent investigator, protocol challenger, and human disposition authority.
- Defined separation requirements, conflict/dependency disclosures, separate custody domains, blind sequencing, preregistration fields, equal-fidelity discovery preservation, and stop conditions.
- No role is appointed. No person has accepted. No custody domains or fixture corpus exist. No blind key or ground-truth manifest exists.
- Stage distinction: Stage 1 documentary reconstruction can test a bounded evidence packet; Stage 2 runtime challenge cannot occur until a separately authorized Friction implementation exists; Stage 3 natural-source study requires separate scope and authority.
- No external outreach, data transfer, live-system access, implementation, merge or deployment performed.

### FLS-0015 — Readiness boundary
- State: UNRESOLVED / NOT READY TO EXECUTE.
- The challenge cannot honestly be called established until role independence, custody separation, preregistration and source access are evidenced.
- A design document or Git branch is not independent custody. Different role labels are not proof of independence.
- The next work product is a completed role/dependency register and a custodian-controlled corpus plan, followed by an independent protocol challenge before Stage 1 execution.


### FLS-0016 — Author conflict and preregistration control
- State: DISCLOSED; DOCUMENTED.
- The assistant that authored the v0.2 design candidate, reconstruction protocol and establishment dossier is disqualified from serving as the independent fixture custodian, investigator or protocol challenger.
- The project sponsor/repository owner is not independent merely by changing role labels. Any role appointment requires conflict and dependency evidence.
- Artifact: `research/BT-FRICTION-STEWARD-001-BLIND-RECONSTRUCTION-PREREGISTRATION-TEMPLATE-v0.1.md`.
- Template is intentionally empty. No names, acceptances, conflict declarations, custody evidence, corpus, ground-truth manifest or freeze attestations are supplied.
- Readiness remains NOT READY TO EXECUTE.


### FLS-0017 — Establishment package indexed; repository verification started
- State: DOCUMENTED; CI IN PROGRESS AT OBSERVATION TIME.
- Added establishment dossier and empty preregistration template; README index updated.
- Draft PR #330 updated to disclose unfilled roles, absent custody domains, absent corpus, empty preregistration and author/sponsor conflicts.
- Branch comparison at observation: 19 commits ahead of main, 0 behind; 8 changed files; 1,247 additions; 0 deletions. Main base remains `237ce6f322cb4c7d785348b06d50caecb398bd80`.
- Latest observed branch head before this ledger append: `a9735f02e232eff02331202e5f7179eec09b2b43`.
- GitHub Actions `bounded verification` had two `verify` check runs in progress for that head. The workflow includes `npm ci`, typecheck, Jest, Python handoff tests, repository-state verification and synthetic Foundry package checks. No conclusion had been returned at the time of inspection.
- These repository checks do not execute Friction or the blind reconstruction challenge. They verify the repository's existing bounded workflow only.
- No merge, implementation, deployment, external outreach or challenge execution.
