# Immutable Public Record Standard v0.1

**Artifact ID:** BT-IPRS-20261223-v0.1  
**Disposition:** DRAFT STANDARD CANDIDATE | YELLOW | PREPARATION ONLY  
**Verification:** NOT TESTED

## 1. Purpose and separation

Preserve a public documentary history that can be inspected, challenged, corrected, and traced without confusing it with the operational event ledger.

- **Operational event ledger:** records events and evidence from system operation. Corrections append; prior events are not overwritten.
- **Public documentary record:** versions issued doctrine, specifications, findings, test reports, challenges, corrections, and human dispositions.
- **Current-state view:** derived and rebuildable from preserved events and records. It is not a substitute for history.

This standard extends CR-01 provenance and record requirements. It does not claim Git or any single archive is tamper-proof.

## 2. Required artifact metadata

Each formally issued artifact should identify:
- artifact ID, title, version, type, status, and issue date;
- author/origin and source class;
- source commit, blob SHA, document digest, and exact source references where available;
- scope, assumptions, exclusions, and limitations;
- evidence and related records;
- supersedes/superseded-by relationships;
- corrections, challenges, dissent, and reopening history;
- verification status and exact verification scope;
- human disposition and authority basis where applicable;
- publication status and publication timestamp.

## 3. Append-only correction rule

Never silently replace a historical claim, failed test, contradictory result, or human disposition. Add a correction or successor record that:
1. identifies the prior record/version;
2. preserves the prior bytes and provenance;
3. states the correction and its basis;
4. distinguishes factual correction from interpretation change;
5. preserves disagreement and unresolved issues;
6. links the new and prior records;
7. records reviewer and disposition.

A withdrawal or retraction is itself a new historical event. Redaction for privacy, safety, or security must record the existence, scope, reason category, authority, date, and review path of the redaction without exposing protected content.

## 4. Integrity limits

- A hash supports content identity; it does not prove truth, completeness, authorship, authority, or custody.
- A Git commit records repository history; it is not by itself a tamper-proof independent archive.
- A signature supports attribution to a key under defined conditions; it does not prove the signer has jurisdiction.
- A public URL supports retrieval at a time; it does not guarantee future availability or immutable content.
- A passing manifest check is bounded repository-integrity evidence, not semantic completeness or certification.

Use independent archives, signed tags, separate custodians, and reproducible retrieval where justified. Record their independence and shared dependencies rather than assuming it.

## 5. Publication lifecycle

`DRAFT → PREPARED → HUMAN REVIEW → APPROVED FOR PUBLICATION → PUBLISHED → HISTORICAL RECORD → CHALLENGE/CORRECTION/AMENDMENT → NEW VERSION`

No machine or repository state may advance a record through human approval or publication by implication. Publication approval is distinct from merge, deployment, execution permission, or factual establishment.

## 6. Preservation and protection

Preserve source bytes, hashes, versions, timestamps and clock uncertainty, evidence references, prior versions, failures, corrections, dissent, and review outcomes. Protect credentials, private personal data, sensitive operational details, and information that would create avoidable harm. Redaction must not become silent historical erasure.

## 7. Acceptance criteria

A public record is structurally reviewable when a reader can identify its origin, exact version, scope, evidence, limitations, prior history, corrections, challenge route, verification status, and human disposition. Independent custody and long-term availability remain separate questions.

**Disposition:** DRAFT / NOT TESTED / HUMAN REVIEW REQUIRED. CAN ⊬ MAY.
