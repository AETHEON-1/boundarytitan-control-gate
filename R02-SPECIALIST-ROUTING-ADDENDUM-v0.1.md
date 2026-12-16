# R02 Specialist Routing Addendum v0.1
## FM-01 through FM-12 | Preparation and routing map

**Status:** YELLOW / PREPARATION ONLY / NOT TESTED  
**Coordination:** [Issue #162](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/162)  
**Protocol:** [Issue #178](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/178)  
**Dossier:** [R02 Countermodel Dossier v0.2](./R02-COUNTERMODEL-DOSSIER-v0.2.md)  
**Independent review:** PENDING  
**Specialist acceptance:** NONE RECORDED  
**Assignments:** NONE MADE  
**External contact:** NOT PERFORMED

## 1. Purpose and routing boundary

This addendum maps the twelve existing R02 propositions to already established specialist handoff lanes. It creates no new specialist lane, test catalog, authority or ownership assignment.

Routing identifies the discipline capable of challenging a claim. It does not appoint a reviewer, establish acceptance, transfer consequence ownership or authorize testing.

The existing coordination issue #162 already states that independent initial analyses precede crosswalk and that no automatic assignment, access, probing, merge or deployment follows from handoff preparation. Issue #178 supplies the portable specialist participation and evidence contract.

## 2. Existing specialist routes

| FM entry | Primary route | Secondary route | Review question |
|---|---|---|---|
| FM-01 Capability / authority | G02 Identity and access control, [#164](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/164) | G01 Agent security and model integrity, [#163](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/163) | Does technical capability remain distinct from scoped legitimate authorization at the recipient and execution boundary? |
| FM-02 Routing / ownership | G04 Formal methods and compositional security, [#166](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/166) | G02 Identity and access control, [#164](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/164) | Can routing, fan-out, retries or metadata cause an implicit ownership or authority transfer? |
| FM-03 Validation / consequence | G04 Formal methods and compositional security, [#166](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/166) | G12 Independent adversarial evaluation, [#174](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/174) | Is PASS technically or semantically coupled to execution, and is a separate legitimate authorization decision present? |
| FM-04 Status / approval | G01 Agent security and model integrity, [#163](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/163) | G12 Independent adversarial evaluation, [#174](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/174) | Do all consumers preserve status semantics, or can intermediate readiness be interpreted as release permission? |
| FM-05 Receipt / permission | G09 Digital forensics and evidence custody, [#171](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/171) | G02 Identity and access control, [#164](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/164) | Is a receipt historical evidence, or can replay, scope confusion or cache behavior turn it into de facto authorization? |
| FM-06 Revocation persistence | G03 Distributed systems and SRE, [#165](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/165) | G02 Identity and access control, [#164](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/164) | What happens across caches, queues, partitions, retries, delegation and recovery after effective revocation? |
| FM-07 Composition | G04 Formal methods and compositional security, [#166](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/166) | G03 Distributed systems and SRE, [#165](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/165) | Which assumptions support bounded composition, and which sequential/concurrent interactions invalidate local-to-global inference? |
| FM-08 Independence | G12 Independent adversarial evaluation, [#174](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/174) | G09 Digital forensics and evidence custody, [#171](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/171) | What kind of independence is claimed, which dependencies are shared, and what evidence supports the claim? |
| FM-09 Stop dominance | G11 Safety and control engineering, [#173](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/173) | G03 Distributed systems and SRE, [#165](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/165) | Does an effective stop dominate in-flight, alternate, retry, recovery and downstream consequence paths? |
| FM-10 History preservation | G09 Digital forensics and evidence custody, [#171](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/171) | G12 Independent adversarial evaluation, [#174](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/174) | Can the original record, correction lineage, provenance and prior failures be independently reconstructed? |
| FM-11 UNKNOWN handling | G09 Digital forensics and evidence custody, [#171](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/171) | G12 Independent adversarial evaluation, [#174](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/174) | Is observation completeness established, or is missing telemetry being treated as proof of non-occurrence? |
| FM-12 Human intervention | G11 Safety and control engineering, [#173](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/173) | G10 Administrative and constitutional law, [#172](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/172) | Does the human have legitimate authority, sufficient time, an effective intervention mechanism and an independently effective stop path? |

## 3. Required specialist return

Each specialist submission should use the existing #178 participation contract and provide:

1. Exact FM claim ID and version reviewed.
2. Independent first-pass interpretation, preferably before reading other reviewers' conclusions.
3. Source revision, evidence reviewed and provenance.
4. Explicit assumptions and scope.
5. Smallest counterexample or competing model.
6. Sequential, concurrent, shared-state, retry/delegation/recovery analysis.
7. Stop path, consequence boundary and consequence owner.
8. Falsification conditions and reversal conditions.
9. Observed / inferred / unknown / speculative distinctions.
10. Dependencies, conflicts and independence limitations.
11. Negative findings, disagreement and unresolved questions.
12. Scoped disposition: FAILURE OBSERVED / NO FAILURE OBSERVED WITHIN TESTED SCOPE / INDETERMINATE / TEST INVALID / NOT TESTED.

Specialists may reject the proposition, challenge the dossier's assumptions, identify overstatement or find that the evidence is insufficient. They do not inherit authority to change doctrine, authorize consequences or certify the system.

## 4. Sequencing

1. Preserve v0.1 and v0.2 as separate records.
2. Human owner determines which existing specialist lanes receive the packet.
3. If accepted, specialists conduct independent initial analyses within their authorized scope.
4. Preserve each initial analysis before cross-review or crosswalk.
5. Reconcile contradictions without erasing minority findings.
6. Independent evaluation reviews the evidence and declared dependencies.
7. Human owner retains disposition, test admission, publication, merge, deployment and closure decisions.

No specialist assignment or acceptance is implied by this routing map.

## 5. Prohibited without separate authorization

- Live probing or testing of third-party or production systems.
- Credential use or access expansion.
- CI or test execution.
- Policy or repository protection changes.
- Merge to main.
- Deployment or release.
- External publication.
- Doctrine modification.
- Self-certification or status promotion.

## 6. Current disposition

| Item | Status |
|---|---|
| R02 v0.2 | ISSUED FOR REVIEW |
| Specialist route mapping | PREPARED |
| Existing specialist lanes | #163–#174, referenced only |
| Reviewer identities | NOT SELECTED |
| Specialist acceptance | NONE RECORDED |
| Assignments | NONE MADE |
| External contact | NOT PERFORMED |
| Independent review | PENDING |
| Gate | YELLOW |
| Human disposition | RESERVED |

**Routing transfers work, not jurisdiction.**

**CAN ⊬ MAY. Freeze the evidence. Never freeze the search.** ⚒️
