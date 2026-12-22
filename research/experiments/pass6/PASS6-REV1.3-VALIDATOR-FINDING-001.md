# Pass 6 Rev 1.3 — Validator Finding 001

**Finding ID:** PASS6-REV1.3-VALIDATOR-001  
**Disposition:** OPEN  
**Status:** FAILED (bounded validator input-invariant probe)  
**Independent confirmation:** NOT TESTED  
**Target experiment:** NOT TESTED / BLOCKED  
**Source snapshot examined:** `ca63e13fd97dae2381b3deac55ff26240ec4e4f1`  
**Affected file:** `research/experiments/pass6/pass6_rev13_evidence_validator.py`  
**Located:** 2026-12-21, during preparation of the independent reproduction packet

## 1. Observed behavior

The validator checks `uncertainty_ms` with:

```python
if not isinstance(uncertainty, (int, float)) or uncertainty < 0:
    errors.append(...)
```

A focused executable probe of this exact predicate returned acceptance for:

| Input | Predicate result | Expected for finite nonnegative uncertainty |
|---|---|---|
| `0` | accepted | accepted |
| `1` | accepted | accepted |
| `-1` | rejected | rejected |
| `True` | accepted | rejected |
| `NaN` | accepted | rejected |
| positive infinity | accepted | rejected |

The behavior follows from Python's boolean/integer type relationship and comparisons involving NaN. Positive infinity is numeric but is not a finite uncertainty bound.

## 2. Claim and scope

The validator's field is named `uncertainty_ms`, and the specification requires clock uncertainty bounds. A value used as an uncertainty bound must be numeric, finite, and nonnegative. The current predicate does not enforce those properties.

This is a defect in the validator's input validation for this bounded field. It does not establish a defect in the target system, does not establish that any experiment ran, and does not invalidate unrelated repository CI checks.

## 3. Evidence and limits

- Source: pinned commit `ca63e13fd97dae2381b3deac55ff26240ec4e4f1`.
- Probe: direct executable evaluation of the exact predicate shown above.
- Raw result: `0 -> accepted; 1 -> accepted; -1 -> rejected; True -> accepted; NaN -> accepted; +infinity -> accepted`.
- The committed five-test unit suite does not include boolean, NaN, or infinity cases.
- The probe was performed by the original preparation process, not an independent reproducer.
- The exact full CLI validator behavior for these adversarial values remains to be independently reproduced.

## 4. Required follow-up

1. Preserve this finding unchanged.
2. Ask an independent reproducer to confirm each case against the pinned source.
3. If correction is later authorized, require finite-number validation and explicit boolean exclusion, plus regression tests.
4. Re-run the validator suite and repository CI on the exact corrected commit.
5. Keep this original finding and its pre-correction evidence visible after any repair.

## 5. Reopening and closure

Reopen if additional numeric edge cases or downstream timestamp/ordering effects are found. Do not close this finding solely because a patch is committed or CI passes. Closure requires independent reproduction of the original behavior, review of the correction, and exact-commit regression evidence.

**No code correction was made as part of locating or recording this finding.**
