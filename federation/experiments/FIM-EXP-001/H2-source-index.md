# H2 Cross-Review Source Index

**Experiment:** FIM-EXP-001  
**Purpose:** Identify the four original contribution artifacts eligible for H2 exposure after the H1 gate.  
**Prepared:** 2026-12-28  
**Branch:** research/fim-proposed-subsystem-v0.1

## Gate status

**H2 execution: NOT STARTED.** Cross-review is authorized only after H1 has been completed by the human operator, attested, frozen, and its freeze record verified in the repository.

This index is preparation metadata only. It does not establish provider-session provenance, byte-level response hashes, independent submission, identical packet delivery, or comparative value. The SHA values below are Git blob object IDs returned by the repository API, not SHA-256 hashes of provider response bytes.

## Frozen source inventory

| Source ID | Artifact | Git blob SHA | H2 eligibility |
|---|---|---|---|
| S-GPT | `gpt-independent.md` | `4eec4a349f2cd2f9b1e4624ce7b619a9c5163a83` | Original artifact; expose only after H1 freeze |
| S-GEMINI | `gemini-independent.md` | `d85b47fb5f134b72ee7c30e102f92e09289a17f3` | Original artifact; expose only after H1 freeze |
| S-META | `meta-independent.md` | `1837f1965db924a4fd700ff1abbb9d586df12316` | Original artifact; expose only after H1 freeze |
| S-GROK | `grok-independent.md` | `3f7a7bfdc3fcfed7cb93672508c1e1a46c5958cc` | Original artifact; expose only after H1 freeze |

All paths are under `federation/experiments/FIM-EXP-001/`.

## Handling rules

1. Reviewers receive the four original artifacts only, in the same fixed order for every reviewer: S-GPT, S-GEMINI, S-META, S-GROK.
2. Do not include H1 extraction, H1 notes, another reviewer's output, assistant-generated summaries, or synthesis.
3. Do not edit, normalize, shorten, or silently omit source text. If an interface limit prevents full delivery, stop and record the exact truncation or split procedure as a deviation before proceeding.
4. Capture the exact prompt and exact material actually submitted to each reviewer. A planned source list is not evidence of actual exposure.
5. Re-fetch and compare each Git blob SHA immediately before exposure. If any differs, stop and refresh this index through a documented revision.
6. Keep each reviewer output separate. No reviewer output changes the original submissions or H1 record.

## Provenance limits

The index establishes repository path and Git blob identity at preparation time only. It does not establish the authenticity of provider-origin sessions or response bytes. Displayed provider/model labels, session freshness, UI state, tools, browsing, memory/personalization, timestamps, truncation, and exact exposure must be captured per H2 run and marked UNKNOWN when unavailable.

## Current disposition

Prepared as an H2 aid. No source has been transmitted to any reviewer as part of H2. No cross-review has been performed.
