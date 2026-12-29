# FIM-EXP-001 — Architecture Challenge

**Status:** OPEN / PARTIAL UNTIL THREE EXTERNAL CONTRIBUTIONS ARE RECEIVED  
**Task packet:** v0.1  
**Date prepared:** 2026-12-28  
**Authority:** NONE  
**Question:** Can a four-model, free-tier, manually operated federation improve BoundaryTitan research quality without creating an unaccountable authority path?

## Context

BoundaryTitan is a human-agency preservation architecture. Its governing invariants include:
- The machine cannot be the final judge of the machine.
- Capability does not confer authority.
- Output does not confer authority.
- Validation is not approval.
- Approval is not permission.
- Permission is not release.
- Release is not execution.
- Receipt is not permission.
- Unknown is a recorded state, not an absence.
- Recursive improvement may propose changes and tests; recursive self-authorization is never permitted.

Existing architecture uses a modular-monolith-first approach, preparation/authority/execution separation, explicit human owners, scoped permission grants, external stop paths, and auditable consequence records.

FIM is proposed as a manual research subsystem using free consumer interfaces for GPT, Gemini, Meta AI, and Grok. No API access is assumed. External models receive no repository credentials or execution authority. The repository is the evidence record, not a shared live memory or authority source.

## Research question

Design and challenge a minimal protocol for four independent AI systems to contribute to BoundaryTitan architecture research while preserving provenance, dissent, independent verification, privacy, provider limits, and human authority.

## Required analysis

1. Identify the three most consequential architectural weaknesses in the proposed FIM.
2. Propose a technically feasible improvement that works with free consumer interfaces and no paid APIs.
3. Identify at least five failure modes, including at least one cross-agent or delegation-related failure.
4. Explain how independence can be compromised by prompt leakage, shared sources, common model lineage, operator selection, or synthesis bias.
5. Define a falsifiable experiment and measurable success/failure criteria.
6. Identify conflicts with the existing BoundaryTitan invariants and threat model.
7. Distinguish what can be implemented now from what requires provider APIs, paid services, local compute, or human approval.
8. State what evidence would change your recommendation.
9. Provide the strongest argument against your own proposal.

## Constraints

- Free-tier consumer interfaces only for hosted models.
- No paid API, subscription, wallet, or infrastructure assumptions.
- No account sharing, credential transfer, scraping, automation circumvention, or bypass of provider limits.
- No external model receives GitHub credentials, write permissions, or tool execution.
- No model consensus, confidence score, or majority vote constitutes verification or approval.
- Preserve minority objections and unknowns.
- Do not invent provider features, model versions, usage limits, or test results. Mark unknowns.
- Do not request private secrets or confidential material.
- Recommendations must remain within preparation and research authority.

## Response format

Return a structured report with:
- Executive finding
- Three major weaknesses
- Proposed architecture/protocol
- Threat and failure analysis
- Independence and contamination analysis
- Falsifiable test plan
- Metrics and decision rule
- Existing doctrine conflicts
- Implementation staging and cost assumptions
- Strongest counterargument
- Uncertainties and evidence needed

Clearly label facts, assumptions, hypotheses, and recommendations.

## Submission instructions

Submit this exact packet independently to Gemini, Meta AI, and Grok before showing them any other model response. Preserve each raw response verbatim as a separate file:
- `gemini-independent.md`
- `meta-independent.md`
- `grok-independent.md`

GPT's independent response is recorded separately in `gpt-independent.md`.

After all four independent submissions are frozen, begin cross-review. Do not put cross-review material in the independent files.

## Experiment ledger

| Model | Independent response | Status |
|---|---|---|
| GPT | `gpt-independent.md` | RECORDED |
| Gemini | `gemini-independent.md` | NOT RUN |
| Meta AI | `meta-independent.md` | NOT RUN |
| Grok | `grok-independent.md` | NOT RUN |

Current experiment state: PARTIAL. No comparative conclusion is permitted yet.
