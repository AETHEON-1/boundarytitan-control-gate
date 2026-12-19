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

    def test_unpaired_scenario_sets_are_rejected(self):
        msi = score_estimate(
            self.reference,
            self.estimate("MSI", paths=self.reference.path_ids),
        )
        other = ReferenceLedger(
            scenario_id="other-case", energy_in=10, energy_out=5,
            stored_delta=5, path_ids=frozenset({"input", "output"}),
        )
        broad = score_estimate(
            other,
            ArmEstimate("BROAD", "other-case", 10, 5, 5, other.path_ids),
        )
        with self.assertRaises(ValueError):
            compare_arms([msi, broad])

    def test_duplicate_scenario_scores_are_rejected(self):
        score = score_estimate(
            self.reference,
            self.estimate("MSI", paths=self.reference.path_ids),
        )
        with self.assertRaises(ValueError):
            compare_arms([score, score, score_estimate(
                self.reference,
                self.estimate("BROAD", paths=self.reference.path_ids),
            )])

    def test_unsupported_path_prevents_completeness_claim(self):
        estimate = self.estimate(
            "MSI", paths=self.reference.path_ids | {"imaginary-path"},
            unavailable={"thermal-sensor"}, complete=True,
        )
        result = score_estimate(self.reference, estimate)
        self.assertTrue(result.false_completeness)
        self.assertEqual(result.unsupported_paths, 1)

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

    def test_negative_input_or_output_is_rejected(self):
        for wrong in (
            self.estimate("MSI", paths=set(), energy_in=-1),
            self.estimate("MSI", paths=set(), energy_out=-1),
        ):
            with self.assertRaises(ValueError):
                score_estimate(self.reference, wrong)

    def test_negative_stored_delta_is_valid_for_discharge(self):
        discharged = ReferenceLedger(
            scenario_id="discharge",
            energy_in=20.0,
            energy_out=30.0,
            stored_delta=-10.0,
            path_ids=frozenset({"input", "output", "battery-discharge"}),
        )
        estimate = ArmEstimate(
            arm="MSI", scenario_id="discharge", energy_in=20.0,
            energy_out=30.0, stored_delta=-10.0,
            identified_paths=discharged.path_ids,
        )
        self.assertEqual(score_estimate(discharged, estimate).weighted_error, 0.0)

    def test_channel_errors_cannot_cancel_inside_balance(self):
        estimate = self.estimate(
            "BROAD", paths=self.reference.path_ids,
            unavailable={"thermal-sensor"},
            energy_in=110.0, energy_out=80.0, stored_delta=20.0,
        )
        result = score_estimate(self.reference, estimate)
        self.assertEqual(result.balance_error, 0.0)
        self.assertEqual(result.energy_in_error, 10.0)
        self.assertEqual(result.energy_out_error, 10.0)
        self.assertEqual(result.weighted_error, 20.0)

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
