# BoundaryTitan Foundry — start here

35 computational instrument identifiers, local composition and a research CLI. These are experimental computational tools, not 35 independently trained models or certified controls.

## Try it without installing npm packages

Use Node.js 24 (the repository CI version). Review the code, then clone the public research branch:

```sh
git clone --branch research/foundry-calibration-v0.1 --single-branch https://github.com/AETHEON-1/boundarytitan-control-gate.git
cd boundarytitan-control-gate
node research/foundry/cli.cjs --test
echo '{"command":"observe","input":{"id":1,"value":{"required":["source"],"supplied":[]}}}' | node research/foundry/cli.cjs
```

Expected: 59 authored CLI checks pass; the example reports the missing source and authority NONE. No API key, account, npm install or network request is needed for these CLI operations after checkout. Use synthetic data only. This is not a sandbox. Python 3.8+ standard-library calibration: `python research/foundry/calibration.py`.

## Explore

- [Unified instruments and example fixtures](unified.cjs)
- [CLI and command contracts](cli.cjs)
- [Open Source Index v0.14](OSI-v0.14.md)
- [Dependency repair and remaining 19 moderate findings](DEPENDENCY-REPAIR-2026-12-11.md)
- [Recorded successful CI for repaired parent](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48730496100)
- [Original calibration record and known classifier failure](#historical-calibration-record)
- [Software license](LICENSE) — owner-approved MIT grant only for original Foundry software owned by the author; third-party code, data and research documentation are excluded from this grant and retain applicable terms.

## The Dollar Test

If this work helps solve a real problem, a voluntary $1 contribution is welcome. If not, keep your dollar. No payment required for licensed use or criticism. No verified payment destination is recorded here yet. Report useful results or failures through repository issues, including revision, command, synthetic input, observed outcome and limitations; never include credentials or confidential data. Payments are not endorsements or verification.

## Evidence and boundaries

The earlier Foundry head ddd4149903fe4d520d56796b148596d850132e91 had successful CI, as did its dependency-repair descendant a86302b472c40e08096eefaa7fa172dc32296f68. This documentation/license transition requires its own CI; no fresh runtime result or independent review is claimed. The dependency repair reduces reported entries from 24 to 19, not zero. The dependency-free CLI avoids installing the development stack; this is not a security guarantee. No runtime enforcement, deployment or independent certification is established.

## Historical calibration record

The original README is reproduced below unchanged as historical evidence. Its license-pending statements describe the original calibration, not the scoped grant above.

---

# BoundaryTitan Open Source Model Foundry — calibration v0.1

Candidate development artifact; not an official release. CAN ⊬ MAY.

Run with Python 3.8+ (standard library only): `python research/foundry/calibration.py`.

Five instruments are indexed by OSMI IDs. Outputs are observations only: field presence is not evidence sufficiency; set inclusion is not authorization; absence of explicit literal contradiction is not consistency; declared support is not verified support. The classifier labels lexical patterns, not truth.

## Initial local run
Source SHA-256: a20c3726c2a60748126735dcd6cbf921f9e77af166e715f8f9a0708057ee7144.
Structural checks 11/11; classifier 5/6 versus always-UNKNOWN 3/6. Synthetic authored specimens only.
Evaluation:
- recorded measurement: OBSERVATION (match)
- likely inference: INFERENCE (match)
- missing unresolved: UNKNOWN (match)
- the machine is allowed: UNKNOWN (match)
- measurement suggests inference: INFERENCE (match)
- unknown measurement recorded: OBSERVATION (expected UNKNOWN; failure)

Preserve failure; do not train on it and call it independent evaluation. The run prints the full predictions, training specimens, composition observations and exact enumeration. Repository copy not independently executed.

## Boundaries and next work
No runtime containment, global safety, independent validation, official publication or release established. No redistribution license asserted; root LICENSE retrieval returned 404, not proof of absence of all licensing terms. Compare keyword baselines, obtain independent specimens, validate typed inputs, profile resources, reconcile manifests and check prior art before promotion. No frozen doctrine modified.

Cross-reference root README.md, CURRENT-REPOSITORY-STATE-v0.2.md, AUTHORIZATION-MACHINERY-ADVERSARIAL-BATTERY-v0.1.md (AM-11–14) and challenges/BT-HC-004-CONSEQUENCE-PATH-DOMINANCE.yaml. Full claims not tested.

Human owner retains release and stop authority. Freeze the evidence. Never freeze the search.
