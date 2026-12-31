# Addendum 028 — Public Document Delivery-Path Resolution Attempt v0.1

**Prepared:** 2026-12-31  
**Status:** Public-source retrieval; target documents not acquired.  
**Scope:** Resolve native USD 340 Diligent and USD 341 Apptegy/Thrillshare delivery paths and identify corresponding board approval records.

## 1. Executive result

The public delivery routes are better characterized, but neither requested document was acquired.

- USD 340's Diligent Document Library is directly reachable as a public page and identifies a JavaScript-loaded document search interface. The Diligent meeting index exposes regular meetings through December 2, 2026. Static retrieval does not expose the dynamic search results or the meeting-detail records because the meeting page presents a JavaScript/robot-verification interstitial. A Diligent-hosted 2025–26 Jefferson West handbook is indexed, but it is not the requested 2026–27 Policy Handbook.
- USD 341's official Apptegy document index confirms "Technology Policy 26:27" as a 43.3 KB PDF. Other USD 341 files establish the district's Thrillshare asset namespace and district identifier: `files-backend.assets.thrillshare.com/documents/asset/uploaded_file/2127/Usd_341/{uuid}/{filename}`. The target document UUID is not exposed by the index or targeted public searches. It would be improper to synthesize a URL or guess a UUID.
- USD 341's own Diligent public portal was identified. Its meeting-information index lists meetings through September 14, 2026. Direct meeting-detail retrieval is blocked by the same JavaScript/robot-verification interstitial.

**Disposition:** Native route identified; document bytes, native metadata, and exact board adoption action remain unacquired. Publication and adoption remain separate facts.

## 2. USD 340 — Diligent route

### Public routes confirmed

- District board page: https://www.usd340.org/page/board-of-education
- Diligent public document library: https://usd340.community.diligentoneplatform.com/Portal/DocumentLibrary.aspx?Library=true
- Diligent regular meeting index: https://usd340.community.diligentoneplatform.com/Portal/MeetingInformation.aspx?Id=162

The document-library page states that public documents can be searched across the library. Static page extraction exposes the search interface but not its dynamically loaded results. The regular-meeting index lists 2026 meetings through December 2, 2026. Direct access to the meeting-information page in this retrieval environment returns a JavaScript/robot-verification interstitial.

A separate Diligent document URL is indexed for the 2025–26 Jefferson West handbook:
https://usd340.community.diligentoneplatform.com/document/96818b24-a291-4c8d-9fb1-d0993355d743/
This confirms that Diligent-hosted documents can be independently indexed and directly addressed. It is a 2025–26 handbook, not the requested 2026–27 Policy Handbook. It must not be substituted.

### Search and result

Targeted exact-title searches for "2026-27 Policy Handbook", "2026-27", "2026-2027", and Diligent document URLs did not surface the requested handbook's native document URL or a matching board agenda/minute attachment. No motion, mover, seconder, vote, approval date, or version metadata was acquired.

**Status:** PUBLIC LIBRARY ROUTE CONFIRMED / SEARCH RESULTS DYNAMICALLY UNAVAILABLE IN STATIC RETRIEVAL / TARGET DOCUMENT NOT ACQUIRED / ADOPTION NOT VERIFIED.

## 3. USD 341 — Apptegy/Thrillshare route

### Public routes confirmed

- Official document index: https://www.usd341.org/documents/board-of-education/negotiated-agreements/17039641/
- Official Board of Education page: https://www.usd341.org/o/usd-341/page/board-of-education
- USD 341 Diligent public portal: https://usd341.community.diligentoneplatform.com/portal/
- USD 341 Diligent meeting index: https://usd341.community.diligentoneplatform.com/Portal/MeetingInformation.aspx?Id=107

The official document index identifies "Technology Policy 26:27" as a PDF of 43.3 KB. It does not expose the file's direct asset URL in the static extraction.

### Asset namespace established from other district documents

Existing USD 341 public files are served from the following observed path pattern:

`https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/2127/Usd_341/{document-uuid}/{filename}?disposition=inline`

This pattern is grounded in other USD 341 files, including:
- 2024–25 Accountability Report: https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/2127/Usd_341/143e8162-7178-471e-bbc6-680b9d4fcb5e/D0341-Accountability-Report.pdf?disposition=inline
- January 10, 2022 Board minutes: https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/2127/Usd_341/a05c02a5-99c7-4d5c-8536-0d2243b6a066/01.10.2022_Minutes.pdf?disposition=inline

These examples establish the asset namespace and district identifier, not the target file's UUID. No URL was guessed or fabricated.

### Board record route

The USD 341 Diligent meeting index lists regular board meetings through September 14, 2026. Direct meeting-detail retrieval returned a JavaScript/robot-verification interstitial. Targeted public searches for the exact policy title, filename variants, and the observed USD 341 Thrillshare asset namespace did not expose the target PDF or a board agenda/minute action naming it.

No exact title match, motion, vote, approval date, or document version could be established.

**Status:** OFFICIAL LISTING CONFIRMED / ASSET NAMESPACE IDENTIFIED / TARGET UUID AND PDF NOT ACQUIRED / BOARD PORTAL IDENTIFIED / ADOPTION NOT VERIFIED.

## 4. Version and adoption comparison

A version-to-adoption comparison cannot yet be performed because neither target document's bytes or version metadata nor its exact approval action has been acquired.

Required comparison fields remain:
1. Exact document title and document type.
2. Native file URL and preserved original bytes.
3. File metadata, including size, timestamps where exposed, and PDF properties.
4. Cover/title page date, revision date, effective date and version identifier.
5. Board agenda date and agenda item.
6. Motion text, mover, seconder, vote and any amendments/conditions.
7. Whether the adopted attachment is byte-identical to the currently published version.
8. Any later revision, replacement or superseding action.

A public webpage listing establishes publication/listing only. It does not establish board adoption. A board vote approving a document does not by itself prove that a later posted file is the exact adopted version.

## 5. Access limitations and permitted next path

The static web retrieval surface can identify public pages, indexed document URLs, and some extracted PDF text. It cannot execute the JavaScript-dependent Diligent search interface or pass its robot-verification gate. The USD 341 Apptegy index does not expose the target asset UUID in accessible page text. A local direct HTTP attempt was also unavailable because the runtime could not resolve external DNS; no alternate access route was inferred from that failure.

Permissible next paths remain public and non-contact:
- Use a browser-capable public interaction path to operate the Diligent document-library search interface and open its public results.
- Use a browser-capable public interaction path to inspect the Apptegy document listing's actual linked asset URL.
- Download and preserve only the exact public documents once their real URLs are exposed.
- Trace exact document titles and versions against public agenda/minute attachments and votes.
- If those public routes remain technically inaccessible, retain the evidence gap. Do not silently convert it into a records request or district contact.

No district contact, email, phone call, records request, survey, or non-public access was attempted.

## 6. Service-need and authority boundary

This pass improves document-route provenance. It does not establish the policy contents, board adoption, local unmet service need, provider failure, operator competence, or authority to create a service.

**PREPARATION ADVANCED / EVIDENCE GATES OPEN / NO PILOT.**

The project remains willing to conclude that no new service is warranted. The search continues. The service does not get presumed into existence.
