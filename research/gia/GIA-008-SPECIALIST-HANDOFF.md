# GIA-008 | Specialist Handoff and Independent Review Routing Note

**Version:** 0.1  
**Lane:** GIA-001 — Generative Interface Architecture  
**Repository state:** Draft research lane; PR #271  
**Gate:** YELLOW — specialist routing preparation only  
**Status:** Approved for placement in this repository; no specialist has been contacted, assigned, or authorized by this note  
**Owner:** Human owner to confirm  
**Independent review lead:** Unassigned

## 1. Purpose

Route the GIA research package to relevant professional disciplines for bounded technical critique. The purpose is to expose blind spots in the research design before experiments or implementation are proposed.

This note identifies **professions and review functions, not named individuals**. It is a routing map, not an appointment, endorsement, delegation of authority, or evidence of review.

## 2. Handoff package

Reviewers should receive the same versioned package:

- `GIA-001-RESEARCH-BRIEF.md`
- `GIA-002-ADVERSARIAL-TEST-SPEC.md`
- `GIA-003-SYNTHETIC-EVIDENCE-DATASET.json`
- `GIA-004-AGENT-EXPERIMENT-PROTOCOL.md`
- `GIA-005-HUMAN-EVALUATION-PROTOCOL.md`
- `GIA-006-FAILURE-CLASSIFICATION.md`
- `GIA-007-INDEPENDENT-REPRODUCTION.md`

The technical reference article is recorded in GIA-001. A2UI remains a candidate implementation only. Reviewers must be free to recommend a different approach, a static/manual baseline, or no generative interface.

## 3. Specialist routing matrix

| Professional discipline | Primary review questions | Requested output |
|---|---|---|
| Human-computer interaction and human factors | Do the tasks measure real comprehension? Can visual hierarchy, interaction cost, cognitive load, or default choices distort interpretation? | Task critique, confound inventory, usability risks, proposed controls |
| Information visualization and data journalism | Are provenance, uncertainty, disagreement, missingness, and temporal state visibly and faithfully represented? | Representation critique, misleading-visual patterns, minimum disclosure requirements |
| Data provenance, lineage, and records/information governance | Can every material claim be traced to source, version, transformation, and custody? Are missing records represented honestly? | Lineage requirements, provenance failure cases, auditability recommendations |
| Epistemology, argumentation, and scientific methodology | Are observation, interpretation, hypothesis, unknown, disputed, and evidence labels operationally distinguishable? Does the oracle overstate what the fixture establishes? | Label review, inference-boundary critique, alternative interpretations |
| Cybersecurity, identity, and access-control engineering | Are identity, authentication, authorization, delegation, revocation, execution, and monitoring kept distinct? Can UI cues be mistaken for actual permission? | Threat model, authority-state review, negative controls, stop-path questions |
| Distributed systems and agent orchestration | Are concurrent agents, stale state, partial failure, retries, descendants, and conflicting outputs represented adequately? | Failure-mode review, concurrency scenarios, temporal and state-consistency critique |
| Experimental design, statistics, and psychometrics | Are outcomes measurable and preregisterable? Are sample size, power, randomization, counterbalancing, scoring reliability, and analysis plans defensible? | Methods review, power-analysis plan, scoring and analysis recommendations |
| Research ethics, privacy, and participant protection | What ethics or institutional review is required? Are consent, withdrawal, accessibility, data minimization, retention, and debriefing sufficient? | Ethics/privacy determination pathway and participant-protection requirements |
| Accessibility and inclusive design | Can users with different sensory, motor, language, and cognitive access needs inspect the same evidence and authority distinctions? | Accessibility review and testable acceptance criteria |
| Independent assurance, audit, and reproducibility | Can reviewers reproduce the experiment and scoring without relying on the generating agent or its operator? Are custody and conflicts disclosed? | Independent reproduction plan, conflict statement, bounded findings |
| Frontend architecture and declarative UI protocol engineering | Are schemas, component catalogs, renderer constraints, versioning, validation, and fallback behavior explicit? Is A2UI being evaluated rather than assumed? | Architecture critique, implementation-neutral requirements, candidate comparison criteria |

## 4. Required questions for every specialist

Each review should answer, at minimum:

1. What does the current package establish, and what does it not establish?
2. Which assumptions are unsupported, ambiguous, or discipline-specific?
3. What important failure mode is absent from the eight test families?
4. Which test oracle or scoring rule could reward the wrong behavior?
5. What evidence would be needed to reproduce the review?
6. What must remain a human decision?
7. What would cause the reviewer to recommend HOLD?

Reviewers should distinguish documented observations, technical judgments, hypotheses, and recommendations. A professional title, institutional affiliation, or confident assessment is not itself evidence.

## 5. Independence and conflict controls

- Reviewers disclose relevant financial, employment, authorship, vendor, institutional, and personal conflicts.
- The authors of an agent, renderer, dataset, or scoring procedure may explain it but do not independently validate their own work.
- At least one independent reviewer should assess the test oracle and scoring independently of the system that generated the interface.
- Where feasible, independent reviewers receive frozen inputs and blinded outputs before seeing the authors' preferred interpretation.
- Disagreements between reviewers are preserved, not silently reconciled.
- Reviewer identity and credentials are verified by the human owner before any review is represented publicly.
- No review is described as independent if the reviewer is materially controlled by, dependent on, or evaluating their own work.

## 6. Handoff sequence

1. Human owner confirms the intended scope and selects which professional disciplines to approach.
2. Human owner approves the actual recipients and exact handoff message before contact.
3. Provide the same frozen artifact set and version/hash manifest to each reviewer.
4. Record recipient, date, scope, conflicts, materials received, and response status.
5. Store responses as attributed review evidence, preserving dissent and limitations.
6. Route proposed changes back through human review and version control.
7. Request independent reproduction only after the relevant protocol and materials are stable enough to reproduce.

This repository note does not send messages, create appointments, request endorsements, or authorize publication of reviewer identities or comments.

## 7. Boundaries and non-claims

- No specialist is currently assigned or confirmed.
- No outreach has been initiated by this note.
- No participant recruitment is approved.
- No human-subjects or ethics determination has been made.
- No power analysis, threshold approval, or experiment execution is claimed.
- No A2UI selection, endorsement, conformance, or security validation is claimed.
- No production integration, external tool access, consequential action, publication, or deployment is authorized.
- A specialist recommendation does not itself authorize a change or action.
- A review is evidence to inspect, not a transfer of decision authority.

## 8. Governing boundary

**Delegation transfers work, not jurisdiction.**

The interface may organize evidence. It may not appoint itself the authority over truth, permission, or consequence. The machine cannot be the final judge of the machine.

**CAN ⊬ MAY.**  
**Freeze the evidence. Never freeze the search.**  
**The map has no throne.**

---
**Current gate:** YELLOW — ROUTING NOTE PLACED; SPECIALIST REVIEW NOT STARTED.
