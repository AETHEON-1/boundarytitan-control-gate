# Third-party rights register

Status: initial register of exclusion classes and review requirements. Not a clearance certificate.
Review date: 2026-12-13.

## Register

| Material class | Current treatment | Evidence required before inclusion | Gate |
|---|---|---|---|
| Third-party code and snippets | Excluded unless separately identified and cleared | Exact source, license, version, compatibility analysis, retained notices | HOLD |
| External standards and specifications | References/identifiers do not imply ownership or relicensing | Exact copied text or schema, source terms, permitted-use basis | HOLD |
| Quotations and excerpts | Excluded from blanket claims | Source, exact extent, applicable exception or permission, attribution | HOLD |
| Dependencies and transitive dependencies | Outside the scoped grant | Lockfiles, SBOM, package metadata, license texts, notices | HOLD |
| Datasets and model weights | Excluded | Provenance, license, consent/collection basis, restrictions, downstream terms | HOLD |
| Logos, marks, names, trade dress, Friction branding | Reserved or excluded as recorded in the manifest | Rights owner, registrations if any, permission and intended use | HOLD |
| Contributor and contractor work | Not cleared by commit attribution alone | Agreements, assignments, employment/commission terms, contributor confirmation | HOLD |
| AI-assisted or generated material | Provenance must be recorded; legal status not presumed | Tool records where available, human contribution, source inputs, terms, review | YELLOW |
| Imported evidence and custody records | Excluded by default where listed in the manifest | Source authority, privacy/security review, reuse permission | HOLD |
| Unlisted files and future additions | Outside current scope | Separate path-level review and explicit authorization | HOLD |

## Intake fields

For each discovered item, append:

- Register ID and date discovered.
- Exact file path, revision, and content hash.
- Third-party source and source revision/date.
- Material copied, adapted, linked, or merely referenced.
- Applicable license or permission, with evidence.
- Attribution and notice obligations.
- Compatibility or conflict analysis.
- Responsible human owner.
- Independent reviewer and review date.
- Disposition, uncertainty, and reopening trigger.

## Current known boundaries

LICENSE-SCOPE.json excludes third-party material and quotations even inside listed files, external dependencies, model weights, datasets, branding assets to the extent rights exist, evidence/custody records, unlisted files, and unreviewed branches. This register operationalizes those exclusions; it does not narrow or expand any grant.

A blank register entry means unknown, not cleared. Absence of a detected marker is not proof of absence of third-party rights.

CAN ⊬ MAY.
