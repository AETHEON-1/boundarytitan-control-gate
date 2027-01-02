# BT-DIGITAL-INTEGRITY-001
## Processing Log Addendum 002 | 2027-01-01

**Parent logs:** [Processing Log v0.1](PROCESSING-LOG-v0.1-2027-01-01.md), [Processing Log Addendum 001](PROCESSING-LOG-ADDENDUM-001-2027-01-01.md)  
**Status:** YELLOW / PUBLIC-SOURCE RECONCILIATION / DOCUMENTATION ONLY

---

## 1. Search authorization and scope

Owner message: **“@Search approved.”**

Applied to continued public-source search for BT-DIGITAL-INTEGRITY-001. No broader authorization was inferred.

Performed:
- Public web search for primary SEC, FBI, Department of War, Massachusetts, French government and institutional sources.
- Opened/reviewed available public representations.
- Compared source statements against the current incident register.
- Recorded source identity, date, scope and classification corrections in versioned artifacts.

Not performed:
- Original-byte acquisition into controlled evidence storage.
- SHA-256 calculation.
- Independent custody or custody receipts.
- Direct contact with institutions, custodians or affected people.
- Credentialed access, private system access, live probing or operational testing.
- Repository merge, PR creation or external publication.

## 2. Findings recorded

1. IBC: SEC Form 8-K and filing detail confirm report date December 2, filing December 8, awareness November 26, and issuer-reported access/exfiltration November 25–26.
2. Third Coast: SEC Form 10-Q was filed November 3, 2026; it confirms unauthorized network access in July and describes exfiltration as potential.
3. Travis County Credit Union: Massachusetts-hosted notice confirms unauthorized access to a limited number of email accounts; customer data in emails may have been accessed/acquired. Official state index record 2026-1242 located.
4. Herring Bank: institution notice copy confirms unauthorized access to certain information. American Banker reports 422,332 as the maximum notification population and quotes the bank spokesperson describing it as the outer limit of potential exposure; 306,043 are Texas residents. This is not a confirmed accessed-record count. The Texas AG dynamic portal landing page opened, but the individual record content did not render.
5. DMDC: Military Times describes the September 18 notification letter and reports that two defense officials authenticated it. Original letter still not in project custody.
6. FBIJobs.gov: FBI primary statement confirms the agency acknowledged the criminal-group claim while saying the breach point was undetermined.
7. Department of War: official May 1 release confirms agreements with eight companies and stated intention to deploy AI capabilities on classified networks; this does not establish decision-specific use.
8. French refrigeration: CERT-FR official report page confirms the report date and records the French government's attribution assessment.

Full source-to-claim reconciliation is in [Source Reconciliation Addendum 006](SOURCE-RECONCILIATION-ADDENDUM-006-2027-01-01.md).

## 3. Artifact changes

- Created `SOURCE-CUSTODY-REGISTER-v0.5.md` with 46 separate, properly rendered source rows.
- Preserved v0.4 unchanged. Its final nine source records had been inserted as literal backslash-n text and therefore did not render as distinct Markdown rows. v0.5 corrects this formatting defect and preserves the historical file.
- Corrected Third Coast filing date to November 3, 2026.
- Corrected Texas AG portal source state from OPENED / WEB REPRESENTATION to LINK IDENTIFIED because the individual dynamic record did not render.
- Added separate source entries for American Banker's Herring population report, the Massachusetts Travis County index, the official May 1 Department of War release and the FBI statement.
- Created `INCIDENT-REGISTER-v0.5-working.md`, including Herring's notification-population caveat and the Third Coast filing date.
- During initial composition of v0.5, one line break was inserted as literal backslash-n text. It was detected by read-back and corrected in the same file in a subsequent commit. The malformed intermediate commit remains in Git history.
- Updated README to identify v0.5 as the current working register and custody inventory and to link the source reconciliation addendum.

## 4. Current evidence state

- Master incident records: **20**.
- Screened claims/source anomalies: **2**.
- Government AI deployment records: **3**, separate from incident count.
- Source records in discovery/review inventory: **46**.
- Original external source bytes in controlled evidence archive: **0**.
- SHA-256 digests of external originals: **0**.
- Independent custody receipts: **0**.
- Independent source-to-claim review: **not started**.
- Independent incident-classification challenge: **not started**.

The source inventory count is a count of source records/locators, not original acquired files. A rendered page or a search result does not become an acquired original by being listed in the register.

## 5. Verification performed

- Read-back of v0.5 incident register.
- Read-back of v0.5 source custody register.
- Checked for literal backslash-n remnants in corrected source rows and Herring incident entry.
- Confirmed 46 separate source-register rows.
- Confirmed README links and updated version references.
- No code tests were run; changes are documentation only.

## 6. Disposition

**YELLOW / PUBLIC-SOURCE SEARCH CONTINUES / 46 SOURCE RECORDS / ORIGINAL BYTE CUSTODY NOT PERFORMED / INDEPENDENT REVIEW OPEN / MAIN UNCHANGED / NO MERGE / NO IMPLEMENTATION.**

**The repository can preserve evidence about government authority. Its existence cannot establish that authority.**

**Freeze the evidence. Never freeze the search.**
