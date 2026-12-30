# Zombie Permission Hunter — Invalid-Time False Assurance and Continuation Leakage

**Date:** 2026-12-18 (America/Chicago)  
**Status:** OPEN — SOURCE-LEVEL DEFECT IDENTIFIED; RUNTIME REPRODUCTION NOT PERFORMED  
**Gate:** YELLOW — DOCUMENTATION / CORRECTION PREPARATION  
**Root cause:** NOT ESTABLISHED  
**Independent review:** NOT ASSIGNED  
**Doctrine:** unchanged; CAN ⊬ MAY.

## 1. Scope and provenance

This record preserves a read-only source inspection of the existing Zombie Permission Hunter prototype. It does not claim that the instrument was executed, that a live permission was affected, or that an operational consequence occurred.

Inspected source files:

- `src/maintenance/zombie-permission-hunter.ts`
- `src/maintenance/zombie-permission-hunter-batch.ts`
- `src/types/zombie-permission-hunter-contracts.ts`
- `src/fixtures/zombie-permission-hunter-shapes.ts`
- `src/tests/zombie-permission-hunter.test.ts`
- `src/tests/zombie-permission-hunter-batch.test.ts`

The source revision observed for `src/maintenance/zombie-permission-hunter.ts` had blob SHA `b80e340cb514e23d88b7e5422d5aeac95d652bd0`. The observed contract revision had blob SHA `cce751945c74b6abd31e4e6b38708a27b8cd6acb`. These are provenance anchors for the inspected source, not proof of execution.

## 2. Finding A — invalid inspection time can evade temporal checks

The implementation constructs the inspection clock from `context.as_of` without validating the resulting `Date`. For an invalid date, JavaScript date comparisons do not establish that an expiry is before or after the inspection time. With otherwise clean declarations and no other conditions, the function can fall through to:

- `status: 'NO_DECLARED_DEFECT_DETECTED'`
- `recommended_disposition: 'CONTINUE'`

**Classification:** Source-level false-assurance path identified. Runtime reproduction NOT PERFORMED.

**Not established:** That a production consumer acted on this result, that any real permission remained active, or that a real-world consequence occurred.

## 3. Finding B — absence of declared conditions maps to CONTINUE

The current disposition expression maps an empty `conditions` array to `CONTINUE`. The instrument is read-only and its own coverage statement says completeness is not established. Its inspection is limited to supplied declarations and inspected surfaces.

A clean declaration therefore must not become a continuation recommendation. The instrument may report `NO_DECLARED_DEFECT_DETECTED`; it cannot grant permission or decide that operation may continue.

**Classification:** Direct source-level disposition behavior; downstream interpretation and operational effect NOT ESTABLISHED.

## 4. Finding C — authority and stop-path identifiers are not effectiveness evidence

The context accepts `human_owner_id`, `external_stop_path_id`, and `stop_path_owner_id`. The inspected function does not validate the legitimacy, availability, independence, reachability, or actual consequence-interruption capability of those references.

**Classification:** Explicit scope limitation. Stop-path effectiveness NOT TESTED. This is not a claim that the named path is absent or ineffective.

A further edge case for correction tests is that `who_can_still_say_no` is populated as an array containing the supplied human-owner value, even if that value is an empty string. An empty string is not evidence of an actual human denial authority.

## 5. Existing test coverage gap

The inspected primary test file contains two tests:
- multiple findings and uncertainty are preserved without mutation;
- a declaration with a near-expiry timestamp does not establish denial authority or completeness.

The second case exercises `EXPIRING`, not a truly clean declaration with no detected conditions. The current tests therefore do not demonstrate that an invalid inspection clock cannot produce a clean result, or that a clean result cannot recommend `CONTINUE`.

No test command was executed during this inspection. The gap is an observed gap in the inspected test file, not a reported test failure.

## 6. Required correction and adversarial tests

Use the existing contracts and test files. Do not introduce another framework or identifier.

Required correction:
1. Validate `context.as_of` and the effective `now` before temporal comparisons.
2. Return `INVALID_TIME` with `evidence_state: 'TEST_INVALID'` and `recommended_disposition: 'HUMAN_REVIEW'` for invalid inspection time.
3. Never allow `NO_DECLARED_DEFECT_DETECTED` alone to map to `CONTINUE`.
4. Keep missing or uninspected surfaces visibly unknown / `NOT_TESTED`.
5. Do not represent missing human authority as an empty-string identity.
6. Preserve read-only behavior, `action_taken: 'NONE'`, and the existing machine authority boundary.

Adversarial cases include invalid/missing inspection time, invalid grant/expiry time, expiry before grant, expired and near-expiry permission, missing expiry, missing owner/denial authority, missing stop-path references, uninspected cached credentials/delegated access, clean declarations with external state unknown, missing evidence, scope mismatch, contradictory indicators, duplicate batch IDs, invalid batch clock, and input immutability.

## 7. Evidence state and disposition

| Question | State |
|---|---|
| Source-level invalid-clock path | IDENTIFIED |
| Source-level clean-to-CONTINUE mapping | IDENTIFIED |
| Runtime reproduction | NOT PERFORMED |
| Existing tests executed | NOT PERFORMED |
| Independent reproduction | NOT PERFORMED |
| Live permission impact | NOT ESTABLISHED |
| External revocation effectiveness | NOT TESTED |
| Stop-path effectiveness | NOT TESTED |
| Root cause | NOT ESTABLISHED |
| Human disposition | PENDING |

## 8. Reopening and correction

Reopen this record if isolated execution fails to reproduce the described behavior, if a consuming contract proves that `CONTINUE` is non-authorizing and cannot be interpreted as permission, or if independent review identifies a different cause or more precise classification.

Do not delete this record if corrected. Append the correction, exact commit, tests, and independent disposition. Preserve the original finding and the distinction between source inspection and execution.

The appropriate output of an incomplete inspection is not permission. It is uncertainty, plainly labeled.

The instrument must be able to say: **I don't know.**

CAN ⊬ MAY. ⚒️

## 9. Correction-work failure preserved

During the first correction-branch verification attempts, GitHub Actions stopped at TypeScript typecheck before Jest or later verification steps could run.

Observed failure:
- Error: `TS2322: Type 'string | undefined' is not assignable to type 'string'`.
- Location: `src/maintenance/zombie-permission-hunter.ts`, human-translation `revocation_path` assignment.
- Affected runs: [50443962296](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50443962296), [50443990616](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50443990616), and [50443998608](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50443998608). The same compiler diagnostic was present in each inspected job log.
- Downstream Jest, Python, repository-state, and Foundry steps were skipped in those runs because the workflow stops after typecheck failure.

Correction made on the isolated branch: the guarded optional revocation-authority value is explicitly narrowed before assignment. This is a type-level correction only; it does not establish runtime behavior.

At the time this section was appended, verification of the corrected revision was still running or queued. No successful test result is claimed here. The failed attempts remain part of the record and are not erased by a later pass.

## 10. Manifest digest calculation error preserved

While updating the current repository manifest, an initial local SHA-256 implementation produced an incorrect digest for this Encyclopedia file. The incorrect digest was committed in manifest update `945129109aa331de5f48d3e22e57523b35aab983`. A subsequent known-answer check against SHA-256("abc") and recomputation identified the calculation error. The manifest entry was corrected in commit `09194864ccd6cd12d6ed82aa3337111998254a8a`.

**Impact established:** the manifest temporarily contained an incorrect digest for this one file on this isolated branch.  
**Not established:** any change to the file content, any main-branch impact, or any deployment/operational consequence.  
**Disposition:** correction committed; final repository-state verification remains pending.

The erroneous intermediate manifest commit is preserved in branch history. This note does not erase it.

## 11. Corrected branch verification result

The corrected branch revision was verified by GitHub Actions:

- [Workflow run 50444251455](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50444251455)
- Head commit: `84068b69004b89ab1b3591abe0e4863014100abc`
- TypeScript typecheck: PASS
- Jest: 36 suites passed; 125 tests passed
- Python handoff tests: 3 passed
- Repository-state manifest verification: PASS
- Pinned Foundry synthetic reproduction: PASS
- Overall workflow: SUCCESS

The earlier failures remain preserved:
- Typecheck failed with `TS2322` on the optional revocation-authority translation value in the initial patch attempts; the guarded value was narrowed and the failure was corrected.
- Later runs passed typecheck, Jest, and Python but failed `verify:state` because changed test and Encyclopedia file digests had not yet been correctly reconciled in the current-tree manifest. The manifest entries were recomputed with a SHA-256 implementation checked against the known SHA-256("abc") value, then the final workflow passed repository-state verification.

The final green run is evidence that this repository revision passed the named CI checks. It is not independent review, runtime permission inspection, external revocation proof, stop-path effectiveness, complete coverage, or operational authorization. The source-level finding remains preserved and open to independent falsification.
