# BT-OW-20261213-EVE-LOGIN-CREDENTIAL-EXPOSURE-v0.1 | EVE account-data access through an exposed internal credential

**Status:** NONCANONICAL SPECIALIST INTAKE; AFFECTED-OPERATOR DISCLOSURE SUPPORTED UNDER STATED CONDITIONS; INDEPENDENT FORENSIC REVIEW NOT ESTABLISHED. Human disposition RESERVED.
**Lane:** Open-World Signals / identity, credential custody and downstream data access.
**Source task definition ID:** `6ae2b9d15f8481919d0cdff95cf9f06a`. **Execution run ID:** null / NOT EXPOSED. This is not a scheduled-run attestation.
**Observation:** 2026-12-13, America/Chicago; exact per-page retrieval seconds not instrumented.
**Event:** 2026-12-05.
**Discovery by operator:** 2026-12-09.
**Disclosure:** 2026-12-11.

## Primary source and exact claim

1. EVE Online Team / Fenris Creations, official security update: https://www.eveonline.com/news/view/important-eve-online-security-update-11-december-2026

The operator states that a third party obtained an internal credential for its login service from one of its websites and used it to collect account information at scale. The operator says most accounts had email addresses, account usernames and character names exposed; some accounts, mostly created before June 2019, also had full names and dates of birth exposed. The operator says the vulnerability was closed and the credential replaced on 2026-12-09, affected accounts and network addresses were blocked, and notification of the Icelandic Data Protection Authority was started.

**Source quality:** primary affected-operator disclosure. One source root; no independent forensic corroboration retrieved.

## Explicit negatives and unknowns

The operator states passwords and payment information were not involved, characters/assets/ISK were not directly affected, and it found no evidence of account takeover or publication of the data. These are operator-reported negatives, not independent verification.

Unknown: exact number of affected accounts; credential exposure mechanism and lifetime; full read scope; whether copies persist; whether any data was used privately; all downstream recipients; and independent evidence that credential replacement terminated every path.

## First unsupported arrow

**Observed/source-reported:** an internal login-service credential was obtained from a website and used for bulk account-data collection.

**First unsupported arrow:** closing the vulnerability and replacing the credential → all access paths and accepted downstream work stopped, all copies were contained, and no later use of the collected data occurred.

Credential rotation can prevent future use of that credential; it cannot retract data already copied. The source reports no evidence of account takeover, which is not equivalent to proof that the exposed data cannot be used for phishing, identity linkage or harassment.

## Consequence and authority trace

- **Affected surface:** EVE Online and EVE Vanguard account information.
- **Potential human consequence:** linkage between game identities, email accounts and, for some users, real-world names and dates of birth; increased targeted-phishing and privacy risk.
- **Consequence owner / service operator:** Fenris Creations. Individual account holders bear downstream privacy and phishing risk.
- **Reported response holder:** Fenris security and account teams. The operator reports credential replacement, vulnerability closure, blocking and notifications; independent stop effectiveness is NOT ESTABLISHED.
- **User-facing mitigation reported by operator:** enable 2FA on EVE and email accounts, avoid reused passwords, and do not trust messages merely because they know character or real names. These measures reduce account-takeover risk; they do not undo the disclosure.
- **Reversibility:** credential rotation and account hardening are reversible operational controls; disclosure of copied identity data is not fully reversible.

## Contrary evidence, alternatives and limits

- No passwords or payment details were reported exposed.
- No evidence of account takeover or public publication was reported by the operator.
- No actor attribution is supported.
- The public statement does not establish that the data was used after disclosure or that all downstream copies were found.

## Bounded specialist question

**Discipline:** identity and access management, credential lifecycle, incident response and data-access forensics. Existing references: #127 enforcement-arrow handoff and #162 coordination; neither is amended or assigned. Trail of Bits remains a selected security-review specialty under existing protocol, not a confirmed recipient. No contact or assignment occurred.

**Question:** What independently held evidence would show that the replaced login-service credential and every derivative session, queue, cache or delegated access path could no longer produce account-data reads after 2026-12-09?

**Proposed falsifier, NOT EXECUTED:** any authenticated post-rotation read attributable to the exposed credential or a derivative session would defeat complete revocation. A matched operator-side identity, application and data-sink record set showing no post-rotation reads would support only the enumerated systems and observation interval.

**Next evidence dependency:** an operator technical update, regulator filing or independently examinable access/rotation records. No live probing, credential use or account action.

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
