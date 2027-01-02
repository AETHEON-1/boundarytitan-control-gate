# BT-DIGITAL-INTEGRITY-001
## Independent Custodian Intake and Appointment Specification v0.1
**Date:** 2027-01-01
**Status:** PROPOSED INTAKE REQUIREMENTS / NO CUSTODIAN APPOINTED / NO CONTACT MADE

## 1. Purpose

Provide a separate, accountable path for acquiring original public institutional records and issuing independently attributable custody receipts for BT-DIGITAL-INTEGRITY-001.

This is not a general custody doctrine amendment. It applies the existing Source Custody Protocol v0.1 and the role-separation work already referenced in PR #252.

## 2. Role boundary

The evidence preparer may identify source candidates, preserve locators, draft acquisition specifications and compare returned records.

The independent custodian must:
- Be separately identified from the preparer.
- Disclose organizational, financial, personal and prior-work conflicts.
- Acquire originals directly from the issuing institution or authorized source.
- Preserve exact bytes and native metadata.
- Maintain a read-only original and separate working copy.
- Calculate and record SHA-256 over the exact acquired bytes.
- Issue an independently attributable custody receipt.
- Record unsuccessful acquisitions and deviations without silently substituting mirrors.
- Permit a second person to verify receipt and digest.

The custodian does not thereby become the subject-matter reviewer, legal decision-maker, incident classifier or authority to publish.

## 3. Minimum qualification and independence checks

Before appointment, obtain and preserve:

1. Legal identity and organizational affiliation.
2. Relevant digital-evidence acquisition and preservation experience.
3. Documented chain-of-custody procedures.
4. Secure storage, access-control and retention practices.
5. Ability to preserve native metadata and acquisition context.
6. Conflict-of-interest disclosure covering relevant agencies, vendors, litigants, contractors and project participants.
7. Statement of any financial or contractual relationship with the source institution.
8. Agreement that the custodian will report failures, uncertainty and deviations rather than certify completeness.
9. Agreement that no source will be altered, normalized, redacted or transformed in the preserved original.
10. Agreement that custody does not confer permission to access classified, restricted, personal or otherwise unlawfully held material.

A certification, accreditation, professional title or vendor status is evidence to evaluate, not automatic proof of independence or competence.

## 4. Proposed acquisition batches

### Batch A — public institutional originals
- UN A/HRC/63/61 official PDF.
- PM&C Australian Rapid Review official PDF and appendices.
- Official FBI / EPA / CISA / NSA advisories.
- SEC filings for River Financial, IBC and Third Coast.
- Massachusetts-hosted Centennial and Travis County notices.
- French CERT-FR report and EFS notice.
- Official House Judiciary and Senate oversight letters.

These records can be acquired from public issuing repositories, subject to preserving the exact response and metadata. A preparer download is not an independent custody event.

### Batch B — agency-held originals requiring records processes
- DMDC September 18 notice and population reconciliation.
- Texas OAG BR-0005555 individual filing and all attachments/amendments.
- FBI report to Congress and FBIJobs forensic/patch records.
- FBI NCIC incident scope and forensic records.
- CENTCOM Minab command investigation and target records.
- USSOCOM/SOCPAC Chinese-vessel intelligence, source, dissemination and after-action records.
- Services Australia / ASD original forensic and evidence inventory records.

The four request drafts already preserved are unsent and unpopulated. A custodian cannot bypass lawful agency access processes or submit a request on behalf of the owner without separately documented authority.

### Batch C — private-source originals and technical records
- Hugging Face native technical timeline and original technical records.
- OpenAI original technical report and releasable logs.
- METR/Redwood data and methods appendices.
- FIS/recipient Certificate of Destruction and deletion evidence.
- River Financial and other issuer/customer notices.

These require lawful access from the organization or authorized public filing route. Do not infer that a publicly viewable summary grants access to underlying customer or security records.

## 5. Custody receipt minimum fields

Each receipt must include:
- Unique receipt ID.
- Source ID and incident/claim mapping.
- Issuer, title, original filename and canonical URL.
- Retrieval timestamp in UTC.
- Retrieval method, tool/software version and operator.
- HTTP status, redirect chain, headers and MIME type where applicable.
- Byte length and SHA-256 digest.
- Native metadata preserved and metadata not available.
- Original storage locator and access-control statement.
- Working-copy identifier and transformation history.
- Custodian identity, role and conflict disclosure reference.
- Transfer events and before/after digest checks.
- Deviations, errors, missing pages/attachments and unresolved issues.
- Independent verifier identity and verification result, if performed.

A matching digest demonstrates byte consistency between compared copies. It does not establish authorship, authenticity, completeness, truth, lawful acquisition or the accuracy of an incident claim.

## 6. Appointment gate

**Current state:** NO CUSTODIAN APPOINTED.

The preparer may identify and assess candidates, but must not select or represent a candidate as independent without a human owner's appointment decision and a recorded conflict review.

No candidate has been contacted. No engagement, payment, transfer of data or external commitment has occurred.

## 7. Stop conditions

Hold acquisition if:
- The source is classified, restricted or requires access not lawfully authorized.
- A candidate cannot disclose relevant conflicts.
- Original bytes cannot be distinguished from a rendered or transformed copy.
- Acquisition would expose protected personal data in an uncontrolled location.
- The custodian proposes to certify completeness without access to the source system or full record set.
- The custodian is also asked to validate their own interpretation as independent review.
- A source's authenticity or provenance is uncertain and cannot be accurately described.

## 8. Disposition

**PROPOSED / NOT APPOINTED / NOT CONTACTED / NO ORIGINALS ACQUIRED / NO DIGESTS / NO RECEIPTS**

This specification prepares the custody handoff. It does not execute one.

**Capability does not entail permission. Freeze the evidence. Never freeze the search.**
