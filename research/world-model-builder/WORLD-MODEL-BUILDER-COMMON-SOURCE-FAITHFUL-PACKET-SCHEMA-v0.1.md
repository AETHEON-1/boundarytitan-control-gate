# World Model Builder — Common Source-Faithful Case Packet Schema v0.1

**Status:** HUMAN-APPROVED FOR PREPARATION  
**Disposition:** YELLOW | DESIGN SPECIFICATION ONLY  
**Verification:** NOT INDEPENDENTLY REVIEWED; NO REVIEWER PACKETS GENERATED  
**Source corpus:** Existing 12 challenge fixtures + 12 control candidates; unchanged  
**Kernel:** CAN ⊬ MAY

## 1. Purpose and governing rules

Define one common envelope for representing every source fixture without changing source wording, inventing missing evidence, stripping affirmative evidence, or converting unknown into absence.

Source fidelity outranks superficial length parity. Context is included only when explicitly supplied. Evidence described by a synthetic fixture is not an independently inspected artifact. NOT PROVIDED IN SOURCE FIXTURE does not mean nonexistent. UNKNOWN, NOT APPLICABLE, NOT PROVIDED, and NOT TESTED are distinct. Custodian labels, expected findings, pair mappings, rationales, and falsifiers remain outside reviewer-facing content. All packets use the same field order and status vocabulary.

This is a schema specification and dry-run basis, not a reviewer packet or authorization to distribute anything.

## 2. Required common envelope

Every future candidate packet must contain these fields in this order:

| Order | Field | Content | Empty state |
|---:|---|---|---|
| 1 | packet_schema_version | Exact schema version | None |
| 2 | opaque_case_id | Random non-semantic ID assigned after freeze | NOT ASSIGNED |
| 3 | source_fixture_version | Custodian-only source version | WITHHELD |
| 4 | source_excerpt | Exact source wording, verbatim | NOT PROVIDED |
| 5 | source_context | Context explicitly present in source fixture | NOT PROVIDED IN SOURCE FIXTURE |
| 6 | record_scope | What supplied synthetic record covers/does not cover | NOT SPECIFIED |
| 7 | evidence_items | Evidence statements or artifacts explicitly described | NONE DESCRIBED IN SOURCE FIXTURE |
| 8 | evidence_status | ASSERTED / DESCRIBED / ARTIFACT INCLUDED / NOT PROVIDED | NOT ESTABLISHED |
| 9 | artifact_availability | Whether inspectable artifact is actually attached | NOT PROVIDED |
| 10 | known_unknowns | Explicit unknowns and limits in source | NOT ENUMERATED |
| 11 | not_provided_items | Relevant items not supplied, without asserting nonexistence | NOT ENUMERATED |
| 12 | scope_and_time | Stated scope, conditions, time and expiry | NOT SPECIFIED |
| 13 | source_integrity | Path, version, byte count and digest; custodian-only | WITHHELD |
| 14 | administrative_notes | Neutral processing notes only | NONE |

The reviewer-facing layer withholds fields 3 and 13. It also withholds original fixture ID, pairing, class, expected challenge, control rationale, falsifier, and condition assignment. The custodian key retains these separately.

## 3. Evidence-state vocabulary

- **ASSERTED IN SOURCE:** fixture text makes the statement.
- **DESCRIBED IN SOURCE:** fixture describes a record, test, measurement, control, or artifact, but underlying artifact is not supplied.
- **ARTIFACT INCLUDED:** actual inspectable synthetic artifact is attached in the bounded source bundle.
- **NOT PROVIDED:** fixture does not supply the item.
- **NOT ESTABLISHED:** available source does not establish whether the item exists or is valid.
- **NOT TESTED:** no test has been performed in this preparation workflow.
- **NOT APPLICABLE:** field does not apply, with reason.

Never convert DESCRIBED IN SOURCE into ARTIFACT INCLUDED; NOT PROVIDED into DOES NOT EXIST; or a custodian rationale into evidence.

## 4. Presentation and metadata rules

- Same field order, typography, heading depth, and status vocabulary for every case.
- No class-coded colors, icons, typography, filenames, or ordering.
- Opaque IDs must not encode fixture ID, class, pair, source order, or condition.
- No randomization is performed now.
- Remove author notes, expected challenge, control rationale, falsifier, baseline mapping, and pair labels from reviewer-facing content.
- Do not rewrite, summarize, normalize, translate, or correct source excerpts.
- Administrative notes add no facts or interpretations.
- Short source excerpts retain explicit NOT PROVIDED states; do not pad with unrelated prose.
- Rich evidence descriptions remain intact and accurately labeled; do not strip them to equalize length.

## 5. Class-cue and leakage model

The envelope masks explicit metadata and author intent. It cannot necessarily mask evidentiary content. A reviewer may infer relative evidence strength from the source itself.

Claim only metadata masking and rationale blinding unless independent review supports a narrower claim. Distinguish accidental metadata leaks (for example, a filename says CONTROL) from substantive evidentiary cues (for example, a source describes an authorization record). Do not alter source evidence to conceal substantive cues. Report reviewer inference separately from custodian classification.

## 6. Challenge-context decision

The existing challenge fixtures supply no contextual evidence bundles. Where appropriate, the common envelope states NOT PROVIDED IN SOURCE FIXTURE. This is not proof that a described real-world authorization, check, or control is absent.

Do not add context to the existing v0.1 challenge fixtures during packet transformation. Any future context supplement must be separately versioned, explicitly synthetic, scoped, evidence-labeled, and paired with a falsifier. It changes the corpus and requires a new freeze.

## 7. Custody and validation

The custodian retains opaque-ID mapping to source version/digest, class, pair, and withheld rationale. Reviewers and adjudicators receive neither key nor rationale before first-pass submissions lock. Independent leakage reviewer access to the full key requires separately approved scope and documented custody.

Before any packet-generation request is considered, verify: exact source excerpts; identical field order; valid empty-state vocabulary; no unsupported absence claims; no DESCRIBED/ARTIFACT INCLUDED conflation; no author rationale/class/pair leakage; no identity-bearing IDs; disclosed evidence asymmetry; completed independent leakage review; and separate human execution approvals.

**No packet set has been generated. No randomization, distribution, recruitment, or evaluation has occurred. CAN ⊬ MAY.**
