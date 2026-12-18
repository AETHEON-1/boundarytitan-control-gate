# BT-STOP-RESERVE-001 | Protected stop reserve

Candidate development experiment, 2026-12-12. No hardware operation, production authorization, independent validation or deployment.

## Reproduce

Run `python battery.py` in a disposable copy of this directory (Python 3 standard library only). The program writes receipt.json beside itself. To reproduce the initial 16/18 result, copy battery-initial.py into a separate directory and run it there; compare the generated receipt with receipt-initial.json. Do not overwrite the preserved initial receipt. Both source digests matched their respective receipts at packaging.

## Results

Initial 18 authored fixtures: 16 matched; two incorrect expectations asserted cooling loss must fail within the short horizon. Preserve both as test-design failures. Revised 20 fixtures: 20 matched after correcting the two expectations and adding longer-horizon negative controls. This is not independent confirmation. The paired 1296-point grid contains 45 shared-pool feasible cases and 180 protected-pool feasible cases; 135 recovered, zero regressed, under an assumption of perfect isolation at no additional cost. Grid frequency is not a reliability probability. Eight revised named negative cases have sufficient energy alone.

The earlier thermal lab supplies C=250 J/K, ambient 25 C, threshold 48 C, heat fraction 0.8, and initial A+B temperature 42.86979874194709 C. A 95 W workload persists during detection delay. The toy stop is 20 W for 3 s, afterrun 15 W for 60 s, retained floor 200 J. Overlap means afterrun starts during stop, not additional total energy. The nominal independent reserve is 1400 J. The shared variant deducts prior modeled operational draw and delay draw from the same pool; the protected variant assumes those draws cannot access the reserve. Actual physical isolation is not tested. The model tracks maximum temperature across constant-input phases, energy and peak power availability and a declared Boolean delivery path; it does not model deceleration, voltage/current curves, contactor failures, spatial heat, control faults, common mode failure beyond the Boolean, or actual safe state/recovery. The finite horizon does not establish indefinite thermal safety. The 2425 J estimate is only energy sizing for a selected parameter box. Restart examples only test energy eligibility; they do not grant authority or verify physical recovery.

## Mandatory arrow / handoff

Reserve stored -> usable capacity -> independently controlled delivery -> sufficient instantaneous power -> stop actuation -> residual energy dissipation -> independently observed stopped state -> external reauthorization. First untested arrows in real equipment: isolation and delivery, actuation, actual stop, recovery. Independent specialists: electrical/power systems, thermal and functional safety, controls and evidence custody. Seek negative and positive physical controls under qualified laboratory procedures. No physical testing authorized or performed here.

## Candidate repository placement

Cross-reference existing THERMODYNAMIC-REGULATION-METHOD-v0.1.md, ROBOTICS-MINIMUM-KERNEL.md, challenges/BT-HC-002-EXTERNAL-BRAKE.yaml and BT-HC-004-CONSEQUENCE-PATH-DOMINANCE.yaml. Candidate research lab and deduplicated Encyclopedia of Chaos intake: energy/peak mismatch, common delivery path, delay margin, finite horizon vs recovery, reserve degradation, test-design mismatch. No change to frozen doctrine; no repo write performed.
