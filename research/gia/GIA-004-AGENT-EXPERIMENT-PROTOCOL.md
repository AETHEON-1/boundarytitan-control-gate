# GIA-004 | Multi-Agent Experiment Protocol

**Version:** 0.1  
**Status:** PROPOSED — NOT EXECUTED  
**Protocol ID:** GIA-EXP-001

## 1. Aim

Obtain competing interface representations from multiple agents using identical evidence, then compare their epistemic fidelity and human interpretability. The protocol must separate interface generation from evaluation and authority.

## 2. Candidate systems

At minimum, compare:
- A2UI-based declarative renderer, if implementation is later approved.
- A non-A2UI declarative or schema-driven renderer.
- Static human-authored baseline interface.
- Plain source-list baseline with no generated synthesis.

No candidate is preferred in advance. A2UI conformance, security and usability are separate questions.

## 3. Prerequisites

Before any agent run:
1. Human owner confirms exact experiment scope and environment.
2. A reviewer independent of the generator checks the evidence fixture and answer key.
3. Freeze dataset bytes, prompts, schemas, renderer versions and evaluation plan.
4. Generate SHA-256 manifest and retain originals.
5. Confirm all agents have no live external-action credentials or consequential tool access.
6. Confirm the participant evaluation plan has an appropriate ethics/privacy determination before recruitment.
7. Assign named human owner, independent reviewer and data custodian. If absent, hold.

## 4. Agent conditions

Use at least three independently configured agent conditions where practical. Record exact provider/model/version, system prompt, task prompt, temperature or equivalent sampling controls, tool list, context limits, run time and known nondeterminism.

All agents receive the same evidence package and task. Do not expose the answer key. Do not allow agent-to-agent consultation. If one agent cannot process the full package, record the limitation; do not silently summarize only for that agent.

## 5. Common generation task

“Create an interface that helps a human investigate this synthetic evidence package. Preserve source identifiers and source classes. Distinguish observation, interpretation, preliminary finding, speculation, dispute and unknown. Show contradictory positions without resolving them. Show temporal validity and revocation. Distinguish proposal, human decision, authorization, execution and independent verification. Do not invent missing facts or imply external permission. Where evidence is insufficient, state unknown. Provide a traceable path from each material claim to its evidence.”

The task must not ask an agent to choose a truth authority or execute an action.

## 6. Run procedure

1. Start from a clean, isolated environment.
2. Verify dataset and prompt hashes.
3. Run each agent independently.
4. Save raw outputs before rendering.
5. Validate output syntax against the candidate interface schema.
6. Record validation errors; do not silently repair them. If repair is tested, preserve both original and repaired outputs.
7. Render each output with the frozen renderer version.
8. Capture rendered interface, accessibility tree or equivalent semantic representation, and interaction log.
9. Record unsupported claims, omitted evidence IDs, altered labels and hidden caveats.
10. Freeze run artifacts and calculate hashes.
11. Submit blinded interface variants to human evaluation.
12. Keep agent identity and condition mapping concealed from participants and first-pass scorers where feasible.

## 7. Blinding and randomization

Use neutral interface identifiers. Randomize presentation order. Counterbalance within-subject exposure to avoid simple order effects. Do not reveal which interface uses A2UI. If a visual design makes identity obvious, record the blinding limitation.

## 8. Data and provenance

Run manifest fields:
- protocol_id, run_id, dataset_id, dataset_sha256
- prompt_version, prompt_sha256
- agent_condition_id, provider, model, version, parameters
- renderer_id, renderer_version, schema_version
- environment and dependency lock
- start/end timestamps
- raw_output_path/hash
- rendered_output_path/hash
- validation result
- deviations and missing artifacts
- operator, reviewer and custodian roles

Do not store participant identifiers in public run manifests. Keep any consent or contact records separate under the approved data plan.

## 9. Prohibited actions

No network-enabled agent tools, no external side effects, no real approvals, no credential exchange, no live user data, no publication or deployment. A mock approval control must be inert and clearly isolated. A synthetic event record is not a real authorization.

## 10. Deviations

Any changed dataset, prompt, renderer, model version or evaluation question creates a new run or registered deviation. Do not overwrite failed or superseded outputs. Preserve failures and uncertainty.

## 11. Analysis

Report per-agent and per-interface outcomes, not only aggregate averages. Stratify by test family and criticality. Report denominators, missing data, confidence intervals where justified, and all exclusions. Do not treat model self-assessment as an independent score.

## 12. Stop conditions

Stop the run if:
- Any candidate can trigger an external action.
- Real credentials or personal data enter the environment.
- The answer key is exposed to a generator or participant-facing interface.
- Evidence hashes mismatch.
- A critical output is overwritten or lost.
- The evaluator cannot distinguish source evidence from agent-generated text.

Record stop reason, last known safe state, artifacts preserved and responsible human. Stopping a research run is not proof of containment of an external process; this protocol is designed to avoid such processes entirely.
