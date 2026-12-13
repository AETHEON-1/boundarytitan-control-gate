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


## Evidence update | 2026-12-13

### Dependency inventory observed in the repository lockfile

Source: `package-lock.json`, lockfileVersion 3, Git blob `48c4f059ece8076b76447680c4179a1abcb62da9`. The lockfile contains 287 `node_modules` package instances. Its embedded license metadata declares:

| Lockfile metadata value | Package instances |
|---|---:|
| MIT | 231 |
| ISC | 30 |
| BSD-3-Clause | 14 |
| Apache-2.0 | 6 |
| CC-BY-4.0 | 1 |
| BSD-2-Clause | 2 |
| (MIT OR CC0-1.0) | 2 |
| Missing license metadata | 1 |
| **Total** | **287** |

The package with missing license metadata is `exit@0.1.2` (`node_modules/exit`). The root package record declares seven direct development dependencies: `@types/jest`, `@types/node`, `ajv`, `ajv-formats`, `jest`, `ts-jest`, and `typescript`; the root `dependencies` field is empty.

**Disposition:** These are facts about metadata present in the repository lockfile, not independent verification of package license terms, source distribution contents, notice compliance, or compatibility. All dependencies and transitive dependencies remain outside the scoped grant. The missing metadata for `exit@0.1.2` is an open rights-review item, not evidence of infringement or permission.

### Historical 50-path content verification

The exact 50 software paths in the third batch were re-fetched from the evidence branch. A separately implemented SHA-256 routine passed the standard SHA-256 test vector for `abc`. Recomputed content digests matched all 50 recorded `sha256` values. All 50 current Git blob IDs also matched the recorded `git_blob` values.

For each of the 50 paths, the recorded blob ID was found in the changed-file record of at least one commit listed in that path's `observed_path_commits`. This verifies recorded blob-to-history correspondence for the selected path records. It does not establish who legally authored the material or who owns the rights.

The earlier verification attempt that was marked INDETERMINATE remains part of the review history. It is superseded for content-integrity findings by this validated re-run; no historical digest, blob identifier, path history, or licensing decision was rewritten.

No newly identified third-party code, quotation, or conflicting notice is asserted by this re-run. The original marker scan's negative result remains bounded screening evidence only.

CAN ⊬ MAY.
