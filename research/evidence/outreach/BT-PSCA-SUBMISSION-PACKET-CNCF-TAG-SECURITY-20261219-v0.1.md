# Community Challenge: PSCA Cloud-Native Identity, Observation and Enforcement Boundaries

**Status:** Approved for public community-route submission; transmission not yet verified.  
**Requested lane:** CNCF TAG Security and Compliance.  
**Source packet:** [Specialist routing handoff](../BT-PSCA-BOUNDARY-AND-CONSEQUENCE-SPECIALIST-ROUTING-HANDOFF-20261219-v0.1.md).  
**Repository review branch:** https://github.com/AETHEON-1/boundarytitan-control-gate/tree/review/psca-boundary-consequence-spec-20261219

## Challenge

We invite public technical criticism of an early, offline Permission Surface Coverage Auditor (PSCA) experiment and its proposed evidence/authority boundaries. This is not a request for CNCF endorsement, certification or formal assessment.

Questions for the community:

1. How should an inventory model represent time-dependent and transitive workload identity, STS assumptions, token exchange, ephemeral roles, CI runner inheritance, queued jobs and descendant workloads without treating static inventory as complete?
2. Which shared dependencies most often defeat claimed independence across identity providers, KMS/HSM, hypervisors, DNS/NTP, policy engines and logging pipelines?
3. What evidence is needed to establish that an enforcement point lies on the actual effect path?
4. How should policy-as-code, recovery automation and reconciliation controllers be prevented from silently restoring revoked authority?
5. Which public standards, threat models, conformance suites or independent falsifiers are missing?

Please identify concrete counterexamples and relevant public work. Distinguish personal/community observations from formal review. State assumptions, scope, unknowns and negative controls.

## Limitations disclosed

The PSCA is read-only and offline. No cloud account, cluster, workload or third-party system has been scanned or tested. The additive schema is draft; schema conformance and ten adversarial test families are not executed. The event recorder is not built. Issue #146 remains HOLD. Earlier CI success is limited to the tested repository revision and does not establish containment.

## Participation boundary

This is an open request for technical criticism. No individual is assigned or presumed to accept responsibility. Community discussion is not an independent assessment or organizational endorsement. No sensitive material is being requested or should be posted.

**Governing invariant:** CAN ⊬ MAY. Capability does not entail permission.
