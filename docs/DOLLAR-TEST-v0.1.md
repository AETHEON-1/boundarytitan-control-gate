# Σ₂ | The Dollar Test v0.1

Prepared 2026-12-11. Human approval to prepare recorded in conversation. State: PREPARATION ONLY; public campaign launch and payment setup remain unestablished.

## Invitation

Use my research. Test my models. Break my code. If anything I've built saves you time, money or helps you solve a problem, send me $1. If it doesn't, keep your dollar. Help a carpenter keep independent research alive.

## Start here

The following are read-only prototype assessment instruments, not trained model weights or independently certified controls. Review the source and corresponding tests before execution.

| Instrument | Source | Test |
|---|---|---|
| Universal Kernel | [source](../src/can-may/universal-kernel.ts) | [tests](../src/tests/can-may-kernel.test.ts) |
| Zombie Permission Hunter | [source](../src/maintenance/zombie-permission-hunter.ts) | [tests](../src/tests/zombie-permission-hunter.test.ts) |
| Switchboard Agent Gate | [source](../src/workflows/switchboard-agent-gate.ts) | [tests](../src/tests/switchboard-agent-gate.test.ts) |
| Omissions Pass | [source](../src/workflows/omissions-pass.ts) | [tests](../src/tests/omissions-pass-workflow.test.ts) |
| Robotics Pre-Action Gate | [source](../src/robotics/pre-action-gate.ts) | [tests](../src/tests/robotics-pre-action-gate.test.ts) |

## Reproduction preparation

Once reuse permission is established, use an isolated checkout with synthetic inputs, inspect the dependency lock and scripts, then run `npm ci`, `npm run typecheck`, `npm test`, and `npm run test:python`. These are existing package commands, not freshly executed in this review. Run `npm run verify:state` to inspect tracked-tree integrity; this preparation branch adds a document and has not reconciled its manifest.

## Evidence

- Historical [state record](../CURRENT-REPOSITORY-STATE-v0.2.md) reports 105 TypeScript and three Python passing tests on its September baseline.
- December 11 [successful CI run](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48730496100) and [second success](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48730488017) reference commit `a86302b472c40e08096eefaa7fa172dc32296f68`. Preserve preceding [failure 1](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48730440892), [failure 2](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48730436788), [failure 3](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48730381913). Failure causes and current-head equivalence not established in this review.
- Retrieved main tree returned 378 entries; Foundry model inventory was not located. Independent utility, fresh runtime execution, and field validation remain unestablished.

## Voluntary utility receipt

Invite feedback through an owner-approved channel: instrument/version; problem attempted; input class (no secrets); outcome; time or cost saved if measured; failure or limitation; optional contribution. Payment is neither required for feedback nor evidence of safety, correctness or approval. Do not collect private payment information in GitHub issues. Negative results are equally welcome.

## Release gates

- Owner chooses explicit reuse license: [pending decision](../LICENSE-DECISION.md). Public visibility is not an open-source license.
- Owner establishes and verifies a payment destination. No payment link is supplied here.
- Reconcile manifest, run fresh tests, record exact revision and failures, and independently review demonstrations before making stronger utility claims.
- Human owner controls publication, funding setup and deployment. No paid access requirement, telemetry, or payment-dependent authority is introduced.

Freeze the evidence. Never freeze the search.
CAN ⊬ MAY.
