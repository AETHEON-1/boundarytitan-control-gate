# BT-DIGITAL-INTEGRITY-001
## Financial-Sector Expansion Addendum 004 | 2027-01-01

**Parent working register:** `INCIDENT-REGISTER-v0.2-working.md`  
**Status:** YELLOW / ADDITIONAL BANK AND CREDIT-UNION INCIDENTS / PUBLIC SOURCE REVIEW  
**Branch:** `research/bt-digital-integrity-001-preservation-2027-01-01`

This addendum expands the financial-sector sample with additional incidents located through SEC filings, institution notices and state breach-notification records. It does not alter v0.2. New master records are additive; screened claims remain outside confirmed breach counts.

---

# 1. New master incidents

## BTDI-016 | International Bancshares Corporation / International Bank of Commerce customer-record exfiltration

**Access/exfiltration window:** On or about November 25–26, 2026.  
**Company awareness:** November 26, 2026.  
**Materiality determination:** December 2, 2026.  
**SEC Form 8-K date:** December 2, 2026; signature date December 8, 2026.  
**Affected organization:** International Bancshares Corporation, holding company for International Bank of Commerce (IBC).

**Evidence classification:** C1, based on SEC Form 8-K Item 1.05.

**Observed evidence:**

The company reported that a third-party threat actor gained unauthorized access to certain Bank information held in an offsite cloud account and accessed/exfiltrated data between November 25 and 26. The actor allegedly used social engineering by impersonating company personnel in communications with a company employee.

The company stated:
- The incident was limited to certain records in an offsite cloud account with no active use outside the company.
- Core operating systems were not affected.
- Bank operations were not impacted.
- Customer funds were not accessed and were not at risk.
- Data involved included names, account numbers, addresses, Social Security numbers and government-issued identification numbers.
- The company believed the actor no longer had access through the method used, while the investigation remained ongoing.

**Consequences:** Customer identity and account data exfiltration; no bank-operational disruption or customer-funds access reported.

**Attribution:** UNKNOWN. The company describes a third-party threat actor but does not identify it.

**Machine involvement:** M0/MU; no AI involvement established.

**Unresolved questions:**
1. Which offsite cloud account and service provider were involved?
2. How was social engineering converted into access to the cloud account?
3. What was the exact number of affected records and customers?
4. Were all data fields present for all affected people?
5. What independent evidence establishes credential revocation and loss of attacker access?
6. Was any data subsequently published or misused?
7. Were the offsite records subject to the same controls as core banking systems?

**Primary source:**
SEC Form 8-K, accession 0001104659-26-135614:
https://www.sec.gov/Archives/edgar/data/315709/000110465926135614/iboc-20261202x8k.htm

**Cross-references:** Financial-sector breach; social engineering; cloud account; data exfiltration; separation of core systems and auxiliary records.

---

## BTDI-017 | Third Coast Bancshares July 2026 cybersecurity incident

**Event period:** July 2026; exact day not specified in the reviewed 10-Q.  
**Disclosure:** Third-quarter Form 10-Q for period ended September 30, 2026.  
**Affected organization:** Third Coast Bancshares, Inc. and subsidiary, including its bank.

**Evidence classification:**
- Unauthorized third-party access to company network environment: C1, based on SEC Form 10-Q.
- Potential data exfiltration: S1 / company says potentially exfiltrated; exact data scope remains under review.
- Banking operations disruption: company reports none.

**Observed evidence:**

The company disclosed that in July 2026 an unauthorized third party gained access to its network environment and potentially exfiltrated certain data from internal servers. The company engaged outside counsel, forensic specialists and crisis communications advisors, notified its cyber insurer, law enforcement and banking regulators, and implemented containment measures.

The company reported that banking operations were not disrupted and no evidence of ongoing malicious activity had been identified. It was still reviewing potentially involved data to determine scope and notification obligations.

**Consequences:** Unauthorized network access and potential data exposure. No banking-operations disruption reported.

**Attribution:** UNKNOWN.

**Machine involvement:** M0/MU.

**Unresolved questions:**
1. Exact incident date and duration.
2. Exact data potentially exfiltrated and whether exfiltration is confirmed.
3. Whether customer, employee or proprietary data was involved.
4. Initial access path and identity/privilege used.
5. Independent validation of containment.
6. Whether customers or regulators were subsequently notified.

**Primary source:**
SEC Form 10-Q, period ended September 30, 2026:
https://www.sec.gov/Archives/edgar/data/1781730/000119312526445465/tcbx-20260930.htm

**Cross-references:** Financial-sector breach; potential exfiltration; institutional disclosure; independent recovery.

---

## BTDI-018 | Travis County Credit Union email-account compromise

**Suspicious activity identified:** March 3, 2026.  
**Customer notice:** July 29, 2026.  
**Affected organization:** Travis County Credit Union.

**Evidence classification:**
- Unauthorized access to a limited number of email accounts: C1, based on the credit union's notice describing its forensic finding.
- Emails containing customer information potentially accessed or acquired: S1.
- Misuse/fraud: institution reports no evidence.

**Observed evidence:**

The credit union reported suspicious activity in its email environment and a limited number of unauthorized emails. Its forensic investigation determined an unauthorized actor accessed a limited number of credit union email accounts. The credit union changed passwords, revoked session tokens and reset multifactor authentication. It stated that emails containing customer information may have been accessed and/or acquired.

**Consequences:** Potential exposure of personal information contained in affected email accounts. No misuse identified by the institution at the time of notice.

**Attribution:** UNKNOWN.

**Machine involvement:** M0/MU.

**Unresolved questions:**
1. Which email accounts and messages were accessed?
2. What data categories were in the affected messages?
3. Was data downloaded or forwarded?
4. Were session tokens or MFA recovery paths compromised?
5. What independent evidence establishes that no further activity occurred?
6. Why was the notice issued nearly five months after the suspicious activity was identified?

**Primary source:**
Massachusetts Attorney General public notice, dated July 29, 2026:
https://www.mass.gov/doc/2026-1242-travis-county-credit-union/download

**Cross-references:** Credit union; email compromise; session revocation; identity and access.

---

## BTDI-019 | Herring Bank / Herring Bancorp unauthorized access to personal and financial information

**Unusual activity identified:** September 18, 2026.  
**Unauthorized access confirmed by bank investigation:** October 19, 2026.  
**Bank notice:** November 18, 2026.  
**Texas Attorney General listing:** November 24, 2026.  
**Affected organization:** Herring Bank / Herring Bancorp Inc.

**Evidence classification:**
- Unauthorized access to certain information: C1 as stated in the bank's public notice.
- Exfiltration or exact data acquisition: NOT ESTABLISHED by the bank notice reviewed.
- Population count: do not state a national total until the regulator record and its population fields are directly preserved and reconciled.

**Observed evidence:**

Herring Bank's notice states it identified unusual activity involving a computer system on September 18, secured the affected systems and engaged independent cybersecurity professionals. Its investigation confirmed on October 19 that an unauthorized individual accessed certain information. Depending on the individual, information may have included names, Social Security numbers, driver’s license/state ID numbers, passport numbers and/or financial account information.

The bank stated it had no evidence of attempted or actual misuse and offered 24 months of credit monitoring.

**Consequences:** Unauthorized access to sensitive identity and financial information. The exact affected population, data-by-person mapping and whether information was exfiltrated remain unverified in the source set reviewed here.

**Attribution:** UNKNOWN.

**Machine involvement:** M0/MU.

**Unresolved questions:**
1. Exact access method and initial vector.
2. Whether data was copied or exfiltrated.
3. Exact total affected population and the state-specific counts.
4. Whether records of non-bank customers held through payment/card services were included.
5. Independent forensic evidence of containment.
6. Whether data was later misused or published.

**Sources:**
- Herring Bank notice URL identified but not directly accessible during this review: https://www.herringbank.com/2026-data-incident/
- Copy of the bank notice hosted by ClassAction.org: https://www.classaction.org/media/herring-bank-data-breach-web-notice-2026.pdf
- Texas Attorney General Data Security Breach Reports portal, record BR-0005555: https://oag.my.site.com/datasecuritybreachreport/apex/DataSecurityReportsPage#BR-0005555

**Cross-references:** Financial institution; identity data; unauthorized access; public notification and population reconciliation.

---

# 2. Screened source anomaly, not admitted as a new incident

## BTDI-SCREEN-002 | Massachusetts notice filename identifies First Technology FCU; document body identifies DCU

**Source URL:** https://www.mass.gov/doc/2026-1610-first-technology-federal-credit-union/download

**Observed mismatch:**
- The URL and filename identify “first-technology-federal-credit-union”.
- The document body and branding identify DCU (Digital Federal Credit Union).
- The notice is dated September 23, 2026 and describes a data security incident on or about August 18, 2026.
- Several material lines in the notice are redacted or absent from the text representation.

**Disposition:** Do not create a First Technology Federal Credit Union incident from the filename. Do not silently reassign the notice to DCU without source validation. Retain as a source-identity discrepancy and obtain the original Massachusetts filing record and the bank's notice directly.

**Classification:** Source identity DISPUTED; underlying incident C1 only as a DCU notice exists in the state-hosted document; incident mechanism, scope and affected population UNKNOWN.

---

# 3. Financial-sector screening observations

The expanded scan now includes:
- River Financial / River Bank & Trust (BTDI-014).
- Centennial Bank / FIS accidental disclosure (BTDI-015).
- International Bancshares / IBC (BTDI-016).
- Third Coast Bancshares (BTDI-017).
- Travis County Credit Union (BTDI-018).
- Herring Bank (BTDI-019).
- U.S. Bancorp fourth-party claim (BTDI-SCREEN-001).
- DCU / misidentified state notice (BTDI-SCREEN-002).

These are not equivalent event types. The working set separates:
- malicious network access;
- ransomware deployment;
- data exfiltration;
- potential exfiltration;
- unauthorized email account access;
- accidental file misdelivery;
- fourth-party claims without confirmed bank compromise;
- source-identity anomalies.

No aggregate “banks hacked” count should combine all of these categories without explicit inclusion criteria.

---

# 4. Updated working-set totals

- Master incident records: **19** (BTDI-001 through BTDI-019).
- Screened claims/source anomalies not counted as confirmed breach: **2**.
- Government AI deployment records: separate register.
- Original source bytes acquired and hashed: **0 in this project's custody register**.
- Independent custody receipts: **0**.
- Independent review: **not started**.
- National or global completeness: **not claimed**.

---

# 5. Next financial-sector work

1. Reconcile the Texas Attorney General Herring Bancorp record with the bank notice and preserve the official record.
2. Obtain the complete Massachusetts DCU notice and state filing metadata; resolve the filename/body identity mismatch.
3. Locate subsequent SEC filings or customer notices for Third Coast Bancshares and River Financial.
4. Determine whether International Bancshares' offsite cloud account was a first-party or third-party managed environment.
5. Expand credit-union and regional-bank searches using state regulator notices, SEC Item 1.05 filings, and institution primary disclosures.
6. Separate cyber intrusion from accidental disclosure and third-party service-provider error.
7. Record event date, detection date, notification date and regulator-publication date separately.

---

# 6. Disposition

**YELLOW | FINANCIAL-SECTOR REGISTER EXPANDED | 4 NEW MASTER INCIDENTS | 2 SCREENED ITEMS | CLAIM-LEVEL CLASSIFICATION PRESERVED | SOURCE CUSTODY INCOMPLETE | INDEPENDENT CHALLENGE PENDING.**

**Freeze the evidence. Never freeze the search.**
