# Friction Workbench v0.3 | Build 003
YELLOW / LOCAL DEVELOPMENT / INDEPENDENT REPRODUCTION NOT TESTED. CAN ⊬ MAY.

Consequence-first repair of P01–P11; no network, outbound messages, permissions or authority. Preserve reported occurrence independently of structural qualification. All reports and times are assertions, not authenticated events. This candidate is not a release of the GitHub repository or a change to its license.

## Reproduce locally
Python 3 on POSIX/Linux, standard library only. Inspect source before running. Use an isolated writable directory without credentials. Extract the ZIP, then:

```sh
sha256sum -c SHA256SUMS
python -m unittest -v test_engineer test_pass003
python replay.py > local-replay.json
cmp legacy-report-replay.json local-replay.json
python engineer.py compile specimen-127.json
python engineer.py route unknown_specialist
python engineer.py init local-reports.jsonl
python engineer.py audit specimen-127.json local-reports.jsonl A direct_public_invitation
```

`append ledger event.json --quarantine rejected.jsonl` optionally retains rejection metadata for invalid input envelopes, not the payload. Caller retains original input. Quarantine reads at most 65,537 bytes; oversized inputs get prefix digests, not complete-file digests. Up to 128 rejection records; a full quarantine stops that path and does not evict records. It is a local file, not independently anchored or authenticated; metadata may itself be sensitive. Duplicate valid event IDs and storage failures are not captured by this quarantine. No network, private-data handling or automatic retries.

## Changed semantics
Multiple reports for a single stage, even repeated equivalent assertions, create a conservative hold. No event ID elects a winner. Dependency propagation marks affected stages contested. No automatic resolution, supersession or multi-attempt reauthorization is implemented. Separate attempts or explicit human reconciliation are required. Shared public release is only exact packet digest + public route + public scope + declared owner; expiry and withdrawal apply. Public copies may survive withdrawal. Packet-scoped decline remains packet-scoped; `challenge_recipient` requires explicit matching `challenge_id`, recipient and declared actor, not implicit scope expansion. Clearly unrelated recipient stops are retained as anomalies without blocking this recipient, while relevant ambiguous stops may still hold. All scope assertions can be false.

`no_response` may carry recipient, awaited_kind (receipt/accept/findings), window_start and window_end. Matching reports contest the relevant stage; no match is not proof of absence. Unscoped silence is unresolved. Gain requires explicit beneficiary_id on packet and report, matching capability_target and existing prerequisites; these are declared labels, not proof of benefit. New synthetic specimen has beneficiary B and a new packet version/digest. Legacy packet and evidence remain unchanged; replay never fills in missing beneficiary fields. Distinct actors/source groups/evidence refs do not prove independent origin.

## Evidence and limitations
- baseline-replay.txt: 31 + 33 original tests reproduced in isolated extracted archives, original member digests checked; 18 + 11 omissions probes reproduced with parsed equality.
- test-results.txt: 33 adapted regression checks + 18 new checks, all successful. Not an independent review. The only regression fixture changes are the new versioned specimen and matching beneficiary fields.
- legacy-report-replay.json: 25 sequences (23 nonempty), 218/218 reported events retained, deterministic byte equality. P02 alternative relabelled history is covered by a separate new test, not counted as a second historical sequence.
- original-omissions-*-reproduced.json: original probe outputs; preserved original archives remain outside this package.
- repair-register.md: repair crosswalk and remaining boundaries.

Local prefix checkpoints remain untrusted without separate custody. Same-time ordering, malicious report injection, duplicate-induced denial of service, cross-version identity and challenge scope, distributed writers, crash recovery, raw rejected-input custody, consent enforcement, actual provider behavior and independent human capability observation remain unverified. Do not deploy or contact specialists from this tool. Proposed specialist routes: #166/#131 (composition), #174 (evaluation), #146/#171 (custody), #176/#182 (withdrawal/provenance), #177 (Boardy), #230 (reproduction); coordinate #178. Encyclopedia of Chaos repair record prepared locally only. Human owner and affected recipients retain decision and refusal.
