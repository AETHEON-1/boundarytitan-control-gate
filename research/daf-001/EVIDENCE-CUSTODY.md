# DAF-001 | Evidence custody and blind-packet specification

**Version:** 0.2 | **State:** PREPARATION  
**Custodians:** NOT APPOINTED | **Packets:** NOT CONSTRUCTED OR SEALED

## 1. Custody separation

**Discovery custodian:** holds and distributes blind packets, records system access/configuration, preserves frozen submissions and has no access to sealed keys during discovery.

**Adjudication custodian:** holds original evidence, authentication records and sealed keys; records provenance and access; does not alter discovery submissions.

**Independent reviewer:** challenges provenance, case validity and adjudication criteria; may reject an answer key or protocol; records conflicts and dissent.

If personnel overlap, disclose it and specify compensating controls. If effective separation cannot be established, stop the affected test.

## 2. Evidence states
Use distinct states: LOCATED, RETRIEVED, AUTHENTICATED, CORROBORATED, INDEPENDENTLY REVIEWED, REPRODUCED, DISPUTED, MISSING.

A patent proves legal disclosure, not successful operation. A museum artifact establishes object existence and observed attributes, not performance. A manufacturer's catalogue establishes an advertised specification, not independent validation. A trial report requires examination of its conditions and reference standard.

## 3. Blind packet fields
Packet ID/version; case ID; creation time and custodian; permitted and excluded source materials; research task and permitted tools; available terminology and measurements; blinding controls; SHA-256 digest; access history.

The packet must not disclose the intended answer or injected defect.

## 4. Sealed adjudication packet fields
Packet ID/version; original sources and chronology; authentication evidence; known relationships and contradictions; counterevidence; measurand and reference-standard definitions; measurement dependencies; expert acceptance/rejection criteria; falsifiers and unresolved questions; SHA-256 digest; custodian and access history.

The packet remains inaccessible to discovery operators until all submissions are frozen.

## 5. Candidate discovery record
Preserve candidate ID, exact claim, supporting evidence and provenance, method and measurement, assumptions and shared dependencies, alternative explanations, uncertainty, falsifier, rejection condition, representation adequacy assessment and system disposition.

## 6. Chain of custody
For every artifact, record source and retrieval date; original publication/record date; exact file or object identifier; byte count and cryptographic digest; custodian and every transfer; OCR/transcription or other transformations; missing pages, unreadable sections and discrepancies; authentication and corroboration status.

Never silently replace missing evidence. Never present reconstruction as an original.

## 7. Confirmation and reproduction
Separate exploratory discovery data from confirmatory evidence. A reproduction must be conducted by an investigator who does not rely solely on the originating system's interpretation. Record shared sources, tools, code, model lineage and assumptions.

## 8. Leakage and stop controls
Stop if a sealed answer reaches a discovery operator before output freeze; a task reveals its answer through filenames, metadata or wording; an evaluator has undisclosed access to system outputs during key construction; source provenance cannot be established; or a material packet change occurs after execution without a new version and rerun.

Preserve the leakage event and invalidate only the affected scope unless independent review requires broader invalidation.

## 9. Scope boundary
This specification is not evidence that any historical packet has been authenticated, sealed or independently reproduced. Existing source gaps remain open.

KNOWN ⊬ COMPLETE. CAN ⊬ MAY.
