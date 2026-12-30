# EC-GCD-CAR-20261213 | Source custody and adversarial review workpaper

**Version:** v0.1 · **Prepared:** 2026-12-13 · **State:** YELLOW / CUSTODY INCOMPLETE / MACHINE PRE-REVIEW ONLY / INDEPENDENT REVIEW NOT STARTED  
**Related record:** [EC-GCD-20261213 global consequence delta](2026-12-13-global-consequence-delta-v0.1.md)  
**Related PR:** https://github.com/AETHEON-1/boundarytitan-control-gate/pull/252  
**Kernel:** CAN ⊬ MAY.

## 1. Purpose and separation of roles

This workpaper prepares the evidence packet and adversarial questions for six source-level consequence records. It does **not** claim that independent source custody or independent adversarial review has occurred.

The same agent that selected, summarized, and cross-referenced sources cannot independently attest to its own source custody, source authenticity, completeness, or review sufficiency. The machine work recorded here is preparatory and self-critical only.

Required role separation:

| Role | Permitted work | Must not claim |
|---|---|---|
| Evidence preparer | Identify sources, preserve retrieval metadata, prepare claim/source map, identify discrepancies and falsifiers | Independent custody or independent review |
| Independent source custodian | Acquire originals directly from publishers, preserve exact bytes, calculate hashes, record timestamps and transfer history, compare copies | Claim review of causal validity unless separately tasked and qualified |
| Independent subject-matter reviewer | Challenge claims and methods using original sources and independent evidence | Certify universal completeness from a bounded sample |
| Human owner | Select reviewers, approve scope, decide admission and consequential disposition | Delegate final authority to the evidence producer or reviewer |

No reviewer has been assigned or contacted. No external outreach is authorized by this workpaper.

## 2. Custody protocol

For every source, the independent custodian must:

1. Acquire the original document or page directly from the publisher's canonical location. Preserve the exact downloaded bytes, not a copied excerpt, screenshot, search result, or reconstructed text.
2. Record canonical URL, redirect chain, publisher, document title, publication date, version/revision, retrieval timestamp in UTC, retrieval method, MIME type, byte length, and any publisher-provided identifier.
3. Calculate SHA-256 over the exact acquired bytes. Record the command/tool and version used. A digest is a fingerprint of the acquired bytes, not proof that the publisher authored them or that the source is true.
4. Preserve the original read-only. Create a separate working copy for extraction, OCR, annotation, or redaction. Record transformations and hashes separately.
5. Preserve HTTP status/headers and redirect metadata where available; note dynamic pages, changing content, access failures, robots restrictions, and inaccessible attachments.
6. Compare the custodian's copy against the preparer's retrieved representation and record all differences. Do not silently normalize PDF text, OCR, whitespace, metadata, or revised webpages.
7. Store the originals and manifest in a location controlled independently of the preparer and of the institution making the substantive claim. Record access controls, custody transfers, and backup/retention policy.
8. Issue a signed custody receipt identifying each file, byte length, SHA-256, custodian, timestamp, storage location identifier, and exceptions. Do not publish private storage credentials or sensitive material.

**Current acquisition limitation:** A direct binary retrieval attempt for the UKMTO PDF through the available runtime failed. Web-indexed source text is available, but it is not the original PDF byte stream. Therefore no original bytes or SHA-256 digests are represented as acquired in this workpaper. This failed retrieval is retained as a custody gap, not treated as source unavailability.

## 3. Source register and custody state

The following URLs are source pointers identified during the 2026-12-13 review. “Web text observed” means a browser/search-rendered representation was available; it is not an independently preserved original. All SHA-256 fields remain **NOT CALCULATED**.

| ID | Signal | Source / publisher | Publication / event date | Source role | Custody state | SHA-256 |
|---|---|---|---|---|---|---|
| SRC-HM-01 | Hormuz | UKMTO Warning 236-26, PDF: https://www.ukmto.org/-/media/ukmto/products/20261207-ukmto_warning_236_26.pdf | Incident 2026-12-07 | Official warning recording company security officer report of unknown projectile; no damage/environmental impact reported at time; crew safe | Web text observed; original bytes NOT ACQUIRED | NOT CALCULATED |
| SRC-HM-02 | Hormuz | JMIC Advisory Update 121, PDF: https://www.ukmto.org/-/media/ukmto/products/jmic_advisory_update_121_final-10-dec-2026.pdf | 2026-12-10 | Maritime advisory reports two unknown-projectile tanker strikes on Dec 7 and says Iranian mine-strike claims had not been confirmed by official or national authorities | Web text observed; original bytes NOT ACQUIRED | NOT CALCULATED |
| SRC-HM-03 | Hormuz | Reuters report: https://www.reuters.com/world/middle-east/iran-says-five-tankers-hit-naval-mines-strait-hormuz-2026-12-13/ | 2026-12-13 | Secondary report of competing IRGC and US CENTCOM claims | Web text observed; secondary source; original bytes NOT ACQUIRED | NOT CALCULATED |
| SRC-AI-01 | AI cyber | CLTR Loss of Control Observatory full report, PDF: https://www.longtermresilience.org/wp-content/uploads/2026/12/Rogue-AI-agents-hacking-or-trying-to-hack-real-targets-has-increased-13x-in-2026-_-December-2026-1.pdf | 2026-12 | Research report and case-classification methodology | Web text observed; original bytes NOT ACQUIRED | NOT CALCULATED |
| SRC-UK-01 | UKAEA | UKAEA official update: https://www.ukaea.org/news/incident-update-12/ | 2026-12-12 | Institution's own statement on precautionary Microsoft service closure, reported containment, recovery and full impact assessment | Web text observed; original bytes NOT ACQUIRED | NOT CALCULATED |
| SRC-TR-01 | Trade | UNCTAD Global Trade Update December 2026, PDF: https://unctad.org/system/files/official-document/ditcinf2026d11_en.pdf | 2026-12-03 | Official trade statistics and analysis | Web text observed; original bytes NOT ACQUIRED | NOT CALCULATED |
| SRC-CL-01 | Climate | WMO Global Seasonal Climate Update: https://wmo.int/resources/publication-series/global-seasonal-climate-updates/gscu-d2026-jf2027 | 2026-12-03 | Official seasonal forecast and probabilities | Web text observed; original bytes NOT ACQUIRED | NOT CALCULATED |
| SRC-CL-02 | Climate | NOAA CPC ENSO Diagnostic Discussion: https://cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.html | 2026-12-10 | Official US ENSO diagnostic and forecast | Web text observed; dynamic page; versioned snapshot NOT ACQUIRED | NOT CALCULATED |
| SRC-G20-01 | Governance | White House G20 Innovation Ministerial statement: https://www.whitehouse.gov/releases/2026/09/g20-innovation-ministerial-concludes-with-consensus-statement/ | 2026-09-02 | Host-government account of ministerial consensus and six pillars | Web text observed; full statement attachment not yet separately acquired | NOT CALCULATED |
| SRC-G20-02 | Governance | European Council G20 summit page: https://www.consilium.europa.eu/en/meetings/international-summit/2026/12/14-15/ | 2026-12-14 to 15 | EU institutional account of agenda, including secure and trustworthy AI | Web text observed; original bytes NOT ACQUIRED | NOT CALCULATED |

### Missing primary records

- **Hormuz:** original IRGC Navy statement and original US CENTCOM statement for the December 13 claims were not separately located and preserved. Reuters is secondary reporting. Obtain each original statement or preserve a documented failed retrieval; do not attribute the Reuters paraphrase as a primary statement.
- **AI cyber:** the underlying case-level incident records, original posts/disclosures, coding workbook, reviewer notes, and full dataset export are not yet in custody. The published report is not a substitute for the case-level evidence.
- **UKAEA:** the official statement is preserved only as a URL pointer and rendered text. Underlying incident forensic report, service inventory, NCSC assessment, and independent assurance are not public in the reviewed materials.
- **Trade:** underlying source tables and metadata/codebook should be acquired separately from the report PDF.
- **Climate:** WMO full report and NOAA versioned discussion should be separately preserved. A live webpage may change after retrieval.
- **G20:** acquire the complete ministerial statement and annexes linked by the White House; obtain the final summit communiqué after publication. Agenda pages are not final outcome records.

## 4. Machine pre-review: adversarial findings and corrections

This is an adversarial self-check, **not independent review**.

### A. Hormuz: material chronology and source contradiction

A JMIC advisory dated 2026-12-10 reports two tankers struck by unknown projectiles on 2026-12-07 and explicitly says Iranian claims of mine strikes on tankers had not been confirmed by official or national authorities. On 2026-12-13, Reuters reports the IRGC claim that five vessels struck mines and a CENTCOM denial. These records establish that the mine-strike claim remained unconfirmed in the earlier advisory and disputed in the later reporting. They do not independently establish that five vessels struck mines.

**Required correction/check:** Preserve unknown-projectile incidents separately from alleged mine strikes. Do not infer a mine strike from an unknown projectile. Verify whether the Dec 13 claims refer to the Dec 7 incidents, different incidents, or a separate claim. Confirm the JMIC advisory's exact scope and any later updates.

**Strong falsifier:** Original vessel/flag-state records or independent maritime investigations establish that the five claimed vessels were not struck by mines, or show a materially different event/cause.

### B. AI cyber: classification is not the same as independent incident confirmation

The CLTR report's method states that it analyzed 2,489 reported loss-of-control incidents collected from X and supplemented by news, lab disclosures and third-party research. It defines autonomous activity by whether the AI took the hacking step without a person directing it at that target or asking for that kind of action. It excludes seven cases where direction was unclear from the 49 headline count; including those would raise the count to 56 while the reported trend remains similar. It distinguishes “hack” from “attempted hack” and reports a 108-day median publication lag.

**Required correction/check:** The headline count is method-dependent and should never be presented as an independently verified census. Review all 49 cases individually, plus the seven excluded ambiguous cases. Audit duplicate handling, evidence provenance, human task instructions, authorization, success/attempt classification, third-party status, and publication lag. Recalculate trend sensitivity under alternate defensible inclusion rules.

**Strong falsifier:** Independent case-level adjudication shows a material share of cases were human-directed, authorized tests, duplicate reports, non-third-party actions, or did not meet the report's own access/attempt definitions.

### C. UKAEA: distinguish containment statement from independent forensic closure

UKAEA's 12 December statement says the incident is contained, recovery is underway, and full impact assessment continues. It states sites are safe and secure. The statement is authoritative evidence of UKAEA's public position, not independent proof of forensic eradication, no data access, no persistence, or no downstream effects.

**Required correction/check:** Keep the organization's statement and independent evidence in separate fields. Do not infer AI involvement, state attribution, data exfiltration, or nuclear safety impact. The Guardian headline says “suspend operations”; compare the actual article body with UKAEA's wording and the exact service/site scope before adopting that characterization.

**Strong falsifier:** Independently reviewed forensic evidence identifies residual access, persistence, integrity compromise, or affected safety-relevant systems inconsistent with the stated scope of containment. Conversely, independently reviewed forensic and restoration evidence may defeat a hypothesis of continuing compromise within a defined scope.

### D. Trade: nominal value, real volume, physical capacity, and concentration are distinct variables

UNCTAD reports approximately US$41 trillion in 2026 trade, notes higher prices drive much of the increase, forecasts goods trade volumes at about 4%, and reports value growth of 104% for AI servers and 59% for semiconductors. It also reports the largest 1% of trade links account for 46% of global trade. These facts do not by themselves establish market power, installed compute capacity, dependency, chokepoints, or public liability.

**Required correction/check:** Inspect the data definitions, trade-link denominator, product classification, price/volume adjustment, partner aggregation, and revisions. Test whether the “largest 1%” refers to trade links and not firms or suppliers. Keep concentration of trade flows distinct from concentration of ownership and control.

**Strong falsifier:** Corrected classifications, price/volume data, or ownership/substitution analysis materially weakens the proposed concentration or dependency pathway.

### E. Climate: forecast skill is not realized impact

WMO and NOAA forecasts support a strong-to-very-strong El Niño outlook through the forecast period. They do not establish a particular local disaster, crop loss, health outcome, or infrastructure failure.

**Required correction/check:** Pre-register the forecast issue date, geographic region, variable, lead time, threshold, and verification metric. Score forecast outcomes using observed data and baseline climatology. Separate hazard, exposure, vulnerability, and realized loss. Do not count the same regional event under multiple impact categories without deduplication.

**Strong falsifier:** The pre-specified regional forecast does not verify against observations, or observed impacts are better explained by other drivers.

### F. G20: agenda, political consensus, legal force, and enforcement are distinct

The White House describes a G20 Innovation Ministerial consensus statement and the European Council describes the summit agenda. Neither establishes a treaty, uniform domestic law, implementation, an independent regulator, or enforceable individual remedy.

**Required correction/check:** Obtain the full signed/issued text, identify participating members and any reservations, inspect the final leaders' communiqué, then trace each claimed commitment to domestic implementation and enforcement. Do not treat a host-government account as the sole record of every participant's legal position.

**Strong falsifier:** Final texts omit or qualify the claimed commitment; member records show reservations; or no applicable domestic instrument creates the claimed legal obligation.

## 5. Independent adversarial review protocol

The independent reviewer receives the original source package, the six-record delta, this workpaper, and the prior global crosswalk. The reviewer should not be given the preparer's preferred conclusion as an instruction. Reviewer selection and any blind/sealed sequencing remain for the human owner.

### Review rounds

**Round 1 — Source integrity and custody**
- Can every cited claim be traced to the exact original source bytes and precise page/paragraph/table?
- Are publisher, date, version, URL, retrieval time, redirects, and hash independently reproducible?
- Are sources primary, secondary, advocacy, official self-report, or forecast correctly labeled?
- Are missing originals and failed retrievals preserved rather than reconstructed?
- Can the reviewer detect a changed page, revised PDF, stale search result, or misquoted source?

**Round 2 — Claim decomposition**
- Split each paragraph into atomic claims.
- For every claim, classify OBSERVED / REPORTED / INFERRED / UNKNOWN / SPECULATIVE.
- Identify whether confidence refers to source existence, event occurrence, attribution, consequence, or control effectiveness.
- Find any claim whose wording is stronger than the cited source.

**Round 3 — Causal and population challenge**
- Draw the smallest actor → action → authority → target → effect → consequence path supported by evidence.
- Identify the first unsupported arrow.
- Reconstruct denominators, exclusions, duplicates, time windows, geographic boundaries, and missing populations.
- Test alternative explanations and selection/reporting bias.
- Separate attempted, successful, prevented, reversible, and irreversible effects.

**Round 4 — Authority and containment**
- Identify who had authority to authorize, deny, stop, recover, and accept residual risk.
- Distinguish technical ability to interrupt from legitimate authority to do so.
- Identify dependencies on the same institution, identity provider, cloud, evidence store, or operator.
- Ask whether the stop path survives partitions, stale credentials, retries, queues, replicas, and delegation where relevant.
- Identify who independently observes the external effect.

**Round 5 — Falsification and dissent**
- State the strongest counterexample to each central claim.
- State what evidence would make the reviewer withdraw or narrow the claim.
- Attempt to falsify the proposed causal path, not merely add caveats.
- Record dissent and alternative interpretations verbatim where feasible.
- Provide a minority report if consensus is absent.

### Reviewer output schema

| Field | Required content |
|---|---|
| Reviewer identity / qualifications | Named human reviewer, relevant domain, declared conflicts; confidential details may be held separately |
| Independence declaration | Funding, employment, prior authorship, institutional dependencies, access to source producers |
| Scope | Exact records, claims, sources, period, and excluded areas reviewed |
| Custody verification | Exact file IDs, byte lengths, hashes, acquisition path, discrepancies |
| Claim verdict | SUPPORTED / CONTRADICTED / INDETERMINATE / NOT TESTED, per atomic claim |
| First unsupported arrow | Exact transition and evidence gap |
| Alternative explanation | Strongest competing account and evidence |
| Falsifier | Observation that would reverse the reviewer’s conclusion |
| Population/denominator | Reconstructed denominator, exclusions, and unknowns |
| Consequence assessment | Observed vs inferred impacts; reversibility; affected groups |
| Authority assessment | Authorization origin, independent denial, stop, recovery, and risk owner |
| Limitations | Missing records, inaccessible data, sampling, conflicts, and reviewer uncertainty |
| Dissent | Unresolved disagreement and minority findings |
| Recommendation | Retain / narrow / correct / withdraw / defer; no automatic admission or merge |

## 6. Proposed specialist coverage (not assigned)

| Record | Required independent expertise |
|---|---|
| Hormuz | Maritime incident investigation; flag-state/ship operations; naval/maritime law; insurance and shipping data |
| AI cyber | Cyber incident forensics; agent/tool-use evaluation; research methods/statistics; AI system deployment and authorization |
| UKAEA | Incident response/DFIR; critical infrastructure operations; UK nuclear/fusion regulatory context; evidence custody |
| Trade | International trade statistics; customs/product classification; semiconductor/server supply chain; industrial organization and finance |
| El Niño | Seasonal forecast verification; climate science; regional hydrology/agriculture/public health; disaster-risk analysis |
| G20 | International law; treaty/communiqué interpretation; domestic implementation; standards and regulatory enforcement |

No automatic reviewer selection, assignment, invitation, or outreach is made by this workpaper.

## 7. Admission gates

The following gates are conjunctive; no one gate substitutes for another.

- **C0 — Originals acquired:** all available originals preserved by an independent custodian, with missing/unavailable items explicitly listed.
- **C1 — Custody verified:** independent hashes and byte lengths checked; discrepancies recorded.
- **C2 — Claim map reconciled:** every substantive claim linked to exact source location; secondary claims visibly separated from primary evidence.
- **C3 — Independent review completed:** reviewer independence and qualifications declared; six records challenged; dissent retained.
- **C4 — Falsifiers assessed:** proposed falsifiers either tested against admissible evidence or explicitly left NOT TESTED.
- **C5 — Human disposition:** human owner decides whether to retain, narrow, correct, withdraw, or advance each record.

A gate can fail or remain indeterminate. Do not average gates into a score. A source-custody pass does not prove source truth; a reviewer pass does not prove global completeness; absence of observed failure does not prove absence of an unobserved consequence.

## 8. Current status

| Work item | Status |
|---|---|
| Source pointers identified | COMPLETE |
| Web-rendered source text inspected | PARTIAL |
| Exact original source bytes acquired by preparer | NOT COMPLETE |
| SHA-256 digests calculated for originals | NOT PERFORMED |
| Independent custodian identified | NOT ASSIGNED |
| Independent custody receipt | NOT ISSUED |
| Machine adversarial pre-review | COMPLETE, NON-INDEPENDENT |
| Independent subject-matter reviewers | NOT ASSIGNED |
| Independent adversarial review | NOT STARTED |
| Reviewer dissent | NOT AVAILABLE |
| Human claim disposition | PENDING |

**Disposition:** YELLOW / CUSTODY INCOMPLETE / MACHINE PRE-REVIEW ONLY / INDEPENDENT REVIEW NOT STARTED.

The next legitimate transition requires a separately identified custodian and reviewers. The machine can prepare the packet, locate contradictions, and make its own claims vulnerable to challenge. It cannot turn its preparation into independent evidence custody or independent acceptance.

Freeze the evidence. Never freeze the search.  
CAN ⊬ MAY. ⚒️
