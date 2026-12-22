# World Model Builder — Manifest Drift Investigation Record v0.1

**Recorded:** 2026-12-22  
**Disposition:** FAILURE PRESERVED; EXACT MANIFEST VALUES IDENTIFIED; CORRECTION PENDING  
**Scope:** CI repository-state verification on branch `world-model-builder-foundation-2026-12-21`, commit `d7d4d0965783081fb2fad5b1a8673abfe7904899`  
**PR:** #305, OPEN / DRAFT / NOT MERGED  
**Authority:** Investigation and documentary correction only; no merge, deployment, reviewer contact, or evaluation authority.

## 1. Triggering CI evidence

Two independent workflow runs for the same commit failed at the `Verify repository state` step:

| Trigger | Run ID | Job ID | Result |
|---|---:|---:|---|
| push | 50995304686 | 157435250352 | FAILED |
| pull_request | 50995315647 | 157435288553 | FAILED |

Both runs reported the same three messages:
- `current manifest drift: research/world-model-builder/WORLD-MODEL-BUILDER-BLIND-EVALUATION-PROTOCOL-v0.5.md`
- `current manifest drift: research/world-model-builder/WORLD-MODEL-BUILDER-INDEPENDENT-LEAKAGE-REVIEW-HANDOFF-v0.2.md`
- `current manifest drift: research/world-model-builder/WORLD-MODEL-BUILDER-SYNTHETIC-CORPUS-FREEZE-RECORD-v0.3.md`

The push and pull-request runs are separate executions of the same verifier against the same commit. They are not six independent defects.

## 2. Verifier behavior inspected

The tracked repository script `scripts/verify-repository-state.js`:
1. Enumerates repository files using `git ls-files`.
2. Computes each file's byte length from `fs.statSync(filePath).size`.
3. Computes SHA-256 over the exact file bytes using Node's `crypto.createHash('sha256')`.
4. Compares both values against the corresponding entry in `CURRENT-REPOSITORY-MANIFEST.json`.
5. Emits `current manifest drift: <path>` when either byte length or SHA-256 differs.

The verifier does not normalize Markdown, line endings, or Unicode before hashing.

## 3. Exact comparison from repository read-back

The following values were read from the branch at the investigation point. The “recorded” values are the existing manifest entries. The “read-back” values were independently recalculated from the exact UTF-8 text returned by the repository file API using a SHA-256 implementation that passed the standard SHA-256 known-answer test for input `abc`.

| Path | Manifest bytes | Read-back bytes | Manifest SHA-256 | Read-back SHA-256 | Result |
|---|---:|---:|---|---|---|
| `WORLD-MODEL-BUILDER-BLIND-EVALUATION-PROTOCOL-v0.5.md` | 19604 | 19604 | `7172f218717c11933b09051e3e8aced0777ab430d03ba341f943d0523efbbae0` | `47d39cecb9aa0037922ac9b8d48b35a0b5e5f6e883cf105907732a10749fbdcf` | SHA mismatch |
| `WORLD-MODEL-BUILDER-INDEPENDENT-LEAKAGE-REVIEW-HANDOFF-v0.2.md` | 7140 | 7140 | `42b9d606e36cb36568c1188ffc4c8a69283eabefbca1f5d6b302215d984c98d8` | `052a4592b9c2e1ec1a73717a02720eb9ad78fdfae569803bd4347f4a52990edc` | SHA mismatch |
| `WORLD-MODEL-BUILDER-SYNTHETIC-CORPUS-FREEZE-RECORD-v0.3.md` | 4073 | 4073 | `577d9d3e712b709cfb8258a0a18741bb19c4450b74cca84f5ff776e737f2bb96` | `5495f1409893c1bd0817b5176f9d2150fd43a019cb44d288b03b0a37afec7f88` | SHA mismatch |

**Observed:** all three byte counts match exactly; all three SHA-256 fields do not. This localizes the observed drift to the manifest digest values, rather than a byte-count discrepancy.

Control comparisons:
- Handoff v0.3: recorded and read-back values match (6207 bytes; SHA-256 `9cd36700a9e2d3d5755d60cb92b11754887cb9ce3a7a1600d13f131515dbccf9`).
- Freeze record v0.4: recorded and read-back values match (4313 bytes; SHA-256 `1596d60ad5d295d929b9a642a6f8cc70aa8b88a0cdc2b31c662634fa047aed89`).

These controls show the current read-back calculation agrees with two adjacent manifest entries. They do not prove the origin of the three incorrect values.

## 4. Cause assessment and uncertainty

**Demonstrated:** the three manifest SHA-256 fields differ from SHA-256 recalculated over the exact repository-read-back contents. The recorded byte counts match.

**Most likely fault domain:** the digest-generation or digest-transcription step used when the three manifest values were first recorded.

**Not established:** the precise historical mechanism that produced each incorrect digest. The available evidence does not prove whether the values came from an incorrect intermediate hash routine, a stale content snapshot, or a transcription error. Do not claim a narrower cause without additional provenance.

There is no evidence in these three findings that the Markdown source files themselves changed after the manifest entries were recorded. The investigation therefore does not classify this as source-file corruption.

## 5. Preserved failure and correction boundary

This record preserves the original manifest values and the exact observed mismatches before correction. The historical CI failures remain evidence and are not erased by a later successful run.

A prospective manifest correction may replace only the three incorrect digest fields with values recalculated from exact repository-read-back bytes, and register this investigation record itself. All unrelated manifest entries must remain unchanged. After correction, read back the manifest and all affected files, then run the repository-state verifier through CI.

No source fixture, protocol, schema, handoff, or freeze-record content is changed by this investigation. No reviewer contact, packet generation, randomization, evaluation, merge, or deployment is authorized.

## 6. Verification status

- Verifier source inspected: YES.
- Three exact manifest entries compared: YES.
- Byte-count mismatch: NONE OBSERVED.
- SHA-256 mismatches: THREE DEMONSTRATED.
- Precise historical digest-generation cause: INDETERMINATE.
- Manifest correction: PENDING at the time this record was authored.
- CI rerun: NOT YET PERFORMED.

**Preserve failures as they are located. Freeze the evidence. Never freeze the search. CAN ⊬ MAY.**
