# Research Edition | independent reproduction handoff

## A. Run the tested baseline

Node.js 24, Git and optionally Python 3.8+ are required. Review the source and use an isolated local directory with synthetic inputs; no credentials, accounts, payment or npm install required for this Foundry subset. The pinned main baseline was observed at 41e2ea797026dee06ad28057b99e14f3f5ec1b5b; CI [48849589384](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48849589384) passed. This guide is a later handoff, not an independent reproduction.

```sh
git clone --no-checkout https://github.com/AETHEON-1/boundarytitan-control-gate.git boundarytitan-research
cd boundarytitan-research
git checkout --detach 41e2ea797026dee06ad28057b99e14f3f5ec1b5b
git fetch origin 6619a885c9425930e3d1ebd8028391e67122a719
node research-edition/packaging/build-foundry.cjs ./foundry-local
cd foundry-local
node cli.cjs --test
node demo.cjs
python3 calibration.py
```

Expected from prior authored tests: CLI tests succeed, eight demo tests pass, calibration structural tests pass; historical classifier errors remain visible. No conclusion about truth, authorization, independent source verification or runtime containment follows.

## B. Exercise all individual instrument IDs with their source fixtures

From the exported folder:

```sh
node -e 'const {observe,fixtures}=require("./unified.cjs"); for(const [id,value] of Object.entries(fixtures)){console.log(JSON.stringify(observe(Number(id),value)))}'
```

This enumerates authored input fixtures, not 35 independently trained models. For programmatic integration, import observe and supply only JSON-compatible values. Do not pass outputs as execution credentials or independent corroboration. The exact source fixture map in unified.cjs defines sample inputs.

## C. Record an independent result

Use a GitHub issue or your own local record. Include: reproduction identifier; source commit; environment and tool versions; command; synthetic input or permitted source reference; observed output; expected output; mismatch; failure artifact/hash; untested surfaces; potential conflict; reviewer identity (or declared anonymous); proposed correction; reopening condition. Separate supplied, observed, inferred and unknown. Do not include secrets or personal records. A failed reproduction is valuable; preserve rather than overwrite it.

## D. Try to defeat the claim

- Remove a required input, change a declared scope or supply duplicated source labels. Is missing evidence surfaced without asserting truth?
- Supply an unsupported authorization command. Does the CLI reject it?
- Compare an independent implementation against the same valid-input fixtures, then test malformed inputs separately.
- Trace the composition output to an actual external decision boundary. The Foundry is not that boundary.

The repository owner and independent reviewers retain their own dispositions. This is an invitation to review, not a certification or production recommendation.

CAN ⊬ MAY.
