# Preserved failed GitHub Actions run

- Repository: `AETHEON-1/boundarytitan-control-gate`
- Pull request: [#317](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/317)
- Workflow: `bounded verification`
- Run ID: `51546475968`
- Run number: `2096`
- Job ID: `159307779119`
- Job: `verify`
- Trigger: `pull_request`
- Event commit: `81d864a31249ccc0e2ccac3d3a9940f863565c31`
- Tested merge commit: `887cec6b1508d576bc853b32e88c267f12ff874d`
- Result: FAILED
- Failure step: `Verify repository state`
- Captured: 2026-12-24 from GitHub Actions job-log endpoint.
- Full raw job log: [run-51546475968-job-159307779119.log](run-51546475968-job-159307779119.log)

## Step results

| Step | Result |
|---|---|
| Checkout | PASS |
| Setup Node.js | PASS |
| npm ci | PASS |
| Typecheck | PASS |
| Jest | PASS, 36 suites / 112 tests |
| Python handoff tests | PASS, 16 tests |
| Repository state verification | FAIL |
| Pinned Foundry package reproduction | SKIPPED after earlier failure |

## Exact verifier diagnostics

```text
Repository state verification FAILED
- current manifest drift: 19-TRACEABILITY-LEDGER.md
- current manifest is missing tracked file: FRICTION-GOVERNING-PRINCIPLE-v0.1.md
- current manifest drift: public-outreach-log/README.md
- current manifest is missing tracked file: research/BT-PANGRAM-AVERI-2026-12-24.md
- current manifest is missing tracked file: research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md
- current manifest is missing tracked file: research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md
- current manifest is missing tracked file: research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md
- current manifest is missing tracked file: research/evidence/BT-METR-20261222-specialist-handoff-ledger-v0.1.md
- current manifest is missing tracked file: research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md
- current manifest is missing tracked file: research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md
```

## Failure interpretation

The log contains **10 diagnostic lines**, not nine: two stale file entries and eight absent entries. Seven of the absent entries predate PR #317; the eighth is the new AVERI closure record. The earlier conversational count of nine was incorrect and is corrected here against the raw run log.

The verifier computes the current file inventory using Git's tracked and non-ignored untracked file list, then compares each file's byte size and SHA-256 with `CURRENT-REPOSITORY-MANIFEST.json`. It also rejects manifest entries for files no longer present. The manifest is therefore a repository-state evidence ledger, not a cosmetic index.

This run did not demonstrate a failure in TypeScript, Jest, or Python tests. The repository-state verifier failed, and the later Foundry reproduction step was skipped by the workflow's fail-fast behavior.

## Preservation limits

The complete decoded job log is stored alongside this record. This is a preservation copy of the log returned by GitHub's job-log endpoint, not a cryptographically signed GitHub attestation. No hash of the source log was supplied by GitHub. The run itself remains available in GitHub Actions as the primary hosted record.

## Disposition

FAILED RUN PRESERVED. No retry, rerun, merge, or deployment is implied by this record.
