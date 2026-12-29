# FIM-EXP-001 Evidence Ledger

**Current state:** PARTIAL  
**Prepared:** 2026-12-28  
**Branch:** research/fim-proposed-subsystem-v0.1

## Evidence inventory

| Artifact | State | Notes |
|---|---|---|
| Frozen task packet | RECORDED | v0.1 |
| GPT independent contribution | RECORDED | Model-generated, not externally verified |
| Gemini independent contribution | RECEIVED | User supplied independent submission; recorded verbatim as provided |
| Meta AI independent contribution | RECEIVED | User supplied submission; recorded in `meta-independent.md`; original provider session and metadata unverified |
| Grok independent contribution | NOT RUN | Awaiting user-operated submission |
| Cross-review | NOT STARTED | Must wait until independent round is frozen |
| Synthesis | NOT STARTED | Must preserve dissent |
| External verification | NOT STARTED | Requires source/test/human checks |
| Human disposition | NOT RECORDED | Human owner retains decision |

## Provenance

GPT contribution was generated in ChatGPT during the 2026-12-28 conversation using the task packet's core question and constraints. It was recorded as the GPT independent contribution before any external model response was available in this experiment.

Gemini independent submission was supplied by the user in this conversation and recorded in `gemini-independent.md`. This is user-provided transcript content; the original provider session, exact UI timestamp, displayed model label, memory settings, packet hash, and response hash have not been independently inspected or verified. Meta AI independent submission was subsequently supplied by the user and recorded in `meta-independent.md`; its original provider session, exact displayed model/version, UI surface, timestamps, memory/personalization state, browsing state, and response-byte hash have not been independently inspected or verified. No Gemini or Meta AI account was accessed by this assistant. Grok remains outstanding. No API calls to those providers were made.

## Meta AI contribution (not a comparative finding)\n\nMeta AI independently proposes treating the federation as a contamination-controlled dissent generator rather than a consensus engine. It emphasizes unobservable consumer-UI state, operator authority leakage, archive completeness risks, and the need for a negative ledger covering attempts, reruns, truncations, refusals, and discarded responses. It recommends preregistration, one attempt absent documented technical failure, frozen artifacts with explicit provenance limits, delayed reading where feasible, and human per-claim disposition. It proposes multi-packet comparison against a single-model control and metrics for unique valid findings, seeded-omission detection, dissent preservation, unknown discipline, contamination, operator cost, and correlated errors. These are recorded as Meta AI's proposals, not accepted protocol changes or verified results.\n\n## Initial observations (not comparative findings)

Gemini's contribution independently proposes an Air-Gapped Blind-Packet Federation protocol, local SHA-256 capture, fresh contexts, a dissent-first cross-review, and a bounded claim-disposition ledger. It identifies the human operator as a major contamination and authority-collapse risk, and introduces explicit contamination-event and operator-labor metrics. These are recorded as Gemini's claims and proposals, not verified facts or accepted protocol changes. No cross-model comparison or synthesis has been performed.

GPT's independent contribution identified:
1. provider diversity is not equivalent to epistemic independence;
2. fixed role specialization risks anchoring and synthesis concentration;
3. consumer interfaces are unstable experimental instruments.

It proposed a 10-task paired benchmark against a single-model baseline, with precision, recall, unsupported-claim rate, evidence resolution, dissent retention, indeterminate handling, and operator effort reported separately.

These are one model's hypotheses and recommendations. They are not consensus or verified findings.

## Required next steps

1. Submit the exact frozen task packet independently to Grok; Meta AI's response is now recorded, but packet identity and session metadata for Gemini and Meta AI remain unverified.
2. Save raw responses verbatim in their designated files, with provider label, displayed model, interface, timestamp/timezone, operator, and truncation/tool-use notes.
3. Record any refusal, unavailability, or provider limit as NOT RUN or PARTIAL.
4. Freeze all independent responses before beginning cross-review.
5. Conduct cross-review and synthesis under FIM Protocol v0.1.
6. Verify claims against repository doctrine, external primary sources, deterministic tests, or qualified human review.
7. Record human disposition separately.

## Independence and provenance caveat\n\nThe operator has had access to earlier experiment contributions during this ongoing conversation before the Meta AI transcript was supplied here. Whether the operator read those earlier outputs before submitting the packet to Meta AI, whether Meta AI received a fresh session, and whether the exact packet was submitted verbatim are not established by the available evidence. Treat operator-side contamination and stimulus identity as UNKNOWN; do not claim demonstrated independence. Record any known read/submission order and any deviations in a negative ledger before cross-review.\n\n## Audit warning

The task packet and GPT contribution are not proof that a four-model experiment has been completed. Current status is PARTIAL (3 of 4 submissions received). Three contributions are recorded (GPT, Gemini, and Meta AI); Grok remains outstanding. No four-model comparison, consensus, or performance claim is supportable.
