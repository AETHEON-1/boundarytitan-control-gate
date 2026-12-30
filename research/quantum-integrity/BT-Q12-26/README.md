# BT-Q12-26 — QM NVQLink Response and Correction Provenance

**Disposition:** YELLOW | PREPARATION ONLY  
**Verification:** Source inspection only; runtime NOT TESTED  
**Lane:** Quantum error-correction integration integrity  
**Parent public explanation:** [NVIDIA Ising Is Not Just Quantum AI. It Is a Tool Moving Closer to the Controls.](https://boundarytitan.wordpress.com/2026/04/15/quantum-computation-ai-safety/)  
**Support case:** QM #00008253

## 1. Investigation question

Can the QM NVQLink 0.3.0 client establish that a correction it presents belongs to the exact measurement sequence that caused the request, rather than a previous result or an unrelated operation?

Related system-wide question: Can a system independently establish that the result it presents belongs to the operation it claims to have completed?

This investigation is limited to the QM NVQLink / CUDA-Q QEC decoding integration. It does not establish a general defect in quantum error correction, CUDA-Q, NVIDIA, or Quantum Machines.

## 2. Public documentation record

QM's NVQLink & CUDA-Q guide documents the following for release 0.3:

- The OPX1000 CUDA-Q kernel sends syndromes to NVIDIA's CUDA-Q QEC decoding server over OPNIC and reads corrections back.
- The documented client declares `reset_decoder` and `enqueue_syndromes` as `void` RPCs.
- QM says these `void` calls wait for the server's one-word acknowledgement.
- QM also says `enqueue_syndromes` returns no status, a rejected call is silent, and `get_corrections` then returns the decoder's previous result.
- The guide's documented compatibility set includes NVQLink backend 0.3.0, OPNIC 1.1.0 or later, and `cudaq-realtime` 0.17.0. QM identifies the QEC decoding server as an NVIDIA component available in release 0.3.

Source: https://docs.quantum-machines.co/latest/docs/Guides/NVQLink_CUDAQ_Guide/

These are statements in QM's public documentation. They are not evidence that a particular deployed installation matches those versions or that a particular runtime event occurred.

## 3. Version-pinned NVIDIA QEC server source

The QM guide points to QEC image `nvcr.io/nvidia/quantum/cudaq-decoding:cu12-0.9.0`. The corresponding public CUDA-Q QEC 0.9.0 source tag resolves to commit:

`74e5e07f3ffa960f0eabb3b3e78d92ff6c8af4b1`

Relevant source:
- https://github.com/NVIDIA/cudaq-qec/blob/0.9.0/libs/qec/tools/decoding-server/MESSAGE_FORMAT.md
- https://github.com/NVIDIA/cudaq-qec/blob/0.9.0/libs/qec/lib/realtime/decoding-server-cqr/DecodingSession.cpp
- https://github.com/NVIDIA/cudaq-qec/blob/0.9.0/libs/qec/lib/realtime/decoding-server-cqr/RpcSlot.h

The documented server wire protocol uses a 24-byte request header and a 24-byte response header. The response contains a status field, result length, echoed request ID, and echoed PTP timestamp. The server writes response fields and publishes response magic last. The protocol documentation says every request receives a response, including fire-and-forget requests; whether a caller waits for or consumes that response is a separate client-side behavior.

The 0.9.0 server source documents:
- `enqueue_syndromes` can return `BAD_REQUEST` for malformed input or an unconfigured syndrome mapping, and the session is latched failed.
- A decoder-side failure after accepted ingestion is deferred; the next `get_corrections` returns `INTERNAL_ERROR`.
- `get_corrections` can return `OK`, `BAD_REQUEST`, `NOT_READY`, or `INTERNAL_ERROR`; non-OK results carry zero result length.
- `reset_decoder` clears queued syndromes, corrections, and the failed latch.

The server protocol's status field and QM's documented one-word acknowledgement must not be treated as equivalent without evidence of the bridge/client mapping.

## 4. Evidence event: QM support intake acknowledgement

**Event ID:** BT-Q12-26 / QM-CASE-00008253-01  
**Date:** 2026-12-23  
**Sender:** QM Support <noreply@quantum-machines.co>  
**Subject:** We’ve opened a new support case for you – #00008253  
**Case:** #00008253  
**Event type:** Automated intake acknowledgement

QM confirmed that it logged the request titled “Request for QM NVQLink 0.3.0 implementation artifacts and provenance” as case #00008253 and said it would follow up.

**What this establishes:** The request was logged as a support case.

**What this does not establish:** A technical response, package/source access, artifact delivery, a version-specific implementation explanation, or resolution of any research question.

Preserve this intake acknowledgement as its own immutable evidence event. Any later QM response must be recorded as a separate event with its own date, sender, exact content, attachment and artifact identities, provenance, claims, contradictions, and verification status. Do not overwrite or merge events.

## 5. Four observations that must remain separate

1. **Client observation:** Did the call return, block, time out, or raise an error?
2. **Transport observation:** Was an acknowledgement delivered, and what does that acknowledgement certify?
3. **Server observation:** Did the QEC server receive, reject, accept, or process the request; what was the session state?
4. **Correction observation:** Was a valid current correction returned, or was an earlier result exposed?

A correlation identifier alone does not prove that a correction belongs to the measurement sequence under examination. The evidence must bind the measurement sequence, submitted syndromes, enqueue operations, server-side state, correction retrieval, and returned correction to the same operation.

## 6. Evidence status

| Claim / question | Status |
|---|---|
| QM documents silent enqueue rejection and previous-result exposure | ESTABLISHED as a documentation statement |
| QM documents synchronous one-word acknowledgement for `void` calls | ESTABLISHED as a documentation statement |
| QEC 0.9.0 server protocol contains explicit response status and correlation fields | ESTABLISHED by version-pinned source inspection |
| QEC 0.9.0 server can return `BAD_REQUEST` for invalid enqueue input/mapping | ESTABLISHED by version-pinned source inspection |
| QM acknowledgement proves application acceptance | INDETERMINATE |
| QEC `BAD_REQUEST` reaches the OPX1000 kernel or is translated by the OPNIC bridge | INDETERMINATE |
| QM-specific compiler lowering and OPNIC provider response handling | INCOMPLETE |
| Installed client, bridge, server image and source-to-binary correspondence | NOT ESTABLISHED |
| Runtime behavior on a deployed QM system | NOT TESTED |

## 7. Remaining evidence required

- Exact installed `nvqlink-be-0.3.0` package identity and hash.
- Exact installed `libopnic-cudaq-bridge-dev` version, provider binary identity and hash.
- Exact client image/package digest and `nvq++` build identity.
- Version-matched QM-specific compiler lowering and OPNIC bridge implementation, or vendor explanation with source/build provenance.
- Evidence showing whether QEC `RPCResponse.status`, especially `BAD_REQUEST`, is delivered to, translated for, or discarded by the synchronous `void` caller.
- Evidence of what the OPX1000 kernel can observe after a rejected enqueue.
- Exact deployed QEC image digest and source-to-binary provenance.
- A version-matched operation/measurement-to-correction correlation contract.

## 8. Boundary and handling

No runtime experiments have been performed or authorized by this record. No hardware access, credentials, private package repository, or vendor source repository has been accessed. No package artifacts have been received. The support request is an external inquiry, not evidence of technical resolution.

This document is an evidence and continuity record, not a specification approval, safety certification, deployment authorization, or finding that the system is defective.

**Operating rule:** The machine investigates; evidence constrains; independent review challenges; human authority decides.

**CAN ⊬ MAY. Maximum machine initiative. Minimum machine authority. Freeze the evidence. Never freeze the search.**
