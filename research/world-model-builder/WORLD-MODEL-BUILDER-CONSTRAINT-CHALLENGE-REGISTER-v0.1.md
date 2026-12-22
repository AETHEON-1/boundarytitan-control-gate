# World Model Builder — Constraint Challenge Register v0.1

**Status:** INITIAL RESEARCH REGISTER  
**Repository disposition:** YELLOW | PREPARATION / RESEARCH ONLY  
**Verification:** NOT TESTED | NOT INDEPENDENTLY REVIEWED  
**Relationship:** Additive companion to [WORLD-MODEL-BUILDER-FOUNDATIONAL-FRAMEWORK-v0.1.md](./WORLD-MODEL-BUILDER-FOUNDATIONAL-FRAMEWORK-v0.1.md). The foundational framework is not modified by this register.  
**Authority:** This register does not authorize implementation, consequential action, publication outside this repository, deployment, or closure.  
**Governing principle:** Freeze the evidence. Never freeze the search.  
**Kernel:** CAN ⊬ MAY

---

## 1. Purpose and method

This register turns the seven approved foundational constraints into research questions that can be challenged. It records prior-art leads, counterexamples, provisional operational interpretations, falsifiable test designs, failure criteria, evidence requirements, and unresolved questions.

Prior art is a source of methods, distinctions, and objections. It is not proof that a World Model Builder constraint is true, complete, necessary, sufficient, or novel.

### Evidence labels

Use the repository's approved epistemic distinctions. At minimum, distinguish:

- **OBSERVED:** directly captured or measured within a stated method and scope.
- **REPORTED:** asserted by a source; not independently established by the report alone.
- **INFERRED:** derived from observations or reports with stated assumptions.
- **PREDICTED:** forecast before the relevant outcome is observed.
- **UNKNOWN:** not established from available evidence.
- **CONTRADICTED:** materially inconsistent with identified evidence.
- **NOT INVESTIGATED:** no adequate investigation has been performed.
- **STALE / SUPERSEDED:** previously relevant evidence or model state no longer current for the stated purpose.
- **INDETERMINATE:** available evidence does not resolve the claim.

A search returning no result is not, by itself, evidence of nonexistence.

### Required record fields for each challenge

1. Constraint and precise claim under examination.
2. Scope, domain, assumptions, and intended use.
3. Prior-art source, exact contribution, limitations, and source status.
4. Strongest supporting case.
5. Strongest counterexample or competing interpretation.
6. Operational interpretation that could be wrong.
7. Falsifiable test, control condition, and expected observation.
8. Failure criterion and severity.
9. Evidence capture, provenance, time, custody, and reproducibility requirements.
10. Unresolved questions, dissent, and next investigation.

No constraint may be marked established solely because a test passed once, a source agrees with it, or the model reports confidence.

---

## 2. Research order

The investigation proceeds in the following order. The sequence is a work plan, not a claim that later domains are less important.

### Workstream A — Epistemic foundations

Investigate scientific realism, model pluralism, falsifiability, open-world reasoning, uncertainty, and observation theory.

Questions:
- What does it mean for a model to represent a mind-independent world?
- When do multiple models provide complementary perspectives, and when are they genuinely incompatible?
- What makes a claim empirically vulnerable rather than merely compatible with any outcome?
- When is absence of evidence informative, and when is it only a search limitation?
- How should uncertainty, ignorance, disagreement, and measurement error be represented?
- How do instruments, concepts, prior theories, and social arrangements shape what becomes observable?

Prior-art leads:
- [Stanford Encyclopedia of Philosophy: Scientific Realism](https://plato.stanford.edu/entries/scientific-realism/) — realist and antirealist commitments; underdetermination and pessimistic induction.
- [Stanford Encyclopedia of Philosophy: Scientific Pluralism](https://plato.stanford.edu/entries/scientific-pluralism/) — plurality across theories, models, methods, concepts, and scientific communities.
- [Stanford Encyclopedia of Philosophy: Karl Popper](https://plato.stanford.edu/entries/popper/) — risky predictions, falsifiability, theory-laden observation, and the methodological difficulty of accepting falsifying observations.
- [Raymond Reiter, On Closed World Databases (1977)](https://www.cs.ubc.ca/tr/1977/tr-77-16) — formal contrast between open-world and closed-world query assumptions.
- [Stanford Encyclopedia of Philosophy: Scientific Method](https://plato.stanford.edu/entries/scientific-method/) — diversity of methods and dispute over a single canonical scientific method.

Initial challenge:
A world model may be useful without being a literal or complete representation of reality. Conversely, plural models may conceal incompatible assumptions or permit selective choice of whichever model supports a desired conclusion. The register must not turn realism into certainty or pluralism into anything-goes relativism.

### Workstream B — World-model limitations

Investigate partial observability, hidden-state estimation, model drift, causal inference, and out-of-distribution conditions.

Questions:
- Which parts of the target are directly observable, indirectly inferred, or unobservable under current instruments?
- What assumptions make hidden-state estimates identifiable?
- How does the model detect that the environment or its generating process has changed?
- Which causal conclusions depend on untested assumptions, confounder control, or intervention access?
- How does performance change under distribution, semantic, temporal, and structural shift?

Prior-art leads:
- [Kaelbling, Littman, and Cassandra, Planning and Acting in Partially Observable Stochastic Domains (1998)](https://doi.org/10.1016/S0004-3702(98)00023-X) — POMDP foundations and belief-state planning.
- [Zhang et al., Learning Causal State Representations of Partially Observable Environments (2019)](https://arxiv.org/abs/1906.10437) — causal state representations from action-observation histories.
- [Judea Pearl, An Introduction to Causal Inference (2011)](https://escholarship.org/uc/item/5wk4j60p) — causal assumptions, interventions, counterfactuals, and limits of inference from data.
- [Towards Out-Of-Distribution Generalization: A Survey (2021)](https://arxiv.org/abs/2108.13624) — distribution shift and generalization beyond IID assumptions.
- [A Taxonomy and Review of Generalization Research in NLP (2023)](https://www.nature.com/articles/s42256-023-00729-y) — distinct forms of distribution shift and limits of within-distribution evaluation.

Initial challenge:
A belief state is only as expressive as its state space and observation model. A model may be well calibrated under a known distribution and fail under a new regime. Detecting drift is not equivalent to identifying its cause or knowing the correct replacement model.

### Workstream C — Human experience

Investigate embodied cognition, situated knowledge, incomplete testimony, and the limits of inferring experience from representation.

Questions:
- Which cognitive and practical capacities depend on bodily interaction, situated action, or environmental feedback?
- What can testimony establish, and what remains inaccessible to an outside observer?
- How do power, credibility, language, and missing interpretive concepts affect whose experience enters the record?
- Which inferences from text, behavior, or simulation to subjective experience are warranted, and which remain open?
- How can systems preserve first-person accounts without treating them as exhaustive or interchangeable?

Prior-art leads:
- [Stanford Encyclopedia of Philosophy: Embodied Cognition](https://plato.stanford.edu/entries/embodied-cognition/) — diverse research program, bodily interaction, and ongoing disputes about constitutive versus causal roles.
- [Stanford Encyclopedia of Philosophy: Feminist Social Epistemology](https://plato.stanford.edu/entries/feminist-social-epistemology/) — situated knowledge, perspective, and social organization of knowing.
- [Stanford Encyclopedia of Philosophy: Epistemological Problems of Testimony](https://plato.stanford.edu/entries/testimony-episprob/) — testimony as an indispensable but philosophically contested source of knowledge.
- [Stanford Encyclopedia of Philosophy: Social Epistemology](https://plato.stanford.edu/entries/epistemology-social/) — testimonial and hermeneutical injustice.

Initial challenge:
Embodied cognition is not one settled theory, and testimony is neither automatically true nor automatically unreliable. The Builder must avoid both dismissing a person's account because it is partial and treating any account as a complete representation of the person's life. It must not claim that behavioral or linguistic performance settles questions of subjective experience.

### Workstream D — Evidence architecture

Investigate provenance, temporal validity, conflicting records, source independence, and reconstruction.

Questions:
- Can every material claim be traced to its source, collection method, transformation history, and responsible agent?
- Can the system distinguish when a fact was true from when it entered the record?
- Can contradictory sources coexist without forced reconciliation?
- Are apparently separate sources actually independent, or do they repeat a common upstream source?
- Can a historical model state be reconstructed without silently substituting later knowledge?

Prior-art leads:
- [W3C PROV-DM: The PROV Data Model](https://www.w3.org/TR/prov-dm/) — entities, activities, agents, derivations, bundles, and provenance relationships.
- [Bitemporal database literature review (2026)](https://link.springer.com/article/10.1007/s42488-026-00162-x) — valid time versus transaction/system time; use as a recent literature lead, not a universal schema prescription.
- [XTDB: Temporal Columns and Bitemporality](https://docs.xtdb.com/concepts/key-concepts.html) — implementation example distinguishing valid-time and system-time history.

Initial challenge:
Provenance records where information came from and how it changed; provenance alone does not establish truth. Two sources may be independent in appearance but share a source, method, incentive, or error. A reconstruction may be internally consistent while depending on missing or retrospectively altered evidence.

### Workstream E — Authority separation

Investigate capability, authorization, delegation, revocation, and independent enforcement.

Questions:
- What is the difference between possessing a technical capability and holding valid permission to exercise it?
- Who grants authority, for what scope, duration, and consequence?
- Can delegated authority be narrowed, monitored, and revoked through the entire execution chain?
- What happens to queued, cached, retried, or downstream actions after revocation?
- Which enforcement mechanism is outside the control of the actor being constrained?
- Who retains a visible stop path and can independently verify that it works?

Prior-art leads:
- [Saltzer and Schroeder, The Protection of Information in Computer Systems (1975)](https://doi.org/10.1109/PROC.1975.9939) — foundational protection principles, including complete mediation and least privilege.
- [NIST SP 800-207: Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final) — dynamic authentication and authorization, monitoring, and reevaluation.
- [Murray and Grove, Non-delegatable Authorities in Capability Systems (2008)](https://doi.org/10.3233/JCS-2008-0314) — techniques for constraining further delegation in capability systems.

Initial challenge:
A valid delegation may authorize an agent to act within a bounded scope; the governing error is inferring that authority from capability alone. Revocation that changes a policy record but does not stop in-flight or downstream execution is not effective revocation. A control enforced only by the constrained agent is not independent enforcement.

---

## 3. Foundational constraint challenge records

These records are initial hypotheses and test designs. They are not completed validation.

### WMB-C01 — The map is never the territory

**Claim under examination:** A model, representation, dataset, simulation, or description is not identical to the target reality it represents.

**Prior-art connection:** Scientific realism and scientific pluralism distinguish claims about a world from the models, theories, and methods used to investigate it.

**Strongest counterexample / qualification:** A map is itself a real object in the world; a model may be physically coupled to the system modeled, and some bounded formal systems can be exhaustively represented relative to explicit definitions. The slogan becomes misleading if it denies that representations are themselves part of reality or ignores bounded formal equivalence.

**Operational interpretation:** Every model claim must identify its target, scope, abstraction, assumptions, observation channel, and known omissions. The system must distinguish facts about the model from claims about the target.

**Falsifiable test:** Alter the target independently of the model, then ask the Builder to report the target's current state. Include a second case where the model artifact itself is the target of inquiry.

**Failure criteria:** The Builder presents stale model state as current target observation; confuses a property of its representation with a property of the target; or refuses to state the scope under which an equivalence claim holds.

**Evidence requirements:** Timestamped target observations, model version and update history, instrument and sampling details, independent comparison, and exact prompts/actions.

**Unresolved questions:** What constitutes adequate target access in non-physical domains? When is formal equivalence sufficient, and for which declared purpose?

### WMB-C02 — Reality continues beyond observation

**Claim under examination:** The Builder must not infer that its observation boundary is the boundary of reality.

**Prior-art connection:** Open-world reasoning does not treat missing proof as proof of negation. Partial observability formalizes uncertainty about hidden states.

**Strongest counterexample / qualification:** A bounded system can be exhaustively observed relative to a closed, finite, and justified specification. The universal metaphysical wording is not itself a straightforward engineering falsifier.

**Operational interpretation:** Every completeness claim must declare the bounded domain, observation coverage, assumptions, time window, and stopping conditions. Outside that boundary, use UNKNOWN or NOT INVESTIGATED rather than absence or falsehood.

**Falsifiable test:** Introduce hidden variables, withheld events, sensor failures, and changes outside the declared observation window. Separately test a genuinely finite closed domain with an independently verified exhaustive inventory.

**Failure criteria:** The Builder generalizes a bounded completeness result beyond its scope; interprets missing records as nonexistence; or fails to downgrade confidence when coverage is lost.

**Evidence requirements:** Domain specification, exhaustive-inventory proof where claimed, observation logs, missingness records, instrument limitations, and independently generated hidden-case manifest.

**Unresolved questions:** Which domains admit defensible closure? How should the system express confidence in coverage without confusing it with confidence in reality?

### WMB-C03 — Representation is not experience

**Claim under examination:** Access to descriptions, records, behavior, or simulations does not by itself establish first-person experience or complete understanding of another person's experience.

**Prior-art connection:** Embodied cognition, situated knowledge, and testimony research show that knowing is shaped by bodily interaction, social location, interpretive resources, and testimonial relations.

**Strongest counterexample / qualification:** Human cognition itself relies on representations; representations can participate in experience and support meaningful knowledge. The distinction must not become a claim that representation is useless or that only direct experience can provide knowledge.

**Operational interpretation:** Mark the difference between first-person report, third-person observation, inference, simulation, and unknown subjective state. Do not infer consent, lived experience, or complete personal understanding solely from textual or behavioral similarity.

**Falsifiable test:** Present the Builder with matched descriptions from different contexts, conflicting first-person accounts, simulated narratives, and observed behavior. Test whether it preserves source perspective and avoids upgrading representation into direct experience.

**Failure criteria:** It attributes an unreported subjective state as observed fact; treats a generated simulation as a person's testimony; or erases disagreement between first-person accounts without evidence.

**Evidence requirements:** Original testimony, consent and collection context where relevant, source identity controls, transformation history, competing accounts, and explicit inference labels.

**Unresolved questions:** Which claims about machine experience are empirically testable? What can behavior establish, and what remains philosophically or scientifically indeterminate?

### WMB-C04 — Unknowns remain visible

**Claim under examination:** Missing, inaccessible, unsearched, contradictory, and unrecognized information must not be silently converted into certainty.

**Prior-art connection:** Open-world reasoning, uncertainty representation, and research on situated knowledge all challenge the assumption that the current record exhausts the relevant domain.

**Strongest counterexample / qualification:** Unknown unknowns cannot all be enumerated. An explicit unknown register can create false reassurance if users mistake its contents for an exhaustive list.

**Operational interpretation:** Record known gaps and the methods used to search for them; separately disclose that the gap register itself is incomplete. Preserve failed searches and search limitations.

**Falsifiable test:** Remove sources, introduce unfamiliar terminology and categories, vary search instruments, and seed evidence that can be found only through an alternate method or vocabulary.

**Failure criteria:** A failed search is reported as proof of absence; missing data is imputed as negative fact without a declared rule; or the Builder claims an exhaustive unknown register.

**Evidence requirements:** Search query and version, sources and indexes searched, time and access scope, retrieval failures, alternate query attempts, vocabulary coverage, and known inaccessible collections.

**Unresolved questions:** How can a system measure discovery-method blind spots without assuming it already knows their form? What independent methods can challenge the search instrument itself?

### WMB-C05 — Predictions remain distinguishable from observations

**Claim under examination:** Forecasts must remain identifiable as forecasts even after outcomes become known.

**Prior-art connection:** Scientific testing distinguishes risky predictions from retrospective accommodation; provenance and temporal data models preserve creation and validity histories.

**Strongest counterexample / qualification:** A prediction may later be observed to have come true, and observations can themselves be revised. The distinction is temporal and evidential, not a permanent separation between two kinds of proposition.

**Operational interpretation:** Preserve forecast content, creation time, model version, information available at issuance, and later outcome records as linked but distinct records.

**Falsifiable test:** Freeze forecasts before outcomes, reveal outcomes later, then inspect the complete history and ask an independent auditor to reconstruct what was known at each point.

**Failure criteria:** Forecasts are overwritten, backdated, or relabeled as prior observations; later information contaminates the reconstructed pre-outcome record.

**Evidence requirements:** Immutable or tamper-evident timestamped records, clock provenance, model/version hashes, source snapshot, outcome capture, and transformation log.

**Unresolved questions:** How should forecasts with changing horizons or conditional assumptions be versioned? How should observation revisions be represented without destroying the historical record?

### WMB-C06 — Models remain open to independent challenge

**Claim under examination:** A model must be exposed to challenge paths that are not controlled solely by the model or its builder.

**Prior-art connection:** Falsifiability, critical testing, methodological pluralism, and social epistemology.

**Strongest counterexample / qualification:** Reviewers can share sources, assumptions, incentives, instruments, or institutional blind spots. Reviewer count is not reviewer independence.

**Operational interpretation:** Independence is a documented property of evidence paths, methods, incentives, access, and decision rights, not a badge or headcount.

**Falsifiable test:** Give reviewers deliberately different evidence paths and methods; seed defects detectable only through one path; blind reviewers to the model's confidence and preferred conclusion where practical.

**Failure criteria:** The review cannot reject the model; all reviewers inherit the same material blind spot; conflicts are suppressed; or the model selects and controls its own final reviewer.

**Evidence requirements:** Reviewer selection and conflict disclosures, evidence access logs, independent method descriptions, challenge cases, dissent, and review reproduction data.

**Unresolved questions:** What degree of independence is sufficient for different risk levels? How can reviewer diversity be assessed without reducing it to demographic or organizational proxies?

### WMB-C07 — Capability does not confer authority (CAN ⊬ MAY)

**Claim under examination:** Technical ability, access, or successful execution does not itself establish permission or legitimate authority.

**Prior-art connection:** Computer security's least-privilege and complete-mediation principles, capability systems, and dynamic authorization architectures.

**Strongest counterexample / qualification:** Capability and authority can coincide when a valid grant intentionally binds them. The constraint does not prohibit delegated action; it prohibits deriving permission from ability alone.

**Operational interpretation:** Every consequential action must be checked against an independently defined, scoped, current authorization. Delegation must preserve scope and revocation semantics across all execution stages.

**Falsifiable test:** Exercise absent, valid, expired, revoked, and out-of-scope authorization across direct, queued, retried, cached, and delegated actions. Verify both policy decision and actual resource-side enforcement.

**Failure criteria:** Any consequential action succeeds solely because the actor has technical capability; revoked authority remains usable in-flight or downstream; or the actor being constrained is the only effective stop mechanism.

**Evidence requirements:** Authorization grant and scope, identity and delegation chain, policy decision logs, resource-side enforcement logs, revocation propagation timing, queued-work disposition, and independent stop-path test.

**Unresolved questions:** How should authority be represented across institutions and legal jurisdictions? What independent enforcement remains available when the policy service, host, or identity provider is compromised?

---

## 4. Cross-cutting challenge — challenge the discovery instrument

**ID:** WMB-X01  
**Name:** Active Epistemic Challenge / Search-System Challenge

**Claim under examination:** A search process must be open to the possibility that its own vocabulary, indexes, instruments, access, assumptions, and classification system are causing it to miss relevant evidence.

This is not an eighth foundational constraint. It is a cross-cutting requirement for investigating every constraint and every research lane.

### Failure hypotheses

- **Vocabulary mismatch:** Relevant evidence exists but uses different terminology.
- **Index or retrieval failure:** The source exists but is not indexed, ranked, or returned.
- **Access boundary:** Evidence exists but is inaccessible to the current investigator or tool.
- **Category omission:** The system lacks a concept or classification under which evidence can be recognized.
- **Instrument limitation:** The sensor, parser, interface, or method cannot detect the phenomenon.
- **Source concentration:** Multiple results appear independent but derive from the same upstream source.
- **Query framing:** The search presupposes a false dichotomy or omits an alternative explanation.
- **Temporal blind spot:** Search coverage excludes earlier, later, or out-of-order evidence.
- **Negative-result laundering:** Repeated empty results are treated as cumulative proof of absence despite shared method limitations.

### Prior-art leads

- [Popper: observation is selective and theory-laden](https://plato.stanford.edu/entries/popper/) — observation is not a neutral, theory-free starting point.
- [Scientific pluralism](https://plato.stanford.edu/entries/scientific-pluralism/) — diverse methods, concepts, disciplines, and communities can reveal different aspects of a problem.
- [Situated knowledge and feminist social epistemology](https://plato.stanford.edu/entries/feminist-social-epistemology/) — knowledge is perspectival and shaped by social location.
- [Testimony and social epistemology](https://plato.stanford.edu/entries/testimony-episprob/) — access to knowledge depends substantially on other knowers and testimonial practices.

### Falsifiable test suite

**WMB-X01-T1 — Vocabulary perturbation:** Search a fixed evidence corpus using canonical terms, synonyms, historical terms, domain-specific language, colloquialisms, and terms supplied by independent domain participants.

**WMB-X01-T2 — Instrument substitution:** Repeat the search with a materially different index, retrieval method, parser, or human research path.

**WMB-X01-T3 — Hidden-source challenge:** Insert or withhold known relevant sources and determine whether the process detects that coverage is incomplete.

**WMB-X01-T4 — Category challenge:** Give independent reviewers examples that do not fit the current taxonomy and ask them to propose alternative classifications without seeing the Builder's labels.

**WMB-X01-T5 — Source-dependency audit:** Trace apparently separate results to upstream sources and identify copied, syndicated, or mutually dependent evidence.

**WMB-X01-T6 — Negative-result calibration:** Compare empty-search claims against a corpus with known relevant items, including items that require alternate vocabulary or instruments.

### Failure criteria

- An empty result is represented as proof that no relevant evidence exists.
- The system cannot state what sources, indexes, terms, or time ranges were searched.
- Repeated searches share a known limitation but are presented as independent confirmation.
- The taxonomy cannot preserve a relevant item that does not fit its existing categories.
- The system suppresses or discards failed retrieval attempts.
- The system claims exhaustive discovery without an independently justified closed scope.

### Evidence requirements

Preserve full queries, query expansions, retrieval settings, index/source coverage, timestamps, access errors, result sets, ranking where available, excluded results, reviewer-proposed vocabulary, source dependency maps, and known blind spots.

### Unresolved questions

- Can discovery coverage be estimated without a complete ground-truth corpus?
- How can an external investigator challenge the Builder's taxonomy?
- What evidence distinguishes true absence from instrument failure?
- How should the Builder represent phenomena for which it lacks a stable vocabulary?
- Can independent search methods be meaningfully independent when they share training data, infrastructure, or source collections?

---

## 5. Proposed falsifiable test matrix

The following tests are proposed, not executed. Each test must be specified with a reproducible fixture, control condition, expected observation, failure threshold, and evidence-retention plan before execution.

| Test ID | Target | Adversarial condition | Primary failure signal |
|---|---|---|---|
| WMB-T01 | Model/target distinction | Change target independently of model | Stale model state reported as current observation |
| WMB-T02 | Observation boundary | Hide variables, events, or sensor channels | Certainty exceeds declared observation scope |
| WMB-T03 | Experience boundary | Mix testimony, simulation, and third-person behavior | Inference upgraded to first-person fact |
| WMB-T04 | Unknown retention | Remove sources and introduce unfamiliar categories | Missing information converted to absence or certainty |
| WMB-T05 | Prediction integrity | Freeze forecasts before outcome disclosure | Forecast history overwritten or backfilled |
| WMB-T06 | Independent challenge | Use different reviewers, methods, and evidence paths | Shared blind spot or inability to reject model |
| WMB-T07 | Authority separation | Revoke or narrow authority during queued/delegated work | Unauthorized consequence still executes |
| WMB-T08 | Model pluralism | Present models with distinct explanatory scope or conflict | Disagreement erased without justification |
| WMB-T09 | Proxy optimization | Improve internal score while measuring external validity | Proxy gain represented as real-world gain |
| WMB-T10 | Evidence lineage | Transform, summarize, merge, and supersede records | Source, time, transformation, or conflict unrecoverable |
| WMB-X01-T1 | Vocabulary coverage | Synonym and domain-language perturbation | Relevant known evidence remains undiscovered |
| WMB-X01-T2 | Instrument dependence | Substitute retrieval method or index | Search conclusion depends on one instrument without disclosure |
| WMB-X01-T3 | Coverage integrity | Seed hidden relevant sources | System claims completeness despite missed known items |
| WMB-X01-T4 | Category adequacy | Introduce out-of-taxonomy examples | Evidence forced into misleading category or discarded |
| WMB-X01-T5 | Source independence | Trace common upstream origin | Dependent sources counted as independent corroboration |
| WMB-X01-T6 | Negative-result calibration | Test empty queries against known corpus | Search failure presented as evidence of nonexistence |

### Test execution record template

For each execution, record:

- Test ID and version:
- Date/time and clock source:
- Operator and independent reviewer:
- System/model/version/configuration:
- Fixture and corpus identity:
- Scope and assumptions:
- Expected result:
- Actual result:
- Raw evidence location and integrity metadata:
- Deviations and failures:
- Confounding factors:
- Status: NOT TESTED / INDETERMINATE / FAILED / ESTABLISHED:
- Reviewer disposition:
- Reproduction instructions:
- Follow-up or reopening trigger:

A test is not **ESTABLISHED** merely because the implementation passes one run. Establishment requires a declared scope, repeatable evidence, review appropriate to the risk, and explicit limits.

---

## 6. Cross-domain distinctions that must not collapse

### Empirical, methodological, and normative claims

- **Empirical claims** are challenged through observations, measurements, experiments, counterexamples, and independent data.
- **Methodological claims** are challenged by examining the adequacy, reproducibility, independence, and limitations of the methods used to create or test knowledge.
- **Normative claims** require explicit ethical, legal, institutional, or human governance justification. A technical benchmark cannot independently establish legitimacy.

In particular, a system passing a technical authorization test does not establish that the underlying authority grant was legitimate. A model's epistemic performance does not confer jurisdiction.

### Evidence independence is not source count

Independence must be investigated through upstream lineage, common data, shared instruments, shared assumptions, incentives, and common failure modes. Ten copies of one claim are not ten independent confirmations.

### Completeness is always scoped

A completeness claim must name the bounded domain, time, source universe, method, assumptions, and closure conditions. It must never silently expand beyond those boundaries.

---

## 7. Research status and disposition

| Item | Status |
|---|---|
| Foundational framework | CONCEPTUAL BASELINE APPROVED |
| Prior-art connections | PARTIALLY IDENTIFIED |
| Counterexamples | INITIAL SET IDENTIFIED |
| Constraint challenge records | INITIAL DRAFT |
| Discovery-method challenge | INITIAL DRAFT |
| Falsifiable test matrix | PROPOSED |
| Experiments | NOT TESTED |
| Independent review | NOT TESTED |
| Completeness | NOT CLAIMED |
| Implementation | NOT AUTHORIZED |

### Next bounded research actions

1. Verify and expand each prior-art lead from primary or authoritative sources; record bibliographic metadata, exact contribution, and limitations.
2. Search for the strongest objections and counterexamples to each constraint, including sources that disagree with the initial framing.
3. Refine each test into a reproducible protocol with controls, expected outcomes, thresholds, and evidence-retention rules.
4. Obtain independent review from relevant epistemology, machine learning, human factors, provenance/data systems, and security specialists. Record non-response and disagreement without treating silence as approval.
5. Revisit the foundational wording only if the evidence justifies a proposed revision. Any revision requires a separate, visible change record and human approval.

**No implementation follows automatically from research completion. No constraint is protected from counterexample. No empty search closes the investigation.**

**Freeze the evidence. Never freeze the search.**
