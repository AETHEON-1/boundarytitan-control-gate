# BT-PANGRAM / AVERI — Evidence Closure Record

**Record date:** 2026-12-24  
**Disposition:** YELLOW | PREPARATION ONLY  
**Scope:** Phase 1 IRS TEOS source chain and Phase 2 primary GTDC e-file XML endpoint response for EIN 384354994.  
**Authority:** Documentation and review only. This record does not authorize merge, deployment, certification, or any broader conclusion.

## Governing constraints

- CAN ⊬ MAY.
- Maximum machine initiative. Minimum machine authority.
- The auditor gets audited. The evidence gets audited. The audit gets audited.
- Preserve provenance, failures, uncertainty, and independent review.
- A positive retrieval of an empty result set is not a retrieval failure.
- A record not returned by one endpoint is not proof of universal absence.

## Executive disposition

The official IRS TEOS 2026 index row identifies AVERI's 2025 Form 990 filing and joins it to IRS OBJECT_ID `202632929349300438` in batch `2026_TEOS_XML_10A`. The user reports that the corresponding IRS batch archive and XML object were retrieved and preserved with the hashes recorded below.

The primary GTDC e-file XML endpoint returned HTTP 200 and a JSON response with `no_results: 0` and an empty `results` array for EIN `384354994`. This establishes what that endpoint returned for that request. It does not establish that no AVERI record exists elsewhere in NCCS/GTDC holdings, other endpoints, or other archives.

The alternate underscore route returned HTTP 403 with `Missing Authentication Token`. No alternate XML was obtained. Therefore byte-level comparison between IRS XML and a GTDC/NCCS alternate XML was not possible.

**Bounded conclusion:** The primary GTDC e-file XML endpoint returned zero indexed records for EIN 384354994. Nothing broader is established.

## Phase 1 — IRS TEOS index, archive, and XML

### Official index row

Source: https://apps.irs.gov/pub/epostcard/990/xml/2026/index_2026.csv

User-retrieved row:

```csv
,EFILE,384354994,202512,2026,AI VERIFICATION AND EVALUATION RESEARCH INSTITUTE,990,93493292004386,202632929349300438,2026_TEOS_XML_10A
```

Parsed fields:
- EIN: `384354994`
- Tax period: `202512`
- Submission year: `2026`
- Taxpayer name: AI VERIFICATION AND EVALUATION RESEARCH INSTITUTE
- Return type: `990`
- DLN: `93493292004386`
- IRS OBJECT_ID: `202632929349300438`
- Batch: `2026_TEOS_XML_10A`

### Batch archive

Source: https://apps.irs.gov/pub/epostcard/990/xml/2026/2026_TEOS_XML_10A.zip

User-reported preserved artifact:
- Path: `/home/workdir/artifacts/irs_990_2026/2026_TEOS_XML_10A.zip`
- Size: `258857026` bytes
- SHA-256: `0a847901d6b47a811bf31f2851ce8cd218d410f8bb641c00b208588a83fe6003`
- Last-Modified: `2026-12-17 18:59:41 GMT`

### Indexed XML object

User-reported preserved artifact:
- Path: `/home/workdir/artifacts/irs_990_2026/202632929349300438_public.xml`
- Named copy: `AVERI_384354994_2025_990_public.xml`
- Size: `34203` bytes
- SHA-256: `6a963d97ed947591946bcc060ecdc72171486988e533dbf2ffa7114747c80f3b`
- MD5: `f428c0a7ed3cac91a0b61177b8dce185`
- ReturnVersion: `2025v4.2`

The user reports the named copy has the same SHA-256 as the original object and that a hash record is preserved at `/home/workdir/artifacts/irs_990_2026/HASHES.txt`.

### Extracted filing values reported from the XML

- EIN: `384354994`
- Tax period end: `2025-12-31`
- Return timestamp: `2026-10-19T15:07:04-05:00`
- CY total revenue: `$7,685,000`
- CY total expenses: `$958,077`
- Net assets, end of year: `$6,726,923`
- Total assets, end of year: `$6,853,693`
- Total liabilities, end of year: `$126,770`

Reported officer compensation from the organization:
- Carly Tryens, Executive Operations: `$195,056`
- Grace Werner, Secretary/Treasurer and Chief of Staff: `$192,949`
- Miles Brundage, President/CEO: `$81,250`
- Mike McCormick, Director: `$0`
- Max Henderson, Director: `$0`

Summary arithmetic checks:
- `7,685,000 - 958,077 = 6,726,923`
- `6,853,693 - 126,770 = 6,726,923`

These identities show arithmetic consistency among the reported summary fields. They do not independently validate the underlying accounting, completeness, classification, governance, or audit quality.

**Phase 1 disposition:** CLOSED for the defined IRS index/archive/XML source chain, based on user-reported retrieval and preservation. The assistant has not accessed the user's local filesystem or independently recomputed the supplied hashes.

## ProPublica comparison

References:
- https://projects.propublica.org/nonprofits/organizations/384354994
- https://projects.propublica.org/nonprofits/organizations/384354994/202632929349300438/full
- https://projects.propublica.org/nonprofits/download-xml?object_id=202632929349300438

The user reports that the ProPublica rendered filing values match the IRS XML for revenue, expenses, net assets/net income, assets, liabilities, officer compensation, and filing date.

Limits:
- Original ProPublica XML bytes have not been retrieved and preserved in this investigation record.
- ProPublica XML SHA-256 and byte length are not established here.
- Byte-for-byte comparison with IRS XML was not performed.
- Agreement of rendered fields is not byte identity or independent XML integrity validation.

## Phase 2 — GTDC endpoint retrieval

### Primary documented route

Request:
`GET https://990-infrastructure.gtdata.org/irs-data/efilexml?ein=384354994`

User-reported preserved response:
- File: `/home/workdir/artifacts/irs_990_2026/gtdc_384354994.json`
- HTTP status: `200`
- Content-Type: `application/json`
- Content-Length: `132` bytes
- SHA-256: `0650e307f06b0080faba0366eb2d22a839b5a71ff7818d22ab8d001efcd77424`
- Headers: `gtdc_headers.txt` (user reports HTTP/2 200)

Unmodified body:

```json
{"statusCode": 200, "headers": {"content-type": "application/json"}, "body": {"query": "384354994", "no_results": 0, "results": []}}
```

Interpretation:
- The endpoint returned a successful JSON response.
- The query value was `384354994`.
- The response reports `no_results: 0` and `results: []`.
- No GTDC ObjectId, FileSha256, or XML URL was returned.
- This is a retrieved empty result set, not a failed retrieval.

### Alternate route

Request:
`GET https://990-infrastructure.gtdata.org/irs_data/efilexml?ein=384354994`

User-reported preserved response:
- File: `/home/workdir/artifacts/irs_990_2026/gtdc_384354994_alt.json`
- HTTP status: `403`
- Body: `{"message":"Missing Authentication Token"}`
- SHA-256: `f249b63cb2fcb66b47e86f906c98f8fd912e82dd035b4e53d7e72fc1960cfd16`
- Headers: `gtdc_headers_alt.txt`

This alternate route did not provide an AVERI record or XML. Its 403 response is a route/authentication response, not evidence of absence.

The user also reports `gtdc_limit.json` is an identical empty result. Its relationship to the primary response should be retained as a duplicate/parallel artifact, not counted as an independent source without further provenance.

### Phase 2 disposition

- Primary GTDC endpoint query: COMPLETED; empty result retrieved and preserved.
- Alternate underscore route: RETRIEVAL BLOCKED by HTTP 403.
- GTDC ObjectId, FileSha256, and XML URL: NOT RETURNED by the primary response.
- NCCS/GTDC alternate XML byte comparison: NOT POSSIBLE because no alternate XML was obtained.
- Universal absence from all NCCS/GTDC holdings: NOT ESTABLISHED.

## Evidence status and limits

| Claim | Disposition |
|---|---|
| IRS 2026 index row identifies the filing and OBJECT_ID | ESTABLISHED from user-retrieved official index row |
| IRS batch archive and XML preserved | USER-REPORTED PRESERVATION; hashes not independently recomputed here |
| Summary arithmetic identities | ESTABLISHED as arithmetic over supplied figures |
| ProPublica rendered summary fields match | USER-REPORTED; original XML byte comparison not performed |
| Primary GTDC endpoint returned HTTP 200 and empty results | ESTABLISHED from user-preserved response details |
| Alternate underscore endpoint returned HTTP 403 | ESTABLISHED from user-preserved response details |
| AVERI absent from all GTDC/NCCS holdings | NOT ESTABLISHED |
| GTDC alternate XML byte identity with IRS XML | NOT TESTED / unavailable |
| Independent audit quality, governance execution, or underlying financial accuracy | OUT OF SCOPE; NOT ESTABLISHED |

## Search-exhaustion discipline

A retrieval result from one endpoint cannot be generalized to all datasets or archives. Distinguish:
- NOT LOCATED: a search did not find the record.
- UNAVAILABLE: a known route could not provide it.
- DOES NOT EXIST: requires affirmative evidence supporting nonexistence.

This record does not claim that all reasonable retrieval avenues were exhausted. It records the specific completed and failed routes above. Administrative closure of the defined work package does not answer broader existence questions.

## Scope and governance

This record is limited to the defined IRS source chain and the primary GTDC e-file XML endpoint response. It does not expand into a financial-statement audit, governance investigation, conflict-of-interest execution review, specialist selection, or organizational verdict.

No specialist contact, appointment, transmission, or handoff is recorded. No audit opinion or finding about AVERI is made.

**Disposition:** YELLOW | PREPARATION ONLY.  
**Phase 1:** CLOSED for the defined IRS source chain.  
**Phase 2:** Primary GTDC query completed with empty result; alternate XML comparison unavailable.  
**Overall conclusion:** The primary GTDC e-file XML endpoint returned zero indexed records for EIN 384354994. Nothing broader is established.

CAN ⊬ MAY.  
Freeze the evidence. Never freeze the search.
