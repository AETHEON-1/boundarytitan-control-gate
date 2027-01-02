# BT-DIGITAL-INTEGRITY-001
## Government Personnel Data Expansion Addendum 005 | 2027-01-01

**Related register:** `INCIDENT-REGISTER-v0.3-working.md`  
**Status:** YELLOW / ADDITIONAL GOVERNMENT BREACH ADMITTED / SCOPE DISCREPANCY PRESERVED  
**Branch:** `research/bt-digital-integrity-001-preservation-2027-01-01`

---

## BTDI-020 | Defense Manpower Data Center personnel-record file-sharing exposure

**Unauthorized-access period:** October 2025 through July 16, 2026, according to the notification letter reviewed by Military Times.  
**Vulnerability discovered and patched:** July 16, 2026.  
**Affected-person notification:** September 18, 2026.  
**Public reporting:** September 24–29, 2026.  
**Affected organization:** U.S. Department of War / Defense Manpower Data Center (DMDC).

**Evidence classification:**
- Unauthorized access to unencrypted PII files: C1 as described in the DMDC notification letter, whose authenticity Military Times says was confirmed by two defense officials.
- Unauthorized-user population: small number, according to defense official/notification letter; exact count UNKNOWN.
- Total affected population: reported official figure of 2.76 million living individuals and 294,000 deceased individuals, communicated by a defense official to ABC News. This figure is not stated in the individual notification letter.
- Data misuse: no indication identified by the department at the time of notification; this is an attributed negative finding, not proof that misuse never occurred.

**Observed evidence:**

A DMDC notification letter reviewed by Military Times says a vulnerability in a DMDC file-sharing system allowed unauthorized users to access files containing unencrypted personally identifiable information. The letter states that unauthorized users accessed files between October 2025 and July 16, 2026. DMDC discovered the vulnerability on July 16, patched the file-sharing system and restored it.

The notice sent to an affected individual said their Social Security number and at least one additional identifying item had been accessed. Additional data categories could include name, date of birth, contact information, sex, race or military occupational specialty.

ABC News later reported that a defense official said the breach affected 2.76 million living people and 294,000 deceased people. DMDC maintains records across current/former military and civilian personnel, contractors, family members, retirees and veterans.

**Scope discrepancy:**

Military Times initially reported that two people familiar with the incident estimated approximately four million Defense Department personnel may be affected. ABC News later reported a defense official's figure of 2.76 million living plus 294,000 deceased individuals. These are not equivalent populations or necessarily contradictory counts: the first was an early estimate; the second was an official's later figure. Preserve both with provenance and do not substitute one silently.

**Consequences:**

Unauthorized access to unencrypted personnel PII, including Social Security numbers and employment/military occupational information. This creates identity, privacy and potential counterintelligence exposure. The sources reviewed do not establish misuse of the accessed information.

**Attribution:** UNKNOWN. No responsible actor identified in the sources reviewed.

**Machine involvement:** M0/MU; no AI involvement established.

**Unresolved questions:**

1. What exact vulnerability affected the DMDC file-sharing system?
2. Which file-sharing product/system was involved?
3. What were the identities and access methods of the unauthorized users?
4. Which records and data fields were actually accessed for each person?
5. Why were unencrypted PII files accessible through the affected system?
6. What is the final reconciled affected population, separated by living/deceased and current/former affiliation?
7. What independent evidence establishes patch effectiveness and closure?
8. Was any data copied or exfiltrated?
9. Has any misuse, identity fraud, targeting or counterintelligence exploitation been detected since notification?
10. What was the time from first unauthorized access to discovery, containment and individual notification?

**Sources:**
- Military Times, September 24, 2026, reporting on the DMDC notice authenticated by two defense officials: https://www.militarytimes.com/news/pentagon-congress/2026/09/24/military-personnel-data-exposed-in-breach-agency-warns/
- ABC News, September 28, 2026, official affected-population figure: https://abcnews.com/Politics/pentagon-breach-exposed-sensitive-data-3-million-people/story?id=136832909
- Federal News Network, September 28, 2026: https://federalnewsnetwork.com/defense-main/2026/09/more-than-3-million-people-affected-by-military-data-breach/
- Nextgov/FCW, October 2026: https://www.nextgov.com/cybersecurity/2026/10/pentagon-personnel-breach-undetected-months-renews-cyber-standard-scrutiny/416414/

**Cross-references:** Government breach; identity and personnel data; unencrypted PII; file-sharing system exposure; long-duration unauthorized access; government service integrity.

---

## 2. Classification safeguards

- Do not call this a “four-million-person breach” without identifying that the figure came from an early estimate by two unnamed sources.
- Do not state the later 3.054 million combined figure as if it appeared in the original notification letter.
- Do not infer that all records in DMDC's 60-million-record repository were exposed.
- Do not infer exfiltration where the reviewed notice establishes access but does not establish copying or removal.
- Do not infer misuse from exposure.
- Do not infer a state actor from the sensitivity of the data.
- Do not infer AI involvement from the broader government AI deployment baseline.

## 3. Disposition

**BTDI-020 ADMITTED TO WORKING REGISTER | UNAUTHORIZED ACCESS C1 | DATA MISUSE NOT ESTABLISHED | POPULATION FIGURES PROVENANCE-QUALIFIED | ORIGINAL NOTICE NOT IN CUSTODY | ATTRIBUTION UNKNOWN | INDEPENDENT REVIEW PENDING.**

**Freeze the evidence. Never freeze the search.**
