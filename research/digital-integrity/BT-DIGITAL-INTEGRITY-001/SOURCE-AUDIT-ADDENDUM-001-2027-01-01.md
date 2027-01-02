# BT-DIGITAL-INTEGRITY-001
## Source Audit Addendum 001 | 2027-01-01

**Parent artifact:** [REVIEW-PACKAGE-v0.1.md](REVIEW-PACKAGE-v0.1.md)  
**Branch:** `research/bt-digital-integrity-001-preservation-2027-01-01`  
**Status:** YELLOW / SOURCE RECONCILIATION IN PROGRESS / NO INDEPENDENT CUSTODY  
**Purpose:** Record source-level corrections and unresolved evidence boundaries without rewriting the preserved initial draft.

---

## 1. Preservation and authority record

The parent review package was preserved on this branch after the owner explicitly directed repository preservation. The parent file remains unchanged as the historical review draft.

The parent draft's statements in Part X and Part XI that repository transfer had not occurred are historical pre-preservation text. They are superseded as to the act of preservation by the owner's later explicit instruction and the recorded preservation commit. They remain accurate as to the absence of transfer to main, merge, implementation, deployment, independent certification, and external publication.

**Preservation does not upgrade evidence classifications.** The source-audit addendum is a separate, append-only record. Corrections to claims must cite the source and state exactly which proposition changes.

## 2. Repository actions and verification

- Repository: `AETHEON-1/boundarytitan-control-gate`
- Default branch at inspection: `main`
- Working branch created from `main`: `research/bt-digital-integrity-001-preservation-2027-01-01`
- Preservation commit: `c06c8f6eb1b99aa644a28a17c400b2b376030484`
- Preserved parent path: `research/digital-integrity/BT-DIGITAL-INTEGRITY-001/REVIEW-PACKAGE-v0.1.md`
- Parent blob SHA returned on read-back: `fca8060fa1b31e19e0a1a4ccf9e85df383f4e559`
- Parent fetched from the new branch after commit; opening, closure and representative incident identifiers checked.
- Main branch was not modified.
- No pull request, merge, tests, operational probing, outreach, publication or deployment occurred.

The Git blob SHA is Git object identity, not a substitute for SHA-256 of original external source bytes.

## 3. Source audit results and claim corrections

### 3.1 BTDI-001 | DHS / HSIN

**Correction:** Separate two propositions.

1. DHS confirmed a recent cyber incident involving an unnamed unclassified legacy information-sharing environment. This is an official confirmation of an incident in that described environment.
2. Identification of that environment specifically as HSIN, and the late-May/early-June event window, are attributed to GovExec reporting and repeated by Reuters from reporting sources. Those particulars are not established by the DHS statement itself.

**Classification:**
- Incident in an unnamed DHS unclassified legacy information-sharing environment: C1 (official acknowledgment).
- HSIN identification and event-window details: R1 (reported attribution/details).
- Specific data accessed, stolen, or altered: R1 unless supported by a separately inspected primary forensic record.
- Attribution: UNKNOWN.

The parent draft's unqualified “HSIN intrusion: C1” is too broad. Preserve the incident but split the claim-level classifications.

**Sources:**
- DHS statement as reported by Reuters, July 2, 2026: https://www.reuters.com/legal/litigation/us-department-homeland-security-says-it-is-probing-cyber-breach-information-2026-07-02/
- Reuters syndication, July 2, 2026: https://www.investing.com/news/world-news/us-department-of-homeland-security-says-it-is-probing-a-cyber-breach-at-informationsharing-network-4774322
- Nextgov/FCW, July 13, 2026, reports internal incident readout and twice-dismissed alerts: https://www.nextgov.com/cybersecurity/2026/07/dhs-network-intrusion-was-twice-ruled-false-positive-breach-confirmed/414724/

**Still required:** DHS original statement, GovExec first report, and the original/internal incident readout if lawfully available. The Nextgov account is secondary reporting of internal material, not the material itself.

### 3.2 BTDI-002 | FBIJobs.gov

**Correction:** The September 23 FBI statement says the FBI was aware of a cybercriminal group's claim and that the point of breach was then undetermined. It does not by itself confirm the later-established contractor-platform cause.

ABC News reported on October 9 that the FBI's Cyber Assistant Director said the incident resulted from a third-party-managed platform and a contractor's failure to apply an explicitly issued security patch. The FBI reportedly removed the contractor. ABC also reports thousands of employee records were obtained.

**Classification:**
- FBIJobs portal incident / employee-data compromise: C1 based on subsequent FBI official statement quoted by ABC.
- Contractor platform and missing patch cause: C1 as an attributed FBI official determination, but the underlying forensic report has not been independently inspected.
- Actor identity / attribution: OFFICIAL ASSESSMENT reported by FBI; criminal group identification is not independently adjudicated here.
- Exact total population and complete data inventory: reported, not independently reconciled.

**Sources:**
- FBI, September 23, 2026: https://www.fbi.gov/news/press-releases/fbi-statement-on-compromise-of-fbijobsgov-portal-and-alleged-impact-to-fbi-employee-pii
- ABC News, September 22, 2026 initial reporting: https://abcnews.com/Politics/fbi-investigating-cyber-breach-job-application-website/story?id=136671996
- ABC News, October 9, 2026 reporting FBI determination: https://abcnews.com/amp/Politics/suspect-arrested-fbi-hack-exposed-employee-information/story?id=137134928

**Still required:** FBI's full official incident notice, contractor identity and removal record, notification content, forensic scope, and independent confirmation of containment.

### 3.3 BTDI-003 | Sedgwick Government Solutions

**Correction:** The Record reports that Sedgwick confirmed a security incident affecting an isolated file-transfer system at its government-focused subsidiary. The 3.4 GB figure is a TridentLocker claim, not an independently verified amount. Sedgwick stated no evidence of access to claims-management servers and no wider Sedgwick systems/data impact.

**Classification:**
- Security incident at isolated file-transfer system: C1 (company confirmation reported by The Record).
- TridentLocker attribution and 3.4 GB data-theft claim: CLAIMED / U1 pending independent verification.
- Federal agency network breach or downstream client compromise: NOT ESTABLISHED.
- No access to claims-management servers: company statement, not independent forensic verification.

**Source:** The Record, January 2, 2026: https://therecord.media/sedgwick-cyber-incident-ransomware

**Still required:** Company incident notice, affected file inventory, customer notices, and independent forensic closure. Do not promote the gang's claim to confirmed exfiltration.

### 3.4 BTDI-004 | fairlife

**Correction:** The July 16 company statement explicitly says the full scope, nature and impacts were not yet known at disclosure. It confirms unauthorized third-party access to a portion of systems, including production-related systems, in connection with a ransomware event; U.S. production was temporarily suspended, while Canadian production was not impacted at that point.

Subsequent company reporting says certain data was taken and majority of production resumed. This subsequent disclosure should be added as a dated update, not silently retrofitted into the July 16 record.

**Classification:**
- Unauthorized access and ransomware-related disruption: C1.
- Data taken: C1 based on later company disclosure.
- Attribution: UNKNOWN in the company statement.
- Product quality/safety impact: company stated none; retain as attributed statement, not independent regulator finding.

**Sources:**
- fairlife / Coca-Cola, July 16, 2026: https://fairlife.com/news/technology-disruption-fairlife-operations/
- Coca-Cola investor release on restoration: https://investors.coca-colacompany.com/news-events/press-releases/detail/1167/the-coca-cola-company-announces-significant-progress-in-restoring-fairlife-operations-following-technology-disruption

**Still required:** Exact publication date and complete text of restoration update; company 8-K; affected-system inventory; data categories and exfiltration scope; law-enforcement or forensic findings if public.

### 3.5 BTDI-005 | Micro-Comm

**Correction:** Reuters reports the FBI and Micro-Comm confirmed the July 31 breach. Barracuda claimed responsibility and posted what it said were approximately 850,000 files / 644 GB. Reuters reports the company said exposed files did not contain customer passwords or remote-access data, while also reporting that sensitive information was encrypted and customers were advised to change passwords. Researchers found about 200 SCADAview CSX systems internet-accessible. These are distinct propositions.

**Classification:**
- Supplier breach: C1.
- Barracuda responsibility: CLAIMED; independent attribution not established.
- 850,000 files / 644 GB: attacker claim reported by Reuters, not verified as actual exfiltrated data volume.
- Approximately 200 internet-accessible systems: researcher observation reported by Reuters; requires time-stamped independent reproduction and scope.
- Downstream utility operational compromise: NOT ESTABLISHED.

**Sources:**
- Reuters, August 26, 2026: https://www.reuters.com/world/hack-water-sector-supplier-draws-fbi-scrutiny-iran-linked-cyber-concerns-grow-2026-08-26/
- Reuters syndication: https://www.investing.com/news/economy-news/exclusivehack-of-water-sector-supplier-draws-fbi-scrutiny-as-iranlinked-cyber-concerns-grow-4876626

**Still required:** Original company statement, FBI statement, leaked sample inventory, and time-bounded exposure evidence. Do not infer compromise of customers from supplier compromise or internet exposure.

### 3.6 BTDI-006 and BTDI-007 | U.S. water-sector incidents

**Correction:** Keep the April 6 multi-agency advisory and July 30 FBI/EPA PSA as distinct source records, but mark their campaign relationship as unresolved.

- The April 6 EPA release says U.S. organizations were experiencing exploitation and, in some cases, disruption of commonly used OT at drinking-water and wastewater systems, and identifies the threat as Iranian-affiliated.
- The July 30 FBI/EPA PSA says WWS utilities in at least seven states reported incidents since July 27 involving internet-facing Rockwell MicroLogix PLCs; some activity degraded water operations. The July PSA does not itself attribute those July incidents to Iran.
- The parent draft's specific effects of “pressure loss and flooding” were not confirmed in the opened lines of the cited PSA. Keep only “some activity degraded water operations” until individual facility-level sources substantiate specific physical effects.

**Classification:**
- April advisory: official government warning of exploitation/disruption and official Iranian-affiliated threat assessment.
- July incidents: official report of multiple incidents in at least seven states and degraded operations; attribution UNKNOWN in that PSA.
- Whether April and July records overlap or share actor/infrastructure: UNKNOWN.

**Sources:**
- EPA, April 6, 2026: https://www.epa.gov/newsreleases/epa-fbi-cisa-nsa-issue-joint-cybersecurity-advisory-water-system-regarding-iranian
- FBI, July 30, 2026: https://www.fbi.gov/investigate/cyber/alerts/2026/malicious-cyber-actors-targeting-water-and-wastewater-sector-internet--facing-programmable-logic-controllers-causing-operational-disruptions

**Still required:** Full joint advisory and PSA body, facility-specific disclosures, CISA incident reports, affected-asset scope, and evidence establishing whether campaigns overlap.

### 3.7 BTDI-008 | French supermarket refrigeration attacks

**Correction:** The 9 November 2026 French interagency report identifies the October 11–12 attacks against refrigeration controllers at approximately 700 retail sites, with elevated defrost settings, substantial food losses and at least 15 fires. It attributes the operation to Shahid Kaveh, affiliated with the IRGC Electronic and Cyber Center. The official document describes a body of attribution indicators, not a judicial finding.

The parent draft's attribution to Shahid Kaveh is supported as an official French assessment. Preserve the attribution type; do not relabel it as independently adjudicated fact.

**Classification:**
- Attack, controller compromise and consequences: C1 / official interagency report.
- Attribution: OFFICIAL FRENCH GOVERNMENT ASSESSMENT.
- Additional attacks on hydroelectric controllers noted in the report are not to be silently merged into the supermarket event; create a separate event record if separately evidenced.

**Sources:**
- French C4/ANSSI interagency report, November 9, 2026: https://cert.cyber.gouv.fr/uploads/CERTFR-2026-CTI-009.pdf
- MITRE ATT&CK campaign C0067 (secondary technical cross-reference): https://attack.mitre.org/campaigns/C0067/

**Still required:** Preserve the PDF bytes and annexes, map the official attribution indicators to each claim, and inspect source references in the report.

### 3.8 BTDI-009 | French Blood Establishment supplier incident

**Correction:** Reuters, EFS statements reported by OCCRP, and later FDA guidance corroborate that a supplier-related cyber incident affected cold-storage monitoring/control systems at three EFS facilities on November 2, 2026. Alarm systems and staff action prevented blood-product loss. The November event occurred during a broader European refrigeration-attack period, but this does not prove that the EFS supplier incident shared the October French supermarket actor or campaign.

**Classification:**
- Supplier-related cybersecurity incident and altered refrigeration control settings: C1 / institution and ministry statements reported by multiple sources.
- No blood-product loss: official EFS/health ministry statement.
- Attribution and connection to October campaign: UNKNOWN / NOT ESTABLISHED.
- Supplier identity, exploited component and exact access path: unresolved.

**Sources:**
- Reuters, November 4, 2026: https://www.reuters.com/business/healthcare-pharmaceuticals/several-french-blood-banks-hit-by-cyberattack-nov-2-health-ministry-says-2026-11-04/
- OCCRP, November 5, 2026: https://www.occrp.org/en/news/cyber-incident-disrupts-french-blood-storage-systems
- FDA cold-chain cybersecurity notice: https://www.fda.gov/news-events/public-health-focus/important-information-regarding-cybersecurity-resiliency
- MITRE ATT&CK C0067 records November incidents as separate later activity and states French official attribution covers only October attacks: https://attack.mitre.org/campaigns/C0067/

**Still required:** EFS primary statement, supplier incident notice, supplier identity, French regulator investigation, and a separate source-to-claim review of the November multi-country supermarket incidents.

### 3.9 BTDI-010 | Minab school and AI-assisted targeting

**Correction:** The Washington Post reports that Maven was used in the U.S. target-identification process for Operation Epic Fury, could suggest targets, supply coordinates and prioritize targets, and that older target information may not have been updated. The report also explicitly says it is unclear whether the school was among recently added locations and cautions against concluding that the school strike involved Maven or generative AI.

The September 21 senators' letter describes public reports of an AI-targeting platform relying on outdated geospatial data in the Minab strike and requests Inspector General investigations. This is a formal oversight request citing public reporting, not the Inspector General's finding.

**Classification:**
- Strike and civilian consequences: independently reported and subject to separate casualty/source reconciliation.
- Maven's use in broader target-identification/planning: R1/C2 from public reporting and official public statements; exact scope requires primary records.
- Public allegation that AI-targeting platform relied on outdated geospatial data in the Minab strike: R1 / oversight concern.
- Specific causal contribution of Maven, Claude or other AI to the school being designated/approved: NOT ESTABLISHED.
- Human authorization chain and target record provenance: UNKNOWN.

**Sources:**
- Washington Post, March 11, 2026: https://www.washingtonpost.com/national-security/2026/03/11/us-strike-iran-elementary-school-ai-target-list/
- Senators' official September 21, 2026 request: https://www.reed.senate.gov/news/releases/reed-warner-and-coons-seek-investigation-into-faulty-ai-assisted-intelligence_operations

**Still required:** Original target database record, source imagery, target validation history, Maven logs, analyst annotations, human approval records, and Inspector General findings. Do not convert the senators' request into an investigative conclusion.

### 3.10 BTDI-011 | Chinese vessel false AI-assisted intelligence

**Correction:** CNN's September 18, 2026 reporting says a special operations command analyst prepared an intelligence report with chatbot assistance; the chatbot inaccurately identified the vessel's cargo. The report circulated in military channels, and officials reportedly prepared an interdiction operation before discovering the error. The Senate's September 21 letter independently confirms that public reporting described an aborted interdiction after AI-generated false information entered disseminated U.S. intelligence.

**Classification:**
- AI-assisted false intelligence report and aborted operation: R1, based on CNN sources and Senate oversight reference.
- Actual original report, prompt, output, source material and operational logs: not public/NOT IN CUSTODY.
- Adversarial manipulation: NOT ESTABLISHED.
- Completed boarding or use of force: NOT ESTABLISHED.

**Sources:**
- CNN, September 18, 2026: https://www.youtube.com/watch?v=Bo-wbbnUCqo
- Senate request, September 21, 2026: https://www.reed.senate.gov/news/releases/reed-warner-and-coons-seek-investigation-into-faulty-ai-assisted-intelligence_operations

**Still required:** The letter to the relevant Inspectors General, response, investigation findings, original report, source documents, and model interaction records.

### 3.11 BTDI-DEP-001 | Department of War AI strategy date

**Correction:** The official AI Strategy PDF is dated January 12, 2026. Preserve the exact document title, issuing organization and date from the original PDF. The parent draft's January 12 date is supported by the available official document; do not replace with January 9 without a separate dated source.

**Source:** https://media.defense.gov/2026/Jan/12/2003855671/-1/-1/0/ARTIFICIAL-INTELLIGENCE-STRATEGY-FOR-THE-DEPARTMENT-OF-WAR.PDF

### 3.12 BTDI-DEP-002 | Classified-network agreements

**Correction:** The Department of War's May 1, 2026 release names eight companies: SpaceX, OpenAI, Google, NVIDIA, Reflection, Microsoft, Amazon Web Services and Oracle. The parent draft's count of eight is correct. The announcement documents agreements and intended deployment on classified networks; it does not itself establish operational deployment in any particular decision or mission.

**Source:** https://www.war.gov/serve-from-netstorage/News/Releases/Release/Article/4475177/classified-networks-ai-agreements/index.html

### 3.13 BTDI-DEP-003 | Maven user population

**Correction:** DefenseScoop reports a senior Pentagon official's statement that Maven usage increased from approximately 50,000 in January 2026 to more than 100,000 after Operation Epic Fury began. This is a reported official user count. It is not an independent count of active users, a count of decisions made, or proof that every user employed AI-generated target recommendations.

**Source:** https://defensescoop.com/2026/09/22/maven-smart-system-ai-james-mazol-cameron-stanley-defensetalks/

---

## 4. Cross-incident and category safeguards

1. **Do not merge the April and July U.S. water advisories** unless source-level evidence establishes shared events, actors or infrastructure. Cross-reference with relationship UNKNOWN.
2. **Do not merge October French supermarket refrigeration attacks and November EFS supplier incident.** Record the temporal and sector relationship; actor and technical relationship remain unresolved.
3. **Do not merge October French attacks and November multi-country supermarket attacks.** The French attribution statement's scope must remain limited to the October campaign unless another competent authority extends it.
4. **Do not count supplier breach and downstream customer compromise as one claim.** Each requires separate evidence.
5. **Do not classify AI deployment records as incidents.** Keep deployment baselines in a separate register.
6. **Do not infer AI involvement from the presence of AI in the institution.** Require decision-specific records.
7. **Do not count threat-actor leak-site claims as verified exfiltration volume.**
8. **Do not infer full containment from an organization's statement that it has contained an incident.** Record that statement and independent forensic status separately.

---

## 5. Source custody status at this addendum

The source audit used public web search results and opened publisher/government pages or documents. This establishes that the source representations were available for review during this research pass. It does **not** establish independent evidence custody.

For the sources listed above:

- Original binary/page bytes have not all been acquired.
- SHA-256 digests have not been calculated.
- HTTP headers, redirect chains and publisher revision histories have not been systematically preserved.
- No independent custodian has acquired or compared the sources.
- Search-result snippets are discovery aids, not source originals.
- Web-opened representations may omit dynamic content, attachments or page sections.

The source-custody protocol in the parent draft remains a proposed protocol. It has not been executed.

---

## 6. Existing repository continuity and non-duplication

This work must extend existing research, not create parallel mechanisms or duplicate source-custody architecture.

### Existing work inspected

- [#252 | Global consequence source-level delta](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/252), open draft. Its PR body and workpaper already distinguish preparer from independent source custodian, define original-byte acquisition, SHA-256, transformations, custody receipts, and record unacquired originals as custody gaps. This is a general custody foundation. BT-DIGITAL-INTEGRITY-001 should reuse and cross-reference it rather than silently create a competing custody doctrine.
- [#254 | Cyber identity, security burden and independently verified recovery](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/254), open YELLOW specialist handoff. It already covers identity, third-party access, delegated grants, sessions, tokens, queued work, institutional responsibility and independent recovery evidence.
- [#260 | Cross-service dependency propagation and common-mode failure atlas](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/260), open YELLOW atlas. It already reconstructs provider dependencies, distinguishes confirmed dependencies from temporal association and unknown root causes, and explicitly prevents causal merging of separate incidents.
- [#162 | Global omissions and specialist handoffs](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/162), open YELLOW coordination record. It already requires primary-source URLs, timestamps, hashes/revisions where possible, explicit authorization, first unsupported arrow, counterexamples, independent receipts and no global completeness claim.
- [Global consequence crosswalk, 2026-12-12](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/encyclopedia-of-chaos/reality-benchmarks/2026-12-12-global-consequence-crosswalk-v0.1.md), existing purposive crosswalk with explicit sampling and custody limitations.
- [Financial-system AI/cyber specialist handoff, 2026-12-15](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/research/evidence/BT-FINANCIAL-SYSTEM-AI-CYBER-SPECIALIST-HANDOFF-20261215-v0.1.md), existing preparation artifact; no outreach or specialist review is implied.

### Integration rule

- Incident register: this BT-DIGITAL-INTEGRITY-001 workstream.
- Identity / revocation / institutional responsibility: cross-reference #254 and existing #175/#144/#133.
- Cross-service and common-mode dependency edges: cross-reference #260.
- Source-custody roles and independent receipt method: reuse #252 workpaper.
- Global omissions and specialist sequencing: cross-reference #162.
- Do not create a new mechanism ID or doctrine lane merely to hold this register.
- Any proposed new mechanism, taxonomy, schema or authority claim requires a separate justification and review.

---

## 7. Next processing queue

### P0 — correct the record
1. Create claim-level classifications for each incident, separating event confirmation, scope, consequences, attribution and machine involvement.
2. Preserve the distinctions in Sections 3 and 4 in the working register.
3. Add the fairlife restoration update as a dated update rather than retroactive rewrite.
4. Remove unsupported specifics from the July water PLC incident pending facility-level sources.
5. Record the April/July water relationship and October/November refrigeration relationship as unresolved.

### P1 — acquire primary sources
1. Download and preserve the official federal advisories and original company statements.
2. Acquire the full ANSSI/C4 PDF and inspect all pages, citations and technical annexes.
3. Acquire the original Senate oversight letter and any IG responses.
4. Obtain the original EFS and supplier statements.
5. Obtain original source pages/PDFs for each reported event, with retrieval metadata and hashes.
6. Record inaccessible sources and failed acquisition attempts rather than substituting snippets.

### P2 — extend without duplication
1. Search for primary agency records and independently corroborated government/contractor breaches.
2. Search for critical infrastructure incidents involving physical consequences, retaining sector and event denominators.
3. Search for official AI deployment and oversight records, but keep them separate from incident counts.
4. Examine the FDA cold-chain notice as a regulatory cross-sector consequence record, not as a new attack incident.
5. Examine MITRE C0067 for additional refrigeration campaign events, ensuring that each event receives its own master ID and source support.

### P3 — independent challenge
1. Prepare a source package for an independent custodian.
2. Prepare a separate reviewer packet with competing hypotheses and falsifiers.
3. Do not let the original preparer attest to independent custody or independent review.
4. Record reviewer dissent and adverse evidence without forced consensus.

---

## 8. Current disposition

**YELLOW | INITIAL DRAFT PRESERVED ON SEPARATE BRANCH | CLAIM-LEVEL SOURCE AUDIT STARTED | MATERIAL CORRECTIONS RECORDED | ORIGINAL SOURCE CUSTODY NOT YET EXECUTED | INDEPENDENT REVIEW NOT STARTED | MAIN UNCHANGED | NO MERGE / NO IMPLEMENTATION / NO DEPLOYMENT**

The preserved parent draft remains a historical record. This addendum records what the current source review supports, what it corrects, and what remains unknown.

**The repository can preserve evidence about government authority. Its existence cannot establish that authority.**

**Freeze the evidence. Never freeze the search.**
