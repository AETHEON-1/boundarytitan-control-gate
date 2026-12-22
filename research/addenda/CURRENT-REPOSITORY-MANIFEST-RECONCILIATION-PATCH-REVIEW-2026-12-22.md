# Current Repository Manifest Reconciliation Patch — Review Artifact

**Artifact ID:** BT-REPO-MANIFEST-RECONCILIATION-2026-12-22  
**Status:** PROPOSED PATCH | REVIEW ONLY | NOT APPLIED  
**Prepared:** 2026-12-22  
**Baseline commit:** `305570141d496b98a85c6e0efb268660865cc6de`  
**Baseline manifest blob:** `9739e4c93c573e35ad122519beda684cebe4a29e`  
**Baseline manifest path:** `CURRENT-REPOSITORY-MANIFEST.json`

## 1. Purpose and boundary

This artifact preserves the proposed reconciliation patch for independent review. It is a separate review artifact. It does not modify, replace, or regenerate `CURRENT-REPOSITORY-MANIFEST.json`.

The user selected scope option **B**:

> Tracked files plus non-ignored untracked files, excluding the self-referential manifest.

This matches the current generator and verifier enumeration:

```bash
git ls-files -z --cached --others --exclude-standard
```

Ignored untracked files remain excluded. The manifest itself remains excluded.

**Placement authorization is not application authorization.** No manifest change, verifier change, merge, deployment, or publication is authorized by this artifact.

## 2. Proposed reconciliation

- Existing manifest entries: **396**
- Proposed manifest entries: **402**
- Add six omitted repository paths with the audited byte sizes and SHA-256 values below.
- Correct the recorded size and digest for `19-TRACEABILITY-LEDGER.md`.
- Preserve the existing `localeCompare` path ordering.
- Record the selected scope policy explicitly.

### 2.1 Ledger correction

| Field | Baseline | Proposed |
|---|---:|---:|
| Path | `19-TRACEABILITY-LEDGER.md` | unchanged |
| Size | 1,192 bytes | 5,597 bytes |
| SHA-256 | `0a2fdb519064a9c87f7652a696392185325c066ed23cd882fd67dc8cd3aa26b5` | `e8c7694c9cb169a75ce86a80ccfdb0ef1d67fe897025d1445723fca83103d938` |

### 2.2 Six additions

| Path | Bytes | SHA-256 |
|---|---:|---|
| `FRICTION-GOVERNING-PRINCIPLE-v0.1.md` | 4,495 | `3e097456b3b8df3ebd41a4bb96615ea790ef4af096289373c3204ed14c713f01` |
| `research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md` | 9,766 | `a1f805d6818894d338f328c15677fc89fbd9e21b8cb76d3f684663f07729ecb7` |
| `research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md` | 13,877 | `9214db560b61cc72b82a65b021d9f28e3a1e0266b8d21ececc226d477e15036f` |
| `research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md` | 25,864 | `3b7487219d0146cd49f282cfca9977a5ae9b1719872e38871cc9f2563c5fc5ac` |
| `research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md` | 28,161 | `6a9706c402d994b6cf98d5537defbd086954a1b8fb3694494a7b74879b9be618` |
| `research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md` | 28,418 | `1f486b8e05356330e5ff00bd8dcced587595271ee9f7ff9878446d54933f701e` |

## 3. Machine-applicable RFC 6902 JSON Patch

Apply this patch only to the exact baseline identified above, after independent review and separate explicit authorization to modify the manifest. The `test` operations intentionally fail if the ledger entry does not match the expected baseline.

The array indices are sequential RFC 6902 indices. Each `add` is applied after all preceding operations, with insertions ordered to preserve the manifest's existing `localeCompare` ordering.

```json
[
  {
    "op": "replace",
    "path": "/scope",
    "value": "tracked files plus non-ignored untracked files, excluding this self-referential manifest"
  },
  {
    "op": "test",
    "path": "/files/26/size_bytes",
    "value": 1192
  },
  {
    "op": "test",
    "path": "/files/26/sha256",
    "value": "0a2fdb519064a9c87f7652a696392185325c066ed23cd882fd67dc8cd3aa26b5"
  },
  {
    "op": "replace",
    "path": "/files/26/size_bytes",
    "value": 5597
  },
  {
    "op": "replace",
    "path": "/files/26/sha256",
    "value": "e8c7694c9cb169a75ce86a80ccfdb0ef1d67fe897025d1445723fca83103d938"
  },
  {
    "op": "add",
    "path": "/files/138",
    "value": {
      "path": "FRICTION-GOVERNING-PRINCIPLE-v0.1.md",
      "size_bytes": 4495,
      "sha256": "3e097456b3b8df3ebd41a4bb96615ea790ef4af096289373c3204ed14c713f01"
    }
  },
  {
    "op": "add",
    "path": "/files/191",
    "value": {
      "path": "research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md",
      "size_bytes": 9766,
      "sha256": "a1f805d6818894d338f328c15677fc89fbd9e21b8cb76d3f684663f07729ecb7"
    }
  },
  {
    "op": "add",
    "path": "/files/193",
    "value": {
      "path": "research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md",
      "size_bytes": 13877,
      "sha256": "9214db560b61cc72b82a65b021d9f28e3a1e0266b8d21ececc226d477e15036f"
    }
  },
  {
    "op": "add",
    "path": "/files/220",
    "value": {
      "path": "research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md",
      "size_bytes": 25864,
      "sha256": "3b7487219d0146cd49f282cfca9977a5ae9b1719872e38871cc9f2563c5fc5ac"
    }
  },
  {
    "op": "add",
    "path": "/files/236",
    "value": {
      "path": "research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md",
      "size_bytes": 28161,
      "sha256": "6a9706c402d994b6cf98d5537defbd086954a1b8fb3694494a7b74879b9be618"
    }
  },
  {
    "op": "add",
    "path": "/files/246",
    "value": {
      "path": "research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md",
      "size_bytes": 28418,
      "sha256": "1f486b8e05356330e5ff00bd8dcced587595271ee9f7ff9878446d54933f701e"
    }
  }
]
```

## 4. Audit limits and separate findings

- The 396 baseline entries were recomputed; 395 matched their recorded size and digest. The ledger entry was the sole mismatch.
- The six omitted files' sizes and digests were revalidated in the preceding audit.
- SHA-256 used a pure-JavaScript implementation validated against known file digests. An independent separate-library cross-check remains **NOT TESTED** because external retrieval paths failed.
- Verifier duplicate-manifest-path acceptance remains a separate finding.
- Verifier symlink-following behavior remains a separate finding. The pinned tree contained no tracked symlinks; that does not negate the verifier weakness.
- These verifier findings are deliberately not included in this manifest-only patch.

## 5. Required review before any application

1. Independently confirm the scope policy and whether it should be represented in this manifest field.
2. Independently verify the six added file contents against the recorded sizes and digests.
3. Independently verify the ledger file content and digest.
4. Apply the JSON Patch to a disposable copy of the pinned baseline and confirm 402 entries, unique paths, and expected ordering.
5. Test the resulting candidate with the verifier without invoking its write mode.
6. Keep duplicate-path and symlink remediation in separate review artifacts.

## 6. Authority and status

**YELLOW | AUDIT ONLY | PREPARATION ONLY**

This document is a proposed patch artifact, not proof of successful application or verifier acceptance. It does not certify the repository, authorize correction, or close any recorded failure.

**CAN ⊬ MAY.**  
**Freeze the evidence. Never freeze the search.**
