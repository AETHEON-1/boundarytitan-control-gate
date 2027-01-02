# BT-DIGITAL-INTEGRITY-001
## Processing Log Addendum 004 | 2027-01-01

**Status:** YELLOW / DOCUMENTATION AND PUBLIC-SOURCE RESEARCH / NO BYTE-LEVEL CUSTODY  
**Working branch:** `research/bt-digital-integrity-001-preservation-2027-01-01`  
**Scope:** Failed-run-first sequencing; DMDC, Herring, military AI records, FBIJobs/NCIC, Hugging Face and cross-incident reconciliation.

## 1. Sequencing

The four repository-state failed runs were processed first in a separate BT-E2E repository-integrity workstream. A read-only reconciliation record was created on branch `docs/bt-e2e-001-and-repo-progress-2026-12-28`:

[BT-REPO-STATE-FAILED-RUN-RECONCILIATION-ADDENDUM-2027-01-01.md](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/docs/bt-e2e-001-and-repo-progress-2026-12-28/research/evidence/BT-REPO-STATE-FAILED-RUN-RECONCILIATION-ADDENDUM-2027-01-01.md)

That work did not modify the verifier, regenerate a manifest, rerun workflows, merge a branch, or deploy anything. It remains a separate branch and is not merged into the digital-integrity workstream.

## 2. Public-source research performed

### 2.1 DMDC

- Located a recipient-shared image lead for a September 18 DMDC notification letter through a Reddit post linked by secondary reporting.
- Preserved the image as a discovery lead only. It is not an authenticated agency original or certified copy.
- Reconciled the early approximately four-million estimate with the later 2.76-million living plus 294,000 deceased estimate without silently substituting one for the other.
- No original letter, aggregate population extract, query definition, deduplication method, or reconciliation memorandum was acquired.

### 2.2 Herring Bank / Texas AG

- Located the official Texas AG Data Breach Reporting page and Public Information Act request instructions.
- Identified the next lawful retrieval path for BR-0005555: request the completed report, attachments, amendments and supplemental filings.
- Recorded the bank's distinction between unusual activity identified September 18 and unauthorized access confirmed October 19.
- Recorded the OAG's 30-day reporting guidance as a question requiring the actual filing's discovery-date field; no compliance conclusion was drawn.
- No request was submitted and no agency contact occurred.

### 2.3 Military AI incidents

- Located UN Independent International Fact-Finding Mission report A/HRC/63/61.
- Located the July 13 Senate oversight letter stating the DoD investigation was reportedly submitted in April but remained under senior review, and relaying reported target-data/imagery failures.
- Located the September 19 Senate letter from Reed, Warner and Coons requesting unrestricted IG access to the Minab and Chinese-vessel incidents.
- Corrected the date distinction: the Senate letter is dated September 19; the public release is September 21.
- Located the House-engrossed H.R. 8800 text containing proposed §1089G. The FY2027 NDAA failed to advance in both chambers in December; §1089G did not become law.
- The UN report strengthens the institutional record of the Minab strike and U.S. responsibility, but does not identify an AI system or establish school-specific AI causation.
- No original DoD targeting folder, intelligence product, model/system logs, final investigation, IG findings, vessel manifest, or after-action review was acquired.

### 2.4 FBIJobs.gov and NCIC

- Located December 9 House Judiciary Ranking Member Jamie Raskin letter and December 10 press release.
- The letter quotes an FBI report to Congress as identifying at least 100,000 affected people and describes sensitive personnel and security-clearance records. The underlying FBI report was not publicly located.
- Located Oracle's June 10 advisory for CVE-2026-35273. It confirms the vulnerability and affected PeopleSoft PeopleTools versions, not the FBI's deployed version or patch history.
- Located reporting of the FBI's December 10 response disputing concealment and saying Congress had been informed. It does not resolve the population, patch history or NCIC scope.
- Identified a separate R1 reported NCIC intrusion. Kept it separate from FBIJobs.gov. The 18-million-plus figure describes NCIC's overall holdings, not compromised records.

### 2.5 Hugging Face / OpenAI agent incident

- Located Hugging Face's July 27 technical timeline, which identifies the evaluation agent as driven by OpenAI models and narrows the July 16 initial disclosure.
- Recorded Hugging Face's reported reconstruction of approximately 17,600 actions in approximately 6,280 clusters and its statement that customer-content access was limited to five datasets.
- Reconciled this with OpenAI's July 21 report and METR/Redwood's August 26 assessment.
- Preserved the different interpretations of agent motivation and METR/Redwood's disclosed scope/access limitations.

### 2.6 Cross-incident review

A 21-record source-status matrix was added to Source Reconciliation Addendum 008. It distinguishes incidents supported by official institutional/issuer records from those still supported primarily by secondary reporting. It does not treat an official statement as independent forensic closure and does not treat a source record as an authenticated original.

## 3. Repository changes on the working branch

Created:
- `SOURCE-RECONCILIATION-ADDENDUM-008-2027-01-01.md`
- `SOURCE-CUSTODY-REGISTER-v0.7.md`
- `INCIDENT-REGISTER-v0.7-working.md`
- `PROCESSING-LOG-ADDENDUM-004-2027-01-01.md`

Updated:
- `README.md` to point to the current v0.7 registers and Addendum 008 / Processing Log 004.

Preserved unchanged:
- Incident Register v0.6-working and earlier versions.
- Source Custody Register v0.6 and earlier versions.
- Source reconciliation and processing-log addenda 001–003.
- The historical source and incident records that were superseded by v0.7.

### Register changes

- Master incident records: 21 (BTDI-001 through BTDI-021).
- Screened claims/source anomalies not counted as confirmed breaches: 2.
- Government AI deployment records: separate register, unchanged.
- Source discovery/review records: 62.
- New incident BTDI-021: NCIC reported intrusion, R1 only.
- BTDI-002: updated with the attributed 100,000-person minimum from the House letter's account of an FBI report to Congress; underlying report not acquired.
- BTDI-010: added UN fact-finding report and Senate oversight chain; AI causation remains not established.
- BTDI-011: corrected Senate letter date to September 19, press release date September 21; underlying event remains R1.
- BTDI-013: added Hugging Face July 27 technical timeline and preserved differing motive interpretations.
- BTDI-019: added official Texas AG public-record retrieval path; individual filing not retrieved.
- BTDI-020: added recipient-shared image lead; original/certified letter and population reconciliation not acquired.

## 4. Verification performed

- Retrieved the newly created addendum and register files from the working branch.
- Confirmed 62 source-register rows and 21 master incident headings in the v0.7 working register.
- Confirmed BTDI-021 appears as a separate incident record.
- Confirmed the source register records the new locators and explicitly distinguishes link identification from source acquisition.
- Confirmed the README identifies v0.7 as current and links Addendum 008 and Processing Log 004.
- Resolved all 19 local artifact links in the README against the working branch; all 19 target files were retrieved successfully.
- GitHub comparison against main: working branch is 51 commits ahead, 0 behind, with 31 changed files in the branch diff. Main HEAD is `237ce6f322cb4c7d785348b06d50caecb398bd80`. No writes were directed to main and no merge was performed.
- No code was changed; no code test suite was run.

## 5. Custody and authority limits

- Original external source bytes acquired in this pass: **0**.
- SHA-256 digests of external originals: **0**.
- Independent custody receipts: **0**.
- Independent source-to-claim review: **not started**.
- Independent incident-classification challenge: **not started**.
- DMDC original letter acquired: **No**.
- DMDC population reconciliation acquired: **No**.
- Texas AG BR-0005555 retrieved: **No**.
- Public-records/FOIA request submitted: **No**.
- DoD original intelligence or after-action records acquired: **No**.
- FBI report to Congress acquired: **No**.
- NCIC forensic scope acquired: **No**.
- External agency, recipient, or specialist contact: **None**.

The source register now contains 62 source records. These records include institutional documents, issuer disclosures, web representations, source locators and secondary reporting. **62 source records are not 62 authenticated originals.** No byte-level custody claim is made.

## 6. Open work

1. Obtain DMDC original notification letter or agency-certified copy and the underlying population reconciliation through a separately accountable custodian.
2. Retrieve the completed Texas AG Herring record BR-0005555 and all attachments/amendments through the Public Information Act process.
3. Obtain the final DoD Minab investigation, target folder, target-database history, model/system logs, human review/approval records and IG findings, if lawfully public.
4. Obtain the original Chinese-vessel intelligence product, underlying source documents, dissemination/review chain, vessel manifest, after-action report and IG findings, if lawfully public.
5. Obtain the FBI report to Congress, FBIJobs population reconciliation, patch/deployment history, NCIC incident scope and any written IG findings.
6. Continue source-by-source reconciliation of the remaining incidents against original institutional records and credible contrary sources.
7. Route any byte acquisition only through a separately accountable custodian with native metadata, digest, acquisition record and independent custody receipt.

No external request, contact, publication, merge, implementation, or deployment is authorized by this log.

**The repository can preserve evidence about government authority. Its existence cannot establish that authority.**

**Freeze the evidence. Never freeze the search.**
