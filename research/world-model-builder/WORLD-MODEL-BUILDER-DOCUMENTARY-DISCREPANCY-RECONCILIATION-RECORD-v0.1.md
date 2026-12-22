# World Model Builder — Documentary Discrepancy Reconciliation Record v0.1

**Date:** 2026-12-22  
**Disposition:** CORRECTED DOCUMENTARY REFERENCES; HISTORICAL ARTIFACTS PRESERVED  
**Authority:** Repository documentation and manifest maintenance only  
**Research disposition:** YELLOW | PREPARATION ONLY  
**Evaluation:** NOT AUTHORIZED / NOT EXECUTED

## 1. Scope

This record documents two documentary discrepancies found during read-back of the World Model Builder protocol and corpus freeze records. It records the evidence and versioned corrections without rewriting Protocol v0.5 or Freeze Record v0.4.

## 2. Finding A — protocol internal title

- Preserved file: `WORLD-MODEL-BUILDER-BLIND-EVALUATION-PROTOCOL-v0.5.md`.
- Exact first-line title identified the document as Protocol v0.4.
- The filename, version history, and final version note identify the artifact as v0.5.
- Disposition: the internal heading was inconsistent with the file's version identity.
- Correction: Protocol v0.6 corrects the internal title to v0.6 and adds a version note identifying this as a title correction. Protocol v0.5 remains unchanged.
- No substantive evaluation method, fixture, threshold, or execution authority was changed by this correction.

## 3. Finding B — stale embedded digest reintroduced in Freeze Record v0.4

The evidence chain is:

1. Protocol v0.5 exact repository read-back and the current repository manifest identify 19,604 UTF-8 bytes and SHA-256 `47d39cecb9aa0037922ac9b8d48b35a0b5e5f6e883cf105907732a10749fbdcf`.
2. Freeze Record v0.3 records that same digest and byte count for Protocol v0.5. This is the earlier correct reference.
3. Freeze Record v0.4 instead embeds `7172f218717c11933b09051e3e8aced0777ab430d03ba341f943d0523efbbae0` for Protocol v0.5 while retaining the 19,604-byte count.
4. The v0.4 embedded value therefore disagrees with the exact-read-back value, the manifest, and the earlier v0.3 record.
5. The precise mechanism by which the stale value re-entered Freeze Record v0.4 is INDETERMINATE. No claim is made about intent or the authoring mechanism.

The freeze record's own manifest entry remains internally consistent: v0.4 is 4,313 UTF-8 bytes with SHA-256 `1596d60ad5d295d929b9a642a6f8cc70aa8b88a0cdc2b31c662634fa047aed89`. That self-digest does not validate the correctness of the embedded Protocol v0.5 reference.

## 4. Versioned correction evidence

- Protocol v0.6 corrects the internal title and carries a version note. Its exact UTF-8 byte count and SHA-256 are recorded in Freeze Record v0.5 and the repository manifest.
- Freeze Record v0.5 binds Protocol v0.6 using that exact byte count and SHA-256, while retaining the source fixtures, common packet schema, and handoff references unchanged.
- Freeze Record v0.5 explicitly records that digest and byte-count matches establish byte identity only. They do not establish semantic correctness, independent validity, methodological suitability, or real-world effectiveness.
- Protocol v0.5 and Freeze Record v0.4 remain unchanged as historical artifacts.

## 5. Verification record

The correction commit is the authoritative source for exact committed bytes. After commit, each new artifact and the manifest must be read back from the repository. The read-back byte counts and SHA-256 values must match their manifest entries; the Protocol v0.6 digest and byte count must also match the values embedded in Freeze Record v0.5.

Repository-state CI must pass on the correction commit before repository-state verification is marked ESTABLISHED for that commit. CI success verifies the repository-state checks it runs; it does not establish semantic correctness or validate the evaluation design.

## 6. Remaining uncertainty and limits

- Why Freeze Record v0.4 reintroduced the stale digest: INDETERMINATE.
- Whether the proposed evaluation distinguishes genuine discovery from recognition of embedded clues: OPEN.
- Whether metadata masking and rationale blinding are effective on actual packet transformations: NOT TESTED.
- Independent leakage review: NOT PERFORMED.
- Reviewer selection/contact, packet generation/distribution, randomization, and evaluation: NOT PERFORMED.

No reviewer contact, packet generation/distribution, randomization, evaluation, external publication, merge, or deployment is authorized by this record.

**Freeze the evidence. Never freeze the search.**  
**CAN ⊬ MAY.**
