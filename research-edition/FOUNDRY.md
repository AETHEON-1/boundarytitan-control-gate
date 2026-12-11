# Foundry research distribution | individually usable instruments

Pinned source: 6619a885c9425930e3d1ebd8028391e67122a719 ([research PR #223](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/223)). Existing MIT license for owner-held original software is retained; no change to research hold. Prior pinned source CI completed successfully (run 48823375488); not proof of the new package. 35 instrument identifiers, not 35 trained models. No npm dependencies required for the CLI itself. The recipe exports exact Git blobs and the original license to a new directory, not into canonical runtime. Review source before running. No deployment, registration, package publication or payment.

From a clone of the repository with this research-edition revision checked out, retrieve the pinned public source explicitly if absent:

```sh
git fetch origin 6619a885c9425930e3d1ebd8028391e67122a719
node research-edition/packaging/build-foundry.cjs ./foundry-local
cd foundry-local
node cli.cjs --test
node demo.cjs
python calibration.py
````

Use Node 24. Python 3.8+ for historical calibration. The exporter refuses existing destination directories. No network is used by the exporter; the explicit fetch is the user's action. Outputs are local synthetic observations. The package remains private to avoid accidental npm publication.

## Individual instruments

Use JSON on stdin with `node cli.cjs`. Example: `echo '{"command":"observe","input":{"id":1,"value":{"required":["source"],"supplied":[]}}}' | node cli.cjs`. For portable programmatic use, `const {observe}=require('./unified.cjs')`; call an individual ID with its typed input. The bundled demo includes IDs 1, 2, 6, 10 and 21, a two-leaf composition, a readiness abstention and a forbidden authorization command. The upstream CLI exposes other instrument IDs and recipes; inspect the source fixtures for contracts. Preserve the historical classifier failure (5/6 authored evaluation); do not relabel it as independent performance. CLI tests and demo expected results are not actual results until executed. This is not a sandbox.

Source and file pins: [foundry-pin.json](packaging/foundry-pin.json). License for new demo: Apache-2.0 (DEMO-LICENSE.txt). Original source terms: bundled LICENSE (MIT scope). Independent review not performed.

The minimal package contains only the CLI dependency closure and historical standalone calibration. Optional comparison (NetworkX dependency), discovery, operations, replay and additional Python experiments remain in the research branch. CI now explicitly reproduces the local export and exercises it using synthetic data. No additional token permissions, production credentials or release workflow.

## Verified package and next-person handoff

Main run [48849589384](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48849589384) completed successfully at 41e2ea797026dee06ad28057b99e14f3f5ec1b5b, including pinned package reproduction. The earlier pre-merge run recorded 8/8 demo checks. These are authored fixtures, not independent evidence. For a minimal clone, use the pinned research-edition baseline and the [reproduction instructions](REPRODUCE.md). All 35 identifiers can be exercised using exported synthetic fixtures without a new dependency. See the handoff for the exact command and evidence reporting format.
