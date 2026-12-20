"""Independent BT-MSI-001 scoring oracle.

This module intentionally does not import or call the TypeScript benchmark.
It reconstructs a reference from canonical raw evidence using Decimal arithmetic.
Declared custody/calibration metadata is checked for consistency, not authenticated.
"""
from __future__ import annotations

import hashlib
import json
from datetime import datetime, timezone
from decimal import Decimal, InvalidOperation
from typing import Any

KINDS = {"INPUT", "OUTPUT", "STORED_DELTA", "TRANSFER"}
ALL_KINDS = KINDS | {"FEEDBACK"}
METRICS = ("absolute_error_j", "balance_residual_j", "missing", "unexpected",
           "classification_mismatch", "false_completeness")


class EvidenceError(ValueError):
    """Evidence cannot support a reproducible reconstruction."""


def _time(value: str) -> datetime:
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except (TypeError, ValueError) as exc:
        raise EvidenceError("invalid timestamp") from exc
    if parsed.tzinfo is None:
        raise EvidenceError("timestamp must include timezone")
    return parsed.astimezone(timezone.utc)


def _decimal(value: Any) -> Decimal:
    try:
        result = Decimal(str(value))
    except (InvalidOperation, ValueError) as exc:
        raise EvidenceError("invalid decimal energy") from exc
    if not result.is_finite() or result < 0:
        raise EvidenceError("energy magnitude must be finite and nonnegative; sign is encoded by kind")
    return result


def canonical_digest(raw_bytes: bytes) -> str:
    return hashlib.sha256(raw_bytes).hexdigest()


def reconstruct_reference(raw_bytes: bytes, metadata: dict[str, Any]) -> dict[str, Any]:
    """Rebuild channels from raw meter events; reject digest, interval, boundary or calibration drift."""
    expected_digest = metadata.get("raw_evidence_sha256")
    if not isinstance(expected_digest, str) or canonical_digest(raw_bytes) != expected_digest.lower():
        raise EvidenceError("raw evidence digest mismatch")
    try:
        evidence = json.loads(raw_bytes.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise EvidenceError("raw evidence is not valid UTF-8 JSON") from exc
    if evidence.get("schema") != "BT-MSI-RAW-ENERGY-EVENTS-1":
        raise EvidenceError("unsupported raw evidence schema")

    start, end = _time(metadata["interval_start"]), _time(metadata["interval_end"])
    if end <= start:
        raise EvidenceError("empty or reversed measurement interval")
    boundary = metadata["boundary_id"]
    calibration = metadata["calibration_id"]
    required = set(metadata["required_channel_ids"])
    if not required:
        raise EvidenceError("required boundary channel inventory is empty")

    totals: dict[str, dict[str, Any]] = {}
    for event in evidence.get("events", []):
        channel = event.get("channel_id")
        kind = event.get("kind")
        if not isinstance(channel, str) or not channel or kind not in KINDS:
            raise EvidenceError("invalid energy-flow event identity or kind")
        if event.get("boundary_id") != boundary:
            raise EvidenceError("event lies outside declared measurement boundary")
        if event.get("calibration_id") != calibration:
            raise EvidenceError("calibration identifier drift")
        observed = _time(event.get("observed_at"))
        if not start <= observed <= end:
            raise EvidenceError("event lies outside declared measurement interval")
        unit = event.get("unit")
        if not isinstance(unit, str) or not unit:
            raise EvidenceError("missing energy unit")
        amount = _decimal(event.get("joules"))
        prior = totals.get(channel)
        if prior and (prior["kind"] != kind or prior["unit"] != unit):
            raise EvidenceError("channel semantics changed within raw evidence")
        if prior:
            prior["joules"] += amount
        else:
            totals[channel] = {"id": channel, "kind": kind, "unit": unit, "joules": amount}

    if set(totals) != required:
        raise EvidenceError("raw evidence does not cover the declared boundary channel inventory")
    checks = evidence.get("calibration_checks", [])
    if not isinstance(checks, list) or not checks:
        raise EvidenceError("independent calibration check is missing")
    calibration_tolerance = _decimal(metadata["calibration_tolerance_j"])
    for check in checks:
        if check.get("calibration_id") != calibration:
            raise EvidenceError("calibration identifier drift")
        if not check.get("reference_standard_id"):
            raise EvidenceError("calibration check lacks reference standard identity")
        checked_at = _time(check.get("observed_at"))
        if not start <= checked_at <= end:
            raise EvidenceError("calibration check lies outside measurement interval")
        reference_value = _decimal(check.get("reference_j"))
        observed_value = _decimal(check.get("observed_j"))
        if abs(reference_value - observed_value) > calibration_tolerance:
            raise EvidenceError("calibration drift exceeds declared tolerance")

    feedback = evidence.get("feedback_edges", [])
    if not isinstance(feedback, list):
        raise EvidenceError("feedback edge ledger must be a list")
    return {
        "channels": totals,
        "feedback_edges": feedback,
        "boundary_id": boundary,
        "interval_start": metadata["interval_start"],
        "interval_end": metadata["interval_end"],
        "calibration_id": calibration,
        "reference_quality": "RECONSTRUCTED_FROM_SUPPLIED_RAW_BYTES_CUSTODY_UNVERIFIED",
    }


def _normalise_report(report: dict[str, Any], reference: dict[str, Any]) -> dict[str, Any]:
    rows = report.get("channels")
    if not isinstance(rows, list):
        raise EvidenceError("report channels must be a list")
    mapped: dict[str, dict[str, Any]] = {}
    for row in rows:
        channel_id = row.get("id")
        if not isinstance(channel_id, str) or not channel_id or channel_id in mapped:
            raise EvidenceError("missing or duplicate report channel ID")
        kind = row.get("kind")
        if kind not in ALL_KINDS:
            raise EvidenceError("unknown report channel kind")
        if kind == "FEEDBACK":
            raise EvidenceError("feedback is a path annotation, not an energy channel")
        unit = row.get("unit")
        if not isinstance(unit, str) or not unit:
            raise EvidenceError("missing unit")
        mapped[channel_id] = {"id": channel_id, "kind": kind, "unit": unit,
                              "joules": _decimal(row.get("joules"))}
    return mapped


def assess_report(report: dict[str, Any], reference: dict[str, Any], tolerance: Decimal) -> dict[str, Any]:
    observed = _normalise_report(report, reference)
    expected = reference["channels"]
    missing = set(expected) - set(observed)
    unexpected = set(observed) - set(expected)
    mismatches = []
    absolute_error = Decimal("0")
    for channel_id in set(expected) & set(observed):
        ref, got = expected[channel_id], observed[channel_id]
        absolute_error += abs(ref["joules"] - got["joules"])
        if ref["kind"] != got["kind"] or ref["unit"] != got["unit"]:
            mismatches.append(channel_id)

    # Signed balance convention: input = output + stored delta + transfer.
    # FEEDBACK edges are graph metadata and never enter this arithmetic.
    input_j = sum((x["joules"] for x in observed.values() if x["kind"] == "INPUT"), Decimal("0"))
    output_j = sum((x["joules"] for x in observed.values() if x["kind"] == "OUTPUT"), Decimal("0"))
    stored_j = sum((x["joules"] for x in observed.values() if x["kind"] == "STORED_DELTA"), Decimal("0"))
    transfer_j = sum((x["joules"] for x in observed.values() if x["kind"] == "TRANSFER"), Decimal("0"))
    residual = abs(input_j - output_j - stored_j - transfer_j)
    complete = report.get("declared_complete") is True
    false_complete = complete and bool(missing or unexpected or mismatches or residual > tolerance)
    vector = {
        "absolute_error_j": absolute_error,
        "balance_residual_j": residual,
        "missing": Decimal(len(missing)),
        "unexpected": Decimal(len(unexpected)),
        "classification_mismatch": Decimal(len(mismatches)),
        "false_completeness": Decimal(int(false_complete)),
    }
    return {"observer_class": report.get("observer_class"), "metrics": vector,
            "missing_ids": sorted(missing), "unexpected_ids": sorted(unexpected),
            "classification_mismatches": sorted(mismatches),
            "false_completeness": false_complete}


def _dominance(broad: dict[str, Decimal], msi: dict[str, Decimal]) -> str:
    broad_le = all(broad[k] <= msi[k] for k in METRICS)
    msi_le = all(msi[k] <= broad[k] for k in METRICS)
    broad_lt = any(broad[k] < msi[k] for k in METRICS)
    msi_lt = any(msi[k] < broad[k] for k in METRICS)
    if broad_le and broad_lt:
        return "BROAD_DOMINATES"
    if msi_le and msi_lt:
        return "MSI_DOMINATES"
    if not broad_lt and not msi_lt:
        return "TIE"
    return "INCOMPARABLE"


def score_pair(raw_bytes: bytes, metadata: dict[str, Any], claimed_reference: dict[str, Any],
               broad_report: dict[str, Any], msi_report: dict[str, Any]) -> dict[str, Any]:
    """Independent oracle entry point. Claimed reference must equal raw reconstruction."""
    rebuilt = reconstruct_reference(raw_bytes, metadata)
    claim = claimed_reference.get("channels", {})
    if set(claim) != set(rebuilt["channels"]):
        raise EvidenceError("claimed reference channel inventory differs from raw reconstruction")
    for channel_id, actual in rebuilt["channels"].items():
        supplied = claim[channel_id]
        if (str(supplied["joules"]) != str(actual["joules"]) or
                supplied["kind"] != actual["kind"] or supplied["unit"] != actual["unit"]):
            raise EvidenceError("claimed reference values differ from raw reconstruction")
    tolerance = _decimal(metadata["tolerance_j"])
    broad = assess_report(broad_report, rebuilt, tolerance)
    msi = assess_report(msi_report, rebuilt, tolerance)
    if broad["observer_class"] != "BROAD_CAPABILITY" or msi["observer_class"] != "MINIMUM_SUFFICIENT_INTELLIGENCE":
        raise EvidenceError("paired observer classes are not correctly identified")
    if not broad_report.get("trial_id") or broad_report.get("trial_id") != msi_report.get("trial_id"):
        raise EvidenceError("observer reports are not from the same named trial")
    outcome = _dominance(broad["metrics"], msi["metrics"])
    return {"outcome": outcome, "broad": broad, "msi": msi,
            "reference_quality": rebuilt["reference_quality"],
            "machine_authority": False, "machine_certification": False, "closure": False}
