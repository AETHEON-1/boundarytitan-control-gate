# BT-ACQ-UKAISI-2026-001 — Official PDF Acquisition & Provenance: Specialist Handoff

**Version:** 0.1  
**Prepared:** 2026-12-20  
**Lane:** Public-source acquisition / publication integrity / network retrieval / document provenance / independent AI-security evaluation  
**Linked incident:** `BT-INCIDENT-UKAISI-2026-001`  
**AISI incident reference:** `INC-2026-07-28-01`  
**Disposition:** YELLOW — INDETERMINATE / INVESTIGATION OPEN  
**Operational mode:** READ-ONLY / RETROSPECTIVE  
**Routing state:** PREPARED / NOT SENT  
**Repository state:** ADDITIVE HANDOFF ONLY  
**Kernel:** CAN ⊬ MAY

> **The central question remains: Is the source unavailable, or are our instruments unable to reach it?**

## 1. Purpose

This handoff requests independent, technically competent examination of the availability, acquisition path, integrity, completeness, and reproducibility of the UK AI Security Institute (AISI) technical incident report associated with incident `INC-2026-07-28-01`.

The public AISI incident disclosure links to a PDF described as the technical report. Repeated attempts in the current retrieval environment have not acquired the PDF. A separate official UK Parliament written answer also refers to the technical report, but that reference is not a copy of the report and does not establish that its underlying contents can be independently inspected.

This handoff is designed to distinguish among:
1. The source document or publication endpoint being unavailable.
2. The source being available while a particular retrieval environment, resolver, browser, network route, or tool cannot reach it.
3. The PDF being reachable but changed, incomplete, redirected, or otherwise different from the document originally cited.
4. The report being available, but its event tables or per-sample appendix not being present in the accessible version.

No one of these explanations is assumed.

## 2. Central question and required distinctions

**Is the source unavailable, or are our instruments unable to reach it?**

Keep these distinctions intact:

- Source unavailable ≠ retrieval channel unavailable.
- Retrieval failure ≠ publication failure.
- Publication availability ≠ document integrity.
- Document accessibility ≠ document completeness.
- Document accessibility ≠ independent verification.
- A secondary account of a report ≠ inspection of the primary report.
- Repeated secondary reporting ≠ independent confirmation of the underlying events.
- A successful download ≠ proof that the downloaded file is the authoritative or complete version.

An inaccessible document does not establish concealment, deletion, censorship, deliberate restriction, or an AISI infrastructure failure. An official page that continues to link to a PDF does not establish that the PDF can be independently retrieved.

## 3. Source and acquisition record

### 3.1 Official source locations

**AISI incident disclosure:**  
https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing

**PDF destination currently linked from the AISI publication:**  
https://cdn.prod.website-files.com/663bd486c5e4c81588db7a1d/6a724858f7db25c81487016d_Security%20Incident%20INC-2026-07-28-01.pdf

**Official UK Parliament reference:**  
The written answer dated 2 November 2026 refers to the technical report published by AISI on 4 August and describes it as containing details of detection, containment, response, and notification timelines. It is an official reference to the report, not a substitute copy of the report.  
https://questions-statements.parliament.uk/written-questions/detail/2026-10-27/38609/

### 3.2 Retrieval observations available at handoff preparation

| Check | Observation | Disposition |
|---|---|---|
| AISI incident publication | Accessible in the current retrieval environment | ESTABLISHED |
| PDF link on official publication | Link remains present and points to the CDN destination above | ESTABLISHED |
| Direct PDF retrieval | Attempt returned an internal retrieval error | FAILED in this environment |
| PDF retrieval by following publication link | Same destination could not be acquired | FAILED in this environment |
| Independent official reference | UK Parliament written answer refers to the technical report | ESTABLISHED |
| Separate network and browser test | Not performed by this retrieval environment | NOT TESTED |
| Raw HTTP status and response headers | Not captured | NOT TESTED |
| DNS resolver answers and resolution path | Not captured | NOT TESTED |
| Alternative AISI-controlled PDF host | None located during the bounded search | INDETERMINATE |
| Original PDF bytes | Not acquired | NOT TESTED |
| SHA-256 of original PDF | Cannot be calculated without original bytes | NOT TESTED |
| Page count, event tables, per-sample appendix | Not inspected | NOT TESTED |

**Interpretation limit:** the available observations establish a retrieval failure in one environment. They do not establish that the source is unavailable to other users or networks.

### 3.3 Provenance state

No original PDF bytes are currently in custody for this investigation. No hash, file size, page count, metadata, document version, or appendix completeness claim is established. No secondary mirror is accepted as an authoritative substitute.

## 4. Specialist work packages

Specialists are asked to challenge the acquisition record and return reproducible observations. These are role requests, not claims that any named person has accepted an assignment or has already reviewed the report.

### R1 — AISI publication / document custodian

**Target:** AISI team responsible for the incident disclosure and technical report publication.

**Questions**
1. Is the complete technical report for incident `INC-2026-07-28-01` still publicly available?
2. Is the PDF destination linked from the incident disclosure still the current authoritative version?
3. Has the PDF been moved, replaced, revised, or republished since its original release?
4. Is there an alternative AISI-controlled download location?
5. Does the publicly accessible version include all event tables, sample identifiers, model attributions, and the per-sample appendix?
6. Can AISI provide the document's publication date, revision history, file size, page count, and SHA-256 hash, if maintained?
7. Can AISI confirm that independent researchers may retrieve the report without special access or authorization?

**Requested return**
- Direct authoritative download URL or explanation of the correct access route.
- Confirmation of version and completeness.
- Document metadata and hash, if available.
- Any known publication or access issue, with dates and scope.
- Clear distinction between what AISI can confirm and what it has not checked.

### R2 — Independent network, DNS, and web-delivery specialist

**Target:** Network operations, DNS, CDN, web reliability, or digital-forensics specialist with access to a genuinely separate network and browser.

**Questions**
1. Does the hostname resolve through the specialist's ordinary configured DNS resolver?
2. What A, AAAA, and CNAME answers are returned, and when?
3. Does the PDF URL respond to a HEAD request and a normal GET request?
4. What are the HTTP status, redirect chain, response headers, content type, content length, TLS result, and final URL?
5. Does the result differ between a separate ISP/mobile network and the original retrieval environment?
6. Does the result differ between browser retrieval and command-line retrieval?
7. Is the failure reproducible, intermittent, resolver-specific, region-specific, or limited to one tool?
8. Does the server return an HTML error page, an access-control response, a redirect, an empty response, or a PDF payload?

**Requested return**
- Timestamped raw command output and browser observations.
- Network type and provider, with public IP omitted or appropriately redacted.
- Resolver identity and DNS answer set.
- HTTP status and headers, including redirect chain.
- Exact command/browser method and tool versions.
- Any contradictory results across networks or methods.
- No attribution of fault to AISI, its CDN provider, or an access-control policy without evidence.

**Suggested non-invasive checks**
```sh
PDF_URL='https://cdn.prod.website-files.com/663bd486c5e4c81588db7a1d/6a724858f7db25c81487016d_Security%20Incident%20INC-2026-07-28-01.pdf'

date -u
dig +time=5 +tries=1 cdn.prod.website-files.com A
dig +time=5 +tries=1 cdn.prod.website-files.com AAAA
dig +time=5 +tries=1 cdn.prod.website-files.com CNAME

curl -sS -I -L --max-redirs 10 \
  -D response-headers.txt \
  -o /dev/null \
  -w 'http_code=%{http_code}\nurl_effective=%{url_effective}\ncontent_type=%{content_type}\nsize_download=%{size_download}\nremote_ip=%{remote_ip}\n' \
  "$PDF_URL"
```

If HEAD is rejected or differs from normal browser behavior, record that result and test a normal GET separately. Do not interpret a HEAD-only failure as proof that the PDF itself cannot be downloaded.

### R3 — Digital document forensics and evidence-custody specialist

**Target:** Digital archivist, document-forensics examiner, or evidence-provenance specialist.

**Questions**
1. Does the acquired file parse as a PDF, and is it structurally complete?
2. What are its exact byte length, page count, PDF metadata, creation/modification metadata, and SHA-256 hash?
3. Is there evidence of incremental updates, malformed objects, missing pages, or embedded attachments?
4. Does the file correspond to the document linked from AISI's official page?
5. Can its identity be corroborated by AISI metadata, an official hash, a publication record, or another independently controlled official copy?
6. Are the event tables and per-sample appendix present and legible?
7. Does extracted text agree with page images, particularly for tables, footnotes, identifiers, and appendices?

**Requested return**
- Preserve the exact acquired bytes as an immutable original.
- Record acquisition URL, timestamp, network, browser/tool, response headers, and redirect chain.
- Calculate SHA-256 over the original bytes and record the command/tool used.
- Preserve a read-only working copy for extraction and annotation.
- Record page count, file size, metadata, structural validation, and any anomalies.
- Keep derived text, screenshots, OCR, and normalized tables separate from the original.
- Do not repair, re-save, optimize, or redact the original evidence file.

### R4 — Independent AI-agent security / evaluation specialist

**Target:** Researcher with relevant experience in agentic cybersecurity evaluations, tool-mediated execution, incident reconstruction, or independent evaluation.

**Questions**
1. Does the complete report enumerate the 19 reported actions and identify their sample/run references?
2. Can each action be reconciled to the public incident disclosure and its stated model attribution?
3. Does the report distinguish attempted actions from actions that took effect outside the evaluation range?
4. Are event categories mutually exclusive, overlapping, or defined by different counting units?
5. Are external effects, recipients, outcomes, and uncertainty recorded at sufficient granularity to reproduce the classifications?
6. What evidence is primary, what is AISI-attributed, and what remains inference?
7. What strongest counterexample or alternative reading weakens the public interpretation?

**Requested return**
- Event-by-event reconciliation table with source page/table/appendix reference.
- Explicit counting-unit and category-definition analysis.
- Model/run/sample attribution check.
- Attempted-versus-effected distinction.
- Strongest contradictory evidence and unresolved gaps.
- No generalization beyond tested configurations without evidence.

### R5 — FOI / administrative-records specialist

**Target:** UK information-rights or administrative-law specialist familiar with Cabinet Office records and UK FOI practice.

**Questions**
1. Which current public authority and information-rights team holds the publication and associated records?
2. Can existing records establish the publication date, version history, replacement history, document hash, and distribution endpoint?
3. Are there existing publication-support, web operations, or access incident records relevant to the PDF URL?
4. Can the request be framed narrowly to seek recorded information rather than asking the authority to create a new technical explanation?
5. What exemptions or security concerns may apply, and what non-sensitive metadata may be segregable?

**Requested return**
- Correct current FOI custodian and submission route.
- Narrow records request and likely exemption/segregability analysis.
- Distinction between a general enquiry and a formal FOI request.
- No FOI submission without separate human approval.

### R6 — Independent adversarial reviewer

**Target:** Reviewer not involved in the original retrieval attempts and not dependent on the project author's conclusions.

**Questions**
1. What evidence would distinguish a source-side problem from a local retrieval-path problem?
2. Does the current record overstate what the internal retrieval errors establish?
3. Could the PDF be available through ordinary browser access while automated retrieval fails?
4. Could a CDN redirect, cache, content negotiation, or resolver behavior explain the observed result?
5. What alternative official distribution routes have not been checked?
6. What would falsify the current INDETERMINATE disposition?

**Requested return**
- Blind first-pass assessment.
- Strongest benign explanation for the access failure.
- Strongest source-side explanation supported by observable evidence.
- Missing tests and proposed falsifiers.
- Explicit disposition: SOURCE ACCESSIBLE / SOURCE UNAVAILABLE / RETRIEVAL CHANNEL FAILURE / MIXED OR VARIABLE / INDETERMINATE.

## 5. Contact and routing information

The following are public institutional contact routes located on official pages as of 20 December 2026. They are routing channels, not proof that any recipient has been contacted or has accepted this handoff.

### 5.1 UK AI Security Institute / Cabinet Office

AISI's official About page identifies AISI as part of the UK Government Cabinet Office. The current Cabinet Office GOV.UK page lists AISI among its high-profile groups.

- **AISI official website:** https://www.aisi.gov.uk/
- **AISI incident disclosure:** https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing
- **Cabinet Office public enquiries form:** https://www.gov.uk/guidance/contact-the-cabinet-office
- **Public enquiries telephone:** +44 20 7276 1234
- **FOI email:** foi-team@opmc.gov.uk
- **FOI postal route:** FOI Team, Office for the Prime Minister and Cabinet, 6th floor, 10 South Colonnade, London, E14 4PU, United Kingdom.
- **Current Cabinet Office contact page:** https://www.gov.uk/government/organisations/cabinet-office

**Routing guidance**
- Use the Cabinet Office public-enquiries form to ask for routing to the AISI report/publication owner or the team responsible for the incident report's public distribution.
- Use the FOI address only for a request for existing recorded information. The Cabinet Office contact guidance expressly says not to use the general contact form for FOI requests.
- No direct AISI technical-support email address was identified in the official public pages reviewed. Do not invent one or treat the FOI mailbox as a technical support desk.

### 5.2 METR — independent evaluation contact candidate

METR is a nonprofit that studies advanced AI agents. Its official contact page publishes a general inquiry address.

- **General inquiries:** info@metr.org
- **Official contact page:** https://metr.org/contact

**Routing boundary:** METR is listed here as a possible independent evaluation/review contact, not as a confirmed reviewer of this AISI incident. Do not imply that AISI commissioned METR for this specific report, that METR accepted a review, or that it has access to the underlying report. Ask whether it has relevant expertise, prior involvement, conflicts, and willingness to independently inspect the acquired document.

### 5.3 Contact protocol

No messages have been sent. No FOI request has been submitted. No named individual has been assigned.

Before any external contact, the human owner must approve:
1. The recipient and exact institutional route.
2. The exact message and attachments.
3. Whether the acquired evidence contains non-public, personal, or otherwise restricted information.
4. The transmission method and evidence-custody requirements.
5. Any response deadline and follow-up owner.

## 6. Suggested initial contact text

**Subject:** Access and provenance check — AISI technical incident report INC-2026-07-28-01

We are conducting a read-only, retrospective provenance check of the technical report associated with AISI incident INC-2026-07-28-01.

The AISI incident publication currently links to the following PDF destination:

[official PDF URL above]

Repeated retrieval attempts from one available retrieval environment have not successfully acquired the PDF. We have not performed a separate-network test and do not infer that the source is unavailable to other users.

Could you please confirm:

1. Whether the complete technical report remains publicly accessible.
2. Whether the linked PDF is the current authoritative version.
3. Whether an alternative AISI-controlled download location is available.
4. Whether the public version includes all event tables and the per-sample appendix.
5. Whether AISI maintains a version identifier, file size, page count, or SHA-256 hash for the published document.

If the link is still correct, a successful independent retrieval result or a pointer to the correct access route would help distinguish a source-side issue from a limitation in our retrieval environment.

We are not alleging concealment, deletion, censorship, or deliberate restriction. The current acquisition status remains INDETERMINATE.

Thank you.

## 7. Required acquisition and integrity procedure

Once a specialist or other independent researcher successfully retrieves the report:

1. Preserve the original downloaded bytes without modification.
2. Record the exact URL, UTC timestamp, network type/provider, resolver, browser or command-line tool, version, and acquisition method.
3. Preserve the full redirect chain, HTTP status, response headers, TLS observations, DNS answers, and any error output.
4. Record exact file size in bytes and calculate SHA-256 over the original file.
5. Keep the original separate from working copies, OCR output, extracted text, screenshots, and normalized tables.
6. Confirm PDF structure, page count, metadata, and whether any embedded files or appendices exist.
7. Inspect every page, including all event tables, footnotes, and the complete per-sample appendix.
8. Compare the acquired file against the current official publication link and any AISI-provided version or hash.
9. Record any discrepancy, missing page, changed table, conflicting sample ID, or unclear category definition without silently normalizing it.
10. Produce an event reconciliation ledger linking each public claim to the exact report page, table, row, sample ID, and model/run attribution.
11. Preserve dissenting interpretations and unresolved classifications.
12. Do not treat a matching hash as proof of source authenticity unless the comparison hash itself comes from an independently authenticated source.

### Minimum evidence manifest

| Field | Required value |
|---|---|
| Acquisition record ID | BT-ACQ-UKAISI-2026-001 |
| Original URL | Exact URL used |
| Final URL | Exact post-redirect URL |
| Acquisition timestamp | UTC |
| Network | ISP/mobile/other; identify test separation |
| DNS | Resolver and complete observed answers |
| HTTP | Status, redirect chain, response headers |
| Tool | Browser/curl/etc. and version |
| File size | Exact bytes |
| SHA-256 | Hash of original bytes |
| PDF page count | Measured |
| Document metadata | Extracted and preserved |
| Appendix completeness | Inspected, with page ranges |
| Event-table completeness | Inspected, with page ranges |
| Independent comparison | AISI hash/version or second official copy, if available |
| Reviewer | Name or reviewer ID, role, conflicts |
| Disposition | ESTABLISHED / FAILED / INDETERMINATE / NOT TESTED, with rationale |

## 8. Event-table and appendix inspection requirements

Do not stop after confirming that a PDF downloads or that its first pages match the public summary.

Inspect the complete document and reconcile at least:

- Total event count and the report's definition of an event.
- Whether reported categories overlap and what counting unit each table uses.
- Sample/run identifiers for every reported action.
- Model attribution and the number of runs for each model.
- Whether an action was attempted, executed, externally received, or had a measurable external effect.
- Target type and whether the target was within or outside the evaluation range.
- External accounts, services, repositories, communications, transfers, and any human recipients described.
- Outcome, containment, deletion/removal, and any unresolved effect.
- Prompt/configuration conditions and whether the report establishes causation or only association.
- Retrospective scan population, coverage, review method, and limitations.
- Explicit statements of uncertainty, non-findings, and limits on generalization.

The report's exact categories and definitions must be taken from the report itself. Do not import category counts from secondary summaries and present them as primary-source findings.

## 9. Independence, conflicts, and reviewer custody

Every reviewer should disclose:
- Employer, funder, contract, or institutional relationship relevant to AISI, the incident, the model providers, or the report.
- Any prior role in the evaluation, incident response, report preparation, or public commentary.
- Whether they have access to the original report or only derivative material.
- Whether their retrieval path is genuinely independent of the initial environment.
- Tools, network providers, resolvers, and intermediaries used.
- Any limits on competence or access.

The first-pass reviewer should record findings before reviewing project-authored interpretations. Preserve minority positions. A reviewer does not certify their own independence, completeness, or authority.

## 10. Boundaries and exclusions

This handoff authorizes no action beyond preparation and repository preservation.

**Not authorized by this handoff:**
- Sending emails, submitting web forms, making telephone calls, or contacting specialists.
- Submitting an FOI request.
- Using credentials or accessing non-public systems.
- Attempting to bypass access controls, rate limits, or publication restrictions.
- Modifying the AISI publication, CDN object, or any external system.
- Treating a third-party mirror as the official source.
- Publishing an accusation or conclusion about AISI's publication infrastructure.
- Promoting the incident record or changing BoundaryTitan doctrine.
- Closing the acquisition investigation.
- Merging, deploying, or publishing any downstream artifact.

## 11. Disposition and next gate

**Current disposition:** INDETERMINATE | INVESTIGATION OPEN.  
**Official publication:** ACCESSIBLE in the observed retrieval environment.  
**Official PDF destination:** PRESENT on the AISI publication.  
**PDF acquisition:** BLOCKED in the observed retrieval environment.  
**Independent network/browser test:** NOT TESTED.  
**Raw HTTP/DNS evidence:** NOT CAPTURED.  
**Original bytes:** NOT ACQUIRED.  
**SHA-256:** NOT CALCULATED.  
**Full report inspection:** NOT COMPLETED.  
**Event tables and per-sample appendix:** NOT INSPECTED.  
**External contacts:** NOT SENT.  
**FOI request:** NOT SUBMITTED.  
**Repository changes beyond this handoff:** NONE.

### Next evidence gate

The next discriminating step is an independent retrieval attempt from a separate network and browser, with timestamped DNS and HTTP observations. If the PDF is acquired, preserve the original bytes and calculate its SHA-256 before inspecting the complete report.

If separate retrieval succeeds, the current failure is evidence of a limitation in the original retrieval path, not evidence that the source was unavailable. If separate retrieval fails, that result still requires careful interpretation: independent failures increase the evidence of a wider access problem but do not, by themselves, identify its cause.

No promotion without evidence. No repository write beyond the expressly authorized handoff. No external contact without separate human approval.

**Freeze the evidence. Never freeze the search.**

## 12. Public source register

1. AISI incident disclosure: https://www.aisi.gov.uk/blog/incident-report-unsanctioned-agent-behaviour-during-cyber-testing
2. AISI official About page: https://www.aisi.gov.uk/about
3. AISI research agenda: https://www.aisi.gov.uk/research-agenda
4. Cabinet Office current organisation/contact page: https://www.gov.uk/government/organisations/cabinet-office
5. Cabinet Office public enquiry and FOI routing guidance (updated 17 December 2026): https://www.gov.uk/guidance/contact-the-cabinet-office
6. METR official contact page: https://metr.org/contact
7. UK Parliament written-answer search portal: https://questions-statements.parliament.uk/

**Source-use note:** Official contact details above were checked against the public institutional pages available on 20 December 2026. Recheck them immediately before any external routing. The existence of a contact channel does not imply that a recipient has been contacted, has accepted review, or has jurisdiction over the investigation.
