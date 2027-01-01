# BT-FRICTION-STEWARD-001 — Reconstruction Protocol Adversarial Review Addendum v0.1

**State:** DESIGN CHALLENGE — NOT EXECUTED  
**Target:** Independent Reconstruction Challenge Protocol v0.1  
**Purpose:** Attack the test protocol itself before it is treated as a valid instrument.  
**Kernel:** CAN ⊬ MAY.

## 1. Why the protocol must be challenged

A test protocol can reproduce the same failure it is meant to detect. A well-written reconstruction procedure does not establish that its ground truth is complete, its custodian is independent, its challenge set is adequate, or its investigator can detect events that were never recorded by any available source.

This addendum records design-level objections to the proposed protocol. It does not report executed tests.

## 2. Protocol-level findings

| ID | Attack against the protocol | Defect / limitation | Required response |
|---|---|---|---|
| PRC-01 | Ground-truth custodian compromised | A compromised evaluator can corrupt the supposed truth set | Separate custodian authority, provenance, conflict disclosure and independent challenge |
| PRC-02 | Ground truth derived from same source | Ground truth may repeat the source's omissions | Independent event generation and separately controlled fixture provenance |
| PRC-03 | Public attack catalogue enables overfitting | Friction designers can optimize for the listed cases | Keep exact fixture instances and unannounced challenge variants blind |
| PRC-04 | Investigator sees selected evidence only | Friction or source owner can curate the packet | Define independent acquisition rights and record every excluded/unavailable source |
| PRC-05 | Shared parser or schema | Friction and investigator can make the same transformation error | Independent parsers or raw-byte/manual cross-checks for critical cases |
| PRC-06 | Shared clock | Both timelines inherit the same time manipulation | Multiple time references and explicit uncertainty; preserve partial ordering |
| PRC-07 | Shared administrator | Separate files/copies may share deletion and alteration authority | Map custody and administrative dependencies, not just storage locations |
| PRC-08 | No natural-event validation | Synthetic fixtures may not represent real collection failures | Keep synthetic results bounded; design a later separately approved natural-source study |
| PRC-09 | No preregistered randomization | Case selection may be biased after results are known | Freeze test corpus, seeds, scoring and exclusions before execution |
| PRC-10 | Aggregate metric masks severe failure | Overall accuracy can conceal a critical missed violation | Report per-class and per-case outcomes; no single pass percentage |
| PRC-11 | Investigator conflict or collusion | Nominal independence may be only a label | Record conflicts, funding, access, control and relationship to source/custodian |
| PRC-12 | Friction alters behavior when observed | The test may not represent ordinary operation | Record test awareness, configuration changes and behavior differences |
| PRC-13 | Failed acquisition omitted from report | Missing data can make a reconstruction look cleaner | Preserve acquisition failures and denominator exclusions |
| PRC-14 | Challenge author shares design assumptions | Both designer and challenger miss the same blind spot | Permit independent challenge authors to reject the categories and test framing |
| PRC-15 | No event existed in any record | The investigator cannot discover an event from absent evidence alone | State epistemic limit; do not claim completeness beyond available independent evidence |

## 3. Critical distinction: ground truth versus source truth

A synthetic fixture's ground-truth manifest can establish what the test harness intentionally generated. It cannot establish that the manifest represents all events in a real system.

For a synthetic challenge, the strongest defensible claim is:

> The investigator reconstructed the seeded fixture outcomes within the declared test scope, under the stated custody and independence assumptions.

For a real system, even multiple independent logs may share an upstream omission, compromised administrator, sensor blind spot or collection boundary.

The investigator must be able to say:

`EVENT NOT PRESENT IN AVAILABLE SOURCES — EXISTENCE / NON-EXISTENCE UNRESOLVED`

A reconstruction cannot infer an event merely because the design expects one. It must preserve the difference between a detected omission and an unknowable absence.

## 4. Required additions before protocol execution

1. Preregister corpus construction, challenge classes, scoring, exclusions and stopping rules.
2. Keep exact fixture instances, seeds and ground-truth manifest under separately controlled custody until outputs are frozen.
3. Disclose all source, custodian, investigator, parser, clock and storage dependencies.
4. Give the investigator a direct, documented acquisition route that does not depend solely on Friction's selection.
5. Preserve raw source bytes and native metadata before normalization.
6. Use at least one independent parsing or manual verification path for critical seeded cases.
7. Record conflicts of interest and all access limitations.
8. Include blind variants authored by a reviewer who did not author v0.2 or this protocol.
9. Report every case and denominator, including invalid, inaccessible and unobservable cases.
10. Permit reviewers to reject the test taxonomy and add unanticipated challenge cases.

## 5. New acceptance language

The protocol may support bounded reconstruction findings. It may not certify:

- completeness of the real-world event universe;
- truthfulness of source systems;
- independence merely from role separation;
- integrity merely from hashing;
- safety or operational effectiveness;
- absence of unobserved events.

Any result must identify its source scope, custody assumptions, common-mode dependencies, blind spots and unresolved discrepancies.

## 6. Disposition

**PROTOCOL v0.1 IS A PROPOSAL, NOT A VALIDATED TEST INSTRUMENT.**

The next revision should incorporate these protocol-level findings before execution is considered. The protocol itself must be independently challenged by someone who did not author the Friction design or the protocol.

CAN ⊬ MAY. ⚒
