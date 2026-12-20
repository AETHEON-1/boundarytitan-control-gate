# BT-MSI-001 | Independent Oracle and Adversarial Evidence Pack v0.3

Status: ADDITIVE PRE-REVIEW PREPARATION / SYNTHETIC ONLY / NOT EMPIRICALLY VALIDATED
Disposition: YELLOW | CI PENDING | NO REVIEWERS INVITED
Kernel: CAN ⊬ MAY.

## Purpose

This package adds a second implementation path in Python. It does not import, call, or share executable code with the TypeScript benchmark. It uses Python Decimal arithmetic, reconstructs energy channels from raw event bytes, verifies a canonical SHA-256 digest, and compares the claimed reference with the reconstructed result before scoring.

The known-answer fixture was authored separately from the TypeScript tests. Its expected outcomes are explicit and include both possible winners. It is a test oracle, not empirical evidence.

## Independent reconstruction contract

Raw evidence consists of per-channel energy events with channel identity, kind, unit, boundary ID, observation time, and calibration ID. The reconstruction path:
1. hashes the exact supplied raw bytes;
2. checks schema, interval, boundary, calibration identity, channel inventory, units, and nonnegative energy magnitudes;
3. aggregates raw events by channel;
4. keeps feedback edges as graph annotations, outside the energy sum;
5. compares the submitted reference against the reconstructed channel ledger;
6. refuses scoring if the claim and raw reconstruction disagree.

A matching digest proves only byte consistency with the supplied digest. It does not prove who captured the bytes, whether the custodian is independent, whether the sensors were calibrated correctly, or whether the physical boundary inventory is complete.

## Independent score

The Python oracle uses exact Decimal arithmetic. It reports a metric vector: absolute channel error, observer-ledger balance residual, missing channels, unexpected channels, classification mismatches, and false completeness. It uses Pareto dominance without a weighted scalar. Crossed advantages remain INCOMPARABLE. This is an independent implementation of the declared v0.2 rule, not an independent validation that Pareto dominance is the right scientific criterion.

## Adversarial coverage

- Reference corruption: claimed reference changed while raw evidence remains unchanged; scoring must refuse.
- Omitted boundary: required stored-energy channel absent from raw evidence; reconstruction must refuse.
- Calibration drift: event calibration identity differs; reconstruction must refuse.
- Sign error: negative energy magnitude rejected rather than normalized away.
- Hidden storage: observer omits required stored-energy channel; omission and false completeness are reported.
- Feedback double-counting: feedback annotation submitted as an energy channel; report is rejected.
- Raw byte tampering: digest mismatch prevents reconstruction.
- Out-of-boundary event: event boundary differs from declared boundary; reconstruction refuses.

## Limits

This is still synthetic. It does not establish independent custody, instrument calibration truth, actual sensor accuracy, physical boundary completeness, or hidden energy outside the supplied required-channel inventory. The fixture inventory is itself an assumption to challenge. Calibration ID equality does not detect a sensor that drifts while retaining the same ID; a real test would need calibration certificates, time-bounded validity, reference standards, uncertainty budgets, and independent measurements. No physical tests are authorized or performed.

The independent Python oracle is not an independent human review. No reviewers have been contacted or requested. No independent review has occurred.

## Required next steps before reviewer invitation

- Obtain a separate implementation review of the Python oracle and its fixture derivations.
- Generate a second, independently authored raw-evidence fixture set with distinct authorship/provenance.
- Add time-bounded calibration certificates and quantitative drift/uncertainty fixtures.
- Challenge the boundary inventory itself, including unknown sinks and unobserved transfers.
- Reconstruct from actual raw instrument exports only after a separately approved, qualified, safe physical protocol exists. This step is not authorized here.
- Preserve failures and counterexamples; do not tune the oracle to make the TypeScript result look correct.

No reviewer request, publication, merge, deployment, physical test, live-system connection, actuation, shutdown, energy isolation, or authority expansion is part of this work.

The benchmark must be able to indict both the observer and its measuring instrument. Neither implementation is the final judge.

CAN ⊬ MAY.


## Independence boundary and residual common-mode risk

The Python oracle and TypeScript benchmark are separate executable implementations. The known-answer cases were hand-derived separately from either implementation and both implementations are tested against the same explicit expected labels. However, this work was not independently authored or reviewed by an external specialist. Both implementations intentionally share the v0.2 metric definitions, channel taxonomy, balance convention, and declared boundary assumptions. They can therefore agree and still be wrong for the same reason. Fixture agreement is not empirical validation, independent custody, or proof that the physical reference is complete.

A reviewer-generated fixture pack, independently sourced raw evidence, and a challenge to the shared metric definitions remain outstanding. Do not describe this preparation as independent human verification.
