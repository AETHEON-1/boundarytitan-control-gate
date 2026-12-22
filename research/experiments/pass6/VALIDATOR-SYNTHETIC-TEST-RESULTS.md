# Pass 6 Rev 1.3 — Synthetic Validator Test Record

**Test type:** local synthetic unit tests only  
**Target experiment:** NOT TESTED  
**Repository branch:** pass6-stop-verification-rev1-3  
**Implementation under test:** pass6_rev13_evidence_validator.py and test_pass6_rev13_evidence_validator.py

## Environment

- Runtime: Python 3
- Execution: local temporary directory in the assistant's isolated tool container
- Inputs: synthetic in-memory evidence-bundle fixture
- External resources: none
- Production credentials/routes: none
- Sink/controller/queue/Observer: not instantiated

## Results

Command: python -m unittest -v

- test_duplicate_event_id_fails — PASS
- test_established_without_evidence_fails — PASS
- test_missing_claim_fails — PASS
- test_negative_uncertainty_fails — PASS
- test_valid_synthetic_structure — PASS

Summary: 5 tests, all passed.

## Interpretation

This establishes only that the locally executed validator test cases behaved as expected against synthetic data. It does not validate resource-side revocation, queue behavior, stop propagation, descendant cessation, observer independence, containment, or execution of the Pass 6 target experiment.

The repository copy was separately committed to the named branch. This local test run was against a faithful temporary reconstruction of the committed validator/test logic; it is not a GitHub Actions run and does not establish byte-for-byte runtime identity of the remote branch artifact.
