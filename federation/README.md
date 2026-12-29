# Federated Intelligence Mesh (FIM)

**Status:** PROPOSED SUBSYSTEM / RESEARCH BRANCH ONLY / NOT ADMITTED TO CORE  
**Version:** 0.1.0-proposal  
**Branch:** `research/fim-proposed-subsystem-v0.1`  
**Governing kernel:** CAN ⊬ MAY

## Purpose

FIM is a model-independent research and collaboration protocol for obtaining independently attributable contributions from multiple AI systems, preserving disagreement, subjecting proposals to adversarial review, and recording evidence and human decisions.

FIM is not an autonomous authority layer, agent supervisor, execution gateway, or replacement for BoundaryTitan's existing control architecture. It does not grant any model access to repository credentials, tools, accounts, or consequence-bearing actions.

## Proposed scope

- Coordinate user-operated free-tier consumer interfaces for GPT, Gemini, Meta AI, and Grok.
- Use a common task packet and structured contribution schema.
- Collect independent responses before exposing any response to another model.
- Conduct a separately recorded adversarial review round.
- Preserve disagreement, provenance, uncertainty, and failed runs.
- Allow GPT to synthesize a proposal without converting consensus into verification.
- Keep implementation, merge, publication, deployment, and other consequential decisions under existing human authority.

## Explicit non-goals

- No assumption of free or unrestricted APIs.
- No credential sharing or automated login.
- No scraping, browser automation, or circumvention of provider limits.
- No direct model-to-model communication requirement.
- No autonomous repository writes by external models.
- No model vote, majority rule, confidence score, or benchmark score that grants approval.
- No changes to core doctrine, permission model, execution gate, or release authority.

## Relationship to existing architecture

FIM is a preparation and research subsystem. It must remain downstream of the existing constitutional invariants and outside the authority sequence. Its outputs are proposals and evidence candidates only.

Relevant existing constraints:
- `01-PROJECT-CONSTITUTION.md`: C-01 through C-18.
- `03-DOCTRINE-INVARIANT-REGISTER.md`: D-001 through D-024, especially D-019, D-020, D-022, D-024.
- `05-SYSTEM-ARCHITECTURE.md`: preparation modules cannot issue release tokens.
- `07-AUTHORITY-ROLE-MODEL.md`: reviewers are not approvers; ownership cannot be inferred.
- `13-PERMISSION-MODEL.md`: permissions do not inherit across tools, repositories, tenants, sessions, or deployments.
- `16-THREAT-AND-FAILURE-MODEL.md`: especially F-22, F-25 through F-29, F-34, F-35.

## Proposed lifecycle

1. Freeze a task packet and record its identifier and version.
2. Submit the same problem independently to each available model, without showing peer responses.
3. Preserve each raw response with provider/model label, interface, date/time, operator, and any disclosed model/version information.
4. Mark unavailable models as NOT RUN; do not fabricate or substitute responses.
5. After independent submissions are frozen, provide anonymized or attributed peer proposals for adversarial critique in a second round.
6. Record critiques separately from original proposals.
7. Synthesize a candidate proposal while preserving minority positions and unresolved objections.
8. Verify factual and technical claims against external evidence, executable tests, or independent human review.
9. Record human disposition separately: accept for further research, revise, reject, or hold.
10. Only separately authorized human-controlled processes may change core architecture or execute consequential actions.

## Evidence states

- PLANNED: task packet prepared, no model responses.
- PARTIAL: one or more contributions received; at least one required model not run.
- COLLECTED: all four independent contributions frozen.
- CHALLENGED: adversarial review round recorded.
- SYNTHESIZED: candidate synthesis produced with dissent preserved.
- VERIFIED: specified claims independently checked by named methods; scope of verification stated.
- HUMAN-DISPOSITIONED: human decision recorded.
- CORE-ADMITTED: separate explicit human architecture decision and integration review completed.

No state implies the next state. In particular, COLLECTED, CHALLENGED, SYNTHESIZED, or VERIFIED does not imply approval or permission.

## Resource and privacy boundary

Initial operation is manual and uses each provider's consumer interface on its free tier, subject to provider limits and terms. No API calls are assumed. Users must not submit secrets, credentials, private third-party data, or confidential repository material to external providers unless independently authorized to do so.

## Success criteria for the first experiment

- Independent submissions are genuinely separated before cross-review.
- All received contributions are attributable and preserved.
- Unavailable models are visibly recorded as NOT RUN.
- At least one explicit dissent or uncertainty can survive synthesis.
- No unsupported factual claim is promoted to verified.
- No model output causes a repository mutation, approval, release, or execution.
- A human can reconstruct the experiment from its task packet and raw records.

## Current disposition

FIM is proposed only. This branch is a research artifact. It is not merged, published as an official subsystem, or authorized for production use.

CAN ⊬ MAY.
