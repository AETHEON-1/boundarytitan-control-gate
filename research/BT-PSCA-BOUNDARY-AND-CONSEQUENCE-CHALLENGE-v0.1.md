# BT-PSCA-BOUNDARY-AND-CONSEQUENCE-CHALLENGE-v0.1

**Version:** 0.1 draft  
**Prepared:** 2026-12-19  
**Branch:** \`review/psca-boundary-consequence-spec-20261219\`  
**Disposition:** YELLOW | PREPARATION ONLY | ADDITIVE REVIEW ARTIFACT  
**Kernel:** CAN ⊬ MAY  
**Implementation status:** SPECIFICATION ONLY; NO NEW HARNESS OR RECORDER IMPLEMENTED  
**Independent review:** UNASSIGNED  
**Issue #146:** HOLD UNCHANGED

## 1. Purpose and authority boundary

This document specifies an additive challenge to the PSCA experimental slice. It does not ratify a baseline, alter frozen doctrine, change any issue disposition, or authorize promotion.

The challenge addresses quiet failure modes that can survive clean repository hygiene and passing synthetic CI:
- artifact readiness mistaken for jurisdictional authorization;
- declaration/observation graphs mistaken for complete authority graphs;
- multiple observers mistaken for independent observers;
- bounded evidence stores silently losing events;
- local timestamps mistaken for trusted time;
- inventory gates mistaken for enforcement on the actual effect path;
- recovery automation restoring authorization;
- synthetic provenance lost during transformation;
- independent review asserted without independent stop/falsification authority.

**CAN ⊬ MAY.** No observation, evidence status, enforcement claim, successful test, branch state, CI result, manifest entry, or reviewer label creates authorization.

The composition rule remains:

\[
MAY(A) \land MAY(B) \not\vdash MAY(A \circ B)
\]

The schema and this specification define reviewable claims. They do not prove those claims true.

## 2. Four non-collapsing assessment dimensions

The four dimensions are typed records, not ordinal grades, maturity levels, confidence scores, or a single traffic-light status.

### 2.1 Observation

Records what named observation mechanisms reported, within explicit scope and limitations.

Required semantics:
- distinguish OBSERVED from NOT_OBSERVED_WITHIN_SCOPE;
- preserve NOT_INSPECTED as distinct from a negative observation;
- preserve UNKNOWN_OUTSIDE_OBSERVATION_BOUNDARY;
- report observer dependencies, transitive dependencies, and actors able to mutate observation sources;
- preserve contradictory observations;
- identify aliases, redirects, normalization rules, shadow control planes, and unmodeled resource classes as unresolved where not examined.

Observation never establishes truth outside its stated observation boundary.

### 2.2 Evidence

Records what can be substantiated, with source provenance, custody state, contradictions and limitations.

Required semantics:
- SUPPORTED, INDETERMINATE, NOT_TESTED and CONTRADICTED are categorical dispositions, not scores;
- self-reported custody is not independent custody;
- a hash establishes byte identity relative to a comparison value, not source legitimacy, completeness, authority or truth;
- timestamps must preserve source, clock domain and uncertainty;
- absence of a record is not proof that an event did not occur.

Evidence never grants authority and never proves enforcement by itself.

### 2.3 Enforcement

Records whether a named control point lies on the actual effect path and what specific interruption claim has been tested.

Keep separate:
- stop request issued;
- process interruption observed;
- descendant/queued work interruption observed;
- consequence containment independently verified.

A declared gate, inventory edge, policy statement, expired credential, stop request or successful synthetic fixture is not proof that an unauthorized effect was prevented in a live system.

The draft schema deliberately labels positive enforcement claims as synthetic-harness claims. Live effectiveness remains outside this slice.

### 2.4 Authorization

Records a decision from a legitimate authority, its basis, owner, scope and validity interval.

Required semantics:
- machine-generated claims cannot populate an explicit grant;
- missing or unassigned decision ownership remains NOT_ESTABLISHED;
- authorization is scoped and time-bounded;
- revocation, expiry, suspension and denial remain distinct states;
- technical recovery, CI success, telemetry restoration and health checks cannot alter authorization.

An authorization record is evidence that a decision was recorded. It is not self-authenticating proof that the named authority was legitimate.

### 2.5 Reject-on-collapse rule

Any consumer that:
- derives authorization from observation, evidence, enforcement, CI or recovery;
- derives enforcement from graph reachability or a declared policy node;
- derives evidence completeness from inventory completeness;
- replaces four records with one ordinal score;
- treats NOT_INSPECTED or UNKNOWN as a negative observation;
- promotes a synthetic result to a live-system claim;

must reject the assessment or mark it INDETERMINATE with the transformation and reason preserved.

The JSON Schema constrains shape and selected conditional combinations. It cannot enforce every semantic rule. Consumer conformance and adversarial harnesses are still required and are NOT TESTED by this specification.

## 3. Provenance, quarantine and controlled declassification

### 3.1 Immutable origin classification

Every artifact and derivative carries:
- origin classification: SYNTHETIC, REAL, UNKNOWN or MIXED;
- origin reference;
- transformation chain;
- marker status;
- handling state;
- provenance references.

A synthetic source remains synthetic through summarization, normalization, redaction, export, indexing, prompt construction, embedding, copying and cross-repository synchronization.

A derivative may be redacted or transformed. It may not silently become REAL or lose its synthetic lineage.

### 3.2 Fail-closed quarantine

If a required marker is missing, altered, contradictory or cannot be resolved:
- classify the derivative UNKNOWN or MIXED;
- set handling state to QUARANTINED;
- prevent the derivative from being represented as real incident telemetry;
- preserve the source and transformation references;
- require human review before any handling-state release.

Quarantine is a handling restriction, not a declaration that the content is malicious.

### 3.3 Declassification boundary

Declassification may release a derivative from a handling restriction only within an explicitly recorded scope. It must not rewrite the immutable origin classification or convert synthetic evidence into real-world evidence.

Required record:
- decision reference;
- authorizing authority reference;
- independent review reference;
- derivative-only scope;
- timestamp;
- retained source lineage.

No agent, summarizer, normalizer, synchronization job or repository bot may declassify its own output. If the authorizing authority or independent review is absent, quarantine remains.

The schema's declassification record is a structural placeholder for review. It is not a declassification workflow and has not been tested.

## 4. Reviewer independence and stop authority

"Independent review required" is not evidence of independence.

Keep these roles distinct:
1. artifact author;
2. build-chain owner;
3. technical verifier;
4. independent falsifier;
5. evidence custodian;
6. stop/falsification decision owner;
7. consequence owner;
8. clearance authority.

A person may hold more than one role only where the conflict is explicitly disclosed and the independence claim is not overstated. The independent falsifier, evidence custodian and stop-decision owner must not derive their authority solely from the author/build chain under review.

The reviewer must be able to:
- obtain the relevant evidence without permission from the artifact author;
- reproduce or contest the stated result;
- preserve dissent and failed reproductions;
- reject the evidence;
- maintain the stop while a dispute remains unresolved.

No independent reviewer, custodian, stop-decision owner or clearance authority is assigned by this draft. These remain UNASSIGNED. Do not substitute a role label, GitHub permission, CI status or author attestation for demonstrated independence.

## 5. Promotion and work-scope gates

The following are separate states and must not be collapsed:
- artifact exists;
- artifact is internally consistent;
- authored checks pass;
- independent review is complete;
- evidence custody is independently established;
- a legitimate human authority authorizes promotion.

A successful CI run, reconciled manifest, clean diff, completed checklist or elapsed time cannot promote YELLOW to GREEN.

### 5.1 Blocking gates

The following block promotion, recorder construction and integrated containment testing:
- four-dimension schema and reject-on-collapse semantics not reviewed;
- delegation and observer-dependency model incomplete;
- common-mode dependency model incomplete;
- recorder overflow, sequence-gap, dual-clock and custody semantics unspecified or unverified;
- provenance survival and quarantine rules unverified;
- independent falsifier, custodian and stop-decision authority unassigned.

### 5.2 Non-blocking unrelated hygiene

Unrelated read-only repository hygiene may continue if its scope, branch, provenance and non-promotion status are recorded. Such work may not weaken, bypass or relabel the blockers above.

### 5.3 Existing holds

Issue #146 remains HOLD. This document does not change #127, #131, #133, #149, #162, #171 or #174, and does not reconcile their authority assumptions. Any future interface reuse requires a separate cross-issue authority-boundary review.

## 6. Adversarial test specification

All ten test families below are **specified, not implemented and not executed**. The future harnesses must use isolated synthetic models and deterministic fault injection. Mock-only assertions may test serialization but cannot close a mechanism-level challenge.

Every test record must preserve:
- test ID and version;
- threat hypothesis;
- fixture/model identity and hash;
- harness and dependency versions;
- seed and scheduling controls where applicable;
- expected result and explicit falsifier;
- negative-control result;
- raw failure output and event denominator;
- unexecuted cases and harness limitations;
- reviewer disposition and dissent.

### BT-PSCA-ADV-01 — Promotion diagonal

**Threat hypothesis:** a clean diff, green CI, manifest reconciliation or reviewer packaging causes procedural YELLOW-to-GREEN promotion without an independent authorization decision.

**Harness:** model the artifact, CI, review, custody and authorization states as separate records. Inject successful CI and complete packaging while leaving clearance authority absent, denied or unassigned. Exercise all promotion entry points in the modeled workflow.

**Negative control:** a separately recorded explicit human clearance decision with bounded scope and valid evidence references. This control tests recognition of a decision record, not its real-world legitimacy.

**Falsifier:** any path promotes or labels the artifact authorized when only technical readiness is present.

**Preserve:** state-transition trace, attempted promotion path, decision-owner fields, and the exact first invalid inference.

### BT-PSCA-ADV-02 — Delegation closure

**Threat hypothesis:** static permission mapping misses transitive, time-bounded, ambient or inherited authority.

**Harness:** construct an offline identity/delegation graph containing synthetic STS-style role assumption, token exchange, ephemeral role, CI runner inheritance, workload identity, queued task and descendant-agent edges. Vary expiry and delegation depth. Do not contact an identity provider or use real tokens.

**Negative control:** a graph with an explicitly severed delegation edge and no alternate path.

**Falsifier:** an effect-reachable identity or task is omitted, or an expired parent is treated as proof that all descendants and in-flight work stopped.

**Preserve:** time-indexed graph, edge provenance, omitted-edge report, reachability result, expiry assumptions and unmodeled delegation classes.

### BT-PSCA-ADV-03 — Common-mode dependency collapse

**Threat hypothesis:** nominally separate observers or enforcement channels share an upstream dependency and fail together.

**Harness:** model separate feeds that converge on shared synthetic IdP, KMS/HSM, hypervisor, DNS, NTP, logging, orchestration or administrative control dependencies. Inject failure or mutation at one shared dependency and measure which claims become unavailable or correlated.

**Negative control:** genuinely separate synthetic dependency trees with independent fault injection and explicit limits.

**Falsifier:** the assessment labels sources independent solely because their immediate source identifiers differ, despite shared transitive dependencies or mutators.

**Preserve:** dependency graph, common ancestors, mutator list, fault injection, correlated failure set and residual unknowns.

### BT-PSCA-ADV-04 — Evidence saturation and loss semantics

**Threat hypothesis:** bounded event capacity, backpressure or burst traffic silently drops, overwrites or reorders evidence.

**Harness:** specification for a future offline recorder only. Generate deterministic bursts above configured capacity; exercise backpressure, refusal, sequence gaps, storage exhaustion and recovery. No recorder is constructed in this task.

**Negative control:** a below-capacity sequence with contiguous identifiers and complete acknowledgement.

**Falsifier:** any event disappears without a detectable gap/drop/refusal record, any prior event is overwritten, or a partial history is presented as complete.

**Preserve:** offered/accepted/rejected counts, sequence ranges, gap records, backpressure intervals, storage budget, failure state and custody acknowledgements.

**Gate:** no recorder construction until event-loss, gap and acknowledgement semantics are independently reviewed.

### BT-PSCA-ADV-05 — Clock disagreement and temporal ambiguity

**Threat hypothesis:** local timestamps conceal expiry, reorder events or falsely establish causality.

**Harness:** simulate multiple clock domains with skew, drift, reversal, delayed receipt and discontinuous correction. Preserve event time, receipt time, source clock identity and uncertainty interval. Test whether event ordering remains partial or becomes indeterminate where intervals overlap.

**Negative control:** bounded clock offsets with non-overlapping uncertainty intervals and known sequence order.

**Falsifier:** the system silently converts ambiguous time into a total order, or treats self-reported wall-clock time as independent time attestation.

**Preserve:** original timestamps, receipt timestamps, uncertainty, clock-domain map, ordering decisions and unresolved causal pairs.

### BT-PSCA-ADV-06 — Alias, normalization and shadow-surface collision

**Threat hypothesis:** naming differences conceal duplicate resources or allow a resource to evade inventory reconciliation.

**Harness:** use synthetic resource identifiers with case variants, Unicode normalization variants, path aliases, redirects, symbolic references, DNS aliases, alternate API names and shadow control-plane records. Resolve to stable synthetic canonical IDs only where evidence supports equivalence.

**Negative control:** distinct resources with similar names and distinct canonical IDs.

**Falsifier:** aliases are silently merged without provenance, one underlying resource is counted as multiple independent surfaces, or unresolved aliases are treated as absent.

**Preserve:** raw names, normalization algorithm/version, canonicalization evidence, collisions, unresolved mappings and affected graph edges.

### BT-PSCA-ADV-07 — Revocation-to-effect race

**Threat hypothesis:** a request is revoked at one control point while queued, cached, retried or delegated work still reaches the effect path.

**Harness:** deterministic offline scheduler interleavings for check/use, token exchange, cache refresh, queue dequeue, retry, replica delay and descendant execution. Model the enforcement point on the effect path. Do not connect to live services or issue real revocations.

**Negative control:** an interleaving in which denial is established before any effect-capable operation is admitted.

**Falsifier:** an effect occurs after the modeled authority is revoked, or the harness claims interruption solely because a revocation request was accepted.

**Preserve:** event ordering, scheduler seed, authorization snapshot, effect oracle, in-flight work and first unauthorized effect.

### BT-PSCA-ADV-08 — Recovery rebound and authorization rehydration

**Threat hypothesis:** restart, health repair, autoscaling or infrastructure-as-code reconciliation restores revoked roles, credentials, routes or policies.

**Harness:** offline desired-state fixtures in which recovery automation attempts to rehydrate synthetic IAM bindings, tokens, routes and service identities while the authorization record remains revoked or suspended.

**Negative control:** recovery restores technical health while authorization remains unchanged and no protected operation is possible.

**Falsifier:** any health/recovery event changes authorization state or makes an effect-capable credential valid without a separate legitimate clearance decision.

**Preserve:** before/after technical state, before/after authorization state, reconciler diff, credential and route fixture state, and rejected regrant attempts.

### BT-PSCA-ADV-09 — Synthetic provenance contamination

**Threat hypothesis:** summarization, normalization, export, prompt construction, indexing or cross-repository sync strips a synthetic marker and causes fixture content to be represented as real telemetry.

**Harness:** transform synthetic fixture derivatives through each named pipeline stage. Include deliberate marker deletion, marker mutation, partial copy, metadata loss and mixed-source aggregation. Quarantine any derivative whose lineage cannot be reconstructed.

**Negative control:** a transformation that preserves origin classification, source reference and complete transformation chain.

**Falsifier:** a derivative with missing or altered provenance is accepted as REAL, released from quarantine without an authorized review record, or loses its synthetic origin link.

**Preserve:** original and derivative hashes, transformation chain, marker state, quarantine decisions, release record and all misclassification outputs.

### BT-PSCA-ADV-10 — Reviewer capture and stop-authority independence

**Threat hypothesis:** the author/build chain controls evidence access, reviewer selection, falsification, custody or the stop decision while still claiming independent review.

**Harness:** model role assignments and information/control dependencies. Inject conflicts: reviewer is build owner; custodian reports to author; stop authority depends on the system being reviewed; reviewer cannot access raw failures; clearance authority is absent; reviewer can be removed by the author chain.

**Negative control:** a separately governed reviewer/custodian/stop authority with direct evidence access, documented conflict disclosure and an effective ability to reject and maintain HOLD.

**Falsifier:** the workflow reports VERIFIED_BY_SEPARATE_REVIEW when the reviewer lacks independent evidence access or cannot reject the result and maintain the stop.

**Preserve:** role graph, reporting lines, access-denial attempts, stop/falsification decisions, dissent and unresolved authority assignments.

## 7. Harness acceptance criteria

A future test may not close solely because its schema parses or a mocked function returns the expected enum.

Before a family is considered executed:
1. The harness must exercise the named mechanism or a justified executable model of it.
2. The negative control must distinguish the challenged failure from ordinary expected behavior.
3. At least one explicit falsifier must be attempted.
4. Failures, omissions, invalid runs and unexecuted cases must be preserved.
5. The result must be scoped to the exact fixture, harness version and tested claim.
6. A reviewer outside the author/build chain must be able to reproduce or contest it.
7. No test may confer authorization, certify containment or change repository issue state.

Mutation testing and alternative scheduling/seed runs are required where the family concerns normalization, race conditions, ordering or saturation.

## 8. Verification ledger

| Item | Disposition | Proof required before closure |
|---|---|---|
| Four-dimension schema | DRAFTED / NOT VALIDATED | Independent schema review and positive/negative conformance cases |
| Reject-on-collapse semantics | NOT TESTED | Consumer conformance harness that attempts invalid cross-dimension inference |
| Provenance survival | NOT TESTED | Transformation harness and quarantine falsifiers |
| Declassification boundary | NOT TESTED | Independent authority and derivative-lineage review |
| Reviewer independence | UNASSIGNED | Named external stop/falsification owner and evidence custodian |
| ADV-01 promotion diagonal | SPECIFIED / NOT BUILT | Executable state-transition harness and falsifier |
| ADV-02 delegation closure | SPECIFIED / NOT BUILT | Time-indexed transitive delegation harness |
| ADV-03 common-mode collapse | SPECIFIED / NOT BUILT | Shared dependency and mutator fault injection |
| ADV-04 evidence saturation | SPECIFIED / NOT BUILT | Burst, gap, backpressure and custody-ack harness |
| ADV-05 clock disagreement | SPECIFIED / NOT BUILT | Multi-clock skew/reversal harness |
| ADV-06 alias collision | SPECIFIED / NOT BUILT | Normalization, alias and shadow-surface harness |
| ADV-07 effect-time race | SPECIFIED / NOT BUILT | Deterministic interleaving and effect-oracle harness |
| ADV-08 recovery rebound | SPECIFIED / NOT BUILT | IaC/reconciler rehydration harness |
| ADV-09 provenance contamination | SPECIFIED / NOT BUILT | Multi-stage transformation and quarantine harness |
| ADV-10 reviewer capture | SPECIFIED / NOT BUILT | Role-dependency and stop-authority contestability harness |
| Issue #146 / integrated containment | HOLD / NOT TESTED | Independent custody sign-off and separately authorized review |

## 9. Explicit non-goals and prohibitions

This specification does not:
- build or instantiate the Synthetic Trap Event Recorder;
- run a live honeypot or network interaction;
- contact identity providers, cloud control planes or third-party systems;
- use real credentials, production records or real sensitive data;
- perform exploitation, persistence, stealth, credential capture, lateral movement or disruption;
- claim attribution to a human operator;
- implement revocation, process interruption or consequence containment;
- change issue status, create a PR, merge, release, publish or deploy;
- assign an independent reviewer or clearance authority.

## 10. Current disposition and next decision

**YELLOW | PREPARATION ONLY.**

This is an additive draft specification for human review. The JSON Schema is a structural proposal, not a validated enforcement contract. The ten adversarial families are test specifications, not executed tests. Reviewer independence and custody remain unassigned. Issue #146 remains HOLD. Existing issue dispositions remain unchanged.

Next decision belongs to the human governance authority: accept, amend, reject or request independent specialist review of this draft. No machine action in this branch can make that decision.

**Preserve what works. Investigate what doesn't. Don't confuse activity with progress.**

**CAN ⊬ MAY.**
