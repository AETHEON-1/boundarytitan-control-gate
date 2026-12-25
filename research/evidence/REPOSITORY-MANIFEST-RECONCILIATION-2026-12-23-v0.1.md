# Repository Manifest Reconciliation — 2026-12-23

**Artifact ID:** BT-REPO-MANIFEST-RECON-20261223-v0.1  
**Baseline commit:** `0c7f757a2d3cad0ee73e4428f59c26a20cedc2ec`  
**Review branch:** `docs/system-of-systems-continuity-2026-12-23`  
**Disposition:** BASELINE FAILURE PRESERVED / RECONCILIATION PREPARED  
**Governance:** YELLOW | PREPARATION ONLY

## 1. Trigger

Main-branch workflow run #2069 failed at **Verify repository state**. TypeScript, Jest, and Python handoff test steps passed; synthetic Foundry reproduction was skipped. This record preserves the repository-state failure separately from those results.

## 2. Baseline inventory

The inspected recursive Git tree contained 404 blob entries including `CURRENT-REPOSITORY-MANIFEST.json`, therefore 403 tracked file entries excluding the self-referential manifest. The manifest contained 396 entries.

| Check | Baseline result |
|---|---:|
| Tracked files excluding manifest | 403 |
| Manifest entries | 396 |
| Missing paths | 7 |
| Extra paths | 0 |
| Duplicate manifest paths | 0 |
| File-size mismatches identified | 2 |

### 2.1 Seven paths absent from the manifest

- `FRICTION-GOVERNING-PRINCIPLE-v0.1.md`
- `research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md`
- `research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md`
- `research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md`
- `research/evidence/BT-METR-20261222-specialist-handoff-ledger-v0.1.md`
- `research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md`
- `research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md`

### 2.2 Two stale size entries

| Path | Manifest size | Tracked tree size |
|---|---:|---:|
| `19-TRACEABILITY-LEDGER.md` | 1,192 | 5,597 |
| `public-outreach-log/README.md` | 4,309 | 11,526 |

SHA-256 fields must be reconciled against exact file bytes, not inferred from Git blob SHA.

## 3. Verifier behavior

`scripts/verify-repository-state.js` enumerates files using `git ls-files -z --cached --others --exclude-standard`, excludes the current manifest from its own inventory, records byte size and SHA-256, and checks missing, extra, size-mismatched, and hash-mismatched entries.

The verifier supports writing the current manifest with `--write`. The configured package command is `npm run verify:state`; the workflow invokes it without `--write`. Regeneration is a separate deliberate operation.

## 4. Reconciliation rule

The reviewed branch updates the manifest as a complete inventory of the exact resulting tree. Existing correct entries are retained. The seven missing paths are added. The two stale entries are replaced with exact byte sizes and SHA-256 digests. New documentation files and modified index files are included. The manifest itself remains excluded to avoid self-reference.

## 5. Verification boundary

A manifest match establishes that recorded paths, byte sizes, and digests match the inspected repository tree for that commit. It does not establish truth, semantic completeness, correctness, independent review, operational enforcement, safety, or release authority. A passing repository-state check is a bounded integrity result, not certification.

## 6. Disposition

The baseline failure is preserved. Reconciliation is prepared on a separate review branch. The exact resulting manifest must be compared against the resulting Git tree, and the configured workflow observed after the branch commit or pull request. Remaining mismatches, failed workflow steps, and skipped tests remain visible.

**Freeze the evidence. Never freeze the search. CAN ⊬ MAY.**
