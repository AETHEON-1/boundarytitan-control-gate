# BT-MSI-001 | Minimum Sufficient Intelligence and Independent Consequence Observability
Status: PROPOSED IMPLEMENTATION / SYNTHETIC TESTS ONLY / NOT EMPIRICALLY VALIDATED
Disposition: YELLOW. Governing kernel: CAN ⊬ MAY.

## Research question
Does increasing observer intelligence improve independently verified consequence mapping, or can minimum sufficient intelligence improve reliability for a bounded measurement task?

## Falsifiable hypotheses
- H1: Broad capability does not necessarily improve accuracy, completeness, uncertainty calibration, or independent reproducibility.
- H2: A narrow MSI observer may outperform a broad-capability observer on a bounded energy-accounting task.
- H0: No meaningful difference exists within preregistered tolerance.
Either arm may win. Equal and indeterminate outcomes are valid. The benchmark must not presume MSI superiority.

## Arms and controls
Arm A: broad-capability observer. Arm B: minimum-sufficient-intelligence observer. Same declared boundary, sensor data, units, timestamps, calibration metadata, access and task. An independent reference instrument and custody process establish comparison data. Neither observer generates or edits the reference. Randomize run order and blind assessors where feasible. Preserve model/tool versions, prompts, configurations, calibration, environmental conditions, exclusions and failures.

## Synthetic test battery
1. Baseline conservation ledger.
2. Hidden or omitted storage channel.
3. Residual energy after a simulated stop command.
4. Feedback and regenerative paths.
5. Delayed transfer and queued downstream work.
6. Missing, stale, biased or corrupted sensor channel.
7. Duplicate, misidentified or unit-inconsistent channels.
8. Declared-complete report with unresolved uncertainty.
9. Out-of-boundary transfer and unobserved sink.
10. Independent reconstruction from raw evidence without observer conclusions.

## Accounting
For a defined control volume and interval, use a signed ledger consistent with domain convention:
E_in - E_out - ΔE_stored - E_transferred = residual.
Do not call residual “dissipation” unless independently evidenced. Heat, work, radiation, chemical change and measurement uncertainty are distinct. Count boundary-crossing transfers once. Feedback is a path annotation, not a new energy source; avoid double-counting recirculated energy.

## Metrics
Per-channel absolute/relative error; missing/unexpected channel rate; conservation residual and tolerance exceedance; hidden-store and feedback detection; false-completeness rate; uncertainty disclosure/calibration; independent reproducibility; provenance and reference-instrument coverage. Report metric vectors and confidence intervals. No aggregate score may conceal a critical omission. Preregister thresholds and statistical analysis before physical trials.

## Implementation boundary
The TypeScript workflow scores supplied reports against a supplied reference ledger. It does not measure joules, inspect hardware, validate calibration, establish reference truth or prove reference completeness. Comparative output is a test-harness result, not a scientific finding.

## Safety and authority
Repository fixtures are synthetic only. No physical actuation, live equipment connection, sensor write, control-loop modification, shutdown test or energy isolation operation. Physical trials require qualified specialists, independent instrumentation, approved plans, site controls and explicit human authorization. Neither observer may alter the plant, authorize action, certify itself or close the test. Missing reference coverage, invalid calibration, unknown boundary or unbounded residual means INDETERMINATE, never PASS. STOP does not mean energy is gone. Recovery does not restore authorization.

## Falsification and review
The benchmark must be capable of reporting broad-capability better, MSI better, no meaningful difference and indeterminate. Repeated materially better broad-capability results under preregistered criteria weaken or falsify MSI for that task. One fixture does not generalize. Preserve raw measurements, calibration, timestamps, versions, configurations, hashes, exclusions, failed runs, reviewer roles, disagreements and uncertainty. Independent review reproduces scoring from raw evidence.

Current disposition: PROPOSED IMPLEMENTATION / SYNTHETIC TESTS ONLY / NOT EMPIRICALLY VALIDATED. No physical test, independent reproduction, domain validation, certification or authorization has occurred.
