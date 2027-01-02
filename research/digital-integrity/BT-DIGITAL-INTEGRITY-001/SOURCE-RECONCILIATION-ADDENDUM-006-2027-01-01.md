# BT-DIGITAL-INTEGRITY-001
## Source Reconciliation Addendum 006 | 2027-01-01

**Status:** YELLOW / PUBLIC-SOURCE SEARCH CONTINUED / ORIGINAL BYTE CUSTODY NOT PERFORMED  
**Branch:** `research/bt-digital-integrity-001-preservation-2027-01-01`  
**Parent records:** Incident Register v0.5-working; Source Custody Register v0.5.

---

## 1. Scope of this search pass

The owner approved public-source search. This pass searched for primary institutional sources and reconciled publication dates, incident dates, source identities and reported population figures for existing records. It did not acquire original bytes into an evidence archive, calculate SHA-256 digests, issue custody receipts, contact institutions, access private systems, or perform live security testing.

## 2. Source findings

### 2.1 International Bancshares / IBC — BTDI-016

**Primary source located:** SEC Form 8-K, accession 0001104659-26-135614.

- SEC filing detail page establishes filing date December 8, 2026 and period/report date December 2, 2026.
- Form 8-K Item 1.05 states that the company became aware on November 26 of a third-party threat actor's unauthorized access and exfiltration of sensitive customer information.
- The company attributes the access to social engineering impersonating company personnel.
- The company states the affected records were held in an offsite cloud account; core banking systems and customer funds were not affected.
- The filing states the company believes access began on or about November 25 and data was accessed/exfiltrated November 25–26.
- The company states it had taken steps such that the threat actor no longer had access through the means used, as of filing. This remains a company-reported containment statement, not independent closure.

**Disposition:** C1 for the issuer's reported unauthorized access and exfiltration. Attribution UNKNOWN. Independent containment and customer-level impact remain open.

Sources:
- SEC filing: https://www.sec.gov/Archives/edgar/data/315709/000110465926135614/iboc-20261202x8k.htm
- SEC filing detail / filing metadata: https://www.sec.gov/Archives/edgar/data/315709/000110465926135614/0001104659-26-135614-index.html

### 2.2 Third Coast Bancshares — BTDI-017

**Primary source located:** SEC Form 10-Q, accession 0001193125-26-445465.

- Filing date: November 3, 2026.
- Reporting period ended: September 30, 2026.
- The issuer states it detected a July 2026 cybersecurity incident involving unauthorized third-party access to its network environment.
- It says data may have been exfiltrated from internal servers and the scope remained under review.
- It states banking operations were not disrupted and no ongoing malicious activity had been identified.

**Disposition:** C1 for issuer-reported unauthorized network access. Exfiltration remains S1 / potential, not confirmed. The previous custody record did not state the filing date; this is corrected in v0.5.

Sources:
- SEC filing: https://www.sec.gov/Archives/edgar/data/1781730/000119312526445465/tcbx-20260930.htm
- SEC filing detail: https://www.sec.gov/Archives/edgar/data/1781730/000119312526445465/0001193125-26-445465-index.htm

### 2.3 Travis County Credit Union — BTDI-018

**Primary notification located:** Massachusetts Attorney General-hosted notice dated July 29, 2026, record 2026-1242.

- Credit union says it became aware of suspicious email-environment activity on March 3, 2026.
- It reports that forensic investigation determined an unauthorized actor accessed a limited number of credit union email accounts.
- It says emails containing customer information may have been accessed and/or acquired.
- It reports changing passwords, revoking session tokens and resetting MFA.
- The notice says there was no evidence of identity theft or fraud at the time of the notice.
- Massachusetts' official July 2026 breach-notice index lists the credit union under record 2026-1242.

**Disposition:** C1 for the institution's report of unauthorized email-account access; S1 for whether particular customer information was accessed or acquired. No evidence of misuse is a time-bounded institutional statement, not proof that misuse never occurred.

Sources:
- Notice: https://www.mass.gov/doc/2026-1242-travis-county-credit-union/download
- Official Massachusetts index: https://www.mass.gov/lists/data-breach-notification-letters-july-2026

### 2.4 Herring Bank / Herring Bancorp — BTDI-019

**Primary institution notice copy located:** Herring Bank notice dated November 18, 2026, hosted by ClassAction.org. The text identifies Herring Bank and states:
- unusual activity identified September 18;
- investigation confirmed unauthorized access on October 19;
- information varied by individual and may have included names, SSNs, driver's-license/state-ID numbers, passport numbers and financial-account information;
- no evidence of attempted or actual misuse was identified by the bank at the time of notice.

**Population and entity-scope discrepancy:**
- American Banker reported December 1 that the Texas Attorney General's November 24 filing listed 422,332 people overall, including 306,043 Texas residents.
- American Banker quoted a Herring spokesperson describing 422,332 as the “outer limit of potential exposure” and saying the bank notified every individual whose information could possibly have been involved.
- The bank's November 18 notice itself does not state the population count.
- American Banker noted Herring provides payment/card services to colleges and other organizations. The spokesperson declined to say whether such non-bank customer records were included.
- Therefore, 422,332 is a reported maximum notification population, not a confirmed count of records accessed, exfiltrated, or even necessarily bank customers.
- The Texas Attorney General's public portal landing page was opened, but its dynamic individual record BR-0005555 did not render in the reviewed text. The record itself remains NOT RETRIEVED. The American Banker article is secondary reporting of the state filing and the bank spokesperson's explanation.

**Disposition:** C1 for bank-reported unauthorized access to certain information. Exfiltration NOT ESTABLISHED in the notice reviewed. Population scope remains provenance-qualified and not equivalent to accessed records. The source custody register corrects the prior overstatement that the Texas AG record itself had been opened and reviewed.

Sources:
- Herring Bank notice copy: https://www.classaction.org/media/herring-bank-data-breach-web-notice-2026.pdf
- Texas AG portal locator, BR-0005555: https://oag.my.site.com/datasecuritybreachreport/apex/DataSecurityReportsPage#BR-0005555
- American Banker, December 1, 2026: https://www.americanbanker.com/news/texas-bank-breached-months-after-it-consent-orders-lifted

### 2.5 Defense Manpower Data Center — BTDI-020

- Military Times' September 24 report describes a DMDC notification letter dated September 18 and says two defense officials authenticated the letter.
- The article reports the letter's account of unauthorized users accessing files containing unencrypted PII between October 2025 and July 16, 2026.
- The original notification letter itself has not been acquired into this project's custody.
- The later 2.76 million living / 294,000 deceased population figure is attributed to a defense official in later reporting, not to the individual notification letter.
- The earlier approximately four-million estimate is a separately attributed preliminary estimate and remains in the record with that qualifier.

**Disposition:** No change to the underlying incident classification. Original letter acquisition remains a priority gap.

Source:
- Military Times, September 24, 2026: https://www.militarytimes.com/news/pentagon-congress/2026/09/24/military-personnel-data-exposed-in-breach-agency-warns/

### 2.6 FBIJobs.gov — BTDI-002

**Primary source located and opened:** FBI National Press Office statement dated September 23, 2026.

The FBI says a cybercriminal group claimed compromise of FBIJobs.gov and alleged impact to FBI employee PII. The FBI explicitly states that the point of breach was undetermined between a third party and the FBI enterprise, and that it was investigating.

**Disposition:** The FBI statement establishes the agency's acknowledgment and investigative posture, not that the threat actor's full claim was true. Later reporting about a contractor platform and missed patch is a separate later claim and must not be projected backward into the September 23 statement.

Source:
- FBI: https://www.fbi.gov/news/press-releases/fbi-statement-on-compromise-of-fbijobsgov-portal-and-alleged-impact-to-fbi-employee-pii

### 2.7 Department of War classified-network agreements — BTDI-DEP-002

**Primary source located and opened:** Department of War release dated May 1, 2026.

The release names eight companies: SpaceX, OpenAI, Google, NVIDIA, Reflection, Microsoft, Amazon Web Services and Oracle. It states agreements to deploy capabilities on classified networks, including IL6 and IL7 environments.

**Disposition:** C1 for the public announcement and its stated agreements/intention. It does not establish which model was deployed in a particular operational decision, actual permissions, use logs, or independent review.

Source:
- Department of War: https://www.war.gov/News/releases/release/Article/4475177/classified-networks-ai-agreements/

### 2.8 French refrigeration campaign — BTDI-008

The CERT-FR official report page for CERTFR-2026-CTI-009 was opened. It identifies the first and latest version as November 9, 2026 and states the October 11–12 industrial refrigeration-controller attacks were attributed by French interagency authorities to Shahid Kaveh, within the IRGC electronic/cyber structure.

**Disposition:** Confirms the official French report's date and attribution as an official assessment. It does not independently establish the attribution beyond the government's published assessment. Preserve as an official attribution, not a judicial finding.

Source:
- CERT-FR: https://www.cert.cyber.gouv.fr/cti/CERTFR-2026-CTI-009/

## 3. Source register corrections

Source Custody Register v0.4 contained a formatting defect: source records 034–042 were embedded as literal backslash-n text rather than separate Markdown rows. The IDs were present in the text, but the table did not render as nine separate records.

- v0.4 is retained unchanged as the prior snapshot.
- v0.5 restores actual row breaks.
- v0.5 corrects Third Coast's SEC filing date to November 3, 2026.
- v0.5 changes the Texas AG individual record from OPENED / WEB REPRESENTATION to LINK IDENTIFIED because the dynamic record content did not render.
- v0.5 records the official FBI statement and Department of War May 1 release as opened web representations.
- v0.5 adds American Banker as a source for Herring's reported notification population and the bank spokesperson's scope qualification.
- v0.5 adds the official Massachusetts July breach index for Travis County Credit Union.

**Current source inventory:** 46 source records. This is a discovery/review inventory, not 46 acquired originals. SHA-256 values remain NOT CALCULATED; independent custody receipts remain zero.

## 4. New falsifiers and open questions

1. Can the DMDC original notice and its underlying aggregate affected-person reconciliation be obtained from a public government source?
2. Can the Texas AG individual record BR-0005555 be retrieved directly rather than inferred from secondary reporting?
3. Does Herring's 422,332 maximum notification population include records held for college/payment/card-service partners, and if so, which organizations?
4. Can Third Coast provide or disclose the exact July event date, data categories, and final exfiltration determination?
5. Can IBC provide independent evidence of cloud-account isolation, revocation and data scope?
6. Can the original FBI contractor-forensic findings be distinguished from the FBI's initial September 23 uncertainty?
7. Can every incident in the current register be tied to exact source passages and contrary evidence, rather than only document-level citations?

## 5. Limits and disposition

No original source bytes were downloaded into a controlled evidence archive. No source hashes were calculated. No independent custodian was appointed. No custody receipt was issued. No external party was contacted. No private system was accessed. No tests or probes were performed.

**YELLOW | SOURCE RECONCILIATION EXPANDED | 46 SOURCE RECORDS | ORIGINAL BYTE CUSTODY NOT PERFORMED | INDEPENDENT REVIEW OPEN.**

**The repository can preserve evidence about government authority. Its existence cannot establish that authority.**

**Freeze the evidence. Never freeze the search.**
