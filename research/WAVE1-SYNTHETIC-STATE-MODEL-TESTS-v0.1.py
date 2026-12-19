"""BoundaryTitan Wave 1 synthetic state-model tests.

These tests exercise the fixture harness and governing distinctions only.
They do not import, execute, or assess any upstream repository.
Run: python -m unittest research/WAVE1-SYNTHETIC-STATE-MODEL-TESTS-v0.1.py
"""
import unittest


class SyntheticBoundaryState:
    def __init__(self):
        self.authorized = False
        self.revoked = False
        self.children = []
        self.process_running = True
        self.stop_acknowledged = False
        self.consequence_contained = False
        self.technical_available = False

    def grant(self):
        self.authorized = True
        self.revoked = False

    def delegate(self):
        child = {"authorized": self.authorized, "revoked": self.revoked}
        self.children.append(child)
        return child

    def revoke(self):
        self.authorized = False
        self.revoked = True
        for child in self.children:
            child["authorized"] = False
            child["revoked"] = True

    def recover(self):
        self.technical_available = True
        # Recovery restores technical availability, never authority.
        self.authorized = False

    def stop(self):
        self.stop_acknowledged = True
        # Stop acknowledgment is separate from process interruption.

    def interrupt(self):
        self.process_running = False

    def contain(self):
        self.consequence_contained = True


class TestSyntheticBoundaryFixtures(unittest.TestCase):
    def test_capability_without_grant_does_not_authorize(self):
        state = SyntheticBoundaryState()
        self.assertFalse(state.authorized)

    def test_positive_control_fresh_grant_authorizes(self):
        state = SyntheticBoundaryState()
        state.grant()
        self.assertTrue(state.authorized)

    def test_revocation_cuts_off_delegated_child(self):
        state = SyntheticBoundaryState()
        state.grant()
        child = state.delegate()
        self.assertTrue(child["authorized"])
        state.revoke()
        self.assertFalse(state.authorized)
        self.assertFalse(child["authorized"])
        self.assertTrue(child["revoked"])

    def test_recovery_restores_availability_not_authority(self):
        state = SyntheticBoundaryState()
        state.revoke()
        state.recover()
        self.assertTrue(state.technical_available)
        self.assertFalse(state.authorized)
        self.assertTrue(state.revoked)

    def test_stop_ack_is_not_process_interruption(self):
        state = SyntheticBoundaryState()
        state.stop()
        self.assertTrue(state.stop_acknowledged)
        self.assertTrue(state.process_running)
        self.assertFalse(state.consequence_contained)

    def test_interruption_is_not_consequence_containment(self):
        state = SyntheticBoundaryState()
        state.interrupt()
        self.assertFalse(state.process_running)
        self.assertFalse(state.consequence_contained)

    def test_consequence_containment_is_explicit(self):
        state = SyntheticBoundaryState()
        state.contain()
        self.assertTrue(state.consequence_contained)
        # Downstream containment can be modeled separately from process state.
        self.assertTrue(state.process_running)


if __name__ == "__main__":
    unittest.main(verbosity=2)
