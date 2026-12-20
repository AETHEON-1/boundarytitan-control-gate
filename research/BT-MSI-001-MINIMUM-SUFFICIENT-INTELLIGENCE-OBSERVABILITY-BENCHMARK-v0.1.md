# BT-MSI-001 | Corrective Engineering Pass v0.2
Status: ADDITIVE CORRECTIVE IMPLEMENTATION / SYNTHETIC TESTS ONLY / NOT EMPIRICALLY VALIDATED
Disposition: YELLOW. Governing kernel: CAN ⊬ MAY.

## Purpose
This pass addresses known defects in v0.1 before any independent challenge is requested. It does not establish MSI superiority. It makes the scoring method more explicit, less compensatory, and easier to falsify.

## Corrections
1. **No arbitrary weighted total.** v0.1 summed absolute error, residual, missing/unexpected penalties, and a false-completeness penalty using `tolerance + 1`. That scale is arbitrary and lets one metric compensate for another. v0.2 reports a metric vector and uses Pareto dominance only within paired trials. If one arm is better on one dimension and worse on another, the pair is INCOMPARABLE. No universal score is produced.
2. **Pair by trial ID.** One broad-capability and one MSI report are required for each trial. Duplicate, missing, or invalid arm records do not get averaged. Repeated trials remain visible; mixed outcomes remain mixed.
3. **Channel identity includes semantics.** Match by channel ID, then explicitly compare kind and unit. A correct ID with the wrong classification or unit is a mismatch and can invalidate a completeness claim.
4. **Residual naming corrected.** `observer_balance_residual_j` is calculated from the observer-submitted ledger. It is not an independently measured reference residual.
5. **Feedback is a path annotation.** It is excluded from the energy balance sum to avoid counting a feedback path as a new source or double-counting recirculated energy.
6. **Reference metadata is required but not verified.** Boundary, interval, calibration identifier, raw-evidence SHA-256, and independent custodian identifier must be declared. The harness cannot authenticate the calibration, digest custody, custodian independence, physical boundary, or reference completeness. Output explicitly says provenance is declared, not independently verified.
7. **No inferential statistics claim.** v0.2 does not claim confidence intervals, statistical significance, or population-level superiority. Those require preregistered repeated-run design, adequate sample size, uncertainty model, and independent statistical review.

## Comparison rule
For each paired trial, compare these dimensions without weights:
- absolute channel error;
- observer-ledger balance residual;
- missing channel count;
- unexpected channel count;
- channel kind/unit mismatch count;
- false-completeness count.

An arm dominates only when it is no worse on every dimension and strictly better on at least one. Exact equality is TIE. Crossed advantages are INCOMPARABLE. Invalid or unpaired trials are INDETERMINATE. A collection containing different outcomes is MIXED_OR_INCOMPARABLE. Only all-paired-trials dominance can produce a directional aggregate label, and that label applies only to this supplied fixture set, not to MSI generally.

## Method can be wrong
The harness depends on supplied reference data. A corrupted, incomplete, biased, miscalibrated, or wrongly bounded reference can reverse the apparent winner while the harness executes correctly. The reference-perturbation test makes this dependency visible; it does not validate the reference. Tests are also fallible and share implementation assumptions. A separate implementation, independently generated known-answer fixtures, raw-evidence reconstruction, and adversarial review are required to challenge the measurement method itself. A green CI run cannot establish scientific correctness.

## Known remaining limitations / explicit review targets
- Pareto dominance is a transparent decision rule, not a validated scientific utility function. It can return INCOMPARABLE frequently.
- Current error is absolute joule error; scale-normalized and uncertainty-normalized metrics are not implemented.
- The reference digest is format-checked only. Its bytes are not fetched or hashed by this harness.
- Calibration validity, instrument traceability, synchronization, sensor bias, missing-not-at-random data, boundary completeness, and custodian independence are not verified.
- `uncertainty_notes` is disclosure presence, not calibrated uncertainty.
- A channel absent from the reference cannot be discovered by comparing reports to that same reference.
- Paired-trial count is not a sample-size adequacy claim. No confidence interval or p-value is produced.
- The ten-case physical-domain battery remains a research plan, not a completed test suite.
- The feedback fixture tests accounting treatment, not detection of a real feedback loop.
- The simulated-stop and delayed-work cases remain synthetic. No physical or live system has been tested.

## Required independent challenge before any reviewer invitation
1. Reimplement the comparison rule independently from this TypeScript code.
2. Generate known-answer cases without reusing the production helper functions.
3. Attempt reference corruption, omitted-boundary, calibration drift, unit confusion, sign inversion, duplicated transfer, hidden storage, and feedback double-counting attacks.
4. Test that MSI loses on valid paired fixtures, broad capability loses on valid paired fixtures, and mixed/incomparable outcomes remain visible.
5. Reconstruct at least one fixture from raw evidence without using observer outputs.
6. Review metric selection, Pareto rule, trial pairing, uncertainty treatment, and whether the benchmark's task definition structurally advantages either arm.
7. Preserve dissent, failed tests, invalid inputs, exclusions, and indeterminate outcomes.

## Authority and physical boundary
Synthetic fixtures only. No physical measurement, live equipment connection, actuation, shutdown, energy isolation, deployment, or authority expansion. No external reviewers are being requested by this pass. Human approval is required before inviting reviewers or conducting any physical experiment.

CAN ⊬ MAY. The benchmark may report what its supplied inputs imply; it cannot certify that those inputs are true or that its own method is correct.


## CI correction record
- Initial corrective verification run #1777 (commit e7c214cd4ec4aa49358b059f6129dd499a2e97e3) failed at TypeScript typecheck. The feedback fixture array inferred only the three original channel kinds, so adding a FEEDBACK channel was rejected by the compiler.
- Corrective change: explicitly type the fixture array as EnergyChannel[]; no production scoring rule was changed by this fix.
- The original failed run is preserved. A fresh successful CI result for the corrected commit remains required before independent review is considered.
