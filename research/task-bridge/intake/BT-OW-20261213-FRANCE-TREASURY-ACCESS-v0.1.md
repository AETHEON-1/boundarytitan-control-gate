# BT-OW-20261213-FRANCE-TREASURY-ACCESS-v0.1 | DG Trésor cyberattack and Microsoft-application vulnerability

**Status:** NONCANONICAL SPECIALIST INTAKE; SOURCE-REPORTED INCIDENT SUPPORTED UNDER STATED CONDITIONS; INDEPENDENT FORENSIC REVIEW NOT ESTABLISHED. Human disposition RESERVED.
**Lane:** Open-World Signals / government cybersecurity and incident response.
**Source task definition ID:** `6ae2b9d15f8481919d0cdff95cf9f06a`. **Execution run ID:** null / NOT EXPOSED. This is not a scheduled-run attestation.
**Observation:** 2026-12-13, America/Chicago; exact per-page retrieval seconds not instrumented.
**Event:** night of 2026-12-09 to 2026-12-10, Paris time, as stated by the ministry.
**Disclosure:** ministry press release dated 2026-12-11; public page dated 2026-12-12.

## Primary source and exact claim

1. French Ministry of Economy, Finance and Industrial and Digital Sovereignty, official press release: https://presse.economie.gouv.fr/acces-illegitime-au-systeme-dinformation-de-la-direction-generale-du-tresor/

The ministry states that a malicious actor exploited a recent critical vulnerability linked to a Microsoft application to access the Direction générale du Trésor information system during the night of 9–10 December. The ministry says its IT teams took defensive measures and placed some services offline preventively while investigating.

**Source quality:** primary affected-government disclosure. One source root; no independent forensic corroboration retrieved. The statement does not identify the application, CVE, affected versions, access path, actor, data accessed, exfiltration, persistence, affected records, or restoration time.

## First unsupported arrow

**Observed/source-reported:** exploitation of a recent critical Microsoft-application flaw → unauthorized access to the Treasury information system.

**First unsupported arrow:** defensive measures and preventive service isolation → all unauthorized access ceased, accepted downstream work was contained, and no copied data or residual access remained.

The public statement establishes neither the completeness of the access inventory nor sink-side proof of containment. No claim of data theft or attribution is made here.

## Consequence and authority trace

- **Affected surface:** DG Trésor information systems and the services taken offline; exact service and data scope UNKNOWN.
- **Potential human consequence:** interruption of public financial-administration services and possible exposure of government information; actual downstream harm NOT ESTABLISHED.
- **Consequence owner / system operator:** Direction générale du Trésor and the responsible French ministry.
- **Reported response holder:** DG Trésor IT teams. The ministry says defensive measures were taken; independent stop authority and technical effectiveness are NOT ESTABLISHED.
- **Deny / revoke / recovery:** application remediation, identity/session revocation, service isolation and restoration are relevant control surfaces; the public statement does not document their exact implementation or independent verification.
- **Reversibility:** service outage may be reversible; any data disclosure, if it occurred, would not be fully reversible.

## Contrary evidence, alternatives and limits

- No CVE or affected-version range was named in the retrieved statement; do not infer a specific Microsoft product or vulnerability.
- No attribution, exfiltration, persistence or victim count was disclosed.
- The preventive outage may reflect prudent containment rather than proof that the attacker retained access.
- A critical vulnerability does not by itself establish the scope or success of every attempted access.

## Bounded specialist question

**Discipline:** government incident response, enterprise application security, identity/access control and forensic evidence custody. Existing coordination: #162; the current #167 G05 mission is specifically scoped to other named incidents, so this note does not expand or assign that mission. Trail of Bits remains a selected security-review specialty under existing protocol, not a confirmed recipient. No contact or assignment occurred.

**Question:** What independent, time-bounded evidence would establish that every attacker-access path and accepted downstream operation was terminated after the reported isolation and remediation?

**Proposed falsifier, NOT EXECUTED:** an independently held service-side or identity-side receipt showing an unauthorized read, queue acceptance or sink commit after the claimed containment boundary would defeat complete-containment claims. Conversely, matched identity, application, queue and sink records showing no post-boundary effect would support containment only for those enumerated surfaces and the stated interval.

**Next evidence dependency:** an official technical advisory naming the affected application/version and vulnerability, plus an incident update or independently examinable access/containment record. No live probing, credentials or operational exercise.

**State:** PREPARED / NOT TESTED / SPECIALIST REVIEW PENDING / HUMAN DISPOSITION RESERVED. No doctrine admission, certification, closure, deployment or publication.


## Custody and disposition state | append-only correction | 2026-12-13

custodyAuthorized: true
mergeAuthorized: false
executionAuthorized: false
publicationOutsideRepoAuthorized: false
specialistReview: PENDING
humanDisposition: RESERVED
specialistHandoff: PREPARED
specialistSent: false
specialistAcknowledged: false

This custody state authorizes only the additive documentation already recorded on the existing draft branch. It does not admit doctrine, execute tests, contact or assign a specialist, change the draft state, merge, publish outside the repository, or deploy.


## Execution receipt correction | append-only | 2026-12-13

sourceTaskDefinitionId: 6ae2b9d15f8481919d0cdff95cf9f06a
executionRunId: a40fdfdf-d70c-8331-aa1b-c9f4ee19e97b
scheduledFor: 2026-12-13T14:28:29Z (2026-12-13 08:28:29 America/Chicago)
startedAt: 2026-12-13T14:31:17.192238Z (2026-12-13 08:31:17.192238 America/Chicago)
completedAt: null at readback
recordedStatus: in_progress at readback

This append-only correction supersedes the earlier null / NOT EXPOSED executionRunId statement. The source task definition ID and execution run ID are distinct. Completion, delivery and independent verification are not inferred from invocation.
