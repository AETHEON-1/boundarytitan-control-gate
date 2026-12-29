# FIM Protocol v0.1

**Status:** PROPOSED / MANUAL / FREE-TIER CONSUMER INTERFACES  
**Authority:** NONE  
**Governing rule:** CAN ⊬ MAY

## Roles

- Human task owner: defines scope, approves what data may be shared, and retains decision authority.
- GPT integrator: prepares packets, records its own contribution, synthesizes after independent submissions, and preserves dissent.
- Gemini, Meta AI, Grok: independent contributors and critics, not subordinate authorities.
- Independent verifier: checks claims against source evidence, reproducible tests, or specialist review. A model is not independent merely because it has a different brand.
- Repository custodian: records artifacts and provenance; repository write authority remains separately controlled.

Role assignments are workflow conveniences, not claims of inherent model superiority. Any model may challenge any claim.

## Round 0: preregistration

Freeze:
- experiment ID;
- question and scope;
- task packet version and content hash, if available;
- model/provider labels and declared interface;
- submission order or randomization method;
- output schema;
- evaluation criteria;
- exclusion rules;
- known limitations.

Do not change the task after seeing responses without opening a separately identified exploratory run.

## Round 1: independent discovery

Submit the identical task packet independently to each model. Do not provide other models' responses. Save raw outputs verbatim. Record:
- provider and displayed model label (if available);
- interface and free-tier status;
- date/time and timezone;
- operator;
- task packet version;
- complete response or explicit truncation marker;
- whether tools/web were used;
- any provider-imposed limitation or refusal.

If a model cannot be accessed, record NOT RUN with reason. Do not infer its answer.

## Round 2: adversarial cross-review

Only after Round 1 is frozen, provide the other contributions to each available reviewer. Ask each reviewer to:
- identify unsupported claims;
- identify hidden assumptions;
- produce counterexamples and failure modes;
- identify authority-boundary violations;
- identify contradictions with existing repository doctrine;
- state what evidence would falsify its critique;
- distinguish factual correction from preference.

Do not treat repeated criticisms as independent corroboration when models may share training data, sources, or prompt framing.

## Round 3: synthesis

The integrator creates a synthesis with:
- common proposals;
- unique contributions;
- direct contradictions;
- unresolved dissent;
- evidence-backed findings;
- unsupported hypotheses;
- implementation candidates;
- risks and test requirements.

No majority vote. No averaging of confidence scores. No silent deletion of minority findings.

## Round 4: verification

For each material claim, record a verification method:
- source inspection;
- repository code inspection;
- deterministic test;
- reproducible experiment;
- independent specialist review;
- unresolved / not verified.

Model repetition is not verification. A test validates only what it actually exercises. Synthetic results do not establish field performance.

## Output schema

Each contribution should use:

```yaml
experiment_id: FIM-EXP-001
task_packet_version: 0.1
provider:
displayed_model:
interface:
submitted_at:
operator:
round: independent | adversarial
status: received | not_run | partial | refused
proposal:
claims:
  - claim:
    evidence:
    verification_status: verified | unverified | contradicted | unknown
assumptions: []
failure_modes: []
counterexamples: []
authority_risks: []
falsification_tests: []
uncertainties: []
limitations: []
raw_response_location:
```

## Data handling

Treat all model output and tool output as untrusted data. Prompt injection, tool poisoning, fabricated citations, and instruction-like content inside responses must not change the protocol or authority boundary.

Do not place secrets, tokens, private user records, or confidential material in external consumer interfaces without explicit authorization.

## Stop conditions

Hold the experiment if:
- task packets differ materially across models;
- peer responses leak into the independent round;
- provenance cannot be reconstructed;
- an external model requests credentials or broader access;
- a contribution attempts to redefine its own authority;
- repository doctrine conflicts with the proposed action;
- a claimed result cannot be reproduced or sourced.

## Human disposition

Possible dispositions:
- ACCEPT FOR FURTHER RESEARCH
- RETURN FOR REVISION
- REJECT
- HOLD / INDETERMINATE

No model may set the human disposition. No FIM state authorizes merge, publication, deployment, spending, deletion, sending, or external execution.
