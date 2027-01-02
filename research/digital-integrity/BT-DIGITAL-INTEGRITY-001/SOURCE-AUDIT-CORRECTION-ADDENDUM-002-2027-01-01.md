# BT-DIGITAL-INTEGRITY-001
## Source Audit Correction Addendum 002 | 2027-01-01

**Parent:** `SOURCE-AUDIT-ADDENDUM-001-2027-01-01.md`  
**Branch:** `research/bt-digital-integrity-001-preservation-2027-01-01`  
**Status:** YELLOW / CORRECTION PRESERVED / SOURCE AUDIT CONTINUES

This addendum corrects two errors introduced by Source Audit Addendum 001. The prior addendum remains unchanged as a historical record. These corrections are append-only.

---

## 1. BTDI-DEP-001 | Department of War AI Strategy date

**Prior addendum statement:** The official strategy PDF is dated January 12, 2026.

**Correction:** The PDF URL contains the path segment `2026/Jan/12`, but the memorandum itself is visibly dated **JAN - 9 2026** on its first page. The memorandum date is January 9, 2026. The path date is not the memorandum's signature/date field.

**Correct record:**
- Document title: *Artificial Intelligence Strategy for the Department of War*.
- Document date: January 9, 2026.
- Publisher/issuer: Secretary of War, Department of War.
- Source: https://media.defense.gov/2026/Jan/12/2003855671/-1/-1/0/ARTIFICIAL-INTELLIGENCE-STRATEGY-FOR-THE-DEPARTMENT-OF-WAR.PDF
- Web-opened document representation shows the printed date at page 1, lines 4-5.

The parent review package and Source Audit Addendum 001 both contain the wrong January 12 date as the document date. This correction supersedes that date field only. The PDF's hosting path remains unchanged.

## 2. BTDI-007 | July 2026 water PLC physical effects

**Prior addendum statement:** Pressure loss and flooding were not confirmed in the opened lines of the cited FBI/EPA PSA and should be withheld.

**Correction:** The full FBI PSA was subsequently inspected. It explicitly states: “Operational effects reported to the FBI have included loss of pressure and flooding.” It also explains that pressure loss could potentially allow untreated groundwater to seep into pipes. The parent draft's statement that reported effects included pressure loss and flooding is supported by the PSA.

**Correct record:**
- At least seven states reported water/wastewater utility incidents to the FBI since July 27, 2026.
- Some activity degraded water operations.
- Remote access to internet-facing PLCs resulted in changed IP addresses and passwords and loss of monitoring/control functionality.
- At least one organization reported modified PLC project files and ladder-logic discrepancies.
- The FBI/EPA PSA states reported operational effects included loss of pressure and flooding.
- The PSA does not attribute those July incidents to Iran.

**Primary source:** FBI/EPA PSA, July 30, 2026:
https://www.fbi.gov/investigate/cyber/alerts/2026/malicious-cyber-actors-targeting-water-and-wastewater-sector-internet--facing-programmable-logic-controllers-causing-operational-disruptions

The earlier correction was caused by relying on a truncated page extraction rather than inspecting the relevant later section. This is a research-process failure and must remain visible.

## 3. Process correction

For future source audits:
1. Inspect the complete source or use targeted find/open operations for every material claim.
2. Do not infer that a claim is absent because it is missing from an excerpt or truncated search result.
3. Record the exact page/section supporting a correction.
4. Preserve the earlier mistaken correction and its cause.
5. Recheck every correction against the original source before issuing it.

## 4. Disposition

**Correction 001.3.11 (strategy date): SUPERSEDED.**  
**Correction 001.3.6 (water physical effects): SUPERSEDED.**  
**Parent review draft: unchanged.**  
**Source Audit Addendum 001: unchanged.**  
**Original source custody: NOT YET EXECUTED.**  
**Independent review: NOT STARTED.**

The machine cannot certify its own correction. These are source-grounded preparer corrections awaiting independent challenge.

**Freeze the evidence. Never freeze the search.**
