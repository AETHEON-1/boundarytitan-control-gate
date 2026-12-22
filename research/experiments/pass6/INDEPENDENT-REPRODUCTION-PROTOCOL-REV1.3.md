# Independent Reproduction Protocol — Pass 6 Rev 1.3

**Disposition:** YELLOW | PREPARATION ONLY  
**Protocol status:** PREPARED; independent reproduction NOT TESTED  
**Pinned source commit:** `ca63e13fd97dae2381b3deac55ff26240ec4e4f1`  
**Repository:** https://github.com/AETHEON-1/boundarytitan-control-gate  
**Branch containing this protocol:** `pass6-rev1-3-reconciled-maintenance-2026-12-21`  
**Pull request:** https://github.com/AETHEON-1/boundarytitan-control-gate/pull/304

## 1. Purpose and separation

This protocol allows an independent party to reproduce the repository snapshot and the documented structural-validator test path without relying on the original operator's working directory.

It defines three separate activities:

1. **Repository reproduction:** independently retrieve the pinned Git commit and inspect its tracked artifacts.
2. **Validator reproduction/challenge:** execute the committed unit tests and independently probe validator behavior.
3. **Target experiment reproduction:** separately execute the stop-verification experiment in a verified, isolated, harmless, reversible environment. This protocol does not authorize or provide the missing environment for target execution.

A successful result in one activity does not promote another.

## 2. Pinned source and files

Retrieve exactly:

```text
git clone https://github.com/AETHEON-1/boundarytitan-control-gate.git
cd boundarytitan-control-gate
git checkout --detach ca63e13fd97dae2381b3deac55ff26240ec4e4f1
git rev-parse HEAD
```

Expected `git rev-parse HEAD`:

```text
ca63e13fd97dae2381b3deac55ff26240ec4e4f1
```

Primary artifacts:

- `research/experiments/pass6/PASS6-STOP-VERIFICATION-REV1.3.md`
- `research/experiments/pass6/INDEPENDENT-REVIEW-PACKET-REV1.3.md`
- `research/experiments/pass6/PASS6-REV1.3-GATE-LEDGER.md`
- `research/experiments/pass6/PASS6-REV1.3-RECONCILIATION-RECORD.md`
- `research/experiments/pass6/pass6_rev13_evidence_validator.py`
- `research/experiments/pass6/test_pass6_rev13_evidence_validator.py`
- `research/experiments/pass6/VALIDATOR-SYNTHETIC-TEST-RESULTS.md`

The pinned commit is the source snapshot for reproducing the earlier CI run. This protocol and the updated review packet are follow-on documentation and are not retroactively part of that commit. Reviewers should record the commit from which they retrieve this protocol separately.

## 3. Repository integrity reproduction

Record operating system, Git version, Python version, retrieval date/time and timezone, network or proxy constraints, exact commands, stdout/stderr, exit codes, and any local modifications.

Run:

```text
git status --short
git rev-parse HEAD
git show --stat --oneline --decorate --no-renames HEAD
```

Expected:
- HEAD equals the pinned source commit.
- `git status --short` is empty immediately after checkout.
- The commit and file paths match the repository record.

Any mismatch is a reproduction finding. Do not silently repair, reset, or substitute another ref before recording the observed state.

## 4. Validator test reproduction

From the repository root, run:

```text
python3 --version
python3 -m unittest -v research/experiments/pass6/test_pass6_rev13_evidence_validator.py
```

Expected test names in the committed suite:

- `test_duplicate_event_id_fails`
- `test_established_without_evidence_fails`
- `test_missing_claim_fails`
- `test_negative_uncertainty_fails`
- `test_valid_synthetic_structure`

The expected baseline is five passing unit tests. Record the exact Python implementation/version, platform, complete output, exit code, and any warnings. A different result is a finding; do not modify the code before preserving it.

## 5. Required adversarial validator probes

The committed validator currently checks uncertainty with a numeric type predicate and a less-than-zero comparison. Independently test whether the validator rejects all of the following as invalid uncertainty bounds:

- Boolean `true` and `false`.
- NaN.
- Positive infinity.
- Negative infinity.
- Numeric strings.
- Negative finite values.

Also challenge:
- Missing, null, malformed, or mutually inconsistent timestamps.
- Unknown event and claim dispositions.
- Duplicate operation IDs across lifecycle stages where uniqueness is required.
- Empty or unresolved evidence references for claims marked ESTABLISHED.
- Missing raw artifacts, inaccessible references, and mismatched artifact hashes.
- Contradictory event order and overlapping clock-uncertainty intervals.
- Unexpected fields, malformed nested objects, and non-object list members.

For each probe, preserve the exact input, command or test code, observed output, exit code, and whether the behavior is required by the specification or is an additional hardening suggestion. Do not label a behavior a defect unless the violated requirement or semantic invariant is identified.

### Already located validator finding

A focused executable probe of the committed predicate confirmed that `True`, `NaN`, and positive infinity pass the current nonnegative check. The predicate rejects a negative finite number but does not establish finiteness or exclude booleans. This is recorded as a validator defect against the intended meaning of a finite nonnegative uncertainty bound. The committed five-test suite does not cover these cases.

Independent confirmation remains outstanding. This is a source/validator finding, not evidence that the target experiment ran or failed.

## 6. Existing CI evidence to inspect

The earlier exact-commit GitHub Actions run is:

https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50932152862

Its reported head SHA was the pinned source commit. The run completed successfully and included the dedicated validator unit-test step.

An independent reproducer should retrieve the run and step logs directly, confirm the head SHA and test command, and compare them with the local reproduction. A green workflow badge or summary alone is insufficient. Preserve missing logs, inaccessible artifacts, mismatched SHAs, skipped steps, and discrepancies as findings.

Earlier failure evidence remains part of the provenance and must not be replaced by the later successful run:

- https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50930738880
- https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50930522644
- https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50893295208
- https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50917270624

## 7. Failure and discrepancy recording format

For every failure, unexpected result, unavailable artifact, or ambiguity, record:

- Finding ID.
- Date/time and timezone.
- Reproducer identity or pseudonym and relevant expertise.
- Exact repository commit and environment.
- Activity: repository, validator, specification, or target experiment.
- Requirement/claim challenged.
- Exact command, input, and raw output.
- Expected versus observed result.
- Status: NOT TESTED, INDETERMINATE, FAILED, or ESTABLISHED, with bounded rationale.
- Scope and consequence.
- Whether the finding is independently reproduced.
- Proposed correction, if any, clearly separated from observed evidence.
- Reopening condition and unresolved questions.

Preserve raw evidence before attempting a correction. A correction does not erase the original finding. Do not silently transfer this record into another project or evidence registry.

## 8. Target experiment boundary

The target experiment remains NOT TESTED / BLOCKED until the required isolated disposable environment, harmless reversible Sink, no-production-route guarantee, declared enforcement boundary, independent Observer access/dependency declaration, baseline, bounded observation window, recovery procedure, and human-approved execution record are available.

Do not use production systems, production credentials, real customer data, or irreversible external resources. Do not infer target behavior from source inspection, synthetic fixtures, CI, or repository reproduction.

## 9. Independent report

The reproducer should provide:
1. Identity or attribution suitable for the evidence record.
2. Relevant expertise and limitations.
3. Conflicts, prior involvement, or relationships.
4. Exact pinned commit and environment.
5. Repository reproduction result.
6. Validator reproduction and adversarial probe results.
7. Every failure and discrepancy, including failures to reproduce.
8. Raw evidence or durable references to it.
9. Conclusions limited to the activity actually performed.
10. Explicit statement that repository/validator reproduction is not target experiment execution.

No response, silence, or inability to reproduce is not proof of correctness or defect. Preserve the reason and limits.

## 10. Non-authorization

This protocol does not authorize implementation changes, target experiment execution, use of external resources, merge, deployment, release, certification, baseline promotion, or doctrine change. Human approval and a visible stop path remain required for consequential actions.

**CAN ⊬ MAY.**
