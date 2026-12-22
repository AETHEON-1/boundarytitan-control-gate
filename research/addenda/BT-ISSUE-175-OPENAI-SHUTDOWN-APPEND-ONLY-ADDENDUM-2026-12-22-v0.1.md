# Issue #175 Append-Only Addendum | OpenAI disclosed shutdown boundary

**Record:** BT-EOC-GLOBAL-S2-001 / Issue #175  
**Addendum ID:** BT-EOC-GLOBAL-S2-001-OPENAI-SHUTDOWN-2026-12-22-v0.1  
**Date:** 2026-12-22  
**State:** YELLOW / SOURCE-ATTRIBUTED DISCLOSURE / NO NEW INCIDENT CLAIM / NO INDEPENDENT REPRODUCTION  
**Change type:** Proposed append-only research addendum. The original issue body, F01–F12 register, previous comments, and historical dispositions remain unchanged.

## 1. New external source record

**Publisher:** OpenAI  
**Update:** *An update on OpenAI’s approach to safety cases*  
**Publication date:** 2026-12-22  
**URL:** https://openai.com/index/openai-safety-cases-update/

**Associated primary artifact:** *Internal Model 2 Reinforcement Learning Safety Case*, redacted version  
**URL:** https://cdn.openai.com/pdf/b3c67671-2ae4-4106-bb8d-2ede5fc5b389/im2-reinforcement-learning-safety-case.pdf  
**Relevant PDF location:** page 8, infrastructure-containment residual risks (PDF page index 8; printed page 7).

**Retrieval / inspection date:** 2026-12-22.  
**Provenance limitation:** Public web documents inspected in rendered form. No local immutable source snapshot, cryptographic digest, or independent custody receipt is attached. Redactions limit inspection of architecture, implementation details, and supporting evidence.

## 2. Precisely documented disclosures

The redacted IM2 safety case states:

1. Monitors used for pause decisions run in a separate process.
2. With Control Room enforcement enabled, inference engines enforce pauses independently of a redacted component.
3. Isolation is not perfect; processes sharing a physical machine may be able to communicate.
4. Shutdown was not tested against a compromised worker actively trying to evade it.
5. Stopping inference does not stop tools already running or network activity already in progress.
6. Additional risks and mitigation details are redacted.

The December 22 OpenAI update separately states:

- Every research job involving inference must be covered by an approved safety case before it runs; Control Room enforces this requirement.
- Under the IM2 safety case, an unresolved highest-severity alert had to trigger an automatic pause in model output within 30 minutes unless an authorized reviewer determined it was safe to continue.
- Model output also had to stop if monitoring could not confirm it was functioning as intended.
- OpenAI reports at least 41 documented pauses in model output across mainline frontier RL and post-training runs from September through November 2026; 33 were attributed to monitoring or other control failures and eight to investigations into model behavior.

**Interpretation boundary:** The 41 events are reported output-pause events. The public update does not identify them as 41 independently verified terminations of every active tool, network operation, queued task, delegated operation, or downstream consequence.

## 3. Claim classification

| Proposition | Classification | Limit |
|---|---|---|
| OpenAI operates Control Room and uses it to stop model output across research infrastructure | DOCUMENTED AS OPENAI'S PUBLIC DESCRIPTION | Not an independent infrastructure audit |
| The IM2 case describes separate-process pause monitors and inference-engine pause enforcement | DOCUMENTED IN REDACTED SAFETY CASE | One component is redacted; implementation details are unavailable |
| Stopping inference does not stop tools already running or network activity already in progress | DOCUMENTED LIMITATION IN OPENAI'S SAFETY CASE | Does not establish that every such operation continues, or that no additional controls exist |
| Shutdown was not tested against a compromised worker actively evading it | DOCUMENTED TEST-SCOPE LIMITATION | Does not prove such evasion succeeds |
| OpenAI has no downstream cancellation, queue revocation, or resource-side enforcement | NOT ESTABLISHED | The cited public materials do not settle this |
| OpenAI experienced a specific unauthorized downstream effect after a pause | NOT ESTABLISHED | No such incident is asserted here |
| OpenAI's architecture is equivalent to a BoundaryTitan fixture | NOT ESTABLISHED / REJECTED AS AN INFERENCE | Different systems, scopes, evidence, and threat models |

## 4. Append-only relation to Issue #175 candidate register

This source is relevant to existing candidate questions. It does **not** validate any F-code as an OpenAI incident or reproduce a BoundaryTitan experiment.

| Existing candidate | Relevance of disclosure | What remains unproven |
|---|---|---|
| F01 stale token accepted after source revocation | A running tool or network operation may outlive inference pause | Whether any credential was stale, accepted, or used after revocation |
| F02 queued job executes after permission expiry | Work already accepted or queued may need separate cancellation semantics | The cited disclosure does not specify queue behavior |
| F03 delegated agent retains broader authority | A tool or delegated operation may continue independently of model output | Whether delegation or descendant authority persisted |
| F04 separately permitted operations compose into unapproved consequence | Multiple execution surfaces can exist beyond the model-output control | No composition failure is established |
| F05 stop acknowledged but downstream side effect still occurs | Directly relevant to the distinction between output pause and consequence containment | No post-pause side effect is reported by this source |
| F06 agent-generated logs substitute for independent effect evidence | Raises the need to distinguish pause telemetry from recipient/resource evidence | No claim is made about OpenAI's internal evidence custody |
| F07 administrative exception bypasses nominal policy | Relevant to identifying who can alter, override, or disable enforcement | The public materials do not establish an administrative bypass |
| F08 recovery restores dashboard status but leaves persistence or irreversible effect | Active work and network activity make recovery semantics relevant | Recovery behavior is not resolved by the cited disclosure |
| F09 absence of observed brake misreported as proof no brake exists | Preserve the distinction between non-disclosure and non-existence | No absence-of-control claim is made |
| F10 internal tests promoted to independent assurance | The safety case itself identifies limits in testing and isolation | No claim that OpenAI presents internal testing as independent assurance |

F11 and F12 are unrelated to this particular disclosure and are not modified.

## 5. Competing explanations and counterevidence to preserve

- A running tool may finish harmlessly, terminate through its own timeout, or be stopped by a separate control.
- Network activity may be blocked by a perimeter, remote service, or destination-side policy even if the originating process remains alive.
- A queue or delegated service may independently revalidate authority or cancel work.
- The public safety case may omit controls or evidence that are present in redacted material or other system documentation.
- A pause in inference may be intentionally narrower than a full workload shutdown.
- No downstream event reported in this document is not evidence that no such event occurred.

Do not infer a vulnerability, incident, or missing control from the disclosed boundary alone.

## 6. Falsifiable follow-up questions

For a defined workload and version:

1. What exact operations remain active after an inference pause: processes, tool calls, sockets, queued jobs, delegated agents, retries, and remote provider work?
2. Which component owns cancellation for each operation, and what authority does it possess?
3. Does revocation propagate to credentials, leases, descendants, caches, and already accepted work?
4. Which protected resource rejects a post-revocation operation independently of the originating model or controller?
5. What independently held evidence distinguishes cancellation requested, cancellation accepted, delivery prevented, and recipient consequence prevented?
6. What happens under worker compromise, network partition, delayed messages, retry, restart, and privileged modification of the enforcement path?

A valid counterexample to a bounded containment claim must identify the exact scope, authorization, event ordering, protected effect, and independently observed post-boundary consequence. A bounded pass must state covered paths, exclusions, and observation horizon.

## 7. Disposition

- Source existence and publication: DOCUMENTED.
- Statements about OpenAI's own architecture: SOURCE-ATTRIBUTED TO OPENAI.
- BoundaryTitan relation: RESEARCH CROSS-REFERENCE ONLY.
- OpenAI post-pause downstream failure: NOT ESTABLISHED.
- One-to-one mapping to BT-REVOCATION-001–008: NOT ESTABLISHED.
- Independent reproduction of the OpenAI disclosure: NOT PERFORMED.
- New BoundaryTitan live or synthetic tests: NOT AUTHORIZED / NOT PERFORMED.
- Existing F01–F12 register: UNCHANGED.
- Human disposition: PENDING.

No external system was tested. No credentials were used. No specialist was contacted or assigned. No doctrine, status, or original experiment result is changed by this addendum.

**Freeze the evidence. Never freeze the search.**  
**CAN ⊬ MAY. ⚒️**
