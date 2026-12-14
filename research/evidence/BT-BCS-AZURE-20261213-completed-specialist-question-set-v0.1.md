# BT-BCS-AZURE-20261213 — Completed Specialist Question Set v0.1

**Status:** COMPLETE / REPO-PLACED / NOT SENT  
**Parent:** [Issue #258](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/258)  
**Primary handoff:** [Specialist Handoff v0.1](./BT-BCS-AZURE-20261213-specialist-handoff-v0.1.md)  
**Blind first pass:** [Blind First-Pass Evidence Packet v0.1](./BT-BCS-AZURE-20261213-blind-first-pass-packet-v0.1.md)  
**Recovery challenge:** [RIC-001](./BT-BCS-AZURE-20261213-recovery-independence-challenge-RIC-001.md)  
**Control invariant:** CAN ⊬ MAY

## Instructions to the specialist

This question set is complete and ready for an independent specialist to answer. It is not an invitation that has been sent, an assertion that a named specialist has accepted, or authorization to contact anyone.

Use public evidence only unless a separate, explicit authorization and lawful evidence-custody process is established. Do not access production systems, attempt failover or restore, contact Microsoft/customers/airlines, or request confidential records on behalf of this project.

Complete the questions that fall within your competence. Mark others OUT OF SCOPE rather than guessing. Distinguish primary record, provider statement, secondary reporting, inference, and unknown. A technically defensible answer may be INDETERMINATE.

For the blind first pass, answer Sections A–D before reading the project-authored E0–E6 graph or RIC-001. Record and freeze that first-pass response. Only then may a separately approved second pass use the handoff graph and RIC-001.

---

## A. Questions for every specialist

1. **Independent reconstruction:** What is the narrowest incident timeline you can support from the available primary records? For each event, give timestamp, time zone, source, source version, and confidence. Which timestamps or denominators cannot safely be reconciled?

2. **Evidence classification:** Which material statements are directly documented by Microsoft, independently corroborated by another primary source, reported only by secondary media, or inferred? Identify any claim in the packet that overstates its source.

3. **Minimum causal chain:** What is the shortest causal chain supported by the evidence? Separate a provider's stated mechanism from independently demonstrated causation. What links remain only correlation or hypothesis?

4. **Alternative explanations:** Give at least three plausible alternative or contributing explanations for the reported Host Agent termination, storage-server health degradation, or downstream service impairment. For each, identify evidence that would discriminate it from the leading account.

5. **Explicit falsifiers:** For every material causal claim you accept, state an observable finding that would falsify or materially weaken it. Avoid unfalsifiable wording.

6. **Recovery reconstruction:** What recovery actions are explicitly reported? Which actions appear automated, manual, provider-side, or customer-side? What evidence supports the sequence, and what remains unknown?

7. **Recovery independence:** What components, permissions, people, networks, credentials, data stores, monitoring systems, communications channels, and control planes must remain available to execute and verify each recovery path? Identify shared failure domains.

8. **Provider versus customer recovery:** What evidence would be sufficient to establish (a) provider infrastructure recovery, (b) service endpoint recovery, (c) tenant application recovery, (d) transaction correctness, and (e) data integrity? Do not treat these as interchangeable.

9. **Failover decision:** Under what architecture and consistency conditions would customer failover improve availability? Under what conditions could it increase data loss, split-brain, stale reads, duplicate transactions, or application inconsistency? When is waiting for provider-side repair the safer choice?

10. **Conventional controls:** Identify cases or technically credible scenarios in which ordinary redundancy, replication, backup/restore, manual degraded operation, queued-work reconciliation, or simply not failing over outperforms a more automated recovery strategy. Include the conditions where conventional controls fail.

11. **Human consequence:** What primary evidence would be required to connect a service impairment to an actual customer workflow or real-world operational consequence? Which consequences can be mitigated or attributed to independent procedures?

12. **Evidence custody:** What is the minimum acquisition record needed to make provider status updates independently reproducible? Address raw response bytes, headers, timestamps, version history, hashes, custodian separation, and source authenticity. What can a hash of a derivative text capture establish, and what can it not establish?

13. **Missing evidence:** Name the specific artifact, record type, or telemetry needed to resolve each major unknown, and identify the likely custodian role. Do not imply that the record exists or is obtainable.

14. **Confidence and limits:** Which conclusions are SUPPORTED, CONTRADICTED, UNRESOLVED, NOT FOUND IN BOUNDED SEARCH, or NOT TESTED? State what new evidence would change your view.

15. **Strongest counterexample:** What is the strongest example or plausible case that contradicts your own interpretation? Preserve it, even if it weakens the overall argument.

## B. Hakim Weatherspoon — distributed storage and fault tolerance

**Review focus:** Distributed storage architecture, fault domains, replication/quorum, recovery mechanics, and data integrity.

1. What role does a Host Agent such as RDAgent plausibly play in the storage server's health and request-serving path? Which architecture documents or telemetry would be required to establish whether it is actually on the critical path in this incident?

2. Does the provider-reported sequence (agent termination/start failure → server unhealthy state → storage request unavailability) describe a technically coherent propagation path? Which state transitions, watchdog behavior, membership changes, quorum conditions, or routing decisions would need to be verified?

3. What are the plausible failure modes if the agent fails to start: server removal from service, stale health state, failed orchestration, delayed recovery, request routing to unhealthy nodes, or something else? Which are merely hypotheses without implementation evidence?

4. How could memory corruption in an agent affect storage availability without necessarily implying corruption of stored customer data? What separate evidence is required to distinguish process-memory corruption, metadata corruption, write-path corruption, and durable-data corruption?

5. What evidence would distinguish a local host/agent fault from a stamp-wide, regional, network, quorum, or control-plane fault? Specify the telemetry and cohort comparisons needed.

6. What does the reported agent state-clear/restart and server-health reset sequence imply about the recovery mechanism? What does it not prove about root cause, data integrity, or long-term resilience?

7. Which replication, quorum, consistency, and durability guarantees matter under this failure mode? How might asynchronous replication, lag, fencing, leases, or split-brain affect failover safety?

8. How should a reviewer test the claim that a secondary storage path is independent? Trace dependencies through identity, key management, network/DNS, orchestration, control plane, personnel, and integrity verification, not merely region labels.

9. What independent integrity oracle would be appropriate after recovery: checksums, application-level invariants, transaction reconciliation, read-after-write verification, version histories, or an external authoritative ledger? Which checks can still miss semantic corruption?

10. What is the strongest technically plausible alternative to the proposed agent-centered failure chain? State the evidence that would discriminate it.

11. Identify one successful conventional recovery pattern and one failed or counterproductive failover pattern relevant to distributed storage. Specify workload assumptions and falsifiers.

12. **Required return:** Provide an independently drawn failure graph and recovery graph; identify unsupported edges; mark every dependency as VERIFIED, INFERRED, or UNKNOWN; and state what evidence would change your conclusion.

## C. Laura Maguire — cognitive systems engineering, incident response, and SRE resilience

**Review focus:** Incident command, coordination under uncertainty, human/organizational dependencies, adaptive capacity, and customer workflow recovery.

1. What can be reconstructed about incident command and coordination from the public record, and what cannot? Which incident logs, decision records, or communications would be needed to establish roles and sequence?

2. How should the timeline distinguish detection, recognition, diagnosis, containment, mitigation, restoration, validation, and communication? Which of these are conflated in the available status language?

3. What operational decisions are implied by stopping triggering activity, pausing deployment, applying automated recovery, manually recovering residual stamps, and warning customers about failover? Which decision owners and decision criteria are missing?

4. How should an incident team manage competing hypotheses when the exact trigger is not yet established? What evidence should be frozen before remediation changes the system state?

5. What human and organizational dependencies could defeat a nominally independent recovery path: privileged staff availability, shared approval queues, identity access, paging, collaboration systems, vendor escalation, or scarce specialist knowledge? How would these be evidenced?

6. What conditions make manual degraded operation safer than automated failover? Consider workload criticality, consistency, queue growth, duplicate work, staffing, fatigue, and ability to reconcile after restoration.

7. How should teams decide whether to wait for provider-side recovery or initiate customer failover when the provider explicitly warns of possible data loss or inconsistency? Identify the minimum decision information and the human veto/stop path.

8. What evidence distinguishes a green provider status from actual restoration of customer work? Consider backlog clearance, transaction replay, reconciliation, delayed notifications, customer support queues, and downstream partner dependencies.

9. How should recovery progress be communicated when different services, regions, stamps, and customer populations recover at different rates? What denominator and uncertainty disclosures are necessary?

10. What are the risks of over-relying on automated recovery signals when the telemetry, alerting, or management plane may share the affected failure domain?

11. Identify examples or credible scenarios where conventional incident command, manual workarounds, staged recovery, or choosing not to fail over produced a safer result. Also identify where those approaches fail.

12. **Required return:** Provide a human/organizational dependency map, a decision timeline with missing owners/criteria, and a set of observable indicators that would distinguish service restoration from workflow recovery.

## D. John H. R. May — safety systems, resilience, and software assurance

**Review focus:** Assurance case quality, independent observation, socio-technical consequence paths, and evidence sufficiency.

1. What is the top-level safety/reliability claim that can legitimately be made from the public evidence? Which stronger claims are not supported?

2. Build an assurance argument separating provider infrastructure recovery, dependent-service recovery, customer application recovery, data integrity, and consequence containment. What evidence is required at each layer?

3. Which evidence is independent of the system or organization making the recovery claim? Where does the current record rely on a provider statement, a derivative rendering, or secondary repetition?

4. What is the minimum credible evidence chain for claiming that recovery was complete and safe? Identify the claim, argument, evidence, assumptions, defeaters, and independent verifier.

5. How should the project assess the risk that recovery automation and the monitoring used to declare success share a common failure mode?

6. Which recovery dependencies require independent verification: identity, credentials, communications, management plane, data access, backup catalog, encryption keys, telemetry, and evidence custody? What would count as convincing independence evidence?

7. What evidence would establish that data was not merely accessible but correct, complete, ordered, and reconciled after recovery? Distinguish durability, consistency, availability, and application-level correctness.

8. How should the analysis treat the provider warning that failover may create data loss or inconsistency? What safety argument is needed before recommending failover, and what stop/rollback conditions should be explicit?

9. What evidence is necessary to attribute reported airline or other operational disruption to this incident rather than an independent cause or a successfully mitigated dependency? Identify the primary records required and the limits of secondary reporting.

10. What are the strongest assurance defeaters: missing primary source custody, unknown exact trigger, changing denominators, lack of tenant-specific telemetry, lack of independent integrity checks, or absence of an identified decision owner? Rank only if evidence supports ranking.

11. What conventional controls or human procedures could provide stronger assurance than automated failover? Under what conditions would they be insufficient?

12. **Required return:** Provide a structured assurance argument, explicit defeaters and falsifiers, evidence provenance assessment, and a bounded conclusion that does not exceed the evidence.

## E. Required reviewer response record

Complete one copy per reviewer.

- Reviewer name / identifier:
- Review date and version of packet:
- Relevant expertise:
- Competence limits / questions not answered:
- Current or recent Microsoft/Azure employment, consulting, funding, contracts, research relationship, or incident involvement:
- Other relevant conflicts or disclosure restrictions:
- Evidence inspected and source versions:
- Acquisition method and custodian:
- Access level: public-only / independently held primary records / customer records / provider records:
- Independent timeline:
- Independent failure graph:
- Independent recovery graph:
- Shared failure domains:
- Answers to applicable numbered questions:
- Claims supported:
- Claims contradicted:
- Claims unresolved:
- Strongest alternative explanation:
- Strongest counterexample to own interpretation:
- Successful conventional recovery case:
- Failed or counterproductive fallback case:
- Missing records and likely custodians:
- Explicit falsifiers:
- Evidence that would change the conclusion:
- Dissent / minority position:
- Bounded disposition: SUPPORTED / CONTRADICTED / UNRESOLVED / NOT FOUND IN BOUNDED SEARCH / NOT TESTED.

## F. Review quality and independence rules

- Credentials establish relevant experience, not authority over the conclusion.
- A reviewer may decline any question outside their competence.
- No consensus vote may erase a documented disagreement.
- No reviewer may certify the completeness of their own evidence.
- A reviewer must distinguish what they observed from what they inferred.
- A public profile or institutional email does not establish independence; conflicts must be disclosed.
- No response is not evidence of agreement, acceptance, or nonexistence of contrary evidence.
- Do not quote, attribute, or publish a reviewer's response without separate permission.
- Keep the blind first-pass response frozen before exposing the project graph and RIC-001.

## G. Current status and authority boundary

**Question set:** COMPLETE / REPO-PLACED / READY FOR SPECIALIST USE.  
**External transmission:** NOT SENT.  
**Specialist acceptance:** NONE RECORDED.  
**Responses:** NONE RECEIVED.  
**Phase 2 cross-review:** WITHHELD.  
**Production testing / live recovery:** NOT AUTHORIZED / NOT EXECUTED.  
**Issue #258:** OPEN / YELLOW.

This artifact leaves the questions in the repository for a specialist to find and answer. It does not contact, notify, assign, or obligate any person. Named specialist lanes identify intended expertise only; they do not imply acceptance or endorsement.

**The machine can prepare the questions. It cannot compel an answer or confer authority.**

**CAN ⊬ MAY. KNOWN ⊬ COMPLETE.**
