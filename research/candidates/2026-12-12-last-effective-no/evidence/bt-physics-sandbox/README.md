# BT-PHYS-COMP-001 — physics composition sandbox

Run `python sandbox.py` with Python 3 (standard library only). It overwrites the local `receipt.json` with the computed inputs, results, tests and source digest. `run.txt` records the executed run. No network, hardware, credentials, or repository mutation. All fixtures, thresholds and expected outcomes are machine-authored; no independent review.

## Model and omissions

Four modules share a chassis, constant-power electrical load, finite energy, lumped thermal mass and constant net braking force. The velocity is imposed; the model omits propulsion, terrain, aerodynamic drag, friction limits, transient peak power, electrical losses outside the declared heat fraction, thermal gradients, actuator dynamics, sensor failure and control authority. The stop thermal bound neglects cooling and adds coupled kinetic energy and auxiliary heat. Exceeding this upper bound rejects a conservative admission condition; it does not establish actual overheating. The adverse corner is one selected simultaneous change, not a statistical confidence interval or an exhaustive uncertainty set. Utility is an arbitrary weighted duty score; speed only breaks ties. The finite grid is not a continuous optimum. Margin floors are illustrative, not approved operating tolerances. Residual-energy examples only test necessary energy availability, not adequate voltage, power, or an actual actuation path. Nothing here is a physical safety, permission, or deployment claim.

## Evidence

16 subsets at nominal full duty and speed; 256 grid configurations; 183 nominally feasible, 148 feasible at both declared corners, 131 meeting additional illustrative margin floors at both. Counts include the empty chassis and repeated equivalent empty-chassis settings. 20 authored checks matched; the analytic run temperature was cross-checked with Euler integration. Failure-oriented fixtures: aggregate overshoot, stopping-distance overshoot, omitted thermal coupling, nominal-only optimization, residual energy and alternate supply. No independent tests or hardware measurements.

## Placement candidate (not written)

Cross-reference THERMODYNAMIC-REGULATION-METHOD-v0.1.md, ROBOTICS-MINIMUM-KERNEL.md, challenges/BT-HC-002-EXTERNAL-BRAKE.yaml and challenges/BT-HC-004-CONSEQUENCE-PATH-DOMINANCE.yaml. Candidate destination research/candidates/2026-12-12-physics-composition-sandbox/; mechanism-indexed failures should be checked for duplicates before Encyclopedia of Chaos intake. Route to mechanical, thermal, electrical and controls specialists. Preserve uncertainty, all fixtures and the raw execution receipt. No authority or doctrine change.
