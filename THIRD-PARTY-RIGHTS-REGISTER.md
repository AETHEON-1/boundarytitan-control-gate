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


## Focused package investigation | exit@0.1.2 | 2026-12-13

Register ID: BT-LIC-DEP-EXIT-001  
Affected lockfile entry: `node_modules/exit`  
Pinned version: `0.1.2`  
Lockfile source: `package-lock.json`, lockfileVersion 3, blob `48c4f059ece8076b76447680c4179a1abcb62da9`.

### Repository evidence

The lockfile entry records:

- Version: `0.1.2`.
- Resolved archive: `https://registry.npmjs.org/exit/-/exit-0.1.2.tgz`.
- Integrity declaration: `sha512-Zk/eNKV2zbjpKzrsQ+n1G6poVbErQxJ0LBOJXaKZ1EViLzH+hrLu9cdXI4zw9dBQJslwBEpbQ2P1oS7nDxs6jQ==`.
- Development dependency: `true`.
- A `license` field is absent from this lockfile package record.

### Upstream source evidence

The upstream repository is `cowboy/node-exit`. The version tag `v0.1.2` resolves to commit `e0d68ecbef54426f7823f25a0f053e2e67bd0d6b`, dated 2013-11-26. The tag's `package.json` contains the legacy `licenses` array identifying MIT and points to `LICENSE-MIT`. The tagged README states that the package is licensed under the MIT license. The tagged `LICENSE-MIT` file contains the MIT grant and the copyright line `Copyright (c) 2013 "Cowboy" Ben Alman`.

The npm package page's rendered metadata reports its structured License field as `none`, while the package README displayed on that page states MIT. This is a metadata representation discrepancy, not evidence that the upstream source contains no license text. The tagged upstream package metadata and license file are affirmative source evidence for an MIT declaration.

### Bounded finding

The previous label “missing license metadata” is narrowed: the repository lockfile omits a normalized `license` property for this package. Upstream tag metadata, README text, and the tagged MIT license file identify an MIT license. The npm page's structured field still displays “none.”

The npm tarball itself was not downloaded or unpacked in this review pass. Its lockfile SRI value was not independently recomputed, and the presence and exact bytes of `LICENSE-MIT` inside the published tarball have not been confirmed. The repository's dependency installation contents and final distribution bundle were not inspected. Do not mark this item cleared on the basis of upstream repository evidence alone.

### Evidence references

- npm package page, `exit@0.1.2`: https://www.npmjs.com/package/exit?activeTab=versions
- Upstream tag metadata: https://github.com/cowboy/node-exit/commit/e0d68ecbef54426f7823f25a0f053e2e67bd0d6b
- Tagged package metadata: https://github.com/cowboy/node-exit/blob/v0.1.2/package.json
- Tagged README: https://github.com/cowboy/node-exit/blob/v0.1.2/README.md
- Tagged license text: https://github.com/cowboy/node-exit/blob/v0.1.2/LICENSE-MIT

### Required closure evidence

1. Retrieve the exact npm tarball from the lockfile's resolved URL.
2. Verify its SHA-512 digest against the lockfile SRI value.
3. Inspect the archive file list and confirm whether the MIT license text and required copyright/permission notice are included.
4. Compare the archive's `package.json`, README, and license files with the exact upstream tag.
5. Preserve the archive, digest, retrieval date, and inspection output.
6. Have a human reviewer determine the appropriate notice treatment for any distribution that includes this package.

Disposition: **YELLOW / SOURCE LICENSE EVIDENCE FOUND / DISTRIBUTION PACKAGE NOT VERIFIED**.  
This is not a finding of infringement, legal clearance, or permission for the BoundaryTitan project to redistribute the dependency outside the terms actually applicable to it.

CAN ⊬ MAY.


## Dependency and notice audit | bounded repository screen | 2026-12-13

### Inventory facts

The current root `package.json` has `"private": true`, declares seven direct development dependencies, and has no production `dependencies` field. It has no `publish` script. The inspected bounded-verification workflow installs dependencies with `npm ci` for typechecking and tests. The root package metadata therefore describes a private development/test project, not a declared runtime package distribution.

The lockfile contains 287 package instances. A fresh parse of the checked-in lockfile produced:

| Lockfile `license` metadata | Instances |
|---|---:|
| MIT | 231 |
| ISC | 30 |
| BSD-3-Clause | 14 |
| Apache-2.0 | 6 |
| CC-BY-4.0 | 1 |
| BSD-2-Clause | 2 |
| (MIT OR CC0-1.0) | 2 |
| No `license` or `licenses` property | 1 |
| **Total** | **287** |

The only package instance without either field is `node_modules/exit` version `0.1.2`. Its upstream evidence and unresolved archive check are recorded under `BT-LIC-DEP-EXIT-001` above.

### Notice surface inspected

- Root `package.json`: private package; seven development dependencies; no production dependency declaration; no publish script.
- `package-lock.json`: 287 dependency package instances, all marked development dependencies in the lockfile context; package-level metadata only.
- `.gitignore`: excludes `node_modules/`.
- `.github/workflows/verify.yml`: runs `npm ci`, typecheck, Jest and Python tests; no publish or package-upload step appears in this workflow.
- Root `LICENSES/` directory: contains the project's Apache-2.0 and CC-BY-4.0 license texts. The directory listing did not show dependency-specific third-party notices or an SBOM.
- Root inventory search did not surface a separate root `NOTICE`, `SBOM`, or dependency-attribution document. This is a bounded path/name inspection, not proof that no notice obligations exist in dependency packages or generated distributions.

### What this audit establishes

It establishes the lockfile metadata distribution, identifies the sole package record with no license field, confirms that the project manifest marks itself private and has no production dependencies, and identifies the checked CI workflow's use of development dependencies. It does not establish the complete contents of any installed dependency, the presence or absence of package-specific NOTICE files, the licenses of every file inside every package archive, compatibility across all package terms, or the contents of any future distribution artifact.

No package tarballs were downloaded and unpacked in this pass. No dependency SBOM was generated. No notice bundle was constructed. No package archive was compared against its lockfile SRI value. Consequently, this is a metadata-and-distribution-surface screen, not a complete third-party license compliance audit.

### Required remaining work

1. Generate a reproducible SBOM from the exact lockfile and installed dependency tree at a pinned commit.
2. Retrieve each exact package archive, verify its SRI digest against the lockfile, and preserve archive provenance.
3. Inspect package-level license texts, copyright headers, NOTICE files, bundled assets, and any dual-license or exception terms.
4. Compare actual package contents with declared lockfile metadata; investigate any absent, ambiguous, or conflicting declarations.
5. Determine whether and how development dependencies are distributed, copied, bundled, or otherwise included in any intended release artifact.
6. Produce a consolidated third-party notice inventory and have a human reviewer assess attribution and compatibility obligations for the intended distribution.
7. Keep all dependencies and transitive dependencies outside the BoundaryTitan scoped grant unless a separate rights basis is established.

Disposition: **YELLOW / LOCKFILE METADATA SCREEN COMPLETE / PACKAGE-CONTENT AND NOTICE AUDIT INCOMPLETE**.

No dependency has been added to the BoundaryTitan grant. No incompatibility or infringement is asserted. No distribution is cleared by this screen.

CAN ⊬ MAY.


## Ancillary dependency security signal | 2026-12-13

The final bounded-verification workflow run `49079877083` completed successfully on commit `8e6502be182399f8c612f584a3fd33d577508196`. Its `npm ci` log reported “19 moderate severity vulnerabilities” while auditing 287 packages. The same install log emitted a deprecation/security warning for `glob@7.2.3`.

This is recorded as an ancillary dependency-security signal, not a licensing, infringement, or notice-compliance finding. The workflow log does not include the detailed advisory list; `npm audit` was not run separately in this pass. No dependency update, forced remediation, or package-lock change was made. Route the finding to the repository's security/dependency-maintenance lane for a separate advisory-level review.

Disposition: **SECURITY SIGNAL OBSERVED / DETAILS NOT YET REPRODUCED / NO REMEDIATION AUTHORIZED OR PERFORMED**.

CAN ⊬ MAY.
