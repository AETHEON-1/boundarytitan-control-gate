# BT-DIGITAL-INTEGRITY-001
## Source Custody Protocol v0.1

**Status:** YELLOW / PROPOSED PROCEDURE / EXECUTION INCOMPLETE  
**Scope:** Sources used by the BT-DIGITAL-INTEGRITY-001 incident register and associated discrepancy records.  
**Kernel:** CAN ⊬ MAY.  
**Related repository work:** PR #252 source-custody and adversarial-review workpaper; Issue #162 global omissions and specialist handoff contract.

---

## 1. Purpose

Establish a reproducible, challengeable chain from an external source to each claim in the incident register.

The protocol must preserve:

- The original source as acquired.
- Native metadata and version evidence.
- The retrieval path and time.
- Transformations and working copies.
- Source-to-claim mappings.
- Contrary and superseding sources.
- Failures, gaps, inaccessible records and uncertainty.
- Custody transfers and independent review.

A URL is a locator, not a custody record. A summary is not an original. A hash is not proof of truth or authorship. A repository commit is not independent source verification.

## 2. Separation of roles

The same preparer cannot independently certify the preparer's own source acquisition, completeness, or interpretation.

| Role | Responsibility | Prohibited claim |
|---|---|---|
| Evidence preparer | Discover sources, record candidate claims, map evidence, identify gaps and falsifiers | Independent custody or independent review |
| Source custodian | Acquire original source bytes directly, preserve metadata, hash, compare and issue custody receipt | Independent subject-matter validation unless separately qualified and assigned |
| Subject-matter reviewer | Challenge factual interpretation, classification, causal links, and falsifiers using original sources | Global completeness from a bounded sample |
| Human owner | Set scope, appoint reviewers, approve admissions and consequential dispositions | Delegation of final authority to preparer, custodian or reviewer |

The machine may prepare and organize. It may not self-certify. A successful tool call does not confer authority.

## 3. Source identity

Assign each source a stable identifier:

`BTDI-SRC-YYYYMMDD-NNN`

A source record must include:

1. Source ID.
2. Related incident ID(s) and claim ID(s).
3. Publisher / issuing institution.
4. Author or responsible issuing body.
5. Exact title.
6. Original publication date.
7. Updated/revision date and version, where available.
8. Canonical URL and final resolved URL.
9. Redirect chain.
10. Acquisition timestamp in UTC.
11. Retrieval method and tool/version.
12. HTTP status, response headers and MIME type, where available.
13. Original byte length.
14. SHA-256 digest of exact acquired bytes.
15. Native metadata and publisher identifiers.
16. Custodian identity and storage locator.
17. Access and transfer history.
18. Known limitations and exceptions.

Do not fabricate unavailable fields. Use explicit values such as NOT LOCATED, NOT ACQUIRED, NOT AVAILABLE, NOT CALCULATED, or UNKNOWN, with scope and date.

## 4. Acquisition procedure

For each source:

1. Resolve the canonical publisher location, not merely a search-result mirror.
2. Record the exact URL and redirect chain.
3. Acquire the original bytes directly from the publisher or responsible custodian, where legally and technically permitted.
4. Preserve the exact acquired bytes without normalization.
5. Record retrieval timestamp, response metadata, MIME type and byte length.
6. Calculate SHA-256 over the exact acquired bytes.
7. Preserve the original read-only.
8. Create a separate working copy for extraction, OCR, translation, redaction, annotation or analysis.
9. Hash the working copy separately and record the transformation.
10. Compare later versions with the acquired original; do not overwrite the earlier version.
11. Preserve failed retrieval attempts and explain the failure.
12. Issue a custody receipt and record storage location and access control.

A screenshot, copied excerpt, browser-rendered text or search snippet may be retained as a derivative observation. It must not be mislabeled as the original source bytes.

## 5. Source types and specific handling

### 5.1 Web pages
Preserve the response body, canonical URL, redirect chain, HTTP headers and retrieval timestamp. Dynamic pages require a dated snapshot. Record scripts or inaccessible content that may affect completeness.

### 5.2 PDFs and office documents
Preserve original bytes and native metadata. Record page count, file properties and embedded attachments where relevant. OCR and extracted text are derivatives, not replacements.

### 5.3 SEC and regulatory filings
Preserve the original filing and accession/document identifiers. Distinguish filing date, event date, amendment date and later disclosure. Do not treat a later amendment as if it were available at initial disclosure.

### 5.4 Government advisories
Preserve the issuing agency, joint-agency list, alert identifier, publication/revision date and full attachment. Separate advisory scope from individual facility-level incident facts.

### 5.5 Videos, audio and social posts
Preserve original URL, publisher/account, timestamp, captions/transcript and any available native media file. Record edits, deletions, mirrors and reposts. A repost is not the original.

### 5.6 Threat-actor claims and leaked files
Preserve as claims, not findings. Record the actor's exact statement and publication time. Do not infer successful exfiltration from a leak-site listing or stated volume. Any sample file must be handled with legal, safety and malware precautions and a separate custody record.

### 5.7 Intelligence and classified material
Do not seek, obtain or disclose material without lawful authorization. Record public claims about classified evidence separately from the underlying inaccessible material. NOT PUBLICLY AVAILABLE does not mean DOES NOT EXIST.

## 6. Source-to-claim mapping

Every material claim must have a stable claim ID and an exact proposition.

Allowed claim labels:

- OBSERVED: directly present in the preserved source.
- REPORTED: attributed to a named or described source.
- INFERRED: derived by analysis from one or more observations.
- DISPUTED: credible sources conflict.
- UNKNOWN: evidence does not establish the proposition.
- SPECULATIVE: a hypothesis awaiting evidence.

Each claim record must include:

- Claim ID and exact wording.
- Incident ID.
- Supporting source IDs and precise locations.
- Contrary source IDs and precise locations.
- Claim-level evidence classification.
- Attribution classification, if relevant.
- Machine-involvement classification, if relevant.
- Confidence rationale and scope.
- Known limitations.
- Named falsifier or defeating observation.
- Last review date and reviewer role.

Do not assign a source's confidence to every proposition in the document. One source can confirm that a statement was made while not independently proving the statement's underlying truth.

## 7. Incident classification separation

The source-custody record must not collapse these distinct dimensions:

- Event occurrence.
- Unauthorized access.
- Data access.
- Data acquisition or exfiltration.
- Data disclosure.
- Operational disruption.
- Physical consequence.
- Attribution.
- Machine involvement.
- Human direction or oversight.
- Containment.
- Recovery.
- Residual capability.
- Legal authority.

For example, a company can confirm unauthorized access while data exfiltration remains unknown; a government can issue an official attribution while the underlying forensic evidence remains unavailable; a provider can report recovery while customer-level integrity remains unverified.

## 8. Chain of custody

Every transfer records:

- Source ID and file identifier.
- Sending custodian.
- Receiving custodian.
- Date/time UTC.
- Transfer method.
- Digest before transfer.
- Digest after receipt.
- Byte length before and after.
- Storage location identifiers.
- Access permissions.
- Any discrepancy and its resolution status.

Matching hashes establish byte-level consistency between compared copies. They do not establish authenticity, truth, completeness, legality of acquisition, or independent verification.

## 9. Failure and correction handling

When a source is missing, altered, corrupted, inaccessible or disputed:

1. Preserve the last known state.
2. Record the event and date.
3. Identify what was and was not verified.
4. Preserve all available versions.
5. Record failed retrieval attempts.
6. Search for independent copies.
7. Preserve contradictions.
8. Never silently substitute a newer source.
9. Add a correction record referencing the prior claim.
10. Retain the earlier record and explain why it changed.

**NOT LOCATED ≠ DOES NOT EXIST.**  
**Preservation does not mean endorsement.**  
**Evidence integrity is not reality integrity.**

## 10. Independent custody receipt

The independent custodian must provide a receipt with:

- Custody receipt ID.
- Source IDs.
- Original filenames/URLs.
- Retrieval time and method.
- Byte lengths.
- SHA-256 digests.
- Native metadata captured.
- Storage location identifier.
- Custodian identity and role.
- Transfer history.
- Deviations and failed acquisitions.
- Signature or other independently attributable acknowledgment.

No independent custody receipt currently exists for the source set in this project.

## 11. Repository and storage boundaries

- Repository files are research records, not source originals unless explicitly identified as exact acquired artifacts.
- Do not place sensitive personal data, credentials, classified information, malware payloads or unlawfully obtained material in the public repository.
- Store original source bytes in an appropriately controlled evidence store; the repository should contain a manifest and permitted references.
- Record source snapshots and hashes without exposing restricted storage credentials or personal information.
- Repository placement does not grant authority to acquire, disclose, test, probe or publish external material.

## 12. Reuse of existing BoundaryTitan work

This protocol is project-specific and must not become a competing general custody doctrine.

Reuse and cross-reference:
- PR #252: `2026-12-13-global-consequence-custody-and-adversarial-review-v0.1.md`, especially role separation, exact-byte acquisition, hashing, custody receipt, and the explicit statement that preparer cannot independently attest to custody.
- Issue #162: submission contract for primary-source URLs, timestamps, hashes/revisions, OBSERVED/INFERRED/UNKNOWN/SPECULATIVE separation, counterexamples and independent receipts.
- Issue #254: identity, revocation, delegated access and independently verified recovery.
- Issue #260: dependency reconstruction, causal uncertainty and non-merging of separate incidents.

## 13. Current execution status

| Requirement | Status |
|---|---|
| Protocol drafted | COMPLETE |
| Existing #252 custody workpaper inspected | COMPLETE |
| Source inventory identified | PARTIAL |
| Original source bytes acquired for all sources | NOT COMPLETE |
| SHA-256 digests for all originals | NOT CALCULATED |
| Independent custodian appointed | NOT DONE |
| Custody receipts issued | NOT DONE |
| Independent source-to-claim review | NOT STARTED |
| Independent incident-classification challenge | NOT STARTED |

The protocol is a proposed method. It is not evidence that custody has occurred.

**The machine cannot certify itself. The government cannot simply certify the machine.**

**Freeze the evidence. Never freeze the search.**
