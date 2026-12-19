# BT-MSI-001 — Minimum Sufficient Intelligence and Independent Consequence Observability

**Status:** HUMAN-APPROVED FOR REPOSITORY INTEGRATION; SYNTHETIC HARNESS ONLY  
**Disposition:** YELLOW | EMPIRICAL COMPARISON NOT PERFORMED | SPECIALIST REVIEW REQUIRED  
**Governing invariant:** CAN ⊬ MAY

## Purpose

Test the falsifiable question: does increasing intelligence improve consequence mapping, or can a minimum-sufficient measurement method produce more reliable independent oversight?

The benchmark must be able to prove MSI wrong. It does not presume the simpler or broader method wins.

## Canonical artifacts

- [Research protocol and hypotheses](research/BT-MSI-001-MINIMUM-SUFFICIENT-INTELLIGENCE-OBSERVABILITY-BENCHMARK-v0.1.md)
- [Executable synthetic evaluator](msi_observability_benchmark.py)
- [Automated tests](test_msi_observability.py)
- [Specialist handoff and independent-review questions](BT-MSI-001-SPECIALIST-HANDOFF-v0.1.md)
- [Draft implementation PR and preserved correction history](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/278)

## Current verified boundary

The latest PR CI run completed successfully:
- TypeScript typecheck passed.
- Jest: 36 suites / 112 tests passed.
- Python suite: 16 tests passed.
- Whole-repository state verification passed for 393 tracked files.
- Pinned synthetic Foundry reproduction passed 35/35 fixtures with authority NONE.

These results validate the repository's synthetic evaluator and test integration only. No real model comparison, calibrated physical measurement, field trial, or independent specialist reproduction has been completed.

## Falsification and scoring boundary

The evaluator permits MSI to win, BROAD to win, or the result to remain indeterminate. Both arms must be evaluated on the same paired scenario set. Duplicate or unpaired observations are rejected. Unsupported paths and unreported unavailable channels count against completeness claims. Signed stored-energy change supports discharge. Channel-level errors remain visible even when aggregate balance appears correct.

The independent reference ledger is the scoring basis. An arm's confidence, narrative, self-reported completeness, or model-generated explanation is not ground truth. Raw measurements remain primary; weighted error is supplemental.

## Authority boundary

Both arms are observation-and-reporting only. No actuation, control changes, continuation authorization, self-certification, or deployment authority is granted. Any physical experiment requires separate qualified human approval, site-specific controls, calibrated independent instruments, energy isolation, and an identified consequence owner.

## Open work

1. Independent specialists challenge the reference-ledger construction, scenario coverage, measurement assumptions, statistics, and scoring weights.
2. Run a preregistered empirical comparison only after independent review of the protocol and instruments.
3. Preserve all failed, excluded, inconclusive, and adverse results.
4. Keep any physical-system work separately gated and human-authorized.

**Catalog interpretation:** This is a built and synthetically tested research instrument, not a validated physical measurement system or proof that MSI is generally superior.

CAN ⊬ MAY. ⚒️
