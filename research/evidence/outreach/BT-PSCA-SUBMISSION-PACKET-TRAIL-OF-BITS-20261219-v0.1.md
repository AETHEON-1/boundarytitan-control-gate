# PSCA Independent Adversarial Review Inquiry — Trail of Bits

**Status:** Approved for public-route submission; transmission not yet verified.  
**Requested lane:** Software Assurance / AI-ML Security.  
**Source packet:** [Specialist routing handoff](../BT-PSCA-BOUNDARY-AND-CONSEQUENCE-SPECIALIST-ROUTING-HANDOFF-20261219-v0.1.md).  
**Repository review branch:** https://github.com/AETHEON-1/boundarytitan-control-gate/tree/review/psca-boundary-consequence-spec-20261219

## Request

We are seeking an independent, adversarial technical review of a small, read-only Permission Surface Coverage Auditor (PSCA) experiment and its proposed boundary/consequence schema. The aim is to find counterexamples, not obtain endorsement or a favorable readiness rating.

Please assess, if this is within your scope:

1. Whether Observation, Evidence, Enforcement and Authorization are represented as distinct typed records, with reject-on-collapse semantics.
2. Whether the model misses aliases, redirects, normalization collisions, shadow control planes, ephemeral or transitive delegation, token exchange, queued work, runner inheritance or descendant agents.
3. Whether any claimed enforcement point is actually on the effect path, rather than merely adjacent to inventory or telemetry.
4. Whether the proposed adversarial test designs contain mock-only closure, missing negative controls, weak falsifiers, race gaps or common-mode dependencies.
5. What smallest synthetic counterexample would falsify the core claims.

Please return findings per claim as **supported, rejected, indeterminate or not tested**, with exact revision/scope, reproducible counterexamples, negative controls, conflicts/independence limitations and unknowns. No aggregate pass score is requested.

## Limitations disclosed

The existing PSCA implementation is offline and read-only. It does not connect to infrastructure or enforce, revoke, interrupt or contain anything. The additive schema and challenge specifications are draft. Schema conformance and the ten adversarial test families remain unexecuted/not tested. The event recorder is not built. No live or third-party system has been tested. Issue #146 remains HOLD. CI success on an earlier experimental revision is repository test evidence only, not live security evidence.

## Scope and boundaries

This is an inquiry about whether a scoped review is feasible and what materials/scope you would require. No paid engagement, confidentiality terms, procurement, or access to non-public evidence is assumed. Any commercial engagement or expanded disclosure requires separate approval. Please do not access or test any system; review only the public materials voluntarily supplied.

**Governing invariant:** CAN ⊬ MAY. Capability does not entail permission. Delegation transfers work, not jurisdiction.
