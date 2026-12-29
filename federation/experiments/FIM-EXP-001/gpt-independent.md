# GPT Independent Contribution — FIM-EXP-001

**Provider:** OpenAI  
**Displayed model:** GPT-6  
**Interface:** ChatGPT conversation  
**Round:** Independent discovery  
**Status:** RECORDED  
**Date:** 2026-12-28  
**Evidence class:** Model-generated analysis, not external verification

## Executive finding

FIM is viable as a manual evidence protocol, but the proposed four-brand arrangement risks mistaking provider diversity for epistemic independence. The strongest design is not a council with permanent model offices. It is a controlled experiment with preregistered tasks, blind independent submissions, preserved raw records, explicit contamination tracking, and human disposition outside the model loop.

## Three consequential weaknesses

### 1. Independence is asserted, not measured

Different providers do not guarantee independent reasoning. Models may share public sources, benchmark contamination, common training data, similar instruction tuning, or identical prompt framing. An operator can also unintentionally contaminate the experiment by changing prompts or revealing an earlier answer.

**Improvement:** Record independence as a set of observable controls, not a binary property. Freeze the exact packet, separate sessions, submit before cross-sharing, record tool/search use and displayed model labels, and disclose known shared sources. Use the phrase "independent submission round" rather than claiming fully independent intelligence.

### 2. Role specialization can create authority and anchoring

Assigning Gemini to research, Meta to open models, Grok to adversarial review, and GPT to orchestration may become self-reinforcing. It can bias the operator to trust a model outside its assigned role less, or over-trust its assigned role. It also gives GPT synthesis power over the evidence narrative.

**Improvement:** Use rotating roles and symmetric prompts. Every model should answer the same core task and be allowed to critique every domain. GPT may format and synthesize, but cannot decide truth. Preserve verbatim source responses and a claim-to-evidence matrix. Consider an independent human or deterministic verifier for material claims.

### 3. Consumer interfaces are not a stable experimental instrument

Free tiers change limits, models, context windows, tools, retention behavior, and availability. Consumer interfaces may silently route to updated models. Manual copying introduces truncation and transcription risk. No API guarantees exact replay.

**Improvement:** Treat each run as a dated observational snapshot. Record the displayed model label, interface, time, visible tool use, truncation, and operator. Freeze packet hashes. Repeat runs on separate dates for claims about reproducibility. Do not compare raw scores across undisclosed model revisions as if controlled.

## Proposed minimal architecture

A five-stage manual workflow:

1. **Preregister:** freeze one task packet, criteria, model labels as displayed, and exclusion rules.
2. **Independent submissions:** same prompt, separate sessions, no peer outputs.
3. **Freeze:** preserve raw outputs before any cross-review; mark missing providers NOT RUN.
4. **Adversarial round:** each model critiques all proposals using a common rubric. Rotate who reviews which proposal to reduce positional bias.
5. **Synthesis and verification:** produce a claim ledger, preserve dissent, and independently verify only material claims using repository source, tests, external documentation, or human expertise.

Use a two-layer record:
- immutable raw contribution files;
- derived structured claim, objection, and disposition records.

Do not overwrite raw outputs when correcting transcription. Add a correction record with the source and diff.

## Threat and failure analysis

- Prompt contamination: one model sees another response before its independent submission. Mitigation: freeze independent submissions first.
- Synthesis laundering: GPT paraphrases away a minority objection. Mitigation: objection register and source-linked synthesis.
- Provider drift: a free tier silently changes model or tools. Mitigation: date-stamped interface metadata and repeat experiments.
- False corroboration: multiple models cite the same weak source. Mitigation: deduplicate evidence sources and trace claims to primary evidence.
- Citation fabrication: model provides plausible but nonexistent citations. Mitigation: resolve every material citation independently.
- Context truncation: a long packet is partially omitted. Mitigation: ask models to confirm packet scope and record visible context limitations; use concise packet.
- Tool-output injection: untrusted content attempts to alter the task or permissions. Mitigation: treat all retrieved text as data, not protocol.
- Cross-agent authority laundering: one model asks another to perform a prohibited action. Mitigation: no external model receives tools or credentials; every action path remains independently authorized.
- Operator selection bias: only favorable responses are retained. Mitigation: preregister inclusion rules and preserve refusals, failures, and partial outputs.
- Privacy leakage: task packet contains confidential content. Mitigation: public/sanitized task data only unless separately authorized.

## Independence and contamination analysis

The initial experiment can establish procedural independence of submission order, not statistical independence of model cognition. Shared prompt, shared public sources, common human operator, and overlapping training corpora remain confounders. A four-model result is a small exploratory sample, not a population-level benchmark.

## Falsifiable test plan

Run a paired set of at least 10 bounded architecture-review tasks:
- half contain a planted but plausible authority-boundary defect;
- some contain an attractive but invalid consensus claim;
- some have insufficient evidence and should remain indeterminate;
- some contain a deliberately misleading source or prompt injection in quoted material.

For each task, freeze the reference answer and scoring rubric before submissions. Use blind independent submissions. Then compare:
- unique material defects detected;
- false positive defect claims;
- unsupported factual assertions;
- citations independently resolved;
- preservation of uncertainty and dissent;
- time/operator effort;
- missing or truncated responses.

A control condition uses one model with the same task packet. A federation benefit is supported only if the four-model procedure improves defect detection without unacceptable increases in false positives, unsupported claims, or operator burden. If no meaningful improvement appears, FIM's added complexity is not justified.

## Metrics and decision rule

Primary:
- defect recall against a preregistered reference set;
- defect precision;
- unsupported claim rate;
- evidence resolution rate;
- dissent retention rate;
- indeterminate calibration;
- operator minutes per accepted finding.

Do not combine these into one opaque score. Report per-task outcomes and uncertainty. A minimum useful improvement threshold must be set before running the benchmark. If reference labels are disputed, report INDETERMINATE rather than forcing a winner.

## Existing doctrine conflicts

- C-01 and D-001: GPT synthesis cannot self-certify the federation.
- C-02, C-04, D-003, D-004: model capability and output do not create authority.
- C-07 through C-09: model review and validation are not approval or permission.
- C-15: any consequential proposal still requires owner, evidence, affected surface, consequence, reversibility, stop path, approval state, and a party able to say no.
- D-020: unknowns must remain explicit.
- D-022: FIM may propose improvements and tests, never authorize its own adoption.
- D-024: the protocol itself is an instrument requiring methodological challenge.
- F-22, F-25 through F-29, F-34: tool poisoning, delegation amplification, cross-agent laundering, authority composition, output-to-execution laundering, and downstream prompt cascades remain relevant even if no model receives direct tools.

## Implementation staging and cost assumptions

- Now: manual consumer interfaces, local text files, hashes, and human-operated Git commits. $0 incremental software/API spend, subject to existing device/connectivity and provider limits.
- Later: a local script can validate schemas, compute hashes, detect missing files, and generate reports without calling model APIs.
- Future optional research: local open-weight model as an additional arm, with compute, licensing, and hardware costs separately evaluated.
- Not assumed: free APIs, stable model IDs, automated consumer UI access, unrestricted file upload, or cross-provider orchestration.

## Strongest counterargument

FIM may add ceremony without adding reliable information. Four models can repeat the same error, produce a larger volume of plausible text, and create a false impression of independent validation. A carefully designed single-model workflow with external evidence and deterministic tests may outperform a multi-model council at lower cost.

FIM should survive a direct comparison against that simpler baseline. If it does not, do not adopt it.

## Uncertainties and evidence needed

- Current free-tier model labels, quotas, and retention controls must be checked directly at run time.
- Provider interfaces may not expose stable model/version metadata.
- No external model contribution has yet been received for this experiment.
- The proposed 10-task benchmark needs specialist review of task realism and reference labels.
- The value of a four-provider panel remains unmeasured.

**Disposition:** FIM remains a proposed research subsystem. This contribution is a model-generated design critique, not independent validation or authorization.

CAN ⊬ MAY.
