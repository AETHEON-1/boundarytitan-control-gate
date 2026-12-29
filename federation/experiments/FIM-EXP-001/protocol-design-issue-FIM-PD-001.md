# FIM-EXP-001 Protocol Design Issue: Cross-Review vs. Human-Only Extraction

**Issue ID:** FIM-PD-001  
**Status:** HUMAN AUTHORIZATION RECORDED — BOTH TRACKS RESUMED, SEQUENTIALLY  
**Authority:** Preparation / research only  
**Recorded:** 2026-12-28  
**Scope:** FIM-EXP-001 only; no core architecture authority

## Decision state

The four provider-labelled contributions have been collected and recorded. On 2026-12-28, the human owner explicitly instructed: “Resume both paths.” This is recorded as authorization to resume two bounded research tracks in sequence: (1) human-only structured extraction, performed and attested by the human operator, with no model exposure; then (2) cross-review of the frozen original submissions by reviewing models, after the human-only extraction record is frozen. The tracks must remain separate. This does not authorize synthesis that merges their records, verification by model agreement, or any core architecture change.

**Human-only structured extraction: AUTHORIZED; HUMAN OPERATOR ACTION REQUIRED; NOT YET STARTED.**  
**Cross-review: AUTHORIZED AFTER HUMAN-ONLY EXTRACTION IS FROZEN; NOT YET STARTED.**  
**Combined synthesis: NOT AUTHORIZED.**

The phase transition is based on the human owner's explicit instruction to resume both paths. Sequence is mandatory to preserve the human-only track from cross-review contamination. No cross-review may begin until the human-only extraction artifact is frozen and its operator attestation recorded.

## Competing proposals

### Proposal A — Cross-review after a human phase gate

The current FIM Protocol v0.1 anticipates exposing the frozen independent submissions to models for structured challenge after the independent round is complete. Gemini also proposes a dissent-first cross-review. Meta AI accepts cross-review only behind a distinct human phase gate, with full frozen texts or hash-identified excerpts and explicit questions about omissions, shared assumptions, and falsification.

**Potential value:** Models may identify omissions, hidden shared assumptions, contradictions, and weaknesses in one another's claims.

**Risks:** Cross-review creates information flow between models, can anchor later reasoning on earlier outputs, and may turn a model into a de facto evaluator of other models. The operator becomes the communication and selection channel. Cross-review must not be described as independent evidence or verification.

### Proposal B — Manual Isolated Parallel Critique (MIPC) / human-only extraction

Grok proposes no cross-model exposure. The human operator extracts claimed weaknesses, proposed changes, failure modes, and unknowns from the four frozen artifacts into a separate record. Minority objections and unknowns remain verbatim; raw outputs remain untouched and outside live control paths.

**Potential value:** Preserves non-communicating parallel submissions and avoids cross-agent anchoring or delegated model judgment.

**Risks:** Human extraction concentrates interpretation and selection authority in one operator. It can introduce omissions, framing bias, or a de facto synthesis authority. Isolation cannot be proven from opaque free-tier interfaces.

### Related constraint — Meta AI's negative ledger and human phase gate

Meta AI calls for a negative ledger covering prompts not sent, discarded responses, reruns, truncations, refusals, and other deviations. It treats the operator as a major contamination channel and requires explicit human authorization before cross-review. This is compatible with either path but does not resolve the choice.

## Questions requiring resolution

1. What is the research objective of the next phase: test cross-model critique value, or preserve isolation while measuring the information content of the four submissions?
2. Can a human-only extraction process be made sufficiently auditable without pretending it is neutral or independent?
3. If cross-review is later authorized, what exact materials may be exposed, in what order, and how will anchoring and recursive delegation be recorded?
4. What independent evidence or benchmark will distinguish genuinely novel, valid findings from restatements of packet content or public BoundaryTitan material?
5. What is the minimum viable protocol that does not create more confidence than evidence?

## Invariants for either path

- No model output, agreement, vote, or synthesis is verification, approval, permission, release, or execution.
- No model may adjudicate another model's authority or approve FIM's own expansion.
- Raw submissions remain immutable; corrections and annotations are separate.
- Unknown provenance, model identity, interface state, and contamination remain UNKNOWN where not evidenced.
- Preserve dissent and negative evidence; do not optimize for a coherent consensus narrative.
- Research artifacts remain outside core control paths.
- Any phase transition requires explicit human authorization and is limited to that phase.
- Capability does not imply permission: CAN ⊬ MAY.

## Current disposition

**AUTHORIZED: BOTH TRACKS, SEQUENTIALLY.** Human-only structured extraction is the first track and requires actual human operator action and attestation; this assistant must not impersonate that role. Once its record is frozen, cross-review may begin as a separate track using the original frozen submissions. Record all model exposures, reviewer identities as displayed, prompt versions, response captures, and deviations. Keep both outputs distinct. Combined synthesis, verification claims, FIM adoption, and core changes remain outside this authorization.

