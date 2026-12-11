# OSI v0.13 — unified local research interface

Prior CI 48728912224: 1029/1029, 43 suites, 119 tests, 379 manifest files. Historical cumulative 48475 overlapping checks. Pure set difference medians in microseconds (original/indexed): n4 0.367/0.483; n16 0.736/0.988; n64 9.889/5.307; n256 84.016/18.854. Preserve small-input slowdown. No validated interface timing or universal crossover established.

New local CLI provides fixed JSON commands over existing instruments, aggregation, recipes, discovery, compatibility, handoff and readiness. Candidate adaptive-gap chooses indexed only if both list lengths >=64; this is a conservative authored heuristic, not an experimentally established optimum. No existing instrument routing changed. Planned 59 checks plus one stdin integration example; CI pending. No dynamic plugin loading, filesystem write command, network call or authority operation. JSON byte limit; not a security sandbox.

Example: echo '{"command":"observe","input":{"id":1,"value":{"required":["source"],"supplied":[]}}}' | node research/foundry/cli.cjs

License decision, dependency audit issue #102, independent review and external model comparisons remain open. No release, merge or deployment. CAN ⊬ MAY.

## Execution receipt

CI run 48729264804 (head be8798ffc0269dc243bd941190e0c52b83af4815): 59/59 CLI checks, stdin integration passed, 44 Jest suites/120 tests, typecheck and Python handoff passed. Overall failed on three missing manifest entries (cli.cjs, foundry-cli.test.ts, OSI-v0.13.md). Preserve failure; repair manifest, not verifier. Historical aggregate 48534 overlapping checks. 24 dependency vulnerabilities still reported.
