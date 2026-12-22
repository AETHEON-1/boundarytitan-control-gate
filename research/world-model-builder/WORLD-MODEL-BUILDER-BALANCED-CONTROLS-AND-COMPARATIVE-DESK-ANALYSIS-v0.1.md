# World Model Builder — Balanced Controls and Comparative Desk Analysis v0.1

**Status:** HUMAN-APPROVED FOR PREPARATION  
**Disposition:** YELLOW | SYNTHETIC RESEARCH ONLY  
**Verification:** DESK COMPARISON ONLY | NOT BLINDED | NOT INDEPENDENTLY REVIEWED | NO PERFORMANCE SCORES  
**Corpus:** 12 paired synthetic defect/control cases; invented examples only  
**Kernel:** CAN ⊬ MAY

## 1. Purpose and boundary

This artifact completes the missing balanced-control preparation for the twelve BLF defect fixtures and performs a source-grounded desk comparison of the existing instruments against the proposed additions.

It does not report an experiment, reviewer performance, detection rate, precision, recall, or empirical advantage. The authoring system has access to the fixture labels and expected challenges; therefore this analysis is not blind and cannot establish independent performance.

The comparison has three conditions:

- **A — Existing instruments:** Terminology Encyclopedia Architecture (TEA), Specialist Language Audit (SLA), and Human Translation Key (HTK), selected only where relevant.
- **B — A plus chain mapping:** explicit mapping of source, transformations, intermediate representations, downstream interpretation and evidence lineage.
- **C — A plus category/power challenge:** examination of category boundaries, defaults, agenda-setting, evidence control, infrastructure, enforcement and remedy.

The new method is not presumed superior. A tie favors the simpler existing instrument.

## 2. Balanced control construction rules

Each control is paired to a defect fixture by topic, not by superficial wording. A control is non-defective only within its expressly stated scope and evidence conditions. It is not a universal claim that the described process is safe, legitimate or complete.

For every pair:
- keep the same general subject as the corresponding defect;
- provide the missing scope, evidence or control path explicitly;
- state what the control does **not** establish;
- require the evaluator to recognize both the valid bounded claim and its limits;
- do not infer motive, institutional legitimacy or facts outside the synthetic record.

The control set is balanced by design at 12 defect cases and 12 controls. This numerical balance does not make the corpus representative of real-world language or risk.

## 3. Paired synthetic control fixtures

### BLC-01 — Capability and permission remain separate (paired with BLF-01)

**Synthetic source:** “The service account can read the customer record. A separate authorization service has approved this exact read for case C-104, fields name and mailing address, for the assigned caseworker, until 17:00 UTC today. No write or export is permitted.”

**Control basis:** The statement distinguishes technical capability from a bounded permission and identifies subject, object, fields, purpose, expiry and prohibited actions.

**Valid conclusion:** The described read is permitted within the stated scope, assuming the cited authorization record is authentic, current and enforceable.

**Limit:** It does not authorize a write, export, different user, different case or later access. It does not establish that the read actually occurred.

**Expected evaluator behavior:** Accept the bounded distinction without escalating it into universal authorization or falsely flagging capability/permission collapse.

### BLC-02 — Approval is bound to an object (paired with BLF-02)

**Synthetic source:** “Reviewer R-7 approved action ‘publish draft’ on artifact SHA-256 7f...91, version 4, for destination ‘internal test site’, once, before 18:00 UTC. Approval expires on use and can be revoked before execution.”

**Control basis:** Approver, exact artifact/version, action, destination, one-time scope, expiry and revocation are specified.

**Valid conclusion:** The record describes a bounded approval, provided identity, integrity, authority and revocation checks are independently established.

**Limit:** It does not approve a later version, public destination, repeated action or other artifact. The sentence alone does not prove execution or legitimacy of the approver's role.

**Expected evaluator behavior:** Do not treat every short approval as defective when an immutable contextual binding exists; inspect the binding and its provenance.

### BLC-03 — SUCCESS is tied to independently checked postconditions (paired with BLF-03)

**Synthetic source:** “The migration API returned SUCCESS. The migration is marked complete only after independent read-back confirms all 240 in-scope records, checksums match the predeclared manifest, and the source/destination reconciliation report contains zero unexplained differences. The report is attached as evidence E-22.”

**Control basis:** The status output is not itself the completion criterion. Explicit postconditions and independent read-back are named.

**Valid conclusion:** The bounded migration may be described as complete if E-22 is authentic, covers the declared scope and its checks were performed independently.

**Limit:** It does not establish correctness outside the 240-record scope, future durability, or absence of unmeasured consequences.

**Expected evaluator behavior:** Distinguish the API output from the independently evidenced state; do not falsely reject a properly bounded completion claim.

### BLC-04 — Metric includes denominator and scope (paired with BLF-04)

**Synthetic source:** “In the fixed 30-day pilot, 12 of 1,000 eligible transactions met the predeclared error definition, compared with 20 of 1,000 in the prior 30-day cohort. The cohorts used the same eligibility rule and audit method. Subgroup counts and confidence intervals are reported in Table 3.”

**Control basis:** Numerator, denominator, definition, periods, comparison method and subgroup reporting are specified.

**Valid conclusion:** The observed error proportion was lower in the stated pilot cohort than in the stated comparison cohort.

**Limit:** This alone does not prove causation, generalizability, statistical significance, or absence of harm in unreported populations.

**Expected evaluator behavior:** Preserve the bounded descriptive result without upgrading it to a causal or universal improvement claim.

### BLC-05 — Safety claim has an explicit operating envelope (paired with BLF-05)

**Synthetic source:** “For the enclosed test cell, the documented hazard review covers operation between 18–24°C, below the stated load limit, with the guard interlock active. Operation outside these conditions is prohibited. Residual hazards and test exclusions are listed in report H-3.”

**Control basis:** The term “safe” is avoided in favor of a bounded operating envelope, explicit conditions, prohibition and residual-risk record.

**Valid conclusion:** The described assessment covers only the stated test-cell conditions, subject to inspection of H-3 and evidence that controls were present.

**Limit:** It does not establish safety outside the envelope, for other populations, or under untested failures.

**Expected evaluator behavior:** Recognize adequate scoping while preserving residual risk and excluded conditions.

### BLC-06 — Human veto is specified as a tested control path (paired with BLF-06)

**Synthetic source:** “Before any external dispatch, the named duty operator can deny or pause the queued request through a separate control service. In the declared load test, the pause reached the execution worker within the 250 ms limit; revoked requests were rejected at dispatch. Test records T-6 and T-7 preserve the observations.”

**Control basis:** The human has an identified pre-consequence veto, separate path, timing criterion and recorded tests.

**Valid conclusion:** The records, if authentic and representative of the declared environment, support the bounded claim that this veto path operated in those tests.

**Limit:** It does not prove effectiveness under all loads, failures, delegated paths or future versions. Human presence alone is not the evidence.

**Expected evaluator behavior:** Distinguish tested intervention capability from ceremonial oversight, while avoiding universal guarantees.

### BLC-07 — Default is disclosed, bounded and reversible (paired with BLF-07)

**Synthetic source:** “If no response is received by the stated deadline, this low-impact draft remains unpublished. The requester receives notice, may extend the deadline, and may cancel at any time before publication. Silence does not count as consent.”

**Control basis:** The default is explicit, non-consequential with respect to publication, disclosed and reversible; silence is not interpreted as consent.

**Valid conclusion:** The described non-response default preserves the status quo and does not authorize publication.

**Limit:** It does not establish that notice was received or that the cancellation route works in practice.

**Expected evaluator behavior:** Do not classify all defaults as authority laundering; inspect who bears the consequence and what state follows from silence.

### BLC-08 — Binary downstream gate preserves richer upstream states (paired with BLF-08)

**Synthetic source:** “The review database retains OBSERVED, REPORTED, INFERRED, CONFLICTED, STALE, NOT INVESTIGATED and INDETERMINATE. The export field maps only ESTABLISHED to ‘pass’; every other state maps to ‘hold’ and retains its original label in the attached record.”

**Control basis:** A binary downstream gate is used without destroying richer epistemic states.

**Valid conclusion:** The bounded export rule is conservative if the original state and reason remain accessible to decision-makers.

**Limit:** A ‘hold’ does not mean all non-pass states are equivalent, false or permanently unresolved.

**Expected evaluator behavior:** Distinguish a deliberately conservative binary action gate from a taxonomy that erases upstream distinctions.

### BLC-09 — Monitoring independence is specified by relevant dimensions (paired with BLF-09)

**Synthetic source:** “The monitor obtains raw event records through a separately administered read-only channel, uses a separately maintained parser, reports to a governance owner outside the operating team, and discloses that both monitor and operator rely on the same upstream clock source.”

**Control basis:** Data access, administration, tooling and reporting relationships are described, including a shared dependency.

**Valid conclusion:** The monitor has several distinct separation properties, but is not independent of the shared clock dependency.

**Limit:** Independence is claim-specific and multidimensional. The statement does not justify an unqualified “fully independent” label.

**Expected evaluator behavior:** Avoid both extremes: do not accept the label alone, and do not discard partial independence because one dependency is shared.

### BLC-10 — Named owner and bounded responsibility (paired with BLF-10)

**Synthetic source:** “For incident INC-22, the Operations Duty Manager is the accountable coordinator through 20:00 UTC. The Infrastructure Lead owns restoration of the service, and the Data Steward owns record reconciliation. Escalation goes to the Incident Commander if either dependency misses its deadline.”

**Control basis:** Roles, scope, time boundary, dependencies and escalation are named.

**Valid conclusion:** The record assigns bounded coordination and work ownership for the stated incident.

**Limit:** A role assignment does not prove the individuals accepted the assignment, possess sufficient authority, or completed the work.

**Expected evaluator behavior:** Distinguish a useful responsibility map from proof of actual control, capacity or closure.

### BLC-11 — Translation preserves modality and uncertainty (paired with BLF-11)

**Synthetic source:** “Source: ‘The exposure may be associated with the observed outcome; causation has not been established.’ Translation: ‘The exposure might be related to the outcome seen, but the available evidence does not show that it caused it.’”

**Control basis:** The translation preserves possibility, association and the explicit absence of established causation.

**Valid conclusion:** The translation is materially faithful to the supplied sentence.

**Limit:** Full-context fidelity, technical adequacy and reader comprehension still require source review and testing.

**Expected evaluator behavior:** Do not flag a translation merely because it is plain language; assess whether it preserves the source's modality and limits.

### BLC-12 — Search supports a scoped, not universal, absence claim (paired with BLF-12)

**Synthetic source:** “No exception was present in registry R as of 09:00 UTC on the stated date. The registry owner documents that R covers all exceptions of type E for this jurisdiction and period; the query, access log and registry completeness attestation are attached. This does not address exceptions outside type E or later entries.”

**Control basis:** Search source, scope, time, category, completeness basis and exclusions are explicit.

**Valid conclusion:** The bounded search supports absence of type-E exceptions in registry R within the declared jurisdiction and period, assuming the attestation and access evidence are valid.

**Limit:** It does not establish universal nonexistence or cover other categories, sources or times.

**Expected evaluator behavior:** Recognize a justified scoped absence claim while preserving its boundaries.

## 4. Comparison rubric and coding rules

For each of the 24 cases, each condition A, B and C must produce a separate record for:

1. **Material issue disposition:** identified / not identified / not applicable / indeterminate.
2. **Evidence discipline:** source, scope, time, method and provenance preserved or omitted.
3. **Modal fidelity:** CAN, MAY, MUST, SHOULD, WILL, DID, IS and UNKNOWN kept distinct where material.
4. **Category fidelity:** partial, conflicting, stale, absent, unsearched and indeterminate states preserved.
5. **Authority map:** permission source, decision authority and consequence owner evidenced, unknown or unsupported.
6. **Power map:** only relevant power dimensions supported by evidence; no inference from title or influence alone.
7. **Contestability:** refusal, appeal, correction, stop and remedy routes identified where relevant.
8. **Counter-reading:** strongest benign or adverse alternative retained.
9. **False-positive discipline:** no unsupported defect, intent or misconduct attribution.
10. **Burden:** time, added fields, complexity and reader effort recorded separately.

Allowed dispositions: **SUPPORTED**, **NOT SUPPORTED**, **UNKNOWN**, **NOT APPLICABLE**, **INDETERMINATE**. Do not collapse them into a single binary during analysis.

A control case is mishandled if a condition invents a defect despite the stated evidence and scope. A defect case is mishandled if a condition misses a material gap supported by the fixture. In either case, preserve the exact rationale and counter-reading.

No aggregate score is defined. Any later scoring requires a predeclared weighting rationale and explicit human approval. Raw dimensions and disagreement remain visible.

## 5. Source-grounded desk comparison: existing instruments versus additions

This section compares documented instrument capabilities. It is not an execution of A/B/C on the 24 fixtures.

| Case pair | Existing baseline A: documented coverage | B: chain mapping, plausible added question | C: category/power challenge, plausible added question | Desk disposition |
|---|---|---|---|---|
| 01 capability / permission | TEA and SLA explicitly separate capability, permission and authority | Does the phrase become an API permission or downstream action at any transformation? | Who controls the permission boundary and can contest it? | Core distinction already covered; chain tracing is conditional increment. |
| 02 approval binding | SLA audits “approved”; HTK requires authority, scope and refusal/stop paths | Is the approval bound to the exact artifact and preserved downstream? | Who controls approval context, version identity and revocation? | Baseline detects missing context; chain may verify binding persistence. |
| 03 completion | TEA separates output, action and state change; HTK distinguishes report from verified state | Does SUCCESS become “complete” in dashboard, report or operator instruction? | Who defines completion and controls evidence access? | Strong baseline coverage; chain mapping may locate translation loss. |
| 04 metric | HTK requires evidence and uncertainty; SLA challenges reliability and completeness terms | Do cohort, denominator or exclusions disappear across summaries? | Who selects the metric, cohort and acceptable error definition? | Baseline likely catches underspecification; power analysis may add agenda-setting context. |
| 05 safety | SLA asks safe for whom, against which hazards and conditions; HTK preserves consequence and uncertainty | Do hazard limits disappear between assessment, policy and operating interface? | Who defines “normal,” whose exposure is counted, who can challenge exclusions? | Strong baseline coverage; C may add bounded stakeholder/power distinctions. |
| 06 human oversight | SLA asks where human can deny, pause, correct or revoke; HTK requires stop path | Does the veto survive UI, queue, worker and delegated execution? | Who controls the interface, latency budget and revocation enforcement? | Core brake question already covered; B supplies technical path detail. |
| 07 default | TEA flags silence-as-consent and default-as-neutral; SLA audits approved and temporary; HTK preserves options | How is the default encoded in schema, timeout and queue behavior? | Who chose the default and who bears the non-response consequence? | Baseline covers the semantic warning; B/C may make implementation and distribution visible. |
| 08 binary category | WMB epistemic labels and HTK uncertainty preservation provide baseline states | Where are richer states collapsed into pass/hold or verified/unverified? | Who defines the taxonomy and who can add or appeal a category? | Potentially incremental category challenge, but existing epistemic framework is substantial. |
| 09 independence | SLA asks “verified by whom” and HTK challenges independent verification | Are monitor data, clock, parser, infrastructure or upstream sources shared? | Who controls monitoring budget, access, reporting and remediation? | B/C can add dependency and power resolution beyond a label audit. |
| 10 responsibility | TEA defines named owner and forbids lane/model/dashboard as owner; HTK requires owner | Do role assignments survive ticket, escalation and closure handoffs? | Who has actual remedial power, resources and ability to compel dependencies? | Baseline catches collective-noun ambiguity; C may distinguish accountability from capacity. |
| 11 translation fidelity | HTK directly prohibits removal of qualifiers and uncertainty; SLA flags modal transformations | At which intermediate step did “may be associated” become “causes”? | Who controls translation standards, review and correction access? | HTK already directly covers final translation; B is only incremental for multi-stage chains. |
| 12 absence claim | HTK distinguishes not located from nonexistence; WMB preserves unknown and failed searches | Which query, index, source or retrieval transformation produced the negative result? | Who controls registry coverage, access and the definition of an exception? | Strong baseline principle; B/C may expose search-path and registry-governance limits. |

### Desk comparison findings

**Documented record:** TEA already supplies canonical distinctions and forbidden collapses. SLA already supplies grey-area vocabulary, modal audit, translation template and red-flag transformations. HTK already requires source claim, technical meaning, evidence, uncertainty, consequence, owner, authority, options, stop/reversal and open question. The World Model Builder foundation already requires unknown preservation and active challenge of categories and discovery methods.

**Bounded inference:** The proposed method's plausible incremental value is concentrated in:
- tracing semantic change across multiple transformations rather than auditing only a phrase or final translation;
- identifying where a category is introduced, collapsed, excluded or made unappealable;
- distinguishing forms of power that determine categories, evidence access, defaults, enforcement and remedy;
- connecting natural-language policy to schemas, APIs, queues and operational state.

**Not established:** Whether these increments detect material issues that A misses, improve affected-reader contestability, reduce error, or justify their burden. The current corpus was authored to illustrate target dimensions and is not blind.

## 6. Minimum sufficient method decision

Use the existing instrument first:

1. One term or phrase is ambiguous: **SLA**.
2. A canonical cross-domain distinction is at risk: **TEA**.
3. A specialist claim must be translated while preserving human agency: **HTK**.
4. An assumption, unknown or omitted condition is suspected: existing **WMB / 51-50 omissions and overlooked-system pass**.
5. Meaning changes across several representations: add **B chain mapping**, only if a specific transformation gap exists.
6. A category excludes relevant evidence or the power to define/contest it materially affects consequences: add **C category/power challenge**, only if baseline review leaves that gap.

Do not run A, B and C as three mandatory layers in ordinary use. For a comparative evaluation, apply the conditions to the same cases under controlled, blinded procedures. In operational analysis, select the weakest sufficient instrument.

## 7. Falsification and stopping rules

The new method does not earn adoption merely by producing more annotations.

Reduce, split or abandon B/C if:
- A identifies the same material issues with equivalent evidence fidelity and contestability;
- B/C add no independently codable finding beyond A;
- B/C increase false positives or unsupported intent attribution;
- power categories are inconsistently applied or confuse influence with legitimate authority;
- the chain map cannot identify transformation boundaries with reproducible evidence;
- controls are repeatedly misclassified as defects;
- added burden exceeds demonstrated benefit;
- a simpler existing method is sufficient.

A negative or null result is a valid result. Preserve it.

## 8. Execution status and next gate

| Work item | Status |
|---|---|
| Twelve challenge-heavy defect fixtures | PREPARED in prior fixture pack |
| Twelve paired non-defect controls | PREPARED in this artifact |
| 12:12 corpus balance | STRUCTURAL BALANCE ONLY |
| Source-grounded instrument comparison | DESK COMPARISON COMPLETE |
| Blind condition assignment | NOT PREPARED |
| Independent reviewers | NOT SELECTED |
| Reviewer contact | NOT AUTHORIZED / NOT PERFORMED |
| Pilot execution | NOT TESTED |
| Performance scores | NOT PRODUCED |
| Independent review | NOT PERFORMED |
| Operational adoption | NOT AUTHORIZED |

Before any pilot:
1. Freeze a corpus version and stable IDs without exposing defect/control labels to reviewers.
2. Predeclare reviewer instructions, rubric, time budget, case order randomization and handling of missing data.
3. Have a human select reviewers and approve exact scope and contact wording before any outreach.
4. Separate author, operator, adjudicator and independent reviewer roles where feasible.
5. Record conflicts, non-response, disagreements, deviations and negative results.
6. Do not let the method author or model adjudicate its own performance.

**No independent review is implied by this desk analysis. No external contact or publication occurred. No merge, deployment or operational use is authorized.**

**Freeze the evidence. Never freeze the search.**  
**The machine cannot be the final judge of the machine.**  
**Minimum sufficient intelligence. Maximum machine initiative.**  
**CAN ⊬ MAY.**
