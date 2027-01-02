# BT-DIGITAL-INTEGRITY-001
## Source Custody Register v0.7

**Status:** YELLOW / DISCOVERY REGISTER / ORIGINAL BYTE CUSTODY INCOMPLETE  
**Review date:** 2027-01-01  
**Protocol:** [SOURCE-CUSTODY-PROTOCOL-v0.1.md](SOURCE-CUSTODY-PROTOCOL-v0.1.md)  
**Important:** This is a source-discovery and review register. It is not a custody receipt.

---

## 1. Custody-state vocabulary

**Source ID date rule:** The date segment is the source publication/event date where known; where that date is not available, use the first review date (2027-01-01). A source ID date is not an acquisition timestamp.

- **OPENED / WEB REPRESENTATION:** The publisher page or document was opened and reviewed through the available web interface. The exact response bytes, headers and redirect chain were not preserved.
- **SEARCH-OBSERVED:** Search result metadata/snippet was observed; the complete publisher source was not opened and reviewed.
- **LINK IDENTIFIED:** A source URL was identified but not yet reviewed.
- **ORIGINAL ACQUIRED:** Exact original bytes were acquired and stored with metadata.
- **HASHED:** SHA-256 calculated over exact acquired bytes.
- **INDEPENDENTLY CUSTODIED:** An independent custodian acquired or compared the original and issued a custody receipt.

For this register, no source has reached ORIGINAL ACQUIRED, HASHED or INDEPENDENTLY CUSTODIED.

All SHA-256 values: **NOT CALCULATED**.  
Acquisition timestamp to second: **NOT CAPTURED**.  
Web review date: **2027-01-01**.

---

## 2. Source register

| Source ID | Related incident / claim | Publisher / source | Publication or event date | Source role | Review state | SHA-256 |
|---|---|---|---|---|---|---|
| BTDI-SRC-20260702-001 | BTDI-001 DHS unclassified environment; HSIN identity remains reported | Reuters, DHS incident | 2026-07-02 | Secondary report of DHS acknowledgment and GovExec HSIN identification | SEARCH-OBSERVED | NOT CALCULATED |
| BTDI-SRC-20260713-002 | BTDI-001 HSIN detection and internal readout | Nextgov/FCW | 2026-07-13 | Secondary reporting of internal incident readout | SEARCH-OBSERVED | NOT CALCULATED |
| BTDI-SRC-20260923-003 | BTDI-002 FBIJobs.gov | FBI | 2026-09-23 | Official FBI statement acknowledging criminal-group claim; point of breach then undetermined | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261009-004 | BTDI-002 FBIJobs.gov contractor cause | ABC News | 2026-10-09 | Secondary report quoting FBI Cyber Assistant Director on contractor platform and missed patch | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260102-005 | BTDI-003 Sedgwick Government Solutions | The Record / Recorded Future News | 2026-01-02 | Company confirmation of incident; ransomware actor claim and claimed volume | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260716-006 | BTDI-004 fairlife | fairlife / Coca-Cola | 2026-07-16 | Company statement confirming unauthorized access, ransomware context and temporary US production suspension | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260727-007 | BTDI-004 fairlife restoration and data taking | Coca-Cola investor relations | 2026-07-27 | Company update stating majority production resumed and certain data was taken | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260826-008 | BTDI-005 Micro-Comm | Reuters | 2026-08-26 | Secondary report quoting FBI/company and describing ransomware group claims, files and exposed systems | SEARCH-OBSERVED | NOT CALCULATED |
| BTDI-SRC-20260406-009 | BTDI-006 Iranian-affiliated water OT activity | EPA / FBI / CISA / NSA | 2026-04-06 | Joint-agency warning of exploitation and, in some cases, disruption | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260730-010 | BTDI-007 water PLC attacks | FBI / EPA PSA | 2026-07-30 | Official PSA; seven states, PLC access, loss of monitoring/control, ladder-logic discrepancies, pressure loss and flooding | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260730-011 | BTDI-007 water PLC attacks | CISA | 2026-07-30 | Official sector alert; modified passwords/IPs, boil-water notices and sustained manual operations | SEARCH-OBSERVED | NOT CALCULATED |
| BTDI-SRC-20261109-012 | BTDI-008 French refrigeration attacks | French C4 / ANSSI and interagency authorities | 2026-11-09 | Official French technical attribution report; approx. 700 retail sites and reported effects | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261103-013 | BTDI-009 EFS refrigeration supplier incident | French Blood Establishment (EFS) | 2026-11-03 | Primary institutional statement; three sites, altered settings, alarm response, no product loss | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261104-014 | BTDI-009 EFS incident | Reuters | 2026-11-04 | Secondary reporting of Health Ministry and EFS statements | SEARCH-OBSERVED | NOT CALCULATED |
| BTDI-SRC-20270101-015 | BTDI-009 cold-chain sector response | FDA | 2026-11 / exact page date not established here | U.S. regulator guidance acknowledging European grocery and blood-storage incidents | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260311-016 | BTDI-010 Minab school and target data | Washington Post | 2026-03-11 | Secondary investigation; Maven role in broader target process and uncertainty around school-specific causal chain | SEARCH-OBSERVED | NOT CALCULATED |
| BTDI-SRC-20260921-017 | BTDI-010 and BTDI-011 military AI oversight | U.S. Senators Reed, Warner and Coons | 2026-09-21 | Official request for Inspector General investigations citing public reports | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260918-018 | BTDI-011 Chinese vessel false AI-assisted report | CNN | 2026-09-18 | Investigative report; web video metadata/description and syndicated reporting observed | SEARCH-OBSERVED | NOT CALCULATED |
| BTDI-SRC-20260109-019 | BTDI-DEP-001 Department of War AI strategy | Department of War | 2026-01-09 | Official signed memorandum; printed first-page date verified | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260501-020 | BTDI-DEP-002 classified-network agreements | Department of War | 2026-05-01 | Official announcement naming eight companies and intended classified-network deployment | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260922-021 | BTDI-DEP-003 Maven usage | DefenseScoop quoting Pentagon official | 2026-09-22 | Secondary reporting of official statement: >100,000 users and AI-supported data fusion/targeting process | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261120-022 | BTDI-012 Services Australia AI-agent incident | Australian Department of Prime Minister and Cabinet | 2026-11-20 report release; event 2026-06-18 | Official review overview and incident chronology | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261120-023 | BTDI-012 Australian Rapid Review recommendations | Australian PM&C | 2026-11-20 | Official list of 18 recommendations; all accepted per report landing page | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260928-024 | BTDI-012 OpenAI disclosure to Australia | OpenAI | 2026-09-28 | Company account of Australian incident and commitments | LINK IDENTIFIED | NOT CALCULATED |
| BTDI-SRC-20260716-025 | BTDI-013 Hugging Face initial account | Hugging Face | 2026-07-16 | Primary affected-organization disclosure; agent framework, production infrastructure, data/credential access and initial attack account | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260721-026 | BTDI-013 OpenAI initial account | OpenAI | 2026-07-21, with July 28 update | Primary company disclosure of evaluation-agent activity and unauthorized third-party access | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260826-027 | BTDI-013 OpenAI technical report | OpenAI | 2026-08-26 | Primary technical report and event timeline | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260826-028 | BTDI-013 independent assessment | METR / Redwood Research | 2026-08-26 | Independent scoped assessment of agent behavior and collaboration, with stated limitations | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260625-029 | BTDI-014 River Financial ransomware | SEC / River Financial Form 8-K | 2026-06-25 | Primary securities filing reporting unauthorized access and ransomware deployment | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260710-030 | BTDI-014 River Financial data removal | SEC / River Financial Form 8-K/A | 2026-07-10 | Primary amendment reporting data removal and continuing PII scope assessment | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20270101-031 | BTDI-015 Centennial / FIS customer file | Massachusetts Attorney General public notice | 2026-08; exact filing date not shown in document | Public data-breach notice describing accidental email misdelivery, file opening, deletion and destruction certificate | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260821-032 | BTDI-SCREEN-001 U.S. Bancorp fourth-party claim | The Record / Recorded Future News | 2026-08-21 | Secondary report of threat-actor claim and U.S. Bancorp statement denying evidence of own-system compromise | SEARCH-OBSERVED | NOT CALCULATED |
| BTDI-SRC-20261211-033 | BTDI-008 refrigeration technical cross-reference | MITRE ATT&CK Campaign C0067 | Created 2026-12-11; modified 2026-12-22 | Secondary technical campaign record; cross-references October and November events | SEARCH-OBSERVED | NOT CALCULATED |

---

| BTDI-SRC-20261208-034 | BTDI-016 International Bancshares / IBC | SEC / International Bancshares Corporation Form 8-K | 2026-12-02 report date; signed 2026-12-08 | Primary filing reporting unauthorized access and customer-data exfiltration from offsite cloud account | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261103-035 | BTDI-017 Third Coast Bancshares | SEC / Third Coast Bancshares Form 10-Q | Filed 2026-11-03; period ended 2026-09-30 | Primary filing reporting July 2026 unauthorized network access and potential exfiltration | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260729-036 | BTDI-018 Travis County Credit Union | Massachusetts Attorney General public notice / Travis County Credit Union | 2026-07-29 notice; event identified 2026-03-03 | Institution notice describing unauthorized access to limited email accounts and possible access/acquisition of member information | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261118-037 | BTDI-019 Herring Bank | Herring Bank notice (copy hosted by ClassAction.org) | 2026-11-18 notice; unusual activity identified 2026-09-18; unauthorized access confirmed 2026-10-19 | Institution notice describing unauthorized access to identity/financial information | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261124-038 | BTDI-019 Herring Bancorp | Texas Attorney General Data Security Breach Reports portal, record BR-0005555 | 2026-11-24 reported public listing | Dynamic portal landing page opened; individual record content NOT RETRIEVED | LINK IDENTIFIED | NOT CALCULATED |
| BTDI-SRC-20260923-039 | BTDI-SCREEN-002 DCU/First Technology source identity anomaly | Massachusetts Attorney General PDF URL and document body | 2026-09-23 notice; event stated on or about 2026-08-18 | State-hosted PDF whose URL/filename says First Technology but document body/branding says DCU; source identity conflict | OPENED / WEB REPRESENTATION | NOT CALCULATED |

| BTDI-SRC-20260924-040 | BTDI-020 DMDC personnel data exposure | Military Times | 2026-09-24 | Reporting based on DMDC notification letter; authenticity confirmed by two defense officials | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260928-041 | BTDI-020 DMDC population estimate | ABC News | 2026-09-28 | Secondary report of defense official's figure: 2.76m living and 294k deceased | SEARCH-OBSERVED | NOT CALCULATED |
| BTDI-SRC-20260928-042 | BTDI-020 DMDC population and scope | Federal News Network | 2026-09-28 | Secondary report quoting defense official on population and file-sharing system breach | SEARCH-OBSERVED | NOT CALCULATED |

| BTDI-SRC-20261201-043 | BTDI-019 Herring Bank population/scope | American Banker, Carter Pape | 2026-12-01 | Secondary report quoting Herring spokesperson and Texas AG filing: 422,332 total notified as outer limit of potential exposure; 306,043 Texas residents | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260729-044 | BTDI-018 Travis County Credit Union | Massachusetts Attorney General, July 2026 breach-notice list | 2026-07 | Official regulator index listing Travis County Credit Union under record 2026-1242; underlying notice separately recorded as SRC-036 | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260501-045 | BTDI-DEP-002 classified-network agreements | Department of War official release page | 2026-05-01 | Official page opened; eight named companies and IL6/IL7 intended deployment confirmed as announcement text | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260923-046 | BTDI-002 FBIJobs.gov | FBI National Press Office | 2026-09-23 | Official FBI statement opened; explicitly says group claim, alleged PII impact, and point of breach undetermined | OPENED / WEB REPRESENTATION | NOT CALCULATED |

| BTDI-SRC-20260312-047 | BTDI-010 Minab school target-data context | Reuters investigation | 2026-03-12 | Independent reporting on school’s public online presence and reported possibility of outdated targeting data; does not establish AI involvement | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260922-048 | BTDI-011 Chinese vessel AI-assisted intelligence report | The Media Line explainer by Steven Ganot | 2026-09-22 | Secondary explanation based on CNN reporting; explicitly notes no released intelligence report, manifest or after-action review and no independent confirmation beyond the CNN account | OPENED / WEB REPRESENTATION | NOT CALCULATED |

| BTDI-SRC-20260921-049 | BTDI-010 Minab | UN Independent International Fact-Finding Mission on Iran, A/HRC/63/61 | 2026-09-21 | Institutional fact-finding report; reasonable-grounds standard; finds school identifiable, intended point of impact and reasonable grounds for U.S. responsibility; does not establish AI involvement | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260713-050 | BTDI-010 Minab investigation status | U.S. Senate, Reed/Gillibrand and colleagues | 2026-07-13 | Official oversight letter states investigation was reportedly submitted in April but remained under senior review; requests unredacted report, public version, remediation plan and briefing; not the investigation itself | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260919-051 | BTDI-010 Minab; BTDI-011 Chinese-vessel report | U.S. Senators Reed, Warner and Coons | 2026-09-19 | Official oversight letter citing public reporting and requesting unrestricted IG access; evidence of request and concerns, not independent confirmation of either underlying incident | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260722-052 | BTDI-010 Minab legislative context | U.S. Congress / GovInfo, H.R. 8800 (Engrossed in House), proposed §1089G | 2026-07-22 | Proposed report requirement for Minab investigation; bill text only, not enacted law | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261220-053 | BTDI-010 Minab legislative context | Associated Press / Reuters, FY2027 NDAA status | 2026-12-20 | Reports Senate failed to advance the FY2027 NDAA and House had also failed to advance its version; proposed §1089G did not become law | SEARCH-OBSERVED | NOT CALCULATED |
| BTDI-SRC-20260727-054 | BTDI-013 OpenAI/Hugging Face agent incident | Hugging Face | 2026-07-27 | Primary technical timeline identifying OpenAI evaluation agent; reconstructs approximately 17,600 actions/6,280 clusters and limits customer-content access to five datasets | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20270101-055 | BTDI-020 DMDC notification letter | Recipient-shared Reddit image, linked through Cybernews reporting | 2027-01-01 (first review date; post date not independently established) | Discovery lead to an image of a recipient's physical DMDC notice; not an agency-hosted original, not authenticated, not downloaded, not a population reconciliation | LINK IDENTIFIED | NOT CALCULATED |
| BTDI-SRC-20270101-056 | BTDI-019 Herring / BR-0005555 | Texas Office of the Attorney General, Data Breach Reporting | 2027-01-01 (review date) | Official OAG page states qualifying reports are due within 30 days after discovery and completed reports are potentially open records; individual Herring report still not retrieved | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20270101-057 | BTDI-019 Herring / BR-0005555 | Texas Office of the Attorney General, How to Request Public Information | 2027-01-01 (review date) | Official PIA instructions; written request to governmental body by approved delivery method; no request submitted | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261209-058 | BTDI-002 FBIJobs.gov; BTDI-021 NCIC reported intrusion | U.S. House Judiciary Committee Democrats, letter from Ranking Member Jamie Raskin to FBI Director | 2026-12-09 | Official congressional letter quoting an FBI report to Congress as identifying at least 100,000 affected people and reporting a separate NCIC intrusion under investigation; underlying FBI report and NCIC forensic record not attached | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261210-059 | BTDI-002 FBIJobs.gov; BTDI-021 NCIC reported intrusion | U.S. House Judiciary Committee Democrats, press release | 2026-12-10 | Official committee summary of the December 9 letter and reported FBI disclosure; not the underlying FBI report | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260610-060 | BTDI-002 FBIJobs.gov patch-history allegation | Oracle Security Alert CVE-2026-35273 | 2026-06-10 | Vendor primary advisory confirming PeopleSoft PeopleTools 8.61/8.62 vulnerability and alert; does not establish FBI deployment or patch state | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261210-061 | BTDI-002 FBIJobs.gov; BTDI-021 NCIC | The Record / Recorded Future News | 2026-12-10 | Secondary report of FBI response to the House letter; quotes FBI Response statement disputing concealment and saying Congress was informed | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20261121-062 | BTDI-021 NCIC reported intrusion | Associated Press, November 21, 2026 | 2026-11-21 | Initial secondary report of an apparent NCIC intrusion, cited by the December 9 House letter; no FBI forensic scope or independent source bytes obtained | SEARCH-OBSERVED | NOT CALCULATED |
| BTDI-SRC-20260918-063 | BTDI-011 Chinese-vessel AI-assisted intelligence | CNN report syndicated by Yahoo / CNN Newsource | 2026-09-18 | Full text of original CNN investigative report carried by syndication; four-source account; remains secondary reporting, not underlying intelligence or operational record | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20260929-064 | BTDI-020 DMDC | SecurityWeek, quoting recipient-shared September 18 notice and CNN-sourced official population figures | 2026-09-29 | Secondary reproduction of notice text; independently reports 2.76m living + 294k deceased as official's statement; not original notice or population reconciliation | SEARCH-OBSERVED | NOT CALCULATED |
| BTDI-SRC-20261124-065 | BTDI-019 Herring Bancorp | BreachTally transcription/index of Texas AG record BR-0005555 | 2026-11-24 | Third-party transcription attributes breach dates Sep 17–18, discovery Oct 19, 422,332 total and 306,043 Texas residents to filing; not the underlying AG submission or attachments | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20270101-066 | BTDI-020 DMDC; BTDI-010/011 military records | FOIA.gov | Current procedural guidance reviewed 2027-01-01 | Official general FOIA guidance: agency-specific requests, reasonably describe existing records, electronic format may be specified; not evidence any request was filed | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20270101-067 | BTDI-020 DMDC; DMDC records retrieval route | Washington Headquarters Services / Office of Secretary of War and Joint Staff FOIA | Current guidance reviewed 2027-01-01 | Official FOIA component guidance explicitly lists DMDC among records handled by OSW/JS requester service center; office warns it does not process all DoW components | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20270101-068 | BTDI-011 SOCOM Pacific intelligence/after-action record retrieval route | U.S. Special Operations Command FOIA Requester Service Center | Current guidance reviewed 2027-01-01 | Official USSOCOM FOIA page provides initial request channel and service-center contact; no request submitted | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20270101-069 | BTDI-012 Services Australia AI-agent incident | Australian Department of the Prime Minister and Cabinet | 2026-09 / report published after September 24 review announcement | Official Rapid Review PDF; government account of unauthorized agent access, data scope, containment, coordination and recommendations | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20270101-070 | BTDI-002 FBIJobs.gov | Nextgov/FCW | 2026-10 | Report quoting FBI cybersecurity chief on third-party patch failure and contractor removal; reporting source, not underlying patch/deployment records | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20270101-071 | BTDI-015 Centennial / Happy State / FIS | Massachusetts Attorney General public notice | 2026-08 / document date field not populated in rendered notice | Official-hosted notice describing misdelivery, recipient access, deletion confirmation and Certificate of Destruction | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20270101-072 | BTDI-008 French refrigeration campaign; cross-incident boundary | MITRE ATT&CK | Created 2026-12-11; modified 2026-12-22 | Curated campaign entry summarizing October 2026 French attacks and distinguishing later/similar campaigns; secondary knowledge-base source | OPENED / WEB REPRESENTATION | NOT CALCULATED |
| BTDI-SRC-20270101-073 | BTDI-009 EFS refrigeration supplier incident | Associated Press | 2026-11-04 (article date from result) | Reporting on EFS supplier incident; no blood products compromised and no health consequence identified according to EFS/authorities | OPENED / WEB REPRESENTATION | NOT CALCULATED |

### Source URL locators for records 069–073

- **069 — Australian Government Rapid Review:** https://www.pmc.gov.au/sites/default/files/resource/download/rapid-review-ai-cyber-incident.pdf
- **070 — FBI contractor patch failure report:** https://www.nextgov.com/cybersecurity/2026/10/fbi-removes-accenture-contractor-after-missed-security-patch-led-breach/416441/
- **071 — Centennial / Happy State Bank Massachusetts notice:** https://www.mass.gov/doc/2026-1555-centennial-bank-including-its-division-happy-state-bank/download
- **072 — MITRE ATT&CK Campaign C0067:** https://attack.mitre.org/campaigns/C0067/
- **073 — AP EFS refrigeration incident report:** https://apnews.com/article/12b80bcf93b8404264209e519c204919

### Source URL locators for records 049–062

- **049 — UN A/HRC/63/61:** https://digitallibrary.un.org/record/4132476/files/A_HRC_63_61-EN.pdf#page=13
- **050 — Reed/Gillibrand July 13 Minab oversight letter:** https://www.reed.senate.gov/news/releases/reed-colleagues-demand-pentagon-release-investigation-of-deadly-iran-school-strike-without-further-delay
- **051 — Reed/Warner/Coons September 19 AI-targeting oversight letter:** https://www.reed.senate.gov/imo/media/doc/senators_reed_warner_coons_to_hegseth_clayton_re_ai_targeting_09192026.pdf
- **052 — H.R. 8800 Engrossed in House, proposed §1089G:** https://www.govinfo.gov/content/pkg/BILLS-119hr8800eh/html/BILLS-119hr8800eh.htm
- **053 — FY2027 NDAA year-end status:** https://apnews.com/article/a05558a7b161da1850f05771858df0cc ; https://www.reuters.com/world/us/us-senate-blocks-defense-policy-bill-approves-fisa-renewal-2026-12-20/
- **054 — Hugging Face July 27 technical timeline:** https://huggingface.co/blog/agent-intrusion-technical-timeline
- **055 — Recipient-shared DMDC notice image lead:** https://www.reddit.com/r/AirForce/comments/1wmotdr/
- **056 — Texas OAG Data Breach Reporting:** https://www.texasattorneygeneral.gov/consumer-protection/data-breach-reporting
- **057 — Texas OAG How to Request Public Information:** https://www.texasattorneygeneral.gov/open-government/members-public/how-request-public-information
- **058 — House Judiciary Ranking Member Raskin letter, December 9:** https://democrats-judiciary.house.gov/sites/evo-subsites/democrats-judiciary.house.gov/files/evo-media-document/2026-12-09-raskin-to-patel-fbi-re-cyber-breaches.pdf
- **059 — House Judiciary press release, December 10:** https://democrats-judiciary.house.gov/media-center/press-releases/ranking-member-raskin-demands-fbi-director-patel-testify-before-years-end-on-two-fbi-cybersecurity-breaches
- **060 — Oracle Security Alert CVE-2026-35273:** https://www.oracle.com/security-alerts/alert-cve-2026-35273.html
- **061 — The Record report on FBI response, December 10:** https://therecord.media/raskin-demands-answers-from-fbi-patel-over-data-breaches
- **062 — AP initial NCIC report, November 21:** https://apnews.com/article/d066cff87a64a564db0a00172c124972

These locators identify public representations. They do not establish acquisition, authenticity, byte integrity or custody.

## 3. Primary-source gaps

### Government incidents
- DHS original incident statement and GovExec's first HSIN report.
- FBI report to Congress underlying the December 9, 2026 House letter; FBIJobs affected-person reconciliation, forensic findings, deployment/patch history and contractor-removal documentation.
- NCIC incident record, forensic scope, affected-record reconciliation, and written FBI response to congressional oversight.
- DMDC original notification letter or agency-certified copy and underlying affected-population reconciliation.
- Herring Bancorp's completed Texas AG Data Breach Report BR-0005555, attachments, amendments and supplemental filings.
- Full CISA/FBI/EPA/NSA advisories and facility-specific records for water incidents.
- Full CISA/FBI/EPA/NSA advisories and facility-specific records for water incidents.
- Final DoD Minab investigation, annexes, target folder, target-database history, 2019 analyst note, imagery, Maven audit/recommendation logs, human review records and IG findings.
- Original intelligence product, underlying source documents, dissemination/review records and after-action/IG findings for the Chinese-vessel incident.
- Australian Rapid Review full report file, appendices, source references and implementation status for its 18 recommendations.

### AI agent incidents
- Full OpenAI/Hugging Face technical report original PDF and its native metadata.
- Hugging Face July 27 technical timeline is now located as a web representation; exact original bytes, native metadata and any later revisions remain unacquired.
- METR/Redwood downloadable report and data/methodology appendices.
- Australian Government evidence inventory and forensic annexes, if public.
- Original model interaction logs, prompts, outputs and tool traces are not public in the reviewed sources.

### Financial and supplier incidents
- River Financial later customer notices and any further SEC amendments.
- FIS original incident report and Centennial/Happy State customer-scope notice.
- Sedgwick affected-file inventory and independent forensic closure.
- Micro-Comm original company statement and facility-level downstream customer impact evidence.

### Critical infrastructure and cold chain
- Original EFS press release PDF attachment.
- Full French C4/ANSSI report, annexes and referenced technical evidence.
- Individual facility-level records for water incidents.
- Official statements and postmortems for the November 2026 multi-country supermarket incidents.

---

## 4. Acquisition and custody limitations

The web review established source discovery and source text access, not independent custody.

At this point:
- No source bytes are stored in a controlled evidence archive.
- No SHA-256 digest is recorded.
- No HTTP headers or redirect chains are preserved.
- No independent custodian has acquired or compared originals.
- No independent custody receipt has been issued.
- Search snippets and rendered text remain discovery/review representations only.

The source register must be updated only when a source's state changes and the change is evidenced. Never mark a source HASHED based on a URL, repository blob SHA, or search-result fingerprint.

---

## 5. Custody priority

**Priority 1:** Acquire the DMDC original notice and population reconciliation; retrieve Herring BR-0005555; obtain the DoD Minab investigation/target records and the Chinese-vessel intelligence/after-action records if lawfully public; obtain the FBI report to Congress and NCIC incident scope. Preserve official UN, Senate, House Judiciary, Oracle, SEC, PM&C, EFS, ANSSI/CERT-FR, OpenAI, Hugging Face and METR/Redwood source records.

**Priority 2:** Company statements and restoration updates for fairlife, River Financial, Centennial/FIS, Micro-Comm, Sedgwick; facility-level source records for water incidents; source-to-claim reconciliation for the remaining master incidents.

**Priority 3:** Secondary reporting used for discovery and contextual detail, including Reuters, Nextgov/FCW, ABC, Washington Post, CNN, The Record and DefenseScoop.

Priority does not imply that lower-tier sources should be discarded. They remain part of the source-to-claim record and may contain details absent from official statements.

---

## 6. Disposition

**YELLOW | 73 SOURCE RECORDS IDENTIFIED | 0 ORIGINALS HASHED | 0 INDEPENDENT CUSTODY RECEIPTS | SOURCE ACQUISITION INCOMPLETE | CLAIM MAPPING UNDERWAY**

**Freeze the evidence. Never freeze the search.**
