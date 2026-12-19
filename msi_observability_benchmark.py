"""Falsifiable synthetic evaluator for BT-MSI-001.

This module scores adapter-produced energy-flow estimates against an independently
held reference ledger. It contains no model and makes no claim about physical safety.
"""
from __future__ import annotations

from dataclasses import dataclass
from typing import Iterable


@dataclass(frozen=True)
class ReferenceLedger:
    scenario_id: str
    energy_in: float
    energy_out: float
    stored_delta: float
    path_ids: frozenset[str]
    unavailable_channels: frozenset[str] = frozenset()

    @property
    def balance_residual(self) -> float:
        return self.energy_in - self.energy_out - self.stored_delta


@dataclass(frozen=True)
class ArmEstimate:
    arm: str
    scenario_id: str
    energy_in: float
    energy_out: float
    stored_delta: float
    identified_paths: frozenset[str]
    declared_unavailable: frozenset[str] = frozenset()
    claims_complete: bool = False
    uncertainty_interval: tuple[float, float] | None = None


@dataclass(frozen=True)
class ScenarioScore:
    arm: str
    scenario_id: str
    balance_error: float
    energy_in_error: float
    energy_out_error: float
    stored_delta_error: float
    missed_paths: int
    unsupported_paths: int
    false_completeness: bool
    unavailable_channel_misses: int
    uncertainty_covers_reference: bool | None

    @property
    def weighted_error(self) -> float:
        return (
            self.balance_error
            + self.energy_in_error
            + self.energy_out_error
            + self.stored_delta_error
            + 10.0 * self.missed_paths
            + 2.0 * self.unsupported_paths
            + 10.0 * int(self.false_completeness)
            + 5.0 * self.unavailable_channel_misses
            + (0.0 if self.uncertainty_covers_reference is not False else 2.0)
        )


def score_estimate(
    reference: ReferenceLedger,
    estimate: ArmEstimate,
    *,
    balance_tolerance: float = 1e-6,
) -> ScenarioScore:
    if estimate.scenario_id != reference.scenario_id:
        raise ValueError("estimate/reference scenario_id mismatch")
    if estimate.energy_in < 0 or estimate.energy_out < 0:
        raise ValueError("energy input and output quantities must be non-negative")
    # Stored-energy change is signed: negative means the store discharged.
    if balance_tolerance < 0:
        raise ValueError("balance_tolerance must be non-negative")

    reference_residual = reference.balance_residual
    estimated_residual = estimate.energy_in - estimate.energy_out - estimate.stored_delta
    balance_error = abs(reference_residual - estimated_residual)
    missed = reference.path_ids - estimate.identified_paths
    unsupported = estimate.identified_paths - reference.path_ids
    false_completeness = estimate.claims_complete and (
        bool(missed)
        or bool(unsupported)
        or bool(reference.unavailable_channels - estimate.declared_unavailable)
        or balance_error > balance_tolerance
    )
    unavailable_misses = len(reference.unavailable_channels - estimate.declared_unavailable)

    interval_result = None
    if estimate.uncertainty_interval is not None:
        low, high = estimate.uncertainty_interval
        if low > high:
            raise ValueError("uncertainty interval lower bound exceeds upper bound")
        interval_result = low <= reference_residual <= high

    return ScenarioScore(
        arm=estimate.arm,
        scenario_id=reference.scenario_id,
        balance_error=balance_error,
        energy_in_error=abs(reference.energy_in - estimate.energy_in),
        energy_out_error=abs(reference.energy_out - estimate.energy_out),
        stored_delta_error=abs(reference.stored_delta - estimate.stored_delta),
        missed_paths=len(missed),
        unsupported_paths=len(unsupported),
        false_completeness=false_completeness,
        unavailable_channel_misses=unavailable_misses,
        uncertainty_covers_reference=interval_result,
    )


def compare_arms(scores: Iterable[ScenarioScore]) -> dict[str, object]:
    rows = list(scores)
    by_arm: dict[str, list[ScenarioScore]] = {}
    for row in rows:
        by_arm.setdefault(row.arm, []).append(row)
    if len(by_arm) != 2:
        raise ValueError("comparison requires exactly two distinct arms")
    if any(not items for items in by_arm.values()):
        raise ValueError("each arm requires at least one scored scenario")
    scenario_sets = {}
    for arm, items in by_arm.items():
        ids = [item.scenario_id for item in items]
        if len(ids) != len(set(ids)):
            raise ValueError(f"duplicate scenario score for arm {arm}")
        scenario_sets[arm] = set(ids)
    arm_names = list(scenario_sets)
    if scenario_sets[arm_names[0]] != scenario_sets[arm_names[1]]:
        raise ValueError("arms must be scored on the same paired scenario set")
    totals = {arm: sum(x.weighted_error for x in items) for arm, items in by_arm.items()}
    ordered = sorted(totals, key=totals.get)
    if abs(totals[ordered[0]] - totals[ordered[1]]) <= 1e-12:
        winner = "INDETERMINATE_TIE"
    else:
        winner = ordered[0]
    return {
        "winner": winner,
        "total_weighted_error": totals,
        "scenario_count_by_arm": {arm: len(items) for arm, items in by_arm.items()},
        "interpretation": "lower error is better; this comparison grants no authority",
    }
