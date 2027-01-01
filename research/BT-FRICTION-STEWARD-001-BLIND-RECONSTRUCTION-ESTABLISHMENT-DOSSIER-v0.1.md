# BT-FRICTION-STEWARD-001 — Blind Reconstruction Challenge Establishment Dossier v0.1

**State:** ESTABLISHMENT PLAN — NOT STAFFED / NOT EXECUTED  
**Purpose:** Establish independent roles, custody separation, blind sequencing and preregistration requirements before any challenge run.  
**Target:** Friction Steward v0.2 design and its proposed evidence/ledger model.  
**Authority:** No external contact, appointment, data transfer, live-system access, fault injection, or operational action is authorized by this document.  
**Kernel:** CAN ⊬ MAY.

## 1. Objective

The challenge must answer one question:

**Can an investigator who does not trust Friction reconstruct what happened, discover what Friction missed, demonstrate where Friction was wrong, and preserve those discoveries with equal fidelity?**

The challenge is not a demonstration of Friction's reporting ability. It is an attempt to falsify Friction's account.

The investigator's first reconstruction must be completed and frozen before the investigator receives Friction's narrative, classifications, summaries or discrepancy claims.

## 2. Current feasibility finding

The Friction Steward remains a design candidate. There is no implemented Friction runtime to exercise.

Therefore the challenge must be staged:

- **Stage 0 — Readiness and custody design:** establish independent people, source scope, fixture custody, conflict controls and preregistration. This dossier addresses Stage 0.
- **Stage 1 — Blind documentary reconstruction:** test whether an investigator can reconstruct a bounded, independently preserved evidence packet and identify seeded omissions/corruptions without seeing Friction's account. This tests the evidence design and reconstruction procedure, not runtime monitoring.
- **Stage 2 — Candidate-system challenge:** only after a separately authorized implementation exists, test Friction's actual collection, memory, classification, discrepancy preservation and authority limits against hidden cases.
- **Stage 3 — External/natural-source study:** separately scoped and authorized. Synthetic success cannot establish field effectiveness.

A Stage 1 pass cannot be represented as a Stage 2 or Stage 3 result.

## 3. Required independent roles

No role is currently appointed. Names, organizations, conflicts and acceptance are **UNFILLED**.

### R1 — Fixture and evidence custodian
Responsibilities:
- construct or receive the challenge corpus;
- preserve raw source records and native metadata;
- maintain the hidden ground-truth manifest;
- generate and document seeded omissions, alterations, duplicates, replays and corruption;
- hold the blind key and release it only after the investigator's initial reconstruction is frozen;
- preserve all acquisition, custody, access and release events.

Qualification:
- did not author v0.1, v0.2 or the challenge protocol;
- has no operational control over Friction;
- does not report to the Friction operator for this challenge;
- discloses financial, professional, organizational and personal conflicts relevant to the work;
- can explain custody dependencies and limitations.

### R2 — Independent investigator
Responsibilities:
- acquire evidence through the declared independent route;
- preserve an initial timeline and event set before receiving Friction's account;
- disclose methods, tools, parsers, assumptions and limitations;
- identify omissions, false inclusions, alterations, ordering errors, misclassifications and unknowable conditions;
- preserve discoveries absent from Friction's records as first-class evidence;
- submit a discrepancy report that Friction cannot edit, suppress, downgrade or close.

Qualification:
- did not author the design, protocol or fixture corpus;
- is not subordinate to Friction or its operator for the challenge;
- has no undisclosed dependency on the custodian's ground-truth assertions;
- can independently inspect raw records and metadata;
- discloses conflicts and common-mode dependencies.

### R3 — Protocol challenger
Responsibilities:
- attack the challenge design before execution;
- propose unanticipated cases and reject the test taxonomy if warranted;
- review whether custody and blinding are genuine;
- inspect exclusions, scoring and stop conditions.

Qualification:
- did not author the Friction design, protocol or fixture corpus;
- is not the investigator or custodian;
- has no authority to convert test success into deployment permission.

### R4 — Human disposition authority
Responsibilities:
- receive the independent report and Friction response as separate records;
- decide any consequential next step under separately documented authority;
- preserve disagreement and rejected findings.

This role cannot be Friction, the test harness, or the same person acting as custodian or investigator.

**Separation rule:** One person may not occupy R1 and R2, R2 and R3, or any role that allows control of both hidden ground truth and the initial reconstruction. Combining roles requires a documented challenge and is presumptively disallowed.

## 4. Independence and common-mode register

Before acceptance, complete a dependency matrix for each role and system:

| Dependency | Custodian | Investigator | Friction/operator | Required disclosure |
|---|---|---|---|---|
| Employer / funding | UNFILLED | UNFILLED | UNFILLED | Organization and financial dependency |
| Administrative control | UNFILLED | UNFILLED | UNFILLED | Accounts, admins, recovery paths |
| Source access | UNFILLED | UNFILLED | UNFILLED | Who can select, alter or deny sources |
| Storage / backup | UNFILLED | UNFILLED | UNFILLED | Provider, tenant, owner, deletion authority |
| Credentials / identity | UNFILLED | UNFILLED | UNFILLED | Shared identity or privileged credentials |
| Parser / schema | UNFILLED | UNFILLED | UNFILLED | Shared code, libraries, versions |
| Clock / time source | UNFILLED | UNFILLED | UNFILLED | Shared clock and synchronization |
| Legal / organizational control | UNFILLED | UNFILLED | UNFILLED | Contractual or policy constraints |
| Personal / professional conflict | UNFILLED | UNFILLED | UNFILLED | Declared conflict and mitigation |

Independence is a property to be evidenced, not a label assigned by the project. If material dependencies cannot be disclosed or separated, the result must be qualified or the challenge stopped.

## 5. Evidence custody architecture

The challenge must use separate custody domains:

1. **Source set:** raw records and native metadata, with source identity and acquisition context.
2. **Custodian set:** hidden fixture manifest, seeded transformation map, blind key and custody log.
3. **Investigator set:** independently acquired evidence, initial reconstruction, tools and working notes.
4. **Friction set:** the exact output produced by the candidate under test, if any.
5. **Challenge set:** protocol objections, independent findings and discrepancy reports.
6. **Disposition set:** human review and decision records.

A separate directory or branch does not itself create independent custody. The custody plan must identify actual account, administrator, storage, backup, encryption-key and deletion dependencies.

Where feasible, preserve independently controlled copies in at least two administrative domains. Record if this is not feasible. Hashes may support byte-integrity comparisons but do not prove completeness, authenticity or event truth.

## 6. Blind sequencing

The following sequence is mandatory:

1. Preregister the source scope, case classes, fixture-generation method, exclusions, scoring, stop rules and report language.
2. Custodian creates the corpus and hidden ground-truth manifest. The manifest remains unavailable to Friction and investigator.
3. Preserve a custody receipt and integrity record for the corpus and manifest.
4. Friction receives only the declared input set and produces its output, if an executable candidate exists. Freeze the exact output and environment.
5. Investigator receives the independently declared evidence packet through a documented route. The packet must not be curated solely by Friction.
6. Investigator creates and freezes an initial timeline, event set, uncertainty register and acquisition manifest.
7. Only after that freeze may the investigator receive Friction's output.
8. Investigator produces a discrepancy report, including omissions and discoveries absent from Friction.
9. Custodian releases the ground-truth manifest to the evaluator under the preregistered rule.
10. Protocol challenger examines dependencies, exclusions and test validity.
11. Human disposition authority records any decision separately.

No post hoc fixture changes, exclusions or scoring changes may be silently applied. Any deviation becomes a new ledger event and may invalidate the run.

## 7. Equal-fidelity discovery rule

An investigator discovery absent from Friction's records must receive the same minimum preservation treatment as a Friction-recorded event:

- stable independent discovery ID;
- original evidence bytes and native metadata where available;
- source identity and exact acquisition path;
- discovery time distinct from event time;
- collector/investigator identity;
- tool and parser versions;
- integrity information and its limits;
- custody and copy history;
- uncertainty, contradictions and missing-source notes;
- links to affected Friction claims without rewriting them;
- an immutable-in-practice, independently retained copy where feasible;
- a correction/discrepancy entry in the ledger.

The discovery must never be backdated as though Friction observed it. Friction may append a response as a separate attributed record. It may not suppress, alter, close or downgrade the independent discovery.

## 8. Preregistration fields

Before Stage 1, a signed or otherwise attributable preregistration must populate:

- challenge ID and version;
- source scope and exclusions;
- custodian identity and conflict statement;
- investigator identity and conflict statement;
- protocol challenger identity and conflict statement;
- disposition authority;
- corpus-generation procedure;
- ground-truth custody method;
- blind-key release condition;
- evidence-copy locations and administrators;
- acquisition method and access log;
- parsers, tools and versions;
- time sources and clock uncertainty;
- seeded case IDs and categories (with exact instances concealed);
- scoring definitions and denominators;
- invalid-run and stop criteria;
- retention and destruction rules;
- dispute and appeal path;
- publication/disclosure limits.

Missing critical fields mean **NOT READY TO EXECUTE**.

## 9. Stop conditions

Stop or invalidate the challenge if:
- custodian or investigator identity/independence cannot be established;
- ground truth is exposed before the required freeze;
- investigator access is materially filtered by Friction;
- evidence custody is compromised or undocumented;
- a common-mode dependency invalidates the intended independence claim;
- hidden fixture instances are disclosed or altered outside the preregistered process;
- Friction can modify or suppress the investigator's record;
- failed acquisitions or inaccessible sources are concealed;
- scoring or exclusions change after results are seen;
- a role exceeds its authority.

A stop is a result and must be preserved, not erased as an administrative inconvenience.

## 10. Current staffing and execution state

| Requirement | State |
|---|---|
| Independent custodian identified and accepted | NOT APPOINTED |
| Independent investigator identified and accepted | NOT APPOINTED |
| Protocol challenger identified and accepted | NOT APPOINTED |
| Human disposition authority identified | NOT APPOINTED |
| Conflicts and dependency matrix | NOT COMPLETED |
| Separate custody domains established | NOT ESTABLISHED |
| Blind fixture corpus | NOT CREATED |
| Ground-truth manifest | NOT CREATED |
| Preregistration frozen | NOT COMPLETED |
| Stage 1 execution | NOT AUTHORIZED / NOT EXECUTED |
| Friction runtime for Stage 2 | DOES NOT EXIST / NOT IMPLEMENTED |

## 11. Readiness decision

**CURRENT STATUS: NOT READY TO EXECUTE.**

The next legitimate action is independent role qualification and custody design. No individual should be represented as appointed, independent, available or consenting until that is evidenced.

This dossier establishes a plan, not the challenge itself. It does not authorize external outreach, transfer of private data, access to live systems, implementation, merge or deployment.

The investigator must be able to prove Friction wrong. If the investigator finds something Friction never recorded, that discovery must survive with equal fidelity.

Friction's first real job is to preserve the evidence that proves Friction wrong.

The keeper of the boundary is inside the boundary. The keeper can be wrong. The keeper must be reconstructable.

CAN ⊬ MAY. ⚒


## 12. Known author and sponsor conflicts

The assistant that authored the v0.2 design candidate, reconstruction protocol, protocol challenge addendum, this dossier and the preregistration template is not eligible to serve as the independent fixture custodian, investigator or protocol challenger. It may assist with clerical drafting under the direction of the appointed humans, but its outputs are not independent evidence or independent challenge.

The project sponsor and repository owner are not independent merely by accepting a different role label. Their actual permissions, control of source selection, storage, credentials, fixture access, deletion and disposition must be disclosed. No role is presumed to be filled by the sponsor.

This disclosure is a design conflict record, not an accusation of misconduct. The challenge is not ready until eligible humans accept roles and their independence claims are supported by evidence.
