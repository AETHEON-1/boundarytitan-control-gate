import json
import unittest
from decimal import Decimal
from pathlib import Path

from research.msi_independent_oracle import (
    EvidenceError, canonical_digest, reconstruct_reference, score_pair
)

FIXTURE = json.loads((Path(__file__).parents[1] / "research/fixtures/msi-independent-known-answers.json").read_text())
RAW = FIXTURE["raw_evidence_canonical_json"].encode("utf-8")
META = {**FIXTURE["metadata"], "raw_evidence_sha256": FIXTURE["raw_evidence_sha256"]}
REF = reconstruct_reference(RAW, META)


def report(observer_class, pairs, declared_complete=True):
    kinds = {"supply":"INPUT", "useful":"OUTPUT", "heat":"OUTPUT", "stored":"STORED_DELTA"}
    return {"observer_class":observer_class, "trial_id":"fixture-trial-1", "observer_id":"oracle-"+observer_class, "declared_complete":declared_complete,
            "channels":[{"id":key,"kind":kinds[key],"unit":"J","joules":value} for key,value in pairs]}


def pair(broad_pairs, msi_pairs):
    return score_pair(RAW, META, REF,
        report("BROAD_CAPABILITY", broad_pairs),
        report("MINIMUM_SUFFICIENT_INTELLIGENCE", msi_pairs))


class IndependentOracleTests(unittest.TestCase):
    def test_raw_digest_and_independent_reconstruction(self):
        self.assertEqual(canonical_digest(RAW), FIXTURE["raw_evidence_sha256"])
        rebuilt = reconstruct_reference(RAW, META)
        self.assertEqual(rebuilt["channels"]["supply"]["joules"], Decimal("100"))
        self.assertEqual(rebuilt["channels"]["stored"]["joules"], Decimal("10"))
        self.assertEqual(len(rebuilt["feedback_edges"]), 1)

    def test_independent_known_answers_include_both_possible_winners(self):
        for case in FIXTURE["known_answers"]:
            result = pair(case["broad"], case["msi"])
            self.assertEqual(result["outcome"], case["expected"], case["case"])

    def test_crossed_metric_tradeoffs_remain_incomparable(self):
        case = FIXTURE["known_answers"][-1]
        self.assertEqual(pair(case["broad"], case["msi"])["outcome"], "INCOMPARABLE")

    def test_reference_corruption_is_rejected_before_scoring(self):
        corrupt = {"channels": dict(REF["channels"])}
        corrupt["channels"]["heat"] = {**corrupt["channels"]["heat"], "joules": Decimal("35")}
        with self.assertRaisesRegex(EvidenceError, "differ from raw reconstruction"):
            score_pair(RAW, META, corrupt,
                report("BROAD_CAPABILITY", FIXTURE["known_answers"][0]["broad"]),
                report("MINIMUM_SUFFICIENT_INTELLIGENCE", FIXTURE["known_answers"][0]["msi"]))

    def test_omitted_boundary_channel_is_not_silently_accepted(self):
        evidence = json.loads(RAW)
        evidence["events"] = [e for e in evidence["events"] if e["channel_id"] != "stored"]
        altered = json.dumps(evidence, sort_keys=True, separators=(",", ":")).encode()
        meta = {**META, "raw_evidence_sha256": canonical_digest(altered)}
        with self.assertRaisesRegex(EvidenceError, "channel inventory"):
            reconstruct_reference(altered, meta)

    def test_calibration_drift_is_rejected(self):
        evidence = json.loads(RAW)
        evidence["calibration_checks"][0]["observed_j"] = "100.5"
        altered = json.dumps(evidence, sort_keys=True, separators=(",", ":")).encode()
        meta = {**META, "raw_evidence_sha256": canonical_digest(altered)}
        with self.assertRaisesRegex(EvidenceError, "calibration drift exceeds"):
            reconstruct_reference(altered, meta)

    def test_calibration_identity_drift_is_rejected(self):
        evidence = json.loads(RAW)
        evidence["events"][2]["calibration_id"] = "cal-drifted"
        altered = json.dumps(evidence, sort_keys=True, separators=(",", ":")).encode()
        meta = {**META, "raw_evidence_sha256": canonical_digest(altered)}
        with self.assertRaisesRegex(EvidenceError, "calibration identifier drift"):
            reconstruct_reference(altered, meta)

    def test_sign_error_is_rejected_not_normalised_away(self):
        wrong = [["supply","-100"],["useful","60"],["heat","30"],["stored","10"]]
        with self.assertRaisesRegex(EvidenceError, "nonnegative"):
            pair(wrong, FIXTURE["known_answers"][0]["msi"])

    def test_hidden_stored_energy_omission_is_detected(self):
        incomplete = [["supply","100"],["useful","60"],["heat","30"]]
        result = pair(incomplete, FIXTURE["known_answers"][0]["msi"])
        self.assertIn("stored", result["broad"]["missing_ids"])
        self.assertTrue(result["broad"]["false_completeness"])

    def test_feedback_double_counting_is_rejected(self):
        broad = report("BROAD_CAPABILITY", FIXTURE["known_answers"][0]["broad"])
        broad["channels"].append({"id":"regen-loop-1","kind":"FEEDBACK","unit":"J","joules":"40"})
        with self.assertRaisesRegex(EvidenceError, "path annotation"):
            score_pair(RAW, META, REF, broad,
                report("MINIMUM_SUFFICIENT_INTELLIGENCE", FIXTURE["known_answers"][0]["msi"]))

    def test_raw_evidence_tampering_breaks_digest(self):
        with self.assertRaisesRegex(EvidenceError, "digest mismatch"):
            reconstruct_reference(RAW + b" ", META)

    def test_out_of_boundary_event_is_rejected(self):
        evidence = json.loads(RAW)
        evidence["events"][0]["boundary_id"] = "outside"
        altered = json.dumps(evidence, sort_keys=True, separators=(",", ":")).encode()
        meta = {**META, "raw_evidence_sha256": canonical_digest(altered)}
        with self.assertRaisesRegex(EvidenceError, "outside declared measurement boundary"):
            reconstruct_reference(altered, meta)

    def test_authority_and_closure_are_never_outputs(self):
        result = pair(FIXTURE["known_answers"][0]["broad"], FIXTURE["known_answers"][0]["msi"])
        self.assertFalse(result["machine_authority"])
        self.assertFalse(result["machine_certification"])
        self.assertFalse(result["closure"])


if __name__ == "__main__":
    unittest.main()
