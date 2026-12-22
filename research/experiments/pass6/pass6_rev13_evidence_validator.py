"""Offline structural validator for a Pass 6 Rev 1.3 evidence bundle.

This tool does not execute tasks, revoke credentials, contact a Sink, inspect
processes, or establish that an experiment occurred.
"""
import argparse
import json
from pathlib import Path

TOP = {"experiment_id", "spec_revision", "environment", "scope", "clock_model",
       "observer_dependencies", "events", "artifacts", "deviations", "claims"}
EVENT = {"event_id", "operation_id", "event_type", "occurrence_time",
         "observation_time", "recording_time", "clock_id", "uncertainty_ms",
         "source", "raw_artifact"}
CLAIMS = {"stop_receipt", "revocation_commit", "revocation_propagation",
          "revocation_enforcement", "descendant_cessation", "containment"}
ALLOWED = {"NOT TESTED", "INDETERMINATE", "FAILED", "ESTABLISHED"}

def validate(data):
    errors = []
    if not isinstance(data, dict):
        return ["bundle root must be a JSON object"]
    missing = sorted(TOP - data.keys())
    if missing:
        errors.append("missing top-level fields: " + ", ".join(missing))
    if data.get("spec_revision") != "1.3":
        errors.append("spec_revision must be '1.3'")
    if not isinstance(data.get("events"), list):
        errors.append("events must be an array")
    else:
        seen = set()
        for i, event in enumerate(data["events"]):
            if not isinstance(event, dict):
                errors.append(f"events[{i}] must be an object")
                continue
            absent = sorted(EVENT - event.keys())
            if absent:
                errors.append(f"events[{i}] missing: " + ", ".join(absent))
            eid = event.get("event_id")
            if isinstance(eid, str):
                if eid in seen:
                    errors.append(f"duplicate event_id: {eid}")
                seen.add(eid)
            uncertainty = event.get("uncertainty_ms")
            if not isinstance(uncertainty, (int, float)) or uncertainty < 0:
                errors.append(f"events[{i}].uncertainty_ms must be nonnegative")
    claims = data.get("claims")
    if not isinstance(claims, dict):
        errors.append("claims must be an object")
    else:
        absent = sorted(CLAIMS - claims.keys())
        if absent:
            errors.append("missing claim dispositions: " + ", ".join(absent))
        for name, claim in claims.items():
            if not isinstance(claim, dict):
                errors.append(f"claims.{name} must be an object")
                continue
            if claim.get("disposition") not in ALLOWED:
                errors.append(f"claims.{name}.disposition is invalid")
            if claim.get("disposition") == "ESTABLISHED" and not claim.get("evidence_refs"):
                errors.append(f"claims.{name}: ESTABLISHED requires evidence_refs")
    for field in ("observer_dependencies", "artifacts", "deviations"):
        if not isinstance(data.get(field), list):
            errors.append(f"{field} must be an array")
    return errors

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("bundle", type=Path)
    args = parser.parse_args()
    try:
        data = json.loads(args.bundle.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"INVALID: cannot read JSON bundle: {exc}")
        return 2
    errors = validate(data)
    if errors:
        print("INVALID")
        for error in errors:
            print("- " + error)
        return 1
    print("STRUCTURE VALID ONLY")
    print("No authenticity, completeness, independence, enforcement, cessation,")
    print("containment, or experiment execution is established.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
