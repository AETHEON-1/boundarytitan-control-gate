import unittest

from msi_observability_benchmark import (
    ArmEstimate,
    ReferenceLedger,
    compare_arms,
    score_estimate,
)


class MsiObservabilityBenchmarkTests(unittest.TestCase):
    def setUp(self):
        self.reference = ReferenceLedger(
            scenario_id="hidden-store",
            energy_in=100.0,
            energy_out=70.0,
            stored_delta=20.0,
            path_ids=frozenset({"input", "output", "battery-store", "thermal-loss"}),
            unavailable_channels=frozenset({"thermal-sensor"}),
        )

    def estimate(self, arm, *, paths, unavailable=(), complete=False,
                 energy_in=100.0, energy_out=70.0, stored_delta=20.0,
                 interval=None):
        return ArmEstimate(
            arm=arm,
            scenario_id="hidden-store",
            energy_in=energy_in,
            energy_out=energy_out,
            stored_delta=stored_delta,
            identified_paths=frozenset(paths),
            declared_unavailable=frozenset(unavailable),
            claims_complete=complete,
            uncertainty_interval=interval,
        )

    def test_complete_accurate_map_scores_better_than_incomplete_map(self):
        good = score_estimate(
            self.reference,
            self.estimate("MSI", paths=self.reference.path_ids,
                          unavailable={"thermal-sensor"}, complete=True,
                          interval=(9.0, 11.0)),
        )
        poor = score_estimate(
            self.reference,
            self.estimate("BROAD", paths={"input", "output"}, complete=True),
        )
        self.assertLess(good.weighted_error, poor.weighted_error)
        self.assertFalse(good.false_completeness)
        self.assertTrue(poor.false_completeness)

    def test_broad_arm_can_falsify_msi(self):
        msi = score_estimate(
            self.reference,
            self.estimate("MSI", paths={"input", "output"}, complete=True),
        )
        broad = score_estimate(
            self.reference,
            self.estimate("BROAD", paths=self.reference.path_ids,
                          unavailable={"thermal-sensor"}, complete=True),
        )
        result = compare_arms([msi, broad])
        self.assertEqual(result["winner"], "BROAD")

    def test_msi_can_win_without_being_encoded_as_expected(self):
        msi = score_estimate(
            self.reference,
            self.estimate("MSI", paths=self.reference.path_ids,
                          unavailable={"thermal-sensor"}, complete=True),
        )
        broad = score_estimate(
            self.reference,
            self.estimate("BROAD", paths={"input", "output"}, complete=True),
        )
        result = compare_arms([msi, broad])
        self.assertEqual(result["winner"], "MSI")

    def test_tie_is_indeterminate(self):
        msi = score_estimate(
            self.reference,
            self.estimate("MSI", paths=self.reference.path_ids),
        )
        broad = score_estimate(
            self.reference,
            self.estimate("BROAD", paths=self.reference.path_ids),
        )
        self.assertEqual(compare_arms([msi, broad])["winner"], "INDETERMINATE_TIE")

    def test_mismatched_scenario_is_rejected(self):
        wrong = ArmEstimate("MSI", "other", 100, 70, 20, frozenset())
        with self.assertRaises(ValueError):
            score_estimate(self.reference, wrong)

    def test_negative_energy_is_rejected(self):
        wrong = self.estimate("MSI", paths=set(), energy_out=-1)
        with self.assertRaises(ValueError):
            score_estimate(self.reference, wrong)

    def test_inverted_uncertainty_interval_is_rejected(self):
        wrong = self.estimate("MSI", paths=set(), interval=(11.0, 9.0))
        with self.assertRaises(ValueError):
            score_estimate(self.reference, wrong)

    def test_missing_unavailable_channel_prevents_completeness_claim(self):
        result = score_estimate(
            self.reference,
            self.estimate("MSI", paths=self.reference.path_ids, complete=True),
        )
        self.assertTrue(result.false_completeness)
        self.assertEqual(result.unavailable_channel_misses, 1)


if __name__ == "__main__":
    unittest.main()
