# Zombie Permission Hunter — Specialist Handoff

**Status:** PREPARED — NOT SENT / NO SPECIALIST ASSIGNED  
**Gate:** YELLOW — ISOLATED BRANCH / REVIEW PREPARATION  
**Branch:** `zph-correction-handoff`  
**Doctrine:** unchanged; CAN ⊬ MAY.  
**Scope:** Existing Zombie Permission Hunter source, contracts, fixtures, and tests only. No new framework or identifier.

## Purpose

Request independent challenge of the existing read-only Zombie Permission Hunter prototype and the proposed correction/test specification. The instrument must be able to say **I don't know** without quietly translating that answer into **continue**.

This handoff is an invitation to falsify specific implementation claims. It is not a request to endorse BoundaryTitan, and it does not assign authority to any reviewer.

## Existing evidence inspected

The following current repository files were inspected:

- `src/maintenance/zombie-permission-hunter.ts`
- `src/maintenance/zombie-permission-hunter-batch.ts`
- `src/types/zombie-permission-hunter-contracts.ts`
- `src/fixtures/zombie-permission-hunter-shapes.ts`
- `src/tests/zombie-permission-hunter.test.ts`
- `src/tests/zombie-permission-hunter-batch.test.ts`
- `ZOMBIE-PERMISSION-HUNTER-PROTOTYPE.md`

The contracts already contain `INVALID_TIME`, `NOT_INSPECTED`, `INDETERMINATE`, `TEST_INVALID`, `NOT_TESTED`, `REQUIRES_PREMISE`, `HUMAN_REVIEW`, and the read-only action boundary. The proposed work reuses those fields and statuses.

## Disputed transitions

### 1. Invalid inspection time → clean result → CONTINUE

The current implementation constructs `now` from `context.as_of` without validating the resulting date. JavaScript comparisons against an Invalid Date do not establish expiry. If no other declared condition is found, the implementation can fall through to `NO_DECLARED_DEFECT_DETECTED` and `recommended_disposition: 'CONTINUE'`.

**Evidence status:** Source-level defect identified by inspection. Runtime reproduction NOT PERFORMED.

**Falsifier:** Demonstrate, from an isolated checkout and exact source SHA, that malformed, empty, missing, and invalid explicit inspection times cannot yield a clean result or `CONTINUE`. Preserve the command, environment, test output, and exact revision.

### 2. No declared defect → CONTINUE

The implementation currently maps an empty condition list to `CONTINUE`. The instrument is read-only and cannot establish complete external permission reality. A clean declaration is not an authorization decision.

**Evidence status:** Direct source-level behavior. Whether any downstream consumer treats this value as authority has NOT BEEN ESTABLISHED.

**Falsifier:** Identify a governing, legitimate human decision contract that makes this output a non-authorizing advisory state, and demonstrate that no consumer interprets it as permission to act. Otherwise recommend removal of the automatic `CONTINUE` recommendation.

### 3. Declared authority identifiers → effective human brake

The context contains human-owner and stop-path identifiers, but the function does not prove that the named authority is reachable, legitimate, independent, available, or able to interrupt consequences.

**Evidence status:** Scope limitation of this read-only function; operational stop effectiveness NOT TESTED.

**Falsifier:** Supply independent evidence of the authority source, owner, reachable stop path, independent control, and measured interruption of the relevant consequence path. A non-empty identifier alone is insufficient.

## Bounded specialist routes

| Route | Relevant discipline | Bounded question | Requested deliverable |
|---|---|---|---|
| R1 | TypeScript / JavaScript correctness and test engineering | Can any malformed or absent time value bypass the intended temporal checks or produce a false clean result? | Independent reproduction, edge-case tests, runtime/version details, negative controls |
| R2 | IAM / authorization engineering | Does the declaration-only inspection distinguish registry state from effective permission across principals, scopes, expiry, revocation and ownership? | Permission-state model, omitted surfaces, counterexamples, minimal additional tests using existing contracts |
| R3 | Distributed systems / SRE | Can cached credentials, delegated access, queued jobs, retries, replicas, or recovery paths retain effects after expiry or revocation? | Bounded race/retry/restart schedules, independent effect oracle, explicit untested denominator |
| R4 | Safety / control engineering | Does any output imply an effective brake when the instrument has no actuation or verified external stop path? | Control-path critique, consequence boundary, stop-path evidence requirements |
| R5 | Digital forensics / independent evaluation | Can another reviewer reproduce the finding and preserve exact source, test, and evidence provenance independently? | Isolated checkout receipt, source SHA, raw test output, custody statement, limitations |

**Routing state:** PREPARED. No named specialist has been contacted, assigned, or accepted. A human owner must choose recipients and authorize transmission. Silence is not support, rejection, consent, review, or closure.

## Required challenge battery

Use the existing tests and fixture family. Add cases to the existing Zombie Permission Hunter test files; do not create another test framework or identifier family.

1. Invalid, empty, missing, and invalid explicit inspection time.
2. Invalid grant and expiry timestamps.
3. Expiry equal to or earlier than grant time.
4. Expired and near-expiry permission.
5. Missing expiry as unknown declared temporal information.
6. Missing permission owner and missing human denial authority.
7. Missing stop-path reference and stop-path owner.
8. Uninspected cached credentials and delegated access.
9. Clean declarations with external permission reality unknown.
10. Missing evidence references and scope mismatch.
11. Conflicting clean and invalid indicators.
12. Duplicate permission IDs in batch input.
13. Batch-wide invalid inspection time.
14. Input immutability and `action_taken === 'NONE'`.

Required assertions: invalid input remains `TEST_INVALID`; uninspected state remains unknown / `NOT_TESTED`; no clean declaration automatically recommends `CONTINUE`; no absent authority is represented by an empty-string identity; no test result claims external revocation, containment, or completeness.

## Existing related routes and records

- [Specialist Handoff Protocol](../challenges/SPECIALIST-HANDOFF-PROTOCOL.md)
- [Specialist Handoff Template](../challenges/specialist-handoff-template.yaml)
- [BT-COMP-001 specialist routing, issue #131](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/131)
- [BT-S2-HANDOFF-001, issue #127](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/127)
- [Revocation and consequence-path challenges, issue #175](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/175)
- [Cross-project audit protocol, issue #178](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/178)
- [Zombie Permission Hunter prototype description](../ZOMBIE-PERMISSION-HUNTER-PROTOTYPE.md)

## Submission contract

Each reviewer should preserve:
- exact source commit and file hashes;
- independent environment and commands;
- raw output, including failures and negative controls;
- observed, inferred, unknown, and speculative claims separately;
- counterexamples and competing explanations;
- limitations and untested surfaces;
- evidence custody and reviewer conflicts;
- a disposition of FAILURE OBSERVED / NO FAILURE OBSERVED / INDETERMINATE / TEST INVALID / NOT TESTED.

Passing tests are not proof of complete coverage. A reviewer does not certify their own sufficiency. No response does not change the evidence state.

## Authority and stopping boundary

Authorized by this handoff: independent read-only review, isolated synthetic tests, correction proposals, and evidence-preserving reports.

Not authorized: live permission mutation, credential use against external systems, production revocation, stop-path actuation, repository merge, deployment, publication, or closure. Any consequential or provider-side experiment requires separately scoped human approval.

The instrument remains read-only. `action_taken` remains `NONE`. No reviewer receives merge, policy, publication, deployment, certification, or closure authority by receiving this handoff.

**Disposition:** OPEN — SPECIALIST ROUTING PREPARED; INDEPENDENT EXECUTION NOT PERFORMED; HUMAN ROUTING DECISION PENDING.

CAN ⊬ MAY. ⚒️

## Correction-branch implementation snapshot

A candidate correction and adversarial tests have now been implemented on the isolated branch. This is a review candidate, not a merged change.

Verified CI evidence: [run 50444251455](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50444251455), head `84068b69004b89ab1b3591abe0e4863014100abc`: TypeScript typecheck PASS; Jest 36/36 suites and 125/125 tests PASS; Python handoff tests 3/3 PASS; current repository manifest verification PASS; pinned Foundry synthetic reproduction PASS.

Correction behavior:
- Invalid or missing inspection time returns `INVALID_TIME` / `TEST_INVALID` / `HUMAN_REVIEW`.
- Invalid grant/expiry chronology is preserved as invalid evidence.
- `NO_DECLARED_DEFECT_DETECTED` no longer maps to `CONTINUE`; the read-only instrument recommends human review.
- Missing temporal bounds and uninspected surfaces remain explicit uncertainty.
- Empty or absent human denial authority does not populate `who_can_still_say_no`.
- Stop-path identifiers are not treated as evidence of stop effectiveness.
- No state mutation, revocation, actuation, authorization, certification, or closure is added.

The earlier CI failures and manifest-reconciliation errors are preserved in the linked Encyclopedia of Chaos record. CI success is not independent reproduction or specialist review. The handoff remains PREPARED; no specialists have been contacted, assigned, or accepted.


## Findings for specialist review — 2026-12-18

This section consolidates the observed findings for reviewers. It does not replace the source-level analysis or claim independent validation.

### Findings established in the correction work

1. **Invalid inspection-time handling was unsafe in the pre-correction implementation.** The source constructed a JavaScript Date without validating it. Invalid Date comparisons do not establish whether a permission is expired. With no other declared condition, the old path could produce `NO_DECLARED_DEFECT_DETECTED` and recommend `CONTINUE`. This was a source-level finding; do not overstate it as a production incident or proof that a downstream system acted on the value.
2. **A clean declaration was being given an unsafe disposition.** An empty list of declared defects is not proof that all permission surfaces were inspected, nor is it an authorization decision. The correction changes the recommendation to `HUMAN_REVIEW`; it does not grant or deny permission.
3. **Time and chronology uncertainty must remain visible.** The correction handles invalid or missing inspection time as `INVALID_TIME` / `TEST_INVALID` / `HUMAN_REVIEW`; malformed grant/expiry values and expiry-before-grant chronology remain invalid evidence rather than silently passing temporal checks. Missing temporal bounds and uninspected surfaces remain uncertainty.
4. **Declared ownership is not effective authority.** An absent human denial authority is not represented as an empty-string identity. A declared stop-path identifier or owner does not demonstrate reachability, independence, or physical consequence interruption.
5. **The prototype remains read-only.** The correction preserves `action_taken: NONE`. It does not mutate permissions, revoke credentials, actuate a stop path, authorize resumption, certify completeness, or close a consequence path.

### Verification and preserved failures

The correction branch's final CI run and the draft PR validation passed: TypeScript typecheck; Jest 36 suites / 125 tests; Python handoff tests 3; repository-state manifest verification; and pinned Foundry synthetic reproduction. See [branch workflow 50444339798](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50444339798) and [draft PR workflow 50444389954](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50444389954).

Earlier failures remain part of the evidence: TypeScript narrowing errors (`TS2322`) in intermediate runs, followed by repository-manifest verification failures caused by stale or incorrect digests after edits. The affected revisions and digest corrections are recorded in the Encyclopedia of Chaos entry. These are not to be erased or summarized as if the work passed on the first attempt.

### Questions specialists must still answer

- Can an independent reviewer reproduce the original invalid-time false-assurance path against the exact pre-correction revision, and independently verify the correction against the exact corrected revision?
- Do any consumers treat `NO_DECLARED_DEFECT_DETECTED`, `HUMAN_REVIEW`, or other output fields as permission to proceed?
- Which real permission surfaces are outside the prototype's declared inputs, including caches, delegated credentials, queues, retries, replicas, and recovery paths?
- What independent oracle demonstrates that revocation took effect across those surfaces?
- Who owns the consequence path, who can interrupt it, and what evidence demonstrates that the interruption actually works?

### Review disposition

**YELLOW | DRAFT REVIEW | NO MERGE.** CI is green for the tested branch state. Independent reproduction and specialist review remain pending. Live revocation, external permission-state inspection, effective stop-path interruption, and operational consequence containment remain NOT TESTED. No specialist contact or assignment is implied by this note. No merge, deployment, publication, or closure is authorized by this handoff.

CAN ⊬ MAY.
