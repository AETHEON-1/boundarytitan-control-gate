# BT-DIGITAL-INTEGRITY-001
## Government Digital Integrity, Machine Inference and Adversarial Compromise

**Artifact:** Review Package v0.1  
**Record cutoff stated in draft:** 2027-01-01 UTC  
**Research status:** YELLOW  
**Evidence status:** Initial public-source baseline; not independently source-certified  
**Repository status:** Preserved on a separate research branch  
**Implementation status:** NOT AUTHORIZED  
**Independent review:** PENDING

> **Preservation notice:** This file preserves the owner-review draft as submitted for repository preservation. Preservation is not validation, endorsement, approval of every classification, or authorization to implement. URLs and incident assertions remain subject to source-level reconciliation. Corrections must be additive and traceable; do not silently rewrite this historical draft.

---

# PART I. PURPOSE AND GOVERNING BOUNDARY

## 1. Research question

Can the United States independently establish the integrity of the information, identities, systems, machine-generated assessments and human authorization underlying consequential government decisions, even when those elements may be subject to adversarial manipulation?

The investigation examines the intersection of:

1. Government adoption of AI and machine inference.
2. Machine-generated intelligence and operational recommendations.
3. Cybersecurity incidents involving government systems.
4. Third-party and supply-chain compromise.
5. Identity, authentication and authorization failures.
6. Critical infrastructure and physical consequences.
7. Government accountability, congressional oversight and public disclosure.

## 2. Governing principle

A government cannot responsibly delegate consequential decisions to machine systems without being able to demonstrate the integrity of the information those systems consume, the authority under which they operate, and the independent human judgment governing their consequences.

The machine cannot certify itself.

The government cannot simply certify the machine.

And the public should not have to accept either assertion without evidence.

**Freeze the evidence. Never freeze the search.**

## 3. Governing distinctions

- Capability does not establish permission.
- Machine confidence does not establish truth.
- Authentication does not establish legitimate authority.
- Access does not establish authorization.
- Detection does not establish containment.
- A vulnerability does not establish exploitation.
- An attempted intrusion does not establish a successful breach.
- A compromised supplier does not establish compromise of every customer.
- Human presence does not establish independent human judgment.
- A correct machine output does not establish a safe decision process.
- A successful operation does not establish present or future safety.

---

# PART II. EVIDENCE CLASSIFICATION

## 4. Incident classifications

| Code | Classification | Admission requirement |
|---|---|---|
| C1 | Confirmed | Affected organization or responsible authority confirms the underlying event |
| C2 | Corroborated | Independent credible sources establish the underlying event |
| S1 | Suspected | Credible indicators or active investigation, with material uncertainty |
| R1 | Reported | Credible reporting, but not independently established |
| U1 | Unverified | Allegation lacking adequate corroboration |
| V1 | Vulnerability only | Technical weakness or exposure without demonstrated exploitation |

Classifications apply to individual claims, not automatically to entire incidents.

A breach may be C1 while the amount of data allegedly stolen is U1, attribution remains unknown, and downstream consequences remain unestablished. No single classification upgrades all associated claims.

## 5. Attribution classifications

- CONFIRMED: Direct evidence establishing the responsible actor.
- OFFICIAL ASSESSMENT: Government attribution, with underlying evidence potentially unavailable.
- CORROBORATED: Multiple independent sources support attribution.
- CLAIMED: Actor publicly claims responsibility.
- DISPUTED: Credible competing attribution assessments exist.
- UNKNOWN: Attribution not established.

Official attribution must not be presented as independently adjudicated fact.

## 6. Machine involvement classifications

- M0: No machine involvement established.
- M1: Machine-assisted processing documented.
- M2: Machine-generated assessment or recommendation documented.
- M3: Material influence on a consequential decision documented.
- MU: Unknown.
- MD: Disputed.

Deployment of AI within an organization does not establish its involvement in a particular incident.

---

# PART III. MASTER INCIDENT REGISTER

**Counting rule:** Each underlying event receives one master identifier. Cross-category appearances are references, not additional incidents.

## BTDI-001 | DHS Homeland Security Information Network intrusion

**Incident date:** Late May to June 4, 2026, based on public reporting.  
**Disclosure:** June 30 to July 2, 2026.  
**Affected organization:** Department of Homeland Security.  
**System:** Homeland Security Information Network (HSIN).

**Evidence classification:**
- Underlying intrusion: C1.
- Credential-file theft and detailed persistence findings: R1, based on reported internal investigative material.
- Actor attribution: UNKNOWN.

**Observed evidence:**

DHS acknowledged a recent cyber incident involving an unclassified legacy information-sharing environment.

Subsequent reporting identified HSIN, which supports information sharing among federal, state, local, industry and international partners.

Nextgov/FCW reported that suspicious activity was initially dismissed twice before investigators established an active intrusion. Later reporting described altered files, malicious code operating through a legitimate web-server process and deleted activity logs.

**Consequences:**

Potential exposure of sensitive but unclassified information and credentials. DHS reported no indication that classified networks were affected.

**Attribution:** UNKNOWN.

**Unresolved questions:**

1. What exact files were accessed or removed?
2. Were credentials reused outside HSIN?
3. Which partner organizations were exposed?
4. Were logs deleted before or after the initial detection?
5. What explains the initial false-positive determinations?
6. Was machine-generated alert classification involved?
7. Can the original incident timeline be independently reconstructed?

**Sources:**
- Reuters, July 2, 2026: https://www.investing.com/news/world-news/us-department-of-homeland-security-says-it-is-probing-a-cyber-breach-at-informationsharing-network-4774322
- Nextgov/FCW, July 13, 2026: https://www.nextgov.com/cybersecurity/2026/07/dhs-network-intrusion-was-twice-ruled-false-positive-breach-confirmed/414724/
- Nextgov/FCW, December 2026: https://www.nextgov.com/cybersecurity/2026/12/new-face-cyber-intruders/418016/

**Cross-references:** Government breach; identity and credential integrity; partner-network exposure; unresolved investigation.

---

## BTDI-002 | FBIJobs.gov compromise

**Incident date:** September 2026.  
**Disclosure:** September 23, 2026, with subsequent FBI statements reported later in 2026.  
**Affected organization:** Federal Bureau of Investigation.  
**System:** FBIJobs.gov.

**Evidence classification:**
- Underlying compromise: C1, based on subsequent FBI statements reported by ABC News.
- Initial scope and exposure: C2.
- Additional claims about the complete population affected: NOT ESTABLISHED HERE.

**Observed evidence:**

The FBI initially acknowledged that a cybercriminal group claimed to have compromised the FBIJobs.gov portal and affected employee personal information.

The FBI stated that the point of breach was still under investigation, including whether the incident originated at a third-party provider or within the FBI enterprise.

Subsequent reporting attributed the compromise to a contractor-managed platform that had not received an expressly required security patch. The FBI reportedly removed the contractor.

**Consequences:**

Exposure of FBI employee personal information, including categories of personal and contact information described in subsequent reporting.

**Attribution:** Criminal-group claim exists. Independent attribution remains UNKNOWN.

**Unresolved questions:**

1. Which contractor platform was compromised?
2. What was the complete exposed-data inventory?
3. Which identities, credentials and recovery channels were affected?
4. Did the contractor possess access beyond the FBIJobs environment?
5. Were the same credentials or permissions used elsewhere?
6. What independent forensic evidence establishes containment?
7. Were any subsequent attempts made to exploit the exposed information?

**Sources:**
- FBI, September 23, 2026: https://www.fbi.gov/news/press-releases/fbi-statement-on-compromise-of-fbijobsgov-portal-and-alleged-impact-to-fbi-employee-pii
- ABC News, subsequent FBI contractor findings: https://abcnews.com/amp/Politics/suspect-arrested-fbi-hack-exposed-employee-information/story?id=137134928

**Cross-references:** Confirmed breach; third-party compromise; identity and access management; government oversight.

---

## BTDI-003 | Sedgwick Government Solutions security incident

**Incident date:** December 31, 2025, reported January 2, 2026.  
**Affected organization:** Sedgwick Government Solutions, a federal contractor subsidiary.

**Evidence classification:**
- Underlying security incident: C1.
- Claimed data theft and volume: U1 pending independent verification.

**Observed evidence:**

Sedgwick acknowledged a security incident affecting an isolated file-transfer system.

The TridentLocker group claimed it had stolen approximately 3.4 GB of data.

The subsidiary provides services to multiple federal agencies.

**Consequences:**

Potential exposure of contractor-held government-related information. The available evidence does not establish that any federal agency network was breached.

**Attribution:** CLAIMED by TridentLocker; not independently established.

**Unresolved questions:**

1. Was the claimed data actually acquired?
2. What was the data classification?
3. Did any government records reside in the affected environment?
4. Were agency credentials or delegated permissions exposed?
5. Did the incident affect downstream government systems?

**Source:**

The Record, January 2, 2026: https://therecord.media/sedgwick-cyber-incident-ransomware

**Cross-references:** Contractor compromise; government supply chain; unresolved data exposure.

---

## BTDI-004 | fairlife ransomware incident

**Incident date:** Disclosed July 16, 2026.  
**Affected organization:** fairlife LLC and The Coca-Cola Company.

**Evidence classification:** C1.

**Observed evidence:**

Coca-Cola announced unauthorized third-party access to part of fairlife's systems, including production-related systems, in connection with a ransomware event.

**Consequences:**

U.S. production operations were temporarily suspended. The company stated that product quality and safety were not affected.

**Attribution:** UNKNOWN in the company disclosure.

**Unresolved questions:**

1. What was the initial access method?
2. Which production systems were affected?
3. Was a supplier or remote-access provider involved?
4. Was information exfiltrated?
5. Were downstream distribution systems affected?
6. What independent evidence established restoration?

**Primary source:**

Coca-Cola/fairlife, July 16, 2026: https://fairlife.com/news/technology-disruption-fairlife-operations/

**Cross-references:** Confirmed breach; food production; operational technology; business continuity.

---

## BTDI-005 | Micro-Comm supplier breach

**Incident date:** July 31, 2026.  
**Disclosure:** August 26, 2026.  
**Affected organization:** Micro-Comm, Olathe, Kansas.

**Evidence classification:**
- Underlying breach: C1.
- Claimed stolen-data volume and contents: U1 pending full forensic verification.
- Downstream water-utility compromise: NOT ESTABLISHED.

**Observed evidence:**

Micro-Comm and the FBI confirmed a security incident.

The Barracuda ransomware group claimed responsibility and published files it said it had obtained from the company.

Micro-Comm manufactures programmable controllers and technology used by wastewater facilities.

The company stated that customer passwords and remote-access information were not included in the exposed material.

**Consequences:**

Potential disclosure of technical information, product diagrams, employee information and customer references.

This incident creates a possible downstream intelligence-exposure concern. It does not establish operational compromise of customer water systems.

**Attribution:** CLAIMED by Barracuda. Independent attribution UNKNOWN.

**Unresolved questions:**

1. What data was actually removed?
2. Were network diagrams or customer configurations included?
3. Did the attacker obtain any usable credentials?
4. Were government customers exposed to additional risk?
5. Did any downstream customer experience unauthorized access?
6. What independent evidence supports the company's scope assessment?

**Sources:**
- Reuters, August 26, 2026: https://www.reuters.com/world/hack-water-sector-supplier-draws-fbi-scrutiny-iran-linked-cyber-concerns-grow-2026-08-26/
- Reuters syndication and reporting: https://www.investing.com/news/economy-news/exclusivehack-of-water-sector-supplier-draws-fbi-scrutiny-as-iranlinked-cyber-concerns-grow-4876626

**Cross-references:** Supplier breach; critical infrastructure supply chain; data provenance.

---

## BTDI-006 | Iranian-affiliated operational technology campaign against U.S. water infrastructure

**Disclosure:** April 6, 2026.  
**Affected organizations:** U.S. water and wastewater systems and other critical infrastructure organizations.

**Evidence classification:**
- Exploitation and disruption: C1, based on joint federal advisory.
- Actor attribution: OFFICIAL ASSESSMENT.

**Observed evidence:**

EPA, FBI, CISA and NSA issued a joint advisory warning of Iranian-affiliated cyber activity involving operational technology.

The advisory reported exploitation and, in some cases, disruption of equipment used by drinking-water and wastewater systems.

Reported effects included configuration wiping, software-based manipulation of mechanical sensor information and disruption of human-machine interfaces.

**Consequences:**

Operational disruption and financial loss were reported across affected organizations.

The advisory does not establish that every targeted water utility experienced successful operational compromise.

**Attribution:** Official U.S. government assessment identifying Iranian-affiliated actors.

**Unresolved questions:**

1. Which facilities experienced successful compromise?
2. What were the specific operational consequences?
3. Which equipment and configurations were involved?
4. What independent forensic evidence supports attribution?
5. Were third-party access paths involved?
6. Did any compromise affect machine-generated operational assessments?

**Primary source:**

EPA, FBI, CISA and NSA, April 6, 2026: https://www.epa.gov/newsreleases/epa-fbi-cisa-nsa-issue-joint-cybersecurity-advisory-water-system-regarding-iranian

**Cross-references:** Critical infrastructure; cyber attribution; operational technology.

---

## BTDI-007 | Water and wastewater PLC attacks across at least seven states

**Incident period:** Beginning July 27, 2026.  
**Disclosure:** July 30, 2026.  
**Affected organizations:** Water and wastewater utilities in at least seven U.S. states.

**Evidence classification:** C1.

**Observed evidence:**

FBI and EPA reported malicious access to internet-facing programmable logic controllers, particularly Rockwell Automation/Allen-Bradley MicroLogix 1100 and 1400 devices.

Actors changed IP addresses and passwords, disrupting monitoring and control.

At least one organization reported modified PLC project files and ladder-logic discrepancies.

**Consequences:**

Reported operational effects included pressure loss and flooding. Some facilities lost monitoring or control functionality.

**Attribution:** UNKNOWN in the July 30 advisory.

**Unresolved questions:**

1. What was the full list of affected utilities?
2. Which devices experienced unauthorized configuration changes?
3. Which facilities experienced actual physical effects?
4. Did common third-party network configurations enable multiple compromises?
5. Were stolen credentials involved?
6. Did attackers obtain persistent access after initial disruption?
7. What independently verified evidence establishes recovery?

**Primary sources:**
- FBI, July 30, 2026: https://www.fbi.gov/investigate/cyber/alerts/2026/malicious-cyber-actors-targeting-water-and-wastewater-sector-internet--facing-programmable-logic-controllers-causing-operational-disruptions
- FBI PSA: https://www.ic3.gov/psa/2026/psa260730.pdf

**Cross-references:** Critical infrastructure; operational technology; third-party network configurations; physical consequences.

---

## BTDI-008 | French supermarket refrigeration-system attacks

**Incident dates:** October 11-12, 2026.  
**Affected organizations:** Approximately 700 French retail sites, with additional food-sector victims reported by French authorities.

**Evidence classification:**
- Attack and physical effects: C1.
- Attribution: OFFICIAL FRENCH GOVERNMENT ASSESSMENT.

**Observed evidence:**

France's national cybersecurity authorities reported that attackers compromised internet-accessible refrigeration controllers and modified defrost settings to raise temperatures.

The affected equipment included Danfoss, Copeland and related refrigeration-control systems.

French authorities reported significant food losses and at least 15 fires.

**Consequences:**

Food spoilage, retail disruption, physical damage and commercial losses.

**Attribution:**

French authorities attributed the October campaign to Shahid Kaveh, an offensive cyber unit affiliated with the Islamic Revolutionary Guard Corps' electronic and cyber center.

This is an official national attribution, not an independent judicial determination.

**Unresolved questions:**

1. What was the precise initial access method?
2. Which controllers were exposed through remote-management interfaces?
3. Were credentials stolen, reused or otherwise compromised?
4. Which vendors and service providers shared affected infrastructure?
5. Were the same techniques used against other countries?
6. Did any affected system contain AI-assisted monitoring or automated recovery?
7. What evidence supports attribution beyond the government's public assessment?

**Primary source:**

ANSSI and French national cyber authorities, November 9, 2026: https://cert.cyber.gouv.fr/uploads/CERTFR-2026-CTI-009.pdf

**Independent technical cross-reference:**

MITRE ATT&CK, Campaign C0067: https://attack.mitre.org/campaigns/C0067/

**Cross-references:** Critical infrastructure; food supply; remote control; official attribution; cross-border cyber operations.

---

## BTDI-009 | French Blood Establishment refrigeration supplier incident

**Incident date:** November 2, 2026.  
**Disclosure:** November 3-5, 2026.  
**Affected organization:** French Blood Establishment (EFS), through a refrigeration equipment supplier.

**Evidence classification:** C1 for the supplier-related cybersecurity incident and operational impact.

**Observed evidence:**

EFS reported abnormal changes to refrigeration and defrost settings at three facilities following a cybersecurity incident involving a refrigeration equipment provider.

The affected units were monitored through remote-control systems.

**Consequences:**

Blood products and samples were potentially endangered. Alarm systems alerted staff, and contents were transferred to unaffected storage.

EFS reported no loss of blood products.

**Attribution:** UNKNOWN.

**Unresolved questions:**

1. Which supplier component was compromised?
2. Were remote-access credentials stolen?
3. Was the incident caused by a third-party software dependency?
4. Was the incident connected to the October supermarket campaign?
5. Were similar systems deployed elsewhere?
6. Can independent investigators reconstruct the exact control changes?

**Sources:**
- OCCRP, November 5, 2026: https://www.occrp.org/en/news/cyber-incident-disrupts-french-blood-storage-systems
- Reuters, November 4, 2026: https://www.reuters.com/business/healthcare-pharmaceuticals/several-french-blood-banks-hit-by-cyberattack-nov-2-health-ministry-says-2026-11-04/

**Cross-references:** Third-party compromise; medical supply chain; refrigeration; physical safety.

---

## BTDI-010 | Minab school targeting and AI-assisted military planning

**Incident date:** February 28, 2026.  
**Subsequent reporting:** March 11, 2026 and September 21, 2026.  
**Affected organizations:** U.S. military intelligence and targeting organizations; Iranian civilian population.

**Evidence classification:**
- Strike and civilian consequences: documented in reporting.
- AI-enabled targeting environment: R1/C2, depending on the individual claim.
- AI causal contribution to the specific school strike: NOT ESTABLISHED.
- Machine selection of the school as a target: NOT ESTABLISHED.

**Observed evidence:**

The Washington Post reported that the U.S. military used Maven Smart System in planning operations against Iran and that the system could generate and prioritize target recommendations.

The newspaper also reported that the school may have been mistaken for a military site because of outdated target information.

The report explicitly preserved uncertainty about whether Maven or generative AI contributed to the specific target designation.

On September 21, Senators Mark Warner, Jack Reed and Chris Coons requested investigations into reported AI-related intelligence and targeting failures.

**Consequences:**

A U.S. strike hit the school. The specific chain connecting historical target information, machine recommendations, analyst review and authorization remains unresolved in the public record examined here.

**Attribution:** The strike was attributed to U.S. forces in subsequent reporting. The precise intelligence and decision pathway remains under investigation.

**Unresolved questions:**

1. Was the school present in a legacy target database?
2. Which organization maintained its target record?
3. Was the information outdated?
4. Did Maven generate, prioritize or recommend the relevant target?
5. Did generative AI contribute?
6. Who independently reviewed the target?
7. Did analysts receive sufficient time and information to challenge the recommendation?
8. What did the Inspector General investigation establish?
9. Were machine-generated recommendations and human interventions preserved?

**Sources:**
- Washington Post, March 11, 2026: https://www.washingtonpost.com/national-security/2026/03/11/us-strike-iran-elementary-school-ai-target-list/
- Senate Intelligence and Armed Services oversight request, September 21, 2026: https://www.reed.senate.gov/news/releases/reed-warner-and-coons-seek-investigation-into-faulty-ai-assisted-intelligence_operations

**Cross-references:** AI-influenced government decisions; targeting provenance; intelligence quality; civilian consequences; independent review.

---

## BTDI-011 | False AI-assisted intelligence concerning a Chinese vessel

**Incident period:** Spring 2026.  
**Disclosure:** September 18, 2026.  
**Affected organization:** U.S. Special Operations Command and military intelligence operations.

**Evidence classification:** R1, with congressional oversight confirmation that the reported incident warranted investigation.

**Observed evidence:**

CNN reported that a military analyst used a chatbot while preparing an intelligence report that incorrectly identified material aboard a Chinese vessel as nuclear-weapons-related components.

The report circulated through military channels. Military personnel reportedly prepared an interception before the error was identified and the operation was aborted.

CNN reported that the underlying intelligence conclusion was false.

The Senate subsequently requested an investigation into the incident.

**Consequences:**

An erroneous machine-assisted intelligence assessment reportedly approached an operational military decision involving a foreign vessel.

No completed attack or boarding is established by the reporting.

**Attribution:** Human analyst and chatbot involvement reported. No adversarial manipulation established.

**Unresolved questions:**

1. Which chatbot and model version were used?
2. What source material did the analyst provide?
3. Did the model invent facts or misinterpret source information?
4. Was the output presented as verified intelligence?
5. Who reviewed and disseminated the report?
6. How widely did it circulate?
7. What stopped the operation?
8. Were the original prompt, output and analyst edits retained?
9. Did any decision-maker know that a chatbot had contributed?
10. What did independent oversight establish?

**Sources:**
- CNN, September 18, 2026: https://www.youtube.com/watch?v=Bo-wbbnUCqo
- U.S. Senate, September 21, 2026: https://www.reed.senate.gov/news/releases/reed-warner-and-coons-seek-investigation-into-faulty-ai-assisted-intelligence_operations

**Cross-references:** AI-generated intelligence error; military decision influence; human review; foreign-policy consequences.

---

# PART IV. GOVERNMENT AI DEPLOYMENT BASELINE

These are institutional deployment records, not cyber incidents. They establish context for investigating machine involvement in government decisions.

## BTDI-DEP-001 | Department of War AI Acceleration Strategy

**Date:** January 12, 2026.  
**Organization:** Department of War.

The department announced an AI Acceleration Strategy emphasizing AI integration across warfighting, intelligence and enterprise operations.

The strategy includes AI-enabled battle management, decision support, intelligence processing and enterprise agents.

**Evidence:** C1, official government policy document.

**Source:**
https://www.war.gov/News/Releases/Release/Article/4376420/war-department-launches-ai-acceleration-strategy-to-secure-american-military-ai/

## BTDI-DEP-002 | Classified-network AI agreements

**Date:** May 1, 2026.  
**Organization:** Department of War.

The department announced agreements with eight companies:

- SpaceX
- OpenAI
- Google
- NVIDIA
- Reflection
- Microsoft
- Amazon Web Services
- Oracle

The stated purpose was to deploy AI capabilities on classified networks.

**Evidence:** C1, official announcement.

**Source:**
https://www.war.gov/serve-from-netstorage/News/Releases/Release/Article/4475177/classified-networks-ai-agreements/index.html

## BTDI-DEP-003 | Maven Smart System adoption

**Date:** September 22, 2026.  
**Organization:** Department of War.

A senior Pentagon official reported more than 100,000 personnel using Maven Smart System.

The official described the platform's role in fusing data and intelligence to support military decision-making and accelerate targeting processes.

**Evidence:** C2, public statement by a senior Pentagon official reported by DefenseScoop.

**Source:**
https://defensescoop.com/2026/09/22/maven-smart-system-ai-james-mazol-cameron-stanley-defensetalks/

**Unresolved questions applicable to all three deployment records:**

1. What systems were used in which decisions?
2. Which models processed classified information?
3. What permissions did individual systems possess?
4. Which model outputs were retained?
5. Which outputs were independently reproduced by analysts?
6. What was the human override and refusal process?
7. What records are available to inspectors general and Congress?
8. How are compromised inputs detected?
9. Can an external reviewer reconstruct the decision pathway?

---

# PART V. SOURCE-CUSTODY REGISTER AND PROTOCOL

## 7. Source custody objective

The purpose of source custody is to preserve the evidence as originally encountered and make every later interpretation traceable.

A URL is not a complete evidence record.

A summary is not a source.

A screenshot is not necessarily an authentic original.

A file's existence does not establish its provenance.

## 8. Required source record

Every source receives a permanent identifier.

Format: `BTDI-SRC-YYYYMMDD-NNN`

Each source record must contain:

| Field | Required value |
|---|---|
| Source ID | Permanent unique identifier |
| Incident ID | One or more related master incident identifiers |
| Publisher | Original publisher or responsible organization |
| Author | Named author or issuing body |
| Title | Exact title |
| Publication date | Original publication date |
| Updated date | Later revision date, if available |
| Acquisition date | When the source was obtained |
| Acquisition time | UTC, with precision noted |
| Original URL | Exact source URL |
| Source class | Primary, secondary, official statement, technical artifact or other |
| Original format | HTML, PDF, JSON, video, email, image or other |
| Original content | Preserved where legally and technically permissible |
| Cryptographic digest | SHA-256 of the acquired original |
| Retrieval method | Browser, official API, downloaded document or other |
| Version evidence | HTTP headers, revision history, publication metadata or unavailable |
| Custodian | Person or system responsible for preservation |
| Access history | Every material access or transfer |
| Limitations | Missing metadata, inaccessible material, truncation or uncertainty |

Do not invent a digest when the original file has not been acquired and hashed.

Do not treat a later web-page version as the original without preserving the distinction.

## 9. Source hierarchy

**Tier 1: Original evidence**
- Government incident advisories.
- Official investigation findings.
- Court filings.
- Original intelligence assessments, where lawfully available.
- Original system logs and forensic records.
- Original technical artifacts.
- Original company disclosures.

**Tier 2: Independent institutional evidence**
- Inspector-general reports.
- GAO investigations.
- Congressional hearing records.
- Independent forensic research.
- Technical research organizations.
- Regulatory investigations.

**Tier 3: Credible secondary reporting**
- Investigative journalism.
- Named expert interviews.
- Reporting based on multiple identified or described sources.
- Reputable technical reporting.

**Tier 4: Unverified material**
- Anonymous social-media posts.
- Threat-actor claims.
- Unauthenticated screenshots.
- Unverified leaked files.
- AI-generated summaries without original evidence.

Lower-tier evidence can generate a research lead. It cannot silently replace higher-tier evidence.

## 10. Preservation procedure

For every acquired source:

1. Record the exact URL and acquisition time.
2. Preserve the original document or response where permitted.
3. Preserve native metadata.
4. Calculate SHA-256 over the acquired bytes.
5. Record the acquisition method and tool version where available.
6. Create a separate working copy for extraction and analysis.
7. Record every transformation.
8. Preserve the original if extraction fails.
9. Record source changes and removals.
10. Maintain access and custody history.

The original must never be silently replaced by a normalized, OCR-processed, summarized or redacted version.

## 11. Source-to-claim mapping

Every material claim must point to one or more source records.

Claim labels:

- OBSERVED: Directly present in the source.
- REPORTED: Attributed to a named or described source.
- INFERRED: Derived through analysis.
- UNKNOWN: Not established.
- DISPUTED: Contradictory evidence exists.
- SPECULATIVE: A hypothesis awaiting evidence.

Each claim must include:

- Claim ID.
- Exact proposition.
- Supporting source IDs.
- Contrary source IDs.
- Evidence classification.
- Confidence rationale.
- Known limitations.
- Named falsifier.
- Last review date.

A source may support one proposition while contradicting another.

Do not classify entire documents as wholly supporting or wholly undermining an incident.

## 12. Chain of custody

Each transfer must record:

- Original custodian.
- Receiving custodian.
- Transfer date and time.
- Transfer method.
- File or artifact identifier.
- Digest before transfer.
- Digest after receipt.
- Any discrepancy.
- Resolution or unresolved status.

A matching digest establishes byte-level consistency between the compared copies. It does not establish that the original source was truthful, authentic or complete.

## 13. Evidence integrity failure handling

If a source is lost, corrupted, inaccessible or altered:

1. Preserve the last known good copy.
2. Record the failure.
3. Identify the last verified state.
4. Record what cannot be reconstructed.
5. Search for independent copies.
6. Preserve contradictions between copies.
7. Do not silently substitute a new version.
8. Maintain the original failure record after recovery.

**NOT LOCATED does not mean DOES NOT EXIST.**

**Preservation does not mean endorsement.**

---

# PART VI. CLAIM AND DISCREPANCY REGISTER

## 14. Initial discrepancies requiring resolution

| Discrepancy ID | Issue | Current disposition |
|---|---|---|
| BTDI-D-001 | Whether Maven contributed to the Minab school target designation | UNKNOWN |
| BTDI-D-002 | Whether generative AI materially contributed to the Chinese vessel intelligence error | REPORTED; original records unavailable |
| BTDI-D-003 | Whether the Iranian chemical-weapons allegations were supported by operational intelligence | UNVERIFIED PUBLICLY |
| BTDI-D-004 | Whether AI-generated inference influenced the Iran threat assessment | UNKNOWN |
| BTDI-D-005 | Whether FBIJobs compromise exposed additional government systems | UNKNOWN |
| BTDI-D-006 | Whether HSIN credentials were reused after theft | UNKNOWN |
| BTDI-D-007 | Whether Micro-Comm customer systems were compromised through the supplier incident | NOT ESTABLISHED |
| BTDI-D-008 | Whether the French supermarket and blood-storage incidents share an attacker or supplier | NOT ESTABLISHED |
| BTDI-D-009 | Whether the July water PLC incidents involved common third-party infrastructure | PARTIALLY REPORTED |
| BTDI-D-010 | Whether government AI decision records are sufficiently retained for independent reconstruction | UNKNOWN |

## 15. Mandatory correction rule

Every change to a claim or classification must record:

- Previous value.
- New value.
- Date of change.
- Person making the change.
- Evidence supporting the change.
- Reason for the change.
- Whether contrary evidence was preserved.

Never delete an earlier classification merely because a later assessment supersedes it.

---

# PART VII. INVESTIGATION WORKSTREAMS

## 16. Priority A: Military intelligence provenance

Determine whether machine-generated inference contributed to the Iran chemical-weapons allegation or other military decisions.

Required evidence:

- Original intelligence reports.
- Source reliability assessments.
- Machine-generated outputs.
- Analyst annotations.
- Confidence revisions.
- Dissenting assessments.
- Decision-maker briefing records.
- Authorization records.

Central test:

Would the threat assessment have been materially different if machine-generated inference had been removed?

## 17. Priority B: Government identity and access integrity

Investigate DHS, FBI and contractor incidents.

Required evidence:

- Authentication logs.
- Privileged access records.
- Vendor access permissions.
- Credential revocation records.
- Session and token histories.
- Forensic incident reports.
- Recovery and independent containment evidence.

Central test:

Can the government demonstrate that legitimate identity, authority and access remained distinguishable after compromise?

## 18. Priority C: Critical infrastructure and physical consequences

Investigate water, food, refrigeration and other operational technology.

Required evidence:

- Device inventories.
- Network diagrams.
- Supplier dependencies.
- Remote-access logs.
- Controller configuration histories.
- Physical process records.
- Alarm and incident logs.
- Recovery evidence.

Central test:

Can a compromised digital control path create an unauthorized physical consequence before an independent control detects and prevents it?

## 19. Priority D: Third-party and supply-chain exposure

Investigate contractors, software providers, cloud providers, identity providers and equipment vendors.

Required evidence:

- Contractual access permissions.
- Dependency inventories.
- Software and hardware provenance.
- Supplier security incident records.
- Shared credential exposure.
- Customer notification records.
- Downstream compromise evidence.

Central test:

Does the legitimate owner's authority survive a compromise of the delegated service provider?

## 20. Priority E: Congressional and public accountability

Determine what Congress and the public can independently verify about AI-assisted government decisions.

Required evidence:

- AI deployment inventories.
- Procurement contracts.
- Inspector-general reports.
- Government audit records.
- Model-use policies.
- Human-review requirements.
- Incident disclosures.
- Records-retention policies.
- Public reporting requirements.

Central test:

Can an independent oversight body reconstruct what the machine contributed, what the human decided and what authority permitted the resulting action?

---

# PART VIII. ADVERSARIAL REVIEW

## 21. Competing hypotheses

The investigation must preserve multiple possible explanations.

**H1: Human-controlled assistance**

Machine systems process information, but humans independently verify material conclusions and exercise legitimate authority.

**H2: Material machine influence**

Machine-generated inference materially shapes government assessments and decisions, even when a human formally authorizes the outcome.

**H3: Compromised information influence**

Adversaries manipulate data, credentials or dependencies, causing machine-assisted systems to produce misleading conclusions.

**H4: Incomplete evidence custody**

Machine contributions, human interventions or source transformations cannot be reconstructed because the relevant records were not preserved.

**H5: Mixed operational reality**

Different agencies and systems exhibit different combinations of these conditions.

No hypothesis receives automatic priority.

## 22. Falsification requirements

For every major conclusion, reviewers must identify evidence that would disprove it.

Examples:

- A claim of material AI influence is weakened if original records demonstrate that the relevant conclusion was independently established before machine processing.
- A claim of compromised input is weakened if authenticated independent copies demonstrate that the material input was not altered.
- A claim of inadequate human review is weakened if records establish meaningful independent examination, documented disagreement and authority to refuse.
- A claim of downstream compromise is rejected if forensic evidence establishes that the supplier incident did not provide a path into customer systems within the examined scope.

Negative findings must identify their tested scope.

Absence of a discovered incident is not proof of absence.

## 23. Independent challenge

Reviewers must be able to challenge:

- The incident selection.
- The evidence classifications.
- The source hierarchy.
- The proposed causal connections.
- The machine-influence hypotheses.
- The completeness of the register.
- The legal and institutional assumptions.
- The adequacy of preservation methods.

Independent reviewers may reject the research categories and propose alternative classifications.

Contrary findings receive the same preservation protections as supporting findings.

---

# PART IX. MAINTENANCE AND UPDATE PROTOCOL

## 24. Admission of new incidents

Every proposed incident must pass the following sequence:

1. Identify the underlying event.
2. Check for existing master identifiers.
3. Establish the event date and disclosure date separately.
4. Identify the actual affected organization.
5. Locate original sources.
6. Separate confirmed facts from reported claims.
7. Determine whether an intrusion, breach, disruption or vulnerability is actually established.
8. Identify demonstrated consequences.
9. Record attribution separately.
10. Determine machine involvement independently.
11. Identify unresolved questions.
12. Record the admission decision.

## 25. Update frequency

Proposed research cadence:

- New incident screening: Daily when active monitoring is available.
- Source and claim reconciliation: Weekly.
- Cross-category duplicate review: Weekly.
- Contradiction and omission review: Monthly.
- Independent challenge: At defined research milestones.
- Full register audit: Quarterly.

These are proposed research intervals, not evidence that continuous monitoring is currently operating.

## 26. Reclassification

An incident may move between evidence classifications only when new evidence supports the change.

Examples:

- R1 to C1: affected organization or responsible authority confirms the underlying event.
- U1 to S1: credible investigative evidence establishes a plausible incident.
- S1 to C2: independent sources corroborate the incident.
- C1 to disputed: material contrary evidence undermines the original claim.

No automatic classification promotion is permitted.

## 27. Search completeness

The register must explicitly record:

- Sources searched.
- Search date.
- Geographic scope.
- Sector scope.
- Reporting period.
- Known reporting limitations.
- Unavailable records.
- Unresolved leads.
- Search methods not yet applied.

No global completeness claim is permitted without a defensible population, denominator and independent verification method.

---

# PART X. INITIAL DISPOSITION

## 28. Evidence status

**Confirmed or officially acknowledged underlying events:**

- DHS HSIN intrusion.
- FBIJobs.gov compromise.
- Sedgwick contractor security incident.
- fairlife ransomware incident.
- Micro-Comm supplier breach.
- U.S. water-sector operational technology exploitation and disruption.
- July 2026 water PLC attacks.
- October 2026 French refrigeration attacks.
- November 2026 French Blood Establishment supplier incident.

**Reported AI-related intelligence and decision failures:**

- Minab targeting and outdated intelligence questions.
- Chinese vessel AI-assisted intelligence error and aborted operation.

**Government AI deployment documented:**

- January 2026 AI Acceleration Strategy.
- May 2026 classified-network agreements.
- September 2026 Maven adoption disclosure.

## 29. Outstanding limitations

The register does not establish:

- That hackers have compromised the highest levels of U.S. government.
- That every AI-assisted government decision is machine-directed.
- That AI generated the Iran chemical-weapons allegation.
- That AI independently selected the Minab school.
- That every breach produced downstream compromise.
- That every reported attribution is independently verified.
- That the listed incidents represent the complete global or national population.

The public evidence baseline is incomplete.

## 30. Proposed disposition

**YELLOW | INITIAL PUBLIC-SOURCE REGISTER ESTABLISHED | SOURCE-CUSTODY PROTOCOL DRAFTED | PRIMARY EVIDENCE ACQUISITION INCOMPLETE | INDEPENDENT CHALLENGE REQUIRED | NO REPOSITORY TRANSFER | NO IMPLEMENTATION AUTHORIZED**

---

# PART XI. REPOSITORY TRANSFER GATE

## 31. Proposed artifact placement

Subject to owner inspection and a separate transfer decision:

`research/digital-integrity/BT-DIGITAL-INTEGRITY-001/`

Proposed files:

1. `README.md`
2. `INCIDENT-REGISTER-v0.1.md`
3. `SOURCE-CUSTODY-REGISTER-v0.1.md`
4. `CLAIM-DISCREPANCY-REGISTER-v0.1.md`
5. `UPDATE-PROTOCOL-v0.1.md`

Existing research to cross-reference, not duplicate:

- Issue #127: Independent enforcement.
- Issue #148: CISA KEV consequence closure.
- Issue #162: Global omissions and specialist coordination.
- Issue #169: Financial law and systemic risk.
- Issue #175: Delegated permission and surviving authority.
- Issue #254: Cyber identity, institutional responsibility and independently verified recovery.
- Issue #260: Cross-service dependency propagation and common-mode failure.
- PR #252: Global consequence source-level delta.

## 32. Transfer requirements

Before any later restructuring or merge:

- Owner reviews the complete text.
- Incident classifications are accepted or corrected.
- Source links are checked against their original records.
- Duplicate analysis is completed against existing repository artifacts.
- Historical uncertainty is preserved.
- Repository placement is reconciled with the existing manifest and index.
- Independent challenge requirements are recorded.
- Any proposed changes are made on a separate research branch.
- The resulting draft is independently reviewed.

No main-branch modification is implied.

No implementation, deployment, certification or external publication is authorized by this document.

---

# GOVERNING CLOSURE

The repository can preserve evidence about government authority.

Its existence cannot establish that authority.

A machine may produce an assessment. A government official may accept it. An institution may record the decision.

None of those events independently establishes that the source information was authentic, that the inference was valid, that the official possessed legitimate authority or that the resulting consequences were safe.

The record must make those distinctions observable.

**The machine cannot certify itself.**

**The government cannot simply certify the machine.**

**The public should not have to accept either assertion without evidence.**

**Freeze the evidence. Never freeze the search.**
