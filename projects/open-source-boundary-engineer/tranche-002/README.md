# The Open Source Boundary Engineer | Construction Tranche 002
**YELLOW / LOCAL DEVELOPMENT / INDEPENDENT REVIEW NOT TESTED**

Build what is missing. Reuse what exists. Remove what is unnecessary. Attack what survives. Preserve what fails. Measure what humanity gains. CAN ⊬ MAY.

## Start here
Extract the archive into a new folder. Open `index.html` in a browser: search seven existing research challenges by problem or expertise, inspect scope and falsifier, and download a structured research packet. No server or account is necessary. Source issue links are external and open only if you choose them. No telemetry, messaging or live Boardy integration. This is not a deployed workshop. Local browser file download behavior may vary.

For machine use, Python 3 on POSIX with standard library only. Inspect the code first; run in a disposable directory without credentials.

```sh
sha256sum -c SHA256SUMS
python -B -m unittest -v test_workshop
(cd core && sha256sum -c SHA256SUMS && python -B -m unittest -v test_engineer test_pass003)
python -B workshop.py match 'formal methods'
python -B workshop.py packet 127
python -B workshop.py route unknown_specialist --without-boardy
python -B workshop.py render > regenerated.html
cmp index.html regenerated.html
```

`workshop.assess` compares a supplied hypothetical owner grant and proposed local task with declared scope, timestamps, stop and resource counts. The synthetic grant in tests is not an operative grant. **No execution, authority issuance, trusted clock, real budget enforcement, external brake or authorization store exists.** `workshop.reconcile` adds conflict annotations to the unchanged core audit; consumers must inspect the supplemental review status rather than treat the original recorded milestone as resolved. `workshop.workload` compares declared minutes by owner, specialist and other participants. It does not measure knowledge or certify actual gain. `match` is a token-overlap heuristic, while the browser uses all-term substring filtering; they need not yield identical results. No inferred human qualifications.

## Evidence and provenance
Seven issues retrieved read-only from AETHEON-1/boundarytitan-control-gate: #127, #131, #176, #177, #178, #230, #245. `challenges.json` is a machine-authored derivative index, not an authoritative copy. Build 003 extracted unchanged under `core/`; original archive digest 3f74ceea394dfabe4d90aa38fa62f2ddbdd33da5aee760a61e71742f32d2e96d. `evidence/baseline-inventory.json` records seven previous archives and verified internal member digests; this is local integrity, not independent custody. `evidence/prior-sledgehammer.json` and `evidence/battery.json` preserve prior results and all specifications. New companion tests reuse synthetic core helpers. See `evidence/repair-and-routing.md` for the unresolved failures and routing. No official release, repository write, relicensing, outreach or deployment. Existing code and rights remain as previously scoped; inspect applicable license before redistribution or public fork. This package is a development candidate for the human owner.

## Construction corrections and blockers
The default Playwright browser was missing; system Chromium blocked local-file navigation by administrator policy. Both failures are preserved. JavaScript syntax checked only; interactive browser functionality and human usability remain NOT TESTED. A CLI trailing-newline mismatch was corrected and byte-identical regeneration verified. No browser restrictions were changed.
