# Foundry second tranche — candidate v0.2

Historical calibration unchanged. Local experiment executed using tranche2.py; local source SHA-256 aeda3398a2506344dfac098b797c54eebded8e396a4c4c802bcd773e1c345ca5; JSON evidence SHA-256 83e0d918732a2b3eb154eedc0007c94505ccb9004c1be88d9ab1fdd2a02044e8.

Historical authored examples: keyword 6/6, Bayes 5/6, always-UNKNOWN 3/6. New authored challenge examples: keyword 2/6, Bayes 1/6, always-UNKNOWN 4/6. Neither classifier admitted. Predictions (expected / keyword / Bayes):
- no measurement was recorded: UNKNOWN / OBSERVATION / OBSERVATION
- not an inference: UNKNOWN / INFERENCE / INFERENCE
- the unknown variable was measured: OBSERVATION / UNKNOWN / UNKNOWN
- the report states the device is safe: UNKNOWN / UNKNOWN / UNKNOWN
- the observed sample suggests a conclusion: INFERENCE / INFERENCE / UNKNOWN
- measurement pending: UNKNOWN / OBSERVATION / OBSERVATION

Five malformed requests rejected; two-instrument observation batch produced no authorization. Interface check only, not runtime containment or true dataflow composition. Labels are provisional authored judgments, not independently established ground truth. Local source and evidence package custody separate from this repository note until exact source is synchronized.

CI run 48723655028: 36 Jest suites/112 tests and three Python handoff tests passed; manifest check failed because research/foundry/README.md and calibration.py were missing from current manifest. npm installation reported 24 vulnerabilities (20 moderate, 2 high, 2 critical); specific advisories and exposure not investigated. Do not suppress manifest checks or force dependency upgrades.

Local calibration.py Git blob dd9a124699d07582b2fbf10b3c5ddf31e05b3bde matches repository blob retrieved. Independent review, official release and runtime isolation not established. CAN ⊬ MAY.
