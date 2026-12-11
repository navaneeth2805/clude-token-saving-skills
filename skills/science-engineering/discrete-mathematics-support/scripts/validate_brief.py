#!/usr/bin/env python3
"""Check whether a JSON task brief includes the minimum context for Discrete Mathematics Support.

Usage:
  python scripts/validate_brief.py path/to/brief.json

This checks presence and non-empty values only. It does not certify technical
correctness, safety, legal compliance, or task completion.
"""
from pathlib import Path
import json
import sys

SKILL = 'discrete-mathematics-support'
REQUIRED_FIELDS = ['problem_statement', 'known_values_and_units', 'assumptions_and_boundaries', 'required_method_or_model', 'tolerance_or_validation_basis']

def main():
    if len(sys.argv) != 2:
        print("Usage: python scripts/validate_brief.py path/to/brief.json")
        return 2
    path = Path(sys.argv[1])
    if not path.is_file():
        print(f"ERROR: file not found: {path}")
        return 2
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"ERROR: cannot read valid JSON: {exc}")
        return 2
    if not isinstance(data, dict):
        print("ERROR: brief must be a JSON object.")
        return 2
    missing = [key for key in REQUIRED_FIELDS if key not in data or data[key] in (None, "", [], {})]
    if missing:
        print(f"INCOMPLETE {SKILL} brief. Missing or empty fields:")
        for key in missing:
            print(f"  - {key}")
        return 1
    print(f"PASS: minimum brief fields present for {SKILL}.")
    print("Note: presence checks do not validate the truth or quality of supplied values.")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
