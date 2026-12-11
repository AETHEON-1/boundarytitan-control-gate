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

## Fast route: no npm install

This is a more compact route to the same pinned source, not a replacement for the historical reproduction instructions. Git and Node.js 24 are required; Python is optional unless reproducing calibration. A public repository fetch is the only network operation in these commands. Run in a disposable local directory after inspecting the pinned sources.

```sh
mkdir bt-foundry-review
cd bt-foundry-review
git init
git remote add origin https://github.com/AETHEON-1/boundarytitan-control-gate.git
git fetch --depth=1 origin f0cd739fbbc266eaa6ee8b717849461f85def926
git checkout --detach FETCH_HEAD
git fetch --depth=1 origin 6619a885c9425930e3d1ebd8028391e67122a719
node research-edition/packaging/build-foundry.cjs ./foundry-local
cd foundry-local
node cli.cjs --test
node demo.cjs
```

The compact shallow-fetch route is documented, not independently exercised on every Git host/OS. If a host refuses direct commit fetch, use the earlier full-clone route. The exporter validates every pinned Git blob and refuses an existing output path. Do not treat a verified blob as independently authenticated evidence.

Try a single useful instrument through the JSON CLI (POSIX shell):

```sh
printf '%s\n' '{"command":"observe","input":{"id":1,"value":{"required":["source","owner"],"supplied":["source"]}}}' | node cli.cjs
```

Expected: the missing item owner appears in the observation; authority is NONE. The instrument checks supplied lists, not the authenticity or ownership of external records. The same operation can be called from ordinary JavaScript using `require('./unified.cjs').observe(1,{required:['source','owner'],supplied:['source']})`.

## Reproduce all 35 identifiers and their bounded aggregation tests

```sh
node -e 'const a=require("node:assert/strict"),{observe,fixtures}=require("./unified.cjs");const ids=Object.keys(fixtures).map(Number).sort((x,y)=>x-y);a.deepEqual(ids,Array.from({length:35},(_,i)=>i+1));for(const id of ids){const out=observe(id,fixtures[id]);a.equal(out.authority,"NONE")}console.log("35/35 fixture identifiers observed; no authority granted")'
node unified.cjs
```

The second command uses the existing pinned upstream test function. It checks 35 individual fixtures, 1,225 ordered pairs and 42,875 ordered triples (with repetition), plus authored rejection/boundary checks. These are fixed-input join aggregations, NOT evidence of arbitrary semantic chaining or independent corroboration. The test report must retain failures and its evidence digest. The normal CI workflow now runs this existing test function as part of exported-package verification; no new test runner, package or permission is introduced. A green CI cannot substitute for a specialist's independently chosen negative specimens.

For an independent challenge, use [issue #230](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/230), select one instrument and a negative specimen not supplied here, and record the exact output and mismatch using section C. Do not infer operational authority from the output.
