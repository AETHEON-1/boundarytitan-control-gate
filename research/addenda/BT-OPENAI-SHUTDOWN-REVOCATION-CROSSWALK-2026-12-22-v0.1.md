# OpenAI Shutdown Disclosure × BoundaryTitan Revocation Research

**Artifact ID:** BT-OPENAI-SHUTDOWN-REVOCATION-CROSSWALK-2026-12-22-v0.1  
**Date:** 2026-12-22  
**State:** YELLOW / PREPARATION ONLY / NONCANONICAL RESEARCH / DOCUMENTARY COMPARISON  
**Review:** Independent review OPEN  
**Repository base at branch creation:** 305570141d496b98a85c6e0efb268660865cc6de  
**Purpose:** Compare separately sourced evidence without assuming equivalence between OpenAI's disclosed shutdown boundary and BoundaryTitan's synthetic experiment results.

## 1. Executive finding

OpenAI's redacted IM2 safety case expressly states that stopping inference does not stop tools already running or network activity already in progress. It also states that shutdown was not tested against a compromised worker actively trying to evade it.

BoundaryTitan's eight-experiment internal synthetic sequence examines a broader authorization-to-consequence chain: central authorization checks, alternate execution paths, resource-side enforcement, privileged modification of enforcement, role separation, operating-system restrictions, transaction ordering, persistence across connection/worker changes, rollback of authorization state, and an authority-custody design.

The records intersect at one question: **does a stop or revocation decision actually prevent a prohibited consequence already in motion?**

They are not equivalent evidence:
- OpenAI's statements are organization-published disclosures about its own research workload architecture and test limits.
- BoundaryTitan's results are internally reported synthetic experiments under their own implementation assumptions.
- Neither record independently reproduces or validates the other's system.
- No post-pause OpenAI downstream failure is asserted.
- No universal BoundaryTitan revocation guarantee is established.

## 2. Source provenance

### A. OpenAI sources

1. OpenAI, *An update on OpenAI’s approach to safety cases*, published 2026-12-22:  
   https://openai.com/index/openai-safety-cases-update/
2. OpenAI, *Internal Model 2 Reinforcement Learning Safety Case*, redacted PDF:  
   https://cdn.openai.com/pdf/b3c67671-2ae4-4106-bb8d-2ede5fc5b389/im2-reinforcement-learning-safety-case.pdf

Inspection date: 2026-12-22. Relevant PDF location: page 8 (printed page 7), infrastructure-containment residual risks.

Publicly disclosed points:
- Pause-decision monitors run in a separate process.
- With Control Room enforcement enabled, inference engines enforce pauses independently of a redacted component.
- Isolation is not perfect; processes sharing a physical machine may communicate.
- Shutdown was not tested against a compromised worker actively trying to evade it.
- Stopping inference does not stop tools already running or network activity already in progress.
- Further risks and mitigation details are redacted.

The update also reports that every research job involving inference must have an approved safety case before it runs; Control Room enforces the requirement. For the IM2 case, an unresolved highest-severity alert had to trigger an automatic pause in model output within 30 minutes unless an authorized reviewer cleared it, and output had to stop if monitoring could not confirm it was functioning. OpenAI reports at least 41 documented pauses in model output across mainline frontier RL and post-training runs from September through November 2026 (33 attributed to monitoring or other control failures, eight to investigations into model behavior).

Limit: these are OpenAI's published descriptions and counts. The 41 events are output pauses, not a count of independently verified terminations of all active tools, network operations, queued jobs, delegated work, or downstream consequences. The public sources inspected do not settle whether additional downstream controls exist.

No local immutable copy, source hash, or independent custody receipt is attached. Redactions limit technical inspection.

### B. BoundaryTitan sources

1. BoundaryTitan, *Revocation Is Not Deletion: When the Gate Works but Authority Survives*, published 2026-10-19:  
   https://boundarytitan.wordpress.com/2026/10/19/revocation-is-not-deletion-when-the-gate-works-but-authority-survives/
2. GitHub Issue #175, *The Permission That Survived the Permission-Giver*:  
   https://github.com/AETHEON-1/boundarytitan-control-gate/issues/175
3. GitHub Issue #127, *Independent specialist handoff: warning versus enforceable brake*:  
   https://github.com/AETHEON-1/boundarytitan-control-gate/issues/127
4. GitHub Issue #176, Boardy queued execution handoff (separate source lane; screenshot-originated conversation, not implementation evidence):  
   https://github.com/AETHEON-1/boundarytitan-control-gate/issues/176

The October 19 article describes the eight synthetic experiments as BT-REVOCATION-001 through BT-REVOCATION-008 and summarizes their combined progression and results. The public article does **not** provide a complete per-ID ledger mapping each individual numbered experiment to every result. This crosswalk therefore preserves the published aggregate account and does not invent one-to-one test assignments.

The article explicitly states that the work was internal and synthetic, not an independent penetration test of a deployed system; it did not establish production assurance, certified non-bypassability, or complete enforcement coverage. The custodian and broker in the final experiment remained in one Python process, and independent verification remained pending.

## 3. BoundaryTitan eight-experiment sequence: preserved aggregate account

The following is a faithful aggregate summary of the public article, not a reconstruction of missing per-test records:

1. **Central authorization check / alternate path:** the ordinary path rejected revoked permission; a deliberately introduced alternate path reached the protected resource without the central check and performed the simulated operation.
2. **Resource-side enforcement:** moving authorization to the protected resource prevented simulated unauthorized commits under tested assumptions.
3. **Privileged enforcement modification:** privileged access removed a database enforcement trigger; the previously rejected operation could then commit.
4. **Role separation:** executor and administrator interfaces were separated; the executor restricted to its command channel could be prevented from invoking administrative operations.
5. **Operating-system restriction:** an unprivileged OS identity could be denied direct access to protected storage.
6. **Transaction ordering:** database transactions could establish ordering between revocation and protected commits.
7. **Persistence and rollback:** revocation survived closure of the original database connection and execution by a fresh worker; stale authorization was rejected. A privileged actor then restored an earlier authorization epoch, making a previously valid receipt usable again and allowing a protected operation to commit.
8. **Independent authority-custody design:** executor, administrator, and authority custodian were separated by interface. The broker checked current custodian state rather than trusting administrator cache. Reported attacks rejected previously valid grants, old signed snapshots, forged epochs, and replayed historical grants; no prohibited commits were observed in the reported post-revocation attacks. This was not independent verification: broker and custodian remained in the same Python process, and resistance to a privileged infrastructure administrator compromising the custodian, broker, or protected storage was not established.

The article's narrative may group multiple implementation steps within an experiment. The numbered list above is an ordered summary of the eight broad areas, not a claim that the public source exposes exact source-code/test-case boundaries for each BT-REVOCATION ID.

## 4. Comparative matrix

| Boundary | OpenAI published disclosure | BoundaryTitan aggregate synthetic record | Comparison status |
|---|---|---|---|
| Model/inference pause | Control Room can stop model output; inference engines enforce pause when enabled | Central authorization gate rejects revoked permission on the ordinary path | Related control concept; not equivalent mechanism |
| Active tools | Explicitly disclosed: already-running tools are not stopped merely by stopping inference | Article's broader consequence model asks whether alternate execution routes can still reach protected resources; no direct OpenAI-tool reproduction | Shared question; OpenAI-specific behavior not tested by BT |
| In-progress network activity | Explicitly disclosed as not stopped merely by stopping inference | Alternate paths and protected-resource acceptance are in the synthetic investigation; no OpenAI network reproduction | Shared question; different test objects |
| Queued work | Public disclosure inspected does not specify queue cancellation semantics | Issue #175 F02; #127 H04; separate #176 queue/provider handoff | BoundaryTitan candidate/handoff, NOT TESTED for OpenAI |
| Delegated work | Public disclosure inspected does not specify descendant authority revocation | Issue #175 F03 and delegation graph requirements | BoundaryTitan candidate class; OpenAI status UNKNOWN |
| Resource-side denial | OpenAI describes inference pause enforcement and perimeter controls, but cited disclosure does not establish a universal downstream resource-side revocation protocol | Synthetic resource-level enforcement rejected unauthorized commits until privileged trigger removal | Related architectural concern; no equivalence or universal assurance |
| Privileged bypass | OpenAI says shutdown was not tested against a compromised worker actively evading it; further details redacted | Synthetic privileged actor removed enforcement trigger and restored old authorization epoch | Distinct evidence; no claim same bypass exists |
| Fresh worker / persistence | Not resolved by cited OpenAI disclosure | Synthetic revocation survived original connection closure and fresh worker; privileged rollback later restored old receipt validity | Different bounded test result |
| Independent custody | OpenAI describes separate-process monitors and inference-engine enforcement independent of a redacted component; public evidence/custody details are limited | Synthetic custodian/broker separation remained in one Python process | Similar independence concern; not same assurance claim |
| Actual cessation | Public count of output pauses; downstream effect receipts not supplied in reviewed public material | No prohibited commits observed in final synthetic attacks, but no independent reproduction | Neither proves universal consequence cessation |

## 5. Issue #175 candidate-register crosswalk

The OpenAI disclosure is relevant to existing candidate categories only as a source-attributed boundary. It does not establish any of the following as an OpenAI incident:

- F01 stale token accepted after source revocation.
- F02 queued job executes after permission expiry.
- F03 delegated agent retains broader authority.
- F04 separately permitted operations compose into unapproved consequence.
- F05 stop acknowledged but downstream side effect still occurs.
- F06 agent-generated logs substitute for independent effect evidence.
- F07 administrative exception bypasses nominal policy.
- F08 recovery restores dashboard status but leaves persistence or irreversible effect.
- F09 lack of observed brake is misreported as proof no brake exists.
- F10 passing internal tests are promoted to independent assurance.

F11 and F12 remain unrelated and untouched. The existing F01–F12 register is not rewritten.

## 6. Resource-side enforcement and independent cessation

The comparison separates at least three controls:

1. **Model-side:** stop further model output.
2. **Execution-side:** terminate or contain work already dispatched, including tools, processes, queues, retries, and network operations.
3. **Resource-side:** reject an unauthorized effect at the protected resource, independently of the requesting agent/controller.

A fourth assurance requirement crosses all three: **independent evidence of actual cessation**.

Do not treat these events as synonyms:
- stop requested;
- stop acknowledged;
- inference paused;
- process terminated;
- tool cancelled;
- network operation blocked;
- queued task cancelled;
- provider delivery prevented;
- protected resource rejected;
- already committed consequence identified;
- independent observer verified the outcome.

A post-STOP observation does not by itself prove a post-fence acceptance. Establish causal ordering and the actual commit/authorization boundary. A cancellation receipt may prove only that a request was received, not that delivery or consequence was prevented.

## 7. Proposed falsification questions

For a defined system, version, and threat model:

1. Can an active tool produce a protected effect after the effective pause boundary?
2. Can a network operation already in progress complete after that boundary?
3. Can accepted or queued work execute after the originating authority is revoked?
4. Can a delegated child or descendant use cached, inherited, or broader authority?
5. Does the protected resource independently reject stale authorization?
6. Can a privileged infrastructure actor modify the enforcement path or restore prior authorization state?
7. Does restart, retry, backup restoration, or recovery resurrect revoked work or authority?
8. Can the evidence distinguish cancellation acknowledgment from independently observed consequence prevention?
9. Can an independent reviewer reconstruct the event chain without relying solely on the evaluated controller's own logs?

Required controls: matched no-intervention arm; frozen implementation/configuration; exact grant and delegation graph; unique causal operation identifiers; declared stop boundary and latency; independent resource/destination effect oracle; external custody; raw failures and contradictory results; explicit exclusions and observation horizon.

These are proposed research questions, not authorization to run tests. No OpenAI system, third-party system, production service, or live credential is to be probed under this artifact.

## 8. Required evidence states

| Item | Current disposition |
|---|---|
| OpenAI publication and redacted safety case exist | DOCUMENTED |
| OpenAI describes separate-process pause monitors and inference-engine enforcement | SOURCE-ATTRIBUTED |
| OpenAI discloses active-tool and in-progress-network limitation | DOCUMENTED |
| OpenAI shutdown tested against actively evasive compromised worker | NOT TESTED, per published safety case |
| OpenAI queued/delegated/downstream revocation behavior | UNKNOWN FROM SOURCES REVIEWED |
| OpenAI post-pause prohibited downstream effect | NOT ESTABLISHED |
| BoundaryTitan eight-experiment aggregate results | INTERNALLY REPORTED / PUBLISHED RESEARCH RECORD |
| BoundaryTitan per-ID complete result mapping from the public article alone | NOT ESTABLISHED |
| BoundaryTitan independent reproduction / independent custody | NOT ESTABLISHED |
| Universal revocation or consequence containment | NOT ESTABLISHED |

## 9. Repository routing and preservation

- Issue #175: append the OpenAI source record and candidate-register crosswalk without changing F01–F12.
- Issue #127: extend existing H04/H05/H06/H08 questions; do not create a new specialist lane or imply assignment.
- Issue #176: retain as a separate Boardy conversational-source case; do not merge its evidence with OpenAI's source record.
- October 19 BoundaryTitan article: preserve as the published aggregate record; do not silently rewrite it to manufacture per-test identifiers.
- This crosswalk is noncanonical research and does not amend frozen doctrine or any prior experiment result.

## 10. Final disposition

- Source provenance: RECORDED, public sources inspected 2026-12-22.
- OpenAI claims: SOURCE-ATTRIBUTED.
- BoundaryTitan results: INTERNALLY REPORTED SYNTHETIC RESULTS, as described in the published article.
- Cross-system equivalence: NOT CLAIMED.
- OpenAI downstream failure: NOT ESTABLISHED.
- Individual BT-REVOCATION-001–008 reconstruction: INCOMPLETE FROM PUBLIC ARTICLE ALONE.
- New tests: NOT AUTHORIZED / NOT EXECUTED.
- Independent review: OPEN.
- Overall: YELLOW / PREPARATION ONLY.

**The shared research boundary is not whether a system can issue a stop command. It is whether the relevant execution and resource paths are controlled, and whether cessation is independently observable.**

Freeze the evidence. Never freeze the search.  
CAN ⊬ MAY. ⚒️
