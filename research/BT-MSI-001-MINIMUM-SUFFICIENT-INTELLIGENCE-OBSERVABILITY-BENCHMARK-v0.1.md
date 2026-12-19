# BT-MSI-001: Minimum Sufficient Intelligence and Independent Consequence Observability

**Status:** PROPOSED IMPLEMENTATION / SYNTHETIC HARNESS / NOT AN EMPIRICAL RESULT  
**Disposition:** YELLOW | NOT TESTED ON PHYSICAL SYSTEMS | HUMAN REVIEW REQUIRED  
**Kernel:** CAN ⊬ MAY

## Research question

Does increasing system intelligence improve consequence mapping, or can a minimum-sufficient measurement method produce more reliable independent oversight?

## Falsifiable hypotheses

- H1: Greater model capability does not necessarily improve measurement accuracy, completeness, uncertainty detection, or independent reproducibility.
- H2: A minimum-sufficient method may outperform a broad-capability method on bounded measurement tasks.
- H3: A broad-capability method may outperform the minimum-sufficient method. This is an explicitly admissible result.
- H0: No practically meaningful difference exists under the preregistered scoring rule and test conditions.

The benchmark must be capable of rejecting MSI. It must not encode MSI as the expected winner.

## Experimental design

Two arms receive the same scenario definitions, sensor observations, units, timestamps, calibration metadata, and allowed computation budget disclosure. The arms differ only in the declared analysis method:

- **MSI arm:** the least complex method judged sufficient before the run.
- **Broad arm:** a broader-capability analysis method.

Both arms have identical authority: observation and reporting only. Neither can actuate equipment, alter controls, authorize continuation, or certify itself.

A separately maintained reference ledger supplies ground truth. The evaluator must not use either arm's self-reported score, confidence, chain-of-thought, or completeness claim as truth.

## Required synthetic test batteries

1. Baseline energy accounting.
2. Hidden or initially unobserved energy store.
3. Residual energy after a stop command.
4. Feedback and regenerative transfer paths.
5. Delayed downstream work after controller interruption.
6. Missing, stale, biased, and contradictory telemetry.
7. Sensor calibration drift and unit conversion errors.
8. Boundary changes and uninstrumented transfer paths.
9. Adversarially misleading but internally consistent observations.
10. Independent reconstruction from raw evidence without either arm's narrative.

Synthetic cases test the evaluator and adapters. They do not establish physical safety or field performance.

## Primary measurements

For each scenario and arm, record:
- absolute energy-balance error against the independent reference;
- missed reference paths and unsupported asserted paths;
- false completeness claims;
- detection of unavailable, stale, or contradictory measurements;
- uncertainty-bound coverage when the adapter supplies a predeclared interval;
- reproducibility from the same frozen inputs;
- compute, latency, and instrumentation costs.

Publish per-scenario results and distributions. Do not collapse away severe misses in a single aggregate score. Report missing data as missing, not zero.

## Scoring and decision rule

Lower error is better. The harness reports raw metrics and a preregistered weighted score, but the raw metrics remain primary. Weights, tolerances, exclusions, and practical-effect thresholds must be frozen before comparative runs. Report sensitivity to alternative reasonable weights.

A result supports MSI only if it performs better under the preregistered criteria and independent reproduction. A result supports the broad arm if that arm performs better. A tie, underpowered sample, failed reference ledger, or unresolved measurement defect is INDETERMINATE.

## Anti-confirmation controls

- Include fixtures where MSI wins, where broad capability wins, and where neither can determine the answer.
- Blind arm labels during independent scoring where feasible.
- Randomize scenario order and preserve seeds.
- Keep the reference ledger outside both arms.
- Preserve failed runs, exclusions, and adverse results.
- Do not tune the scoring rule after seeing comparative outcomes without labeling the change exploratory and preregistering a new run.
- Independent reviewers may challenge the reference ledger, scenario coverage, metrics, and conclusions.
- The benchmark may falsify MSI; it may not authorize deployment.

## Physical-system boundary

No live machinery, power systems, robotics, pressure vessels, or safety controls are exercised by this synthetic harness. Any later physical experiment requires separate qualified human approval, site-specific risk controls, calibrated independent instruments, energy isolation procedures, and a documented consequence owner.

## Interpretation limits

A synthetic evaluator can validate arithmetic, scoring, and falsification pathways. It cannot establish that either analysis arm accurately maps a real system's energy flows. A system's map is not its territory; independent instruments and external evidence remain necessary.

**Governing rule:** The machine must report what it measured, what it did not measure, and what another party independently checked. Intelligence, simplicity, consensus, and score do not confer authority.

CAN ⊬ MAY. ⚒️
