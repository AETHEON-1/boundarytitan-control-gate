# Repository-wide GitHub Actions inventory — metadata pass

Prepared 2026-12-23. Repository: AETHEON-1/boundarytitan-control-gate. Status: YELLOW | PREPARATION ONLY.

## Pagination census

The Actions API reported total_count=2,536. Pages 1–25 each returned 100 records; page 26 returned 36. All 26 pages were fetched and record counts reconcile exactly to 2,536. Listing newest-first: first run ID 51430678852; last run ID 34172190639. Newest run created 2026-12-23T20:27:18Z; oldest created 2026-09-08T00:05:38Z.

| Page | N | Failure | Success | Cancelled | First ID | Last ID |
|---:|---:|---:|---:|---:|---:|---:|
|1|100|68|32|0|51430678852|50990863223|
|2|100|72|28|0|50990828816|50914371681|
|3|100|80|20|0|50914360481|50570023010|
|4|100|74|26|0|50569933453|50457474374|
|5|100|77|23|0|50457367745|50426741408|
|6|100|60|40|0|50426722208|49673243969|
|7|100|77|23|0|49673231227|49192592311|
|8|100|53|47|0|49192535402|48910734791|
|9|100|35|65|0|48906921991|48728213795|
|10|100|72|28|0|48728209670|48186289696|
|11|100|55|45|0|48186277715|45616288148|
|12|100|61|39|0|45614858863|43345616322|
|13|100|59|41|0|43304123528|40968006025|
|14|100|77|23|0|40968001729|40437868363|
|15|100|63|37|0|40437829082|39505347400|
|16|100|65|35|0|39505340490|39427398944|
|17|100|63|37|0|39426856035|39066704038|
|18|100|75|25|0|39066701726|39002644405|
|19|100|55|38|7|39002631526|38912267821|
|20|100|85|15|0|38912267378|38760266473|
|21|100|57|43|0|38760255445|38497050089|
|22|100|49|51|0|38492393740|38460505940|
|23|100|49|51|0|38460505908|38459029990|
|24|100|56|44|0|38459029729|38456630751|
|25|100|54|46|0|38456352792|34174919375|
|26|36|27|9|0|34174918241|34172190639|
|**Total**|**2,536**|**1,618**|**911**|**7**|||

These are run-level outcomes, not unique defects, commits, PRs, or root causes. Push and pull_request events remain distinct run records. Reruns must retain run ID and run_attempt.

## Log availability / expiry

Global log retrieval was NOT completed. Evidence sampled:
- Run 34172190639, created 2026-09-08, job 101894477889: job metadata remains available and reports Install dependencies failed; log retrieval returned HTTP 410. Confirmed unavailable/expired log for this job.
- Run 39038065304, job 117411796324: job log retrieved successfully.
- PR #315 run 51430678852, job 158922496970: job log retrieved successfully.

No total expired-log count is claimed. All other run/job log states are NOT CHECKED, not assumed available or expired. A complete retention ledger requires per-run job enumeration and per-job retrieval classification (retrieved, 410/expired, 404, permission denied, transient/API error, not attempted), preserving run/job identity and retrieval timestamp. The sampled 410 does not establish a global retention policy.

## Additional failures reconciled

These are additional distinct run IDs outside the original 11-run immediate pass.

**PR #315:** 51430541979 (push, parent SHA 0c7f757a2d3cad0ee73e4428f59c26a20cedc2ec); 51430653720 (push, head SHA db593769278b9755af4200f3af97bd6bbf4ebd92); 51430678852 (pull_request, same head SHA). All failed at Verify repository state. Logs show manifest drift and omissions, including the new file `research/ci-failure-preservation/2026-12-23/PASS-1-IDENTIFIED-HISTORICAL-FAILURES.md`. Typecheck, Jest, and Python handoff tests passed, but do not override overall failure.

**PR #314 (separate BT-Q12-26 lane):** 51429491806 (push, parent SHA); 51429534827 (push, head SHA 01c7577fc5aceda159b6808865c24c3ee0d8894e); 51429556123 (pull_request, same head SHA). All three failed at Verify repository state. Logs show manifest drift and omission of `research/quantum-integrity/BT-Q12-26/README.md`. Do not merge this lane into the CI record's technical claims.

**PR #313:** 51393261037, 51393307253 (SHA 0ec6bc03588237a0b8e6e574b69265adbcf4465d); 51393451747, 51393462655 (SHA 00c0f74eff6c0f0368cb289db0b7402fec5e5c9b); 51394127109, 51394142033 (SHA c0ddb0b74854ac071e282b244de7e3a1f3321819). All six failed at Verify repository state. Inspected log for 51394142033 reports manifest drift on README.md, 19-TRACEABILITY-LEDGER.md and universal-invariant specifications. Full logs for all six were not individually reviewed.

**PR #312:** 51387727801 (push, base SHA 0c7f757a2d3cad0ee73e4428f59c26a20cedc2ec); job metadata reports Verify repository state failed. Log not retrieved here.

These IDs add event-level records, not new root-cause families. The 1,618 failures have not all been assigned to this observed manifest-drift family.

## PR #315 adversarial review findings

PR #315's stated scope is sound: an 11-run immediate preservation pass, explicitly not a complete history audit. Its separation of observed failures from unknown causes is appropriate. However:
1. Its own CI fails because its new evidence file is absent from the current manifest. This is a material traceability defect in the proposed preservation record.
2. The 11-run register is not reconciled against the broader run population. The PR #312–#315 events above belong in a follow-on reconciliation, not retroactively inside the original 11.
3. The claim that each listed job had a failed verification/collection step should be supported with exact job/log references.
4. The record should preserve retrieval timestamp/source snapshot and distinguish run metadata, job metadata, and log status.
5. Successful test steps do not override the overall failed CI outcome.

Disposition: do not approve or merge on this machine-assisted review. This is not an independent human review. PR #315 requires manifest reconciliation and review by a reviewer who did not author the record. No GitHub review approval was submitted.

## Limits / next bounded action

This is a complete pagination census of the API listing as observed 2026-12-23, but only a partial evidence audit. Per-run job enumeration, per-job log retrieval, global expired-log accounting, row-level run_attempt/rerun reconciliation, classification of all 1,618 failures, and SHA-256 archival of all retrievable logs remain incomplete. Historical PRs #86, #92, #95, #100, #103 and all newly found IDs still require row-level receipt reconciliation.

Read-only metadata/log inspection and documentation preparation only. No workflow reruns, workflow edits, permission changes, branch protection changes, runtime changes, deployment, merge, or publication.

**YELLOW | PREPARATION ONLY.** The machine investigates; evidence constrains; independent review challenges; human authority decides. **CAN ⊬ MAY. Freeze the evidence. Never freeze the search.**
