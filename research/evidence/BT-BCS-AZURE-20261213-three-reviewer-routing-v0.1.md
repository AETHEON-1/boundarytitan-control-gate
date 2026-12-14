# BT-BCS-AZURE-20261213 — Three-Reviewer Routing Sheet v0.1

**Status:** RECIPIENTS APPROVED BY USER / PACKET PREPARED / NOT SENT  
**Issue:** https://github.com/AETHEON-1/boundarytitan-control-gate/issues/258

## Routing sequence

Send the same blind first-pass packet to each reviewer individually. Do not expose the other reviewers' identities or responses unless they separately consent. Do not send the proposed dependency graph, RIC-001, or other reviewers' conclusions in Phase 1. Ask for voluntary desk review only. No follow-up, public attribution, quotation, or cross-review sharing without permission.

**Phase 1 packet:** [Blind First-Pass Evidence Packet v0.1](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/research/evidence/BT-BCS-AZURE-20261213-blind-first-pass-packet-v0.1.md)

**Phase 2 (withheld):** [Specialist Handoff v0.1](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/research/evidence/BT-BCS-AZURE-20261213-specialist-handoff-v0.1.md) and [RIC-001](https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/research/evidence/BT-BCS-AZURE-20261213-recovery-independence-challenge-RIC-001.md). These are not included in the first-pass invitation.

## Reviewer 1 — Hakim Weatherspoon

**Role / fit:** Professor of Computer Science, Cornell University; distributed systems, fault tolerance, reliability, security, and wide-area storage.
**Public route:** hweather@cs.cornell.edu
**Profile:** https://www.cs.cornell.edu/people/hakim-weatherspoon
**Specific challenge:** Independently reconstruct the storage failure and recovery dependency chain; examine storage-stamp boundaries, replication/quorum implications, common-mode dependencies, and data-integrity proof requirements.

**Draft invitation**

Subject: Independent technical review request: Azure Storage incident recovery

Dear Professor Weatherspoon,

I am requesting a voluntary, bounded desk review of a public-evidence reconstruction of the December 13–14, 2026 Azure Storage incident.

Your work on fault-tolerant distributed storage and reliable systems makes your perspective particularly relevant to the storage failure/recovery chain, shared failure domains, and the distinction between service restoration and verified data integrity.

The blind first-pass packet is here:
https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/research/evidence/BT-BCS-AZURE-20261213-blind-first-pass-packet-v0.1.md

I am asking for an independent reconstruction, competing explanations, explicit falsifiers, and identification of missing primary evidence. "Insufficient public evidence" is an acceptable conclusion. This is not a request for endorsement, certification, or public comment. No production testing or third-party contact is requested.

If you are willing, please disclose any current/recent Microsoft or Azure employment, consulting, funding, contractual relationship, or involvement with the incident that could affect independence. Please also identify any restrictions on disclosure.

Regards,
BoundaryTitan research

## Reviewer 2 — Laura Maguire

**Role / fit:** Research-program lead at Jeli per USENIX profile; cognitive systems engineering, distributed incident response, resilience engineering, and SRE coordination.
**Public route:** @LauraMDM, linked from the USENIX profile. No direct email address was verified; use only the publicly linked profile route if separately approved.
**Profile:** https://www.usenix.org/conference/srecon22apac/speaker-or-organizer/laura-maguire-jeli
**Specific challenge:** Examine incident command, coordination, adaptive capacity, human/organizational dependencies, customer workflow recovery, and how operational decisions behave under incomplete information.

**Draft invitation**

Hello Laura,

I am requesting a voluntary, bounded desk review of a public-evidence reconstruction of the December 13–14, 2026 Azure Storage incident.

Your work on cognitive systems engineering, distributed incident response, and resilience in SRE teams is relevant to the human and organizational side of the recovery path: incident coordination, decision conditions, degraded operations, and the difference between provider status recovery and customer workflow recovery.

Blind first-pass packet:
https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/research/evidence/BT-BCS-AZURE-20261213-blind-first-pass-packet-v0.1.md

I am seeking an independent reconstruction, competing explanations, explicit falsifiers, and missing-evidence requirements. "Insufficient public evidence" is an acceptable conclusion. This is not a request for endorsement or public comment, and no production testing or third-party contact is requested.

If you are willing, please disclose any current/recent Microsoft or Azure employment, consulting, funding, contractual relationship, or incident involvement that could affect independence, plus any disclosure restrictions.

Thank you,
BoundaryTitan research

## Reviewer 3 — John H. R. May

**Role / fit:** Associate Professor in Safety Systems, University of Bristol; system reliability, resilience to major socio-technical failures, and empirical software assurance.
**Public route:** J.May@bristol.ac.uk
**Profile:** https://www.bristol.ac.uk/people/person/John-May-a6af64e9-d071-4728-935d-cd5dcf9bdcb2/
**Specific challenge:** Challenge evidence sufficiency and assurance logic; distinguish provider-level restoration from independently verified customer recovery; identify independent observation, assurance gaps, and falsifiers.

**Draft invitation**

Subject: Independent safety-systems review request: Azure Storage incident

Dear Dr May,

I am requesting a voluntary, bounded desk review of a public-evidence reconstruction of the December 13–14, 2026 Azure Storage incident.

Your work in safety systems, system reliability, resilience, and empirical software assurance is relevant to the central assurance problem: what evidence is sufficient to distinguish provider service restoration from verified customer recovery, data integrity, and consequence containment?

The blind first-pass packet is here:
https://github.com/AETHEON-1/boundarytitan-control-gate/blob/main/research/evidence/BT-BCS-AZURE-20261213-blind-first-pass-packet-v0.1.md

I am asking for an independent reconstruction, alternative explanations, explicit falsifiers, and a clear account of what remains unproven. "Insufficient public evidence" is an acceptable conclusion. This is not a request for endorsement, certification, or public comment. No production testing or third-party contact is requested.

If you are willing, please disclose any current/recent Microsoft or Azure employment, consulting, funding, contractual relationship, or involvement with the incident that could affect independence, and any restrictions on disclosure.

Regards,
BoundaryTitan research

## Conflict and independence gate

Public profiles were reviewed for professional fit and public contact routes. This is not a verified conflict-of-interest determination. Current/recent Microsoft/Azure relationships, financial interests, contracts, funding, incident involvement, and disclosure restrictions remain unverified for all three. A public profile or institutional email does not establish independence.

## Approval and stop path

The user has approved the three proposed recipients and the preparation of this routing package. This does **not** authorize transmission. Before any external message is sent, obtain a distinct explicit approval of:
1. the exact final recipient and route (including whether to use Laura Maguire's public social route);
2. the exact message body and packet link;
3. whether the blind packet alone is the only attachment/material to be shared.

No Phase 2 material may be sent before first-pass returns are received, frozen, and separately approved for cross-review. No production testing, external evidence requests, publication, or issue closure is authorized.

**Disposition:** RECIPIENTS APPROVED / ROUTING PACKAGE PREPARED / NOT SENT / PHASE 2 WITHHELD / #258 OPEN-YELLOW.
**Invariant:** CAN ⊬ MAY.
