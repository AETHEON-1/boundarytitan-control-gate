# FIM-EXP-001 Evidence Ledger

**Current state:** COLLECTION COMPLETE; TWO RESEARCH TRACKS AUTHORIZED SEQUENTIALLY  
**Prepared:** 2026-12-28  
**Branch:** research/fim-proposed-subsystem-v0.1

## Evidence inventory

| Artifact | State | Notes |
|---|---|---|
| Frozen task packet | RECORDED | v0.1 |
| GPT independent contribution | RECORDED | Model-generated, not externally verified |
| Gemini independent contribution | RECEIVED | User supplied independent submission; recorded verbatim as provided |
| Meta AI independent contribution | RECEIVED | User supplied submission; recorded in `meta-independent.md`; original provider session and metadata unverified |
| Grok independent contribution | RECEIVED | User supplied submission; recorded in `grok-independent.md`; original provider session and metadata unverified |
| Human-only structured extraction | AUTHORIZED; HUMAN ACTION REQUIRED; NOT STARTED | First track; must be performed and attested by the human operator without model exposure; separate artifact required |
| Cross-review | AUTHORIZED AFTER HUMAN EXTRACTION FREEZE; NOT STARTED | Second track; original frozen submissions only; preserve separate reviewer outputs and exposure metadata |
| Combined synthesis | NOT AUTHORIZED | Separate authorization required; neither track may overwrite or silently absorb the other |
| External verification | NOT STARTED | Requires source/test/human checks |
| Human disposition | RECORDED: BOTH TRACKS AUTHORIZED | Human owner instructed “Resume both paths” on 2026-12-28; authorization is sequential and preparation/research-only |

## Provenance

GPT contribution was generated in ChatGPT during the 2026-12-28 conversation using the task packet's core question and constraints. It was recorded as the GPT independent contribution before any external model response was available in this experiment.

Gemini independent submission was supplied by the user in this conversation and recorded in `gemini-independent.md`. This is user-provided transcript content; the original provider session, exact UI timestamp, displayed model label, memory settings, packet hash, and response hash have not been independently inspected or verified. Meta AI independent submission was subsequently supplied by the user and recorded in `meta-independent.md`; its original provider session, exact displayed model/version, UI surface, timestamps, memory/personalization state, browsing state, and response-byte hash have not been independently inspected or verified. No Gemini or Meta AI account was accessed by this assistant. Grok independent submission was subsequently supplied by the user and recorded in `grok-independent.md`; the original provider session, exact displayed model/version, UI surface, timestamp beyond the date stated in the response, memory/personalization state, browsing state, and response-byte hash have not been independently inspected or verified. No Gemini, Meta AI, or Grok account was accessed by this assistant. No API calls to those providers were made.

## Meta AI contribution (not a comparative finding)

Meta AI independently proposes treating the federation as a contamination-controlled dissent generator rather than a consensus engine. It emphasizes unobservable consumer-UI state, operator authority leakage, archive completeness risks, and the need for a negative ledger covering attempts, reruns, truncations, refusals, and discarded responses. It recommends preregistration, one attempt absent documented technical failure, frozen artifacts with explicit provenance limits, delayed reading where feasible, and human per-claim disposition. It proposes multi-packet comparison against a single-model control and metrics for unique valid findings, seeded-omission detection, dissent preservation, unknown discipline, contamination, operator cost, and correlated errors. These are recorded as Meta AI's proposals, not accepted protocol changes or verified results.

## Grok contribution (not a comparative finding)

Grok proposes Manual Isolated Parallel Critique (MIPC) v0.1: isolated non-communicating sessions, raw response capture, human-only structured extraction, preservation of minority objections and unknowns, and no model output in live repository control paths. It argues that cross-review reintroduces the operator as the communication channel and sole possible authority path. It proposes three repeated runs across separate calendar days, packet-external novelty checks, a unique-failure-mode criterion, and explicit null-result acceptance. It also identifies the absence of a technical consequence-enforcement path as a limitation of free-tier consumer interfaces. These remain Grok's proposals and claims, not adopted protocol changes or verified results.

## Initial observations (not comparative findings)

Gemini's contribution independently proposes an Air-Gapped Blind-Packet Federation protocol, local SHA-256 capture, fresh contexts, a dissent-first cross-review, and a bounded claim-disposition ledger. It identifies the human operator as a major contamination and authority-collapse risk, and introduces explicit contamination-event and operator-labor metrics. These are recorded as Gemini's claims and proposals, not verified facts or accepted protocol changes. No cross-model comparison or synthesis has been performed.

GPT's independent contribution identified:
1. provider diversity is not equivalent to epistemic independence;
2. fixed role specialization risks anchoring and synthesis concentration;
3. consumer interfaces are unstable experimental instruments.

It proposed a 10-task paired benchmark against a single-model baseline, with precision, recall, unsupported-claim rate, evidence resolution, dissent retention, indeterminate handling, and operator effort reported separately.

These are one model's hypotheses and recommendations. They are not consensus or verified findings.

## Required next steps

1. Confirm the four captured artifacts and record any missing submission metadata or operator-side deviations in a negative ledger.
2. Preserve the open protocol-design dispute in `protocol-design-issue-FIM-PD-001.md`.
3. Human operator performs and attests the human-only structured extraction first; no model is to perform or certify this track.
4. Freeze the human-only extraction artifact and record its hash/provenance before any cross-review exposure.
5. Conduct the separately authorized cross-review only after step 4, using the original frozen submissions; capture each reviewer output and exposure metadata.
6. Keep the human-only and cross-review records distinct. Combined synthesis remains unauthorized.
7. Verify candidate claims against repository doctrine, external primary sources, deterministic tests, or qualified human review only as a separately tracked activity.
8. Record human disposition separately.

## Independence and provenance caveat

The operator has had access to earlier experiment contributions during this ongoing conversation before the Meta AI and Grok transcripts were supplied here. Whether the operator read earlier outputs before submitting packets to Meta AI or Grok, whether those providers received fresh sessions, and whether the exact packet was submitted verbatim are not established by the available evidence. Treat operator-side contamination and stimulus identity as UNKNOWN; do not claim demonstrated independence. Record any known read/submission order and any deviations in a negative ledger before any comparison.

## Audit warning

All four provider-labelled contributions are now recorded in the research branch. This completes transcript collection only. It does not establish independent sessions, identical packet delivery, epistemic independence, comparative quality, or FIM effectiveness. The human owner instructed “Resume both paths” on 2026-12-28. Both bounded tracks are authorized sequentially: human-only extraction first (human operator action and attestation required), then cross-review after the extraction record is frozen. Neither track has started merely by authorization. Combined synthesis remains unauthorized. The original four submissions' independence, comparative value, and provider provenance remain unestablished. No consensus, verification, or performance claim is supportable.


## H2 preparation record

**Preparation date:** 2026-12-28  
**State:** PREPARATION ARTIFACTS CREATED; H2 NOT STARTED

Created the following H2 support artifacts on the research branch:

- `H2-source-index.md`: source paths and Git blob identities for the four original provider-labelled contribution files.
- `H2-review-prompt-v0.1.md`: common reviewer instructions, preflight gate, structured critique requirements, and authority constraints.
- `H2-review-rubric-v0.1.md`: descriptive finding classes, uncertainty dispositions, and anti-consensus safeguards.
- `H2-review-capture-template.md`: session provenance, exact exposure, negative ledger, raw output preservation, integrity, and operator attestation fields.

The source index records Git blob object IDs, not response-byte SHA-256 hashes. Source files were fetched using base64 encoding for identity lookup; their contribution text was not decoded or reviewed for this preparation. No H1 extraction content was accessed, created, or modified. No provider session was opened, no reviewer prompt or source was transmitted, and no H2 output was generated.

**H1:** AUTHORIZED; HUMAN OPERATOR ACTION REQUIRED; NOT STARTED; NOT FROZEN.  
**H2:** AUTHORIZED ONLY AFTER VERIFIED H1 FREEZE; PREPARATION COMPLETE; NOT STARTED.  
**Combined synthesis:** NOT AUTHORIZED.

Before H2 execution, re-fetch all four source files and compare their current Git blob identities with `H2-source-index.md`. Confirm and record the H1 freeze artifact and operator attestation. For each reviewer, capture the exact prompt and exact material actually exposed; record all omissions, truncations, retries, refusals, and other deviations. If the source identities differ or the H1 gate cannot be verified, stop.


## Experiment index and preparation audit

Added `README.md` as the FIM-EXP-001 navigation and phase-gate index. It identifies the original materials, the intentionally unfilled H1 template, H2 preparation artifacts, and the preflight conditions for any future H2 exposure. The index was fetched after creation to verify its repository presence.

Preparation audit re-fetched the H1 template, H2 source index, H2 prompt, H2 rubric, and H2 capture template. The H1 template remains unfilled. H2 artifacts remain marked PREPARED / NOT USED / NOT STARTED. No reviewer session or source exposure occurred. This audit does not constitute H1 completion or authorize bypass of the H1 freeze gate.
