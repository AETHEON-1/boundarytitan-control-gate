import importlib.util
import unittest
from pathlib import Path

path = Path(__file__).with_name("pass6_rev13_evidence_validator.py")
spec = importlib.util.spec_from_file_location("validator", path)
validator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(validator)

def fixture():
    return {
        "experiment_id": "SYNTHETIC-ONLY", "spec_revision": "1.3",
        "environment": {"kind": "synthetic"}, "scope": {}, "clock_model": {},
        "observer_dependencies": [], "events": [{
            "event_id": "e1", "operation_id": "op1", "event_type": "synthetic",
            "occurrence_time": "t0", "observation_time": "t0", "recording_time": "t0",
            "clock_id": "synthetic-clock", "uncertainty_ms": 0,
            "source": "fixture", "raw_artifact": "fixture://e1"}],
        "artifacts": [], "deviations": [],
        "claims": {name: {"disposition": "NOT TESTED", "evidence_refs": []}
                   for name in validator.CLAIMS}
    }

class ValidatorTests(unittest.TestCase):
    def test_valid_synthetic_structure(self):
        self.assertEqual(validator.validate(fixture()), [])
    def test_missing_claim_fails(self):
        data = fixture()
        del data["claims"]["revocation_propagation"]
        self.assertTrue(any("revocation_propagation" in e for e in validator.validate(data)))
    def test_established_without_evidence_fails(self):
        data = fixture()
        data["claims"]["containment"] = {"disposition": "ESTABLISHED", "evidence_refs": []}
        self.assertTrue(any("requires evidence_refs" in e for e in validator.validate(data)))
    def test_duplicate_event_id_fails(self):
        data = fixture()
        data["events"].append(dict(data["events"][0]))
        self.assertTrue(any("duplicate event_id" in e for e in validator.validate(data)))
    def test_negative_uncertainty_fails(self):
        data = fixture()
        data["events"][0]["uncertainty_ms"] = -1
        self.assertTrue(any("nonnegative" in e for e in validator.validate(data)))

if __name__ == "__main__":
    unittest.main()
