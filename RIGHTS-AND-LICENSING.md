# Rights and licensing | scope guide

Status: informational index; not a license grant, legal opinion, title determination, or release authorization.
Review date: 2026-12-13.

## Controlling records

Read these records together and preserve their distinct functions:

- [LICENSE-DECISION.md](LICENSE-DECISION.md): owner decisions and recorded authorization history.
- [LICENSE-SCOPE.json](LICENSE-SCOPE.json): exact path lists, hashes, exclusions, and activation metadata.
- [LICENSING.md](LICENSING.md): public-facing description of the scoped licensing plan and prior grants.
- [research-edition/RIGHTS-REVIEW.md](research-edition/RIGHTS-REVIEW.md): bounded provenance screening and its limitations.
- [LICENSES/](LICENSES/): copies of standard license texts. A license text alone does not establish that a particular file was validly granted.

## Scope currently described by the records

The current scope records identify:

- 61 historical software/schema candidate paths for Apache-2.0.
- 20 documentation/diagram candidate paths for CC BY 4.0.
- Two separately authored Foundry utility scripts with Apache-2.0 notices.
- An existing, separately scoped MIT grant for the Foundry at the pinned revision recorded in LICENSE-SCOPE.json.

The 81 historical paths have a bounded repository screening record. That screening is not independent legal title verification, patent clearance, or proof that every contributor or third-party right has been cleared.

## Activation-status discrepancy (open)

The current LICENSE-SCOPE.json places all 61 historical Apache paths in active_apache_2_0. Its activation text separately says that an additional 50 exact software paths activate only upon authorized integration of the relevant revision into main. LICENSE-DECISION.md describes those 50 paths as a third batch with conditional activation.

Those statements do not, by themselves, establish whether the required authorization and integration condition was satisfied for that batch. The active array is a record, not independent evidence of the authorization event it describes.

Until the owner reconciles the exact authorization event, revision, and effective date in the controlling records, do not rely on the active-array label alone as proof that the 50-path batch is effective. Do not silently infer activation, revoke a prior grant, or rewrite the grant boundary in this guide.

## Exclusions and limitations

Unless separately and validly licensed, the scoped grants do not include:

- Unlisted files, branches, future files, or whole-repository rights.
- Third-party material, quotations, standards text, datasets, model weights, or external dependencies.
- Trademarks, logos, trade dress, and branding assets.
- Evidence and custody records where the manifest excludes them.
- Patent rights or rights not actually held by the grantor.

Commit attribution to an account is provenance evidence, not a legal title determination. Automated marker scans cannot establish the absence of unattributed copying or undisclosed agreements.

## Safe use pending reconciliation

1. Inspect the exact file path and revision before reuse.
2. Preserve third-party notices and dependency terms.
3. Do not describe the repository as wholly Apache-licensed, wholly CC-licensed, or blanket-licensed.
4. Treat the 50-path activation question as unresolved until an owner-authorized decision is recorded and independently checked.
5. Route suspected rights conflicts to the owner and qualified independent counsel; preserve the conflicting evidence.

CAN ⊬ MAY.
