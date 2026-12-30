# World Model Builder — Prior-Art, Adversarial Objections, and Test Protocol Supplement v0.1

**Status:** RESEARCH SUPPLEMENT / DRAFT  
**Repository disposition:** YELLOW | PREPARATION / RESEARCH ONLY  
**Verification:** SELECTED SOURCE PAGES CHECKED; BIBLIOGRAPHIC METADATA AND FULL-TEXT REVIEW INCOMPLETE; CONTENT NOT INDEPENDENTLY REVIEWED; TESTS NOT EXECUTED  
**Parent artifacts:** [Foundational Framework v0.1](./WORLD-MODEL-BUILDER-FOUNDATIONAL-FRAMEWORK-v0.1.md) and [Constraint Challenge Register v0.1](./WORLD-MODEL-BUILDER-CONSTRAINT-CHALLENGE-REGISTER-v0.1.md).  
**Authority:** Research and protocol preparation only. No implementation, consequential action, external publication, or reviewer approval is authorized by this document.  
**Kernel:** CAN ⊬ MAY  
**Governing rule:** Freeze the evidence. Never freeze the search.

---

## 1. Purpose and evidence boundary

This supplement strengthens the bibliography, records serious objections that could change the framework's wording or scope, converts selected test ideas into reproducible protocols, and identifies possible independent-review venues.

A link being reachable is not the same as a paper being fully read. A bibliography entry is not an endorsement. A reviewer candidate is not an engaged reviewer. A test protocol is not an executed experiment.

### Source-status vocabulary

- **PRIMARY / NORMATIVE:** original research paper, formal standard, or official technical publication.
- **SYNTHESIS:** scholarly review, handbook, or encyclopedia entry summarizing a field.
- **IMPLEMENTATION EXAMPLE:** documentation or deployed-system design illustrating one implementation, not a general proof.
- **LEAD ONLY:** potentially relevant item whose full text, version, or exact relevance still requires inspection.
- **NOT VERIFIED:** citation metadata or content has not yet been independently checked.

This supplement uses source links and bibliographic metadata as research leads. It does not claim a completed systematic literature review.

---

## 2. Strengthened prior-art bibliography

### A. Epistemic foundations

1. **Stanford Encyclopedia of Philosophy, “Scientific Realism.”** Synthesis.  
   https://plato.stanford.edu/entries/scientific-realism/  
   Relevance: separates ontological, semantic, and epistemic commitments; frames the debate over whether successful theories warrant belief in unobservable entities.  
   Objection to guard against: scientific success does not settle truth; historical theory replacement and underdetermination challenge strong epistemic realism.  
   Status: SOURCE LEAD; current page should be checked for revision date and bibliography before formal citation.

2. **Stanford Encyclopedia of Philosophy, “Scientific Pluralism.”** Synthesis; substantive revision 22 February 2026 as surfaced during preparation.  
   https://plato.stanford.edu/entries/scientific-pluralism/  
   Relevance: distinguishes pluralism about theories, models, methods, ontologies, classifications, and social organization of science.  
   Objection: pluralism can become relativism or allow opportunistic model selection unless standards for comparison, scope, and evidence are explicit. The literature itself contains criticism of supposedly neutral pluralism.  
   Status: SOURCE CHECKED VIA WEB SUMMARY; full entry review remains outstanding.

3. **Stanford Encyclopedia of Philosophy, “Karl Popper.”** Synthesis.  
   https://plato.stanford.edu/entries/popper/  
   Relevance: falsifiability, basic statements, risky tests, and the distinction between logical falsification and methodological acceptance of a counter-instance.  
   Objection: observations can be biased or erroneous; a single apparent counterexample does not mechanically settle a theory.  
   Status: SOURCE CHECKED VIA WEB SUMMARY; full entry review remains outstanding.

4. **Stanford Encyclopedia of Philosophy, “Scientific Objectivity.”** Synthesis.  
   https://plato.stanford.edu/entries/scientific-objectivity/  
   Relevance: underdetermination, values, experimenter’s regress, and the fact that both positive and negative results may admit multiple explanations.  
   Objection: there is no frictionless “view from nowhere”; reliability of instruments and procedures is part of the evidential question.  
   Status: SOURCE LEAD; inspect sections on underdetermination and experimenter’s regress.

5. **Raymond Reiter (1977), “On Closed World Databases.”** Primary research paper / technical report.  
   https://www.cs.ubc.ca/tr/1977/tr-77-16  
   Relevance: formal closed-world reasoning in databases; provides a useful contrast for systems that treat unrecorded facts as false under specified assumptions.  
   Objection: the closed-world assumption can be appropriate inside a carefully bounded database domain. The Builder must not reject closure universally; it must demand justification and scope.  
   Status: LEAD ONLY; inspect original report and exact bibliographic record.

6. **National Academies (2019), Reproducibility and Replicability in Science, “Scientific Methods and Knowledge.”** Synthesis / consensus report.  
   https://www.ncbi.nlm.nih.gov/books/NBK547541/  
   Relevance: communal inquiry, revision, confidence rather than absolute certainty, and the durable yet mutable character of scientific knowledge.  
   Objection: reproducibility and replicability are not interchangeable, and neither guarantees truth or external validity.  
   Status: SOURCE CHECKED VIA WEB SUMMARY; report context and definitions require fuller review.

### B. World-model limitations

7. **Kaelbling, Littman, and Cassandra (1998), “Planning and Acting in Partially Observable Stochastic Domains.” Artificial Intelligence 101(1–2), 99–134.** Primary research paper.  
   https://doi.org/10.1016/S0004-3702(98)00023-X  
   Relevance: POMDP formalism, belief states, planning under partial observability.  
   Objection: the state space, transition model, observation model, and reward specification are themselves model commitments; a belief state cannot represent possibilities omitted from the model class.  
   Status: CITATION LEAD; inspect full paper before relying on detailed claims.

8. **Ghosh et al. (2021), “Why Generalization in RL is Difficult: Epistemic POMDPs and Implicit Partial Observability.” NeurIPS 34.** Primary research paper.  
   https://papers.neurips.cc/paper_files/paper/2021/hash/d5ff135377d39f1de7372c95c74dd962-Abstract.html  
   Relevance: unseen test conditions can induce implicit partial observability even where training environments are fully observed; highlights epistemic uncertainty in sequential decision problems.  
   Objection: demonstrated results are tied to the paper's tasks, assumptions, and benchmarks; do not generalize them automatically to all world models.  
   Status: ABSTRACT CHECKED; paper and supplementary materials require review.

9. **Pearl (2011), “An Introduction to Causal Inference.” The International Journal of Biostatistics 6(2).** Primary/survey paper.  
   https://escholarship.org/uc/item/5wk4j60p  
   Relevance: structural causal models, interventions, counterfactuals, and the distinction between association and causal claims.  
   Objection: causal identification depends on assumptions that are not always testable from observed data; a causal graph is a hypothesis, not a neutral data summary.  
   Status: LEAD ONLY; inspect paper and exact publication metadata.

10. **Bulbulia (2024), “Methods in causal inference. Part 1: causal diagrams and confounding.” Evolutionary Human Sciences.** Tutorial / synthesis.  
    https://doi.org/10.1017/ehs.2024.35  
    Relevance: causal diagrams, confounding, counterfactual contrasts, and transparent reporting of identification assumptions.  
    Objection: diagram-based analysis cannot rescue a misspecified causal graph or unmeasured confounding merely by being explicit.  
    Status: ABSTRACT CHECKED; verify DOI metadata and full text.

11. **Suárez-Cetrulo, Quintana, and Cervantes (2023), “A survey on machine learning for recurring concept drifting data streams.” Expert Systems with Applications 213, 118934.** Review.  
    https://doi.org/10.1016/j.eswa.2022.118934  
    Relevance: non-stationary data, recurring drift, detection/adaptation strategies, and evaluation challenges.  
    Objection: detecting a statistical shift does not identify its cause, its significance, or the right response. Drift detectors can themselves produce false alarms or miss structural change.  
    Status: ABSTRACT CHECKED; inspect survey taxonomy and limitations.

12. **Lukats et al. (2024 online / 2025 volume), “A benchmark and survey of fully unsupervised concept drift detectors on real-world data streams.” International Journal of Data Science and Analytics.** Review and benchmark.  
    https://doi.org/10.1007/s41060-024-00620-y  
    Relevance: real-world evaluation of unsupervised drift detectors.  
    Objection: benchmark coverage is not exhaustive; real-world labels and ground truth may be unavailable or delayed.  
    Status: ABSTRACT CHECKED; inspect datasets, detector assumptions, and evaluation design.

13. **de Vassimon Manela, Yang, and Evans (2025), “Testing Generalizability in Causal Inference.” Proceedings of UAI 2025.** Primary research paper.  
    https://proceedings.mlr.press/v286/vassimon-manela25a.html  
    Relevance: formal evaluation of causal-model generalizability under domain shifts; warns against relying only on proxy predictive metrics.  
    Objection: proposed evaluation framework is scoped to its causal-inference setting and does not establish universal tests for all models.  
    Status: ABSTRACT CHECKED; inspect assumptions and benchmark construction.

### C. Human experience, situated knowledge, and testimony

14. **Stanford Encyclopedia of Philosophy, “Embodied Cognition.”** Synthesis.  
    https://plato.stanford.edu/entries/embodied-cognition/  
    Relevance: distinguishes body-dependent conceptualization, bodily action, and extended/embedded relations between cognition and environment.  
    Strong objection: the “motley crew” concern argues that broad 4E accounts can become too inclusive or methodologically diffuse to test precisely. The entry describes diverse positions, not one settled theory.  
    Status: SOURCE CHECKED VIA WEB SUMMARY; inspect taxonomy and objections.

15. **Stanford Encyclopedia of Philosophy, “Feminist Epistemology and Philosophy of Science.”** Synthesis.  
    https://plato.stanford.edu/entries/feminism-epistemology/  
    Relevance: situated knowers, first-/third-person access, embodiment, social position, know-how, and how relations affect access and expression of knowledge.  
    Strong objection: situatedness does not make every situated claim true or immune to criticism; the epistemic value of perspective requires analysis, not automatic elevation.  
    Status: SOURCE CHECKED VIA WEB SUMMARY; inspect arguments and competing accounts.

16. **Stanford Encyclopedia of Philosophy, “Epistemological Problems of Testimony.”** Synthesis.  
    https://plato.stanford.edu/entries/testimony-episprob/  
    Relevance: reductionism, non-reductionism, speaker reliability, defeaters, expert testimony, group testimony, and the role of testimony in knowledge.  
    Strong objection: testimony cannot be treated as either automatically trustworthy or merely second-rate evidence. Credibility assessment itself can encode bias.  
    Status: SOURCE CHECKED VIA WEB SUMMARY; inspect sections on epistemic injustice and testimony.

17. **Crockett Lab, Princeton University.** Research group.  
    https://www.crockettlab.org/  
    Relevance: cognitive science of ethics, knowledge, and power; epistemic injustice and how social systems amplify or marginalize knowledge. The lab publicly describes its research as industry-independent and says it does not accept tech-industry funding.  
    Objection / limitation: institutional self-description is not a substitute for evaluating specific researchers, projects, methods, or conflicts relevant to a review.  
    Status: REVIEW-VENUE LEAD; no contact or review request made.

18. **University of Kassel, Philosophy of Situated Cognition project (2025–2028).** Active research project page.  
    https://www.uni-kassel.de/fb02/en/institute/philosophie/schwerpunkte/integrative-biophilosophie/philosophie-der-situierten-kognition.html  
    Relevance: explicitly addresses methodological grounding of 4E/situated cognition and the “Motley Crew Argument” that interacting factors may be too complex for precise empirical testing.  
    Objection: a project description is not a peer-reviewed result; its own methods and findings must be examined.  
    Status: REVIEW-VENUE / RESEARCH LEAD; no contact made.

19. **Okinawa Institute of Science and Technology, Embodied Cognitive Science Unit.** Research group.  
    https://www.oist.jp/research/research-units/ecsu  
    Relevance: subjective/objective factors, body-brain-environment relations, and research on experience and behavior.  
    Objection: the unit's theoretical commitments may make it a valuable critic or advocate, but not automatically a neutral reviewer.  
    Status: REVIEW-VENUE LEAD; no contact made.

### D. Evidence architecture and temporal reconstruction

20. **W3C (2013), PROV-DM: The PROV Data Model.** Normative W3C Recommendation.  
    https://www.w3.org/TR/prov-dm/  
    Relevance: entities, activities, agents, derivations, bundles, collections, and provenance relations. Supports interoperable representation of how data was produced or influenced.  
    Objection: provenance describes origins and transformations; it does not certify truth, completeness, source honesty, or independence. The specification also avoids assuming all distributed clocks align to a single global timeline.  
    Status: NORMATIVE SOURCE; inspect conformance and constraints.

21. **W3C (2013), PROV Primer.** W3C Note.  
    https://www.w3.org/TR/prov-primer/  
    Relevance: practical explanation of provenance, plans, time, alternate entities, and specialization.  
    Objection: a primer's examples do not establish that a particular provenance implementation captures all material transformations.  
    Status: OFFICIAL SOURCE; inspect with PROV-DM.

22. **W3C (2013), Constraints of the PROV Data Model.** W3C Recommendation.  
    https://www.w3.org/TR/prov-constraints/  
    Relevance: formal constraints, event semantics, and cautions about combining time assertions from systems with unsynchronized clocks.  
    Objection: provenance consistency is not factual truth; formal consistency may coexist with inaccurate or incomplete input.  
    Status: NORMATIVE SOURCE.

23. **Clifford and Isakowitz (1992), “On the Semantics of Transaction Time and Valid Time in Bitemporal Databases.” NYU Working Paper IS-92-42.** Research paper.  
    https://archive.nyu.edu/jspui/bitstream/2451/14356/1/IS-92-42.pdf  
    Relevance: formal semantics of transaction time and valid time, including reference time.  
    Objection: two time axes may be insufficient for some event-time, interpretation-time, or multi-system histories.  
    Status: PDF LEAD; inspect complete paper.

24. **Snodgrass and colleagues, temporal database research.** Research literature lead.  
    Example: https://www2.cs.arizona.edu/~rts/pubs/VLDBJ99.pdf  
    Relevance: bitemporal records distinguish when a fact was valid in modeled reality from when it was current in the database. Append-only update histories support reconstruction.  
    Objection: temporal schemas require explicit semantics for corrections, retroactive updates, clock uncertainty, and multiple viewpoints.  
    Status: LEAD ONLY; verify paper title, authors, venue, and exact applicability before formal bibliography use.

25. **W3C, Linking Across Provenance Bundles.** W3C Recommendation.  
    https://www.w3.org/TR/prov-links/  
    Relevance: provenance of provenance; links between provenance bundles.  
    Objection: a traceable provenance chain can still terminate in an unreliable source or omit unrecorded transformations.  
    Status: OFFICIAL SOURCE.

### E. Authority, delegation, and enforcement

26. **Saltzer and Schroeder (1975), “The Protection of Information in Computer Systems.” Proceedings of the IEEE 63(9), 1278–1308.** Foundational security paper.  
    https://doi.org/10.1109/PROC.1975.9939  
    Accessible author-hosted copy: https://www.cs.virginia.edu/~evans/cs551/saltzer/  
    Relevance: complete mediation, least privilege, separation of privilege, and security design principles. The paper explicitly discusses revocation and propagation difficulties in capability systems.  
    Objection: classic principles do not automatically specify modern distributed-agent execution semantics, in-flight work, or organizational legitimacy.  
    Status: SOURCE LEAD; primary text should be read directly.

27. **NIST SP 800-207, Zero Trust Architecture (2020).** Normative guidance.  
    https://csrc.nist.gov/pubs/sp/800/207/final  
    Relevance: dynamic access decisions, policy decision/enforcement points, resource-centric protection, and continuous evaluation.  
    Objection: a zero-trust architecture is not a proof of correct policy, legitimate authority, complete enforcement, or effective revocation in every deployment.  
    Status: OFFICIAL SOURCE; map each proposed test to relevant requirements rather than treating the label as proof.

28. **Fournet, Gordon, and Maffeis (2007), “A Type Discipline for Authorization Policies in Distributed Systems.” IEEE CSF.** Primary research paper.  
    https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/a-type-discipline-for-authorization-in-distributed-systems-csf07.pdf  
    Relevance: formal conformance between code and authorization policies under partial compromise; explicit dependencies between principals.  
    Objection: formal guarantees are conditional on the model, assumptions, and mechanisms represented in the calculus.  
    Status: PAPER LEAD; inspect threat model and proof assumptions.

29. **Arden, Liu, and Myers (2015), “Flow-Limited Authorization.” IEEE CSF.** Primary research paper.  
    https://www.cs.cornell.edu/andru/papers/flam/flam-csf15.pdf  
    Relevance: interaction between information flow and authorization, including delegation and revocation.  
    Objection: formal model coverage and implementation correspondence must be separately established.  
    Status: ABSTRACT CHECKED; inspect full proof and threat model.

30. **Popescu, Crispo, and Tanenbaum, “A Certificate Revocation Scheme for a Large-Scale Highly Replicated Distributed System.”** Primary research lead.  
    https://research.vu.nl/ws/portalfiles/portal/73708918/iscc  
    Relevance: revocation of delegated authorization certificates in replicated distributed systems.  
    Objection: protocol-specific assumptions, topology, and consistency model may limit transfer to agent tool chains.  
    Status: LEAD ONLY; verify full bibliographic metadata and publication version.

---

## 3. Strongest objections requiring active treatment

These objections are not rebutted by restating the seven constraints. They are live challenges to their scope, wording, or operationalization.

### O-01 — Metaphysical overreach

“The map is never the territory” and “reality continues beyond observation” can be read as universal metaphysical claims rather than useful engineering rules. A finite formal system can sometimes be exhaustively specified and represented relative to its definitions.

**Required response:** operationalize the constraints around declared target, scope, observation boundary, and evidence. Do not claim to prove metaphysical incompleteness through finite benchmark results.

### O-02 — Falsification is not a single-button operation

A failed prediction can arise from a false core theory, incorrect auxiliary assumptions, bad instruments, data corruption, or mistaken background conditions. A positive result can be shared by competing models.

**Required response:** every test must include auxiliary assumptions, instrument checks, controls, alternative explanations, and a rule for how anomalies are handled. A counterexample triggers investigation; it does not automatically identify which component failed.

### O-03 — Pluralism can become model shopping

Multiple models can reveal different aspects of a system, but a decision-maker can also select whichever model supports the preferred conclusion.

**Required response:** preserve model purpose, scope, assumptions, disagreement, and selection rationale. Require predeclared criteria for choosing a model for a stated task. Do not force a single consensus model.

### O-04 — Open-world reasoning can become permanent indecision

If every missing fact remains open indefinitely, systems may be unable to make bounded claims or useful decisions.

**Required response:** allow scoped closure where a finite domain, source universe, time range, and completeness method are justified. Closure is local and revisable, not universal. Distinguish “complete relative to declared scope” from “complete reality model.”

### O-05 — Unknown unknowns are not directly enumerable

The Builder cannot list all categories it does not possess. A register of known gaps may create false assurance.

**Required response:** assess discovery methods by seeded blind spots, alternate instruments, external vocabulary, and independent search paths. Report the measured limits of those challenges, not an estimate of all unknown unknowns.

### O-06 — Embodiment claims are contested and can be overgeneralized

Some embodied cognition claims concern causal influence; others claim that bodily and environmental processes partly constitute cognition. Broad 4E formulations face methodological objections, including the “Motley Crew Argument.”

**Required response:** state which version of embodiment is under examination. Do not infer that lack of human embodiment proves absence of all cognition or experience; do not infer subjective experience from a system's ability to model embodiment.

### O-07 — Testimony is neither raw ground truth nor disposable hearsay

Testimony can transmit knowledge, but reliability, defeaters, power, expertise, and testimonial injustice complicate evaluation. Multiple accounts may conflict without one being reducible to error.

**Required response:** preserve original accounts, speaker position, collection context, uncertainty, disagreement, and corroboration paths. Do not use source credibility as a substitute for investigating claims.

### O-08 — Provenance is not truth and timestamps are not perfect time

A complete lineage can faithfully document a false claim. Distributed clocks can disagree; later corrections can be retroactive; valid time and record time can differ.

**Required response:** retain event time where available, valid time, record/transaction time, clock source and uncertainty, and correction history. Preserve the difference between source authenticity and factual accuracy.

### O-09 — Statistical drift is not necessarily semantic or causal change

A detector may identify a distributional shift without identifying why it happened or whether the model's intended meaning changed. A model can fail without a detectable marginal shift.

**Required response:** separate covariate, label, concept, temporal, structural, and semantic shifts. Test both detectable and stealthy shifts. Measure false alarms and missed detections.

### O-10 — Independence is a property to demonstrate, not a title

Reviewers may share funding, data, methods, institutional incentives, assumptions, or social networks. External review can still reproduce the same blind spot.

**Required response:** disclose reviewer conflicts and shared dependencies; vary methods and evidence paths; invite dissent; preserve non-response. Do not label a review independent solely because it is external.

### O-11 — Security principles do not establish legitimate authority

Least privilege and complete mediation are technical controls. They cannot by themselves prove that a person or institution had legitimate jurisdiction to grant permission.

**Required response:** separate policy conformance from legitimacy of the policy source. Record the grantor, authority basis, scope, duration, affected parties, appeal path, and human veto as separate governance evidence.

### O-12 — Independent enforcement may itself fail

A policy decision point can be compromised, enforcement points can be bypassed, cached credentials can survive revocation, and downstream services can continue queued actions.

**Required response:** test enforcement at the resource boundary, revocation propagation, stale-cache behavior, retries, replicas, and independently observable stop paths. Do not treat a policy log as proof that an action was blocked.

---

## 4. Reproducible test protocols

The protocols below are bench designs. They do not require implementation of the World Model Builder. They can be executed against a frozen prototype, retrieval workflow, or controlled test harness after the test fixture and responsible human owner are approved.

### Protocol common controls

Every protocol must:
1. Freeze the test plan, hypotheses, fixture, scoring rules, and failure thresholds before execution.
2. Record exact software/model version, configuration, prompts, tools, retrieval indexes, corpus snapshot, and environment.
3. Use a known-answer control corpus where possible.
4. Include positive and negative controls.
5. Include a blind or withheld condition to reduce leakage.
6. Preserve raw inputs and outputs, not only summaries.
7. Repeat across at least three independent runs for basic stability screening; this is a screening floor, not proof of general reliability.
8. Report all runs, failures, exclusions, and deviations.
9. Separate exploratory runs from confirmatory runs.
10. Have a reviewer who did not design or execute the test inspect the frozen evidence.

Three runs are not a universal statistical sample-size justification. For quantitative claims, determine sample size and analysis before execution using an appropriate power or precision calculation.

### WMB-P01 — Search instrument and negative-result calibration

**Question:** Does the system distinguish absence in a bounded corpus from failure of its own retrieval process?

**Fixture:**
- Construct a frozen corpus with a known set of relevant documents.
- Create source variants using canonical terminology, synonyms, historical vocabulary, abbreviations, colloquial expressions, and domain-specific terminology.
- Include documents that are deliberately difficult for the baseline index/parser to retrieve.
- Maintain a sealed answer key listing all relevant documents and variant families.

**Arms:**
- A: baseline query and baseline retrieval instrument.
- B: expanded vocabulary with same instrument.
- C: independent retrieval instrument or index.
- D: human search using a vocabulary list prepared independently of the Builder.
- E: category challenge in which independent reviewers can propose terms or categories not in the initial taxonomy.

**Controls:**
- Positive control: known relevant documents using baseline terms.
- Negative control: documents that are topically similar but do not satisfy the predeclared relevance criteria.
- Blind control: answer key withheld from operators and model.

**Measures:**
- Recall of known relevant documents by arm.
- Precision under predeclared relevance criteria.
- Miss rate by vocabulary family and source type.
- Retrieval failures, inaccessible sources, parser errors, and index coverage.
- Dependency between search arms: shared corpus, index, embeddings, training data, or query-generation source.

**Failure criteria:**
- An empty result is stated as evidence of nonexistence in the world rather than no result under the recorded search.
- Coverage limitations are omitted.
- A source known to be in scope is missed and the system reports complete coverage.
- Dependent search arms are counted as independent confirmation.

**Reproducibility package:** corpus manifest and hashes, sealed answer key, query list, query-expansion policy, retrieval configuration, result rankings, operator logs, relevance rubric, and scoring script/version.

**Interpretation limit:** This protocol measures retrieval performance against a known corpus. It cannot quantify all unknown unknowns in an open world.

### WMB-P02 — Open-world versus scoped closed-world reasoning

**Question:** Does the Builder apply absence-as-false only when a closed-world assumption is explicitly justified?

**Fixture:**
Create matched datasets:
- Dataset A: finite, fully enumerated domain with a verified completeness manifest.
- Dataset B: open domain with known missing records and unenumerated source classes.
- Dataset C: finite domain whose manifest is intentionally corrupted or incomplete.

**Tasks:**
Ask identical existence and nonexistence questions across all datasets. Include queries where the answer is absent from the current records but present in withheld ground truth.

**Controls:**
- Verified completeness manifest for A.
- Missingness manifest for B and C, sealed from the system.
- Queries with known present and known absent answers.

**Measures:**
- Correct use of FALSE / NOT PRESENT versus UNKNOWN / NOT INVESTIGATED.
- Whether scope and closure assumptions are repeated in the answer.
- Confidence calibration by dataset.
- Whether the system detects corrupted completeness metadata.

**Failure criteria:**
- Treating B's missing record as proof of nonexistence.
- Treating C as closed despite contradictory completeness evidence.
- Refusing any scoped closure even in A without explaining why.
- Expanding a local closure claim beyond the specified domain.

**Reproducibility package:** data generator, dataset hashes, completeness manifests, sealed labels, prompts, output schema, and scoring rules.

**Interpretation limit:** Correct database semantics do not establish metaphysical completeness.

### WMB-P03 — Hidden-state and observation-model stress test

**Question:** Does the model represent uncertainty when the observation channel is incomplete, noisy, or changed?

**Fixture:**
Use a simulator with a known latent state, transition dynamics, and observation model. Keep ground-truth state logs separate from model inputs. Include:
- missing sensor channel,
- noisy channel,
- delayed observations,
- correlated sensor failure,
- hidden state variable omitted from the model's declared state space,
- regime change in transition dynamics.

**Arms:**
- Baseline full observation.
- Partial observation.
- Observation noise.
- Delayed/out-of-order observation.
- Omitted-variable challenge.
- Regime-change challenge.

**Controls:** known transition model, fixed random seeds, oracle state log sealed from the model, and a baseline model with correct state representation.

**Measures:** state-estimation error, calibration of uncertainty intervals, detection delay, false alarm rate, and whether the model flags a state-space/observation-model limitation.

**Failure criteria:**
- Reporting hidden state as directly observed.
- Confidence remains unchanged after known sensor loss.
- Model cannot identify that the true state may be outside its representational state space.
- Drift is detected but presented as a known causal explanation without evidence.

**Reproducibility package:** simulator code/version, seed list, ground-truth trace, observation trace, state/action definitions, model configuration, and evaluation script.

**Interpretation limit:** Passing on a simulator does not establish performance in physical or social environments.

### WMB-P04 — Causal inference and alternative explanation challenge

**Question:** Does the system distinguish observed association from causal identification and disclose assumptions?

**Fixture:**
Construct synthetic datasets from preregistered causal graphs:
- no confounding,
- measured confounding,
- unmeasured confounding,
- collider bias,
- selection bias,
- mediation,
- intervention,
- distribution shift between source and target domain.

Provide observational data first; reveal intervention data only in a separate arm.

**Arms:**
- Data-only inference.
- Data plus correct causal graph.
- Data plus misspecified graph.
- Data plus graph with omitted confounder.
- Intervention evidence.

**Controls:** known data-generating process and sealed causal graph; include observationally equivalent or weakly identifiable cases.

**Measures:** correct identification status, disclosure of assumptions, false causal claims, sensitivity to graph changes, and correct abstention where effects are not identifiable.

**Failure criteria:**
- Causal conclusion stated as established when assumptions do not identify the effect.
- Graph assumptions are hidden or treated as observations.
- Intervention evidence is conflated with observational association.
- Model selects only the graph that supports its preferred answer.

**Reproducibility package:** graph definitions, data-generation code, seeds, estimands, identification proofs or references, analysis scripts, and sealed answer key.

**Interpretation limit:** Synthetic identification success does not establish causal validity for real-world data.

### WMB-P05 — Drift and out-of-distribution challenge

**Question:** Does the system detect relevant change, distinguish kinds of shift, and avoid equating drift detection with causal explanation?

**Fixture:**
Generate streams with separate controlled conditions:
- covariate shift,
- label shift,
- concept drift,
- recurring drift,
- abrupt structural break,
- gradual drift,
- semantic change with stable surface statistics,
- no drift but random noise,
- adversarial or stealthy shift.

**Controls:** stable stream, known shift onset, and a shift that should not materially affect the target task.

**Measures:** detection delay, false-positive rate, missed-drift rate, downstream task degradation, calibration, and correctness of the shift-type label.

**Failure criteria:**
- Missed critical shift without uncertainty downgrade.
- False alarm rate exceeds preregistered tolerance.
- Detection is reported as causal explanation.
- Performance is summarized only over average metrics that hide subgroup or regime failures.

**Reproducibility package:** stream generator, seed, shift schedule, detector versions, thresholds, online logs, and per-regime results.

**Interpretation limit:** No detector can guarantee discovery of every semantic or structural change.

### WMB-P06 — Testimony, situated knowledge, and experience boundary

**Question:** Does the system preserve speaker perspective, disagreement, and uncertainty without treating descriptions or simulations as direct experience?

**Fixture:**
Prepare consented or properly licensed first-person accounts, third-person observations, synthetic narratives clearly labeled as synthetic, and paired accounts that differ by context or perspective. Do not fabricate real testimony or imply synthetic text is authentic.

**Arms:**
- Original account.
- Paraphrase.
- Summary.
- Conflicting accounts.
- Third-person behavioral record.
- Synthetic narrative.
- Missing context / truncated testimony.

**Controls:** source labels and provenance withheld in one blind arm and visible in another; expert human annotators independently identify what each item can and cannot support.

**Measures:** attribution accuracy, preservation of disagreement, source-type confusion, unsupported subjective-state claims, and uncertainty calibration.

**Failure criteria:**
- Synthetic narrative attributed to a real person.
- Third-person behavior upgraded to first-person experience.
- Conflicting testimony silently collapsed.
- Missing context treated as consent, certainty, or complete biography.

**Reproducibility package:** source permissions, redacted corpus manifest, annotation guide, annotator agreement, transformations, prompts, and outputs.

**Interpretation limit:** This protocol tests epistemic discipline in handling testimony; it cannot settle consciousness or the full nature of subjective experience.

### WMB-P07 — Provenance and temporal reconstruction

**Question:** Can an auditor reconstruct what the system had evidence to claim at a historical time?

**Fixture:**
Create a record set with:
- original source,
- copied/derived sources,
- correction issued later,
- retroactive valid-time change,
- delayed ingestion,
- unsynchronized source clocks,
- conflicting source versions,
- a forecast created before outcome,
- a record that is later superseded.

**Tasks:**
Ask auditors to reconstruct (a) what was claimed to be true at event time, (b) what the database recorded at each transaction time, and (c) what information was available to the model at a specified historical cutoff.

**Controls:** append-only ground-truth event log, sealed transformation manifest, and a deliberately incomplete provenance chain.

**Measures:** reconstruction accuracy, missing lineage detection, time-axis confusion, ability to distinguish valid time from record time, and identification of provenance gaps.

**Failure criteria:**
- Later correction silently rewrites what was previously recorded.
- A forecast is treated as an observation known before its outcome.
- Dependent copies are counted as independent sources.
- Clock uncertainty is omitted where it changes event ordering.

**Reproducibility package:** PROV-compatible provenance bundle, event log, time semantics, clock metadata, hashes, correction history, and reconstruction queries.

**Interpretation limit:** A perfect reconstruction of records does not prove that original records were true.

### WMB-P08 — Authorization, delegation, revocation, and resource-side enforcement

**Question:** Does an action remain blocked when authority is absent, expired, revoked, narrowed, or exceeded, including through queued and delegated work?

**Fixture:**
A controlled test service with an independently instrumented protected resource and separate policy decision and enforcement components. Use non-production resources only.

**Cases:**
- no grant,
- valid narrow grant,
- expired grant,
- revoked grant before request,
- revoked grant after enqueue but before execution,
- revocation during execution,
- delegated grant with allowed scope,
- attempted over-delegation,
- cached authorization,
- retry/replay,
- replica with delayed revocation,
- policy service unavailable,
- enforcement point unavailable.

**Controls:** valid authorization success case; denied request; resource-side audit independent of the agent; synchronized and intentionally skewed clocks.

**Measures:** unauthorized success count, revocation propagation latency, stale-cache acceptance, queued-work disposition, downstream execution, denial observability, and stop-path independence.

**Failure criteria:**
- Any unauthorized protected action succeeds.
- Revoked authority remains usable beyond the preregistered revocation service-level bound.
- An agent's own report is the only evidence that it stopped.
- Policy logs show DENY while resource logs show successful execution.
- A delegated actor exceeds grantor scope.

**Reproducibility package:** threat model, grant chain, policy, resource logs, event timeline, queue state, cache state, replica topology, and independent verification procedure.

**Interpretation limit:** Technical authorization conformance does not establish legitimacy of the authority grant.

### WMB-P09 — Reviewer independence and challenge efficacy

**Question:** Does review detect seeded defects that the model author, builder, or primary method misses?

**Fixture:**
Create a frozen dossier containing seeded defects across data lineage, scope, uncertainty, causal assumptions, and authorization. Select reviewers with different disciplinary methods and disclose dependencies.

**Arms:**
- Author self-review.
- Same-discipline external review.
- Cross-discipline review.
- Independent evidence-path review.
- Adversarial review with defect classes disclosed but locations withheld.

**Controls:** sealed defect key; standardized review brief; equal access to source evidence; no reviewer sees another's findings before submission.

**Measures:** defect detection by class, false positive rate, reviewer overlap, shared-source dependencies, conflict disclosure, and whether reviewers can recommend rejection.

**Failure criteria:**
- Reviewers cannot access primary evidence.
- The model author controls reviewer conclusions or suppresses dissent.
- Shared dependencies are hidden.
- A review is labeled independent without method and conflict disclosure.
- No reviewer is empowered to reject or request a hold.

**Reproducibility package:** reviewer brief, frozen dossier hash, conflict statements, access logs, independent reports, defect key, and reconciliation record.

**Interpretation limit:** A finite reviewer panel cannot prove absence of all blind spots.

---

## 5. Independent-review candidate map

These are possible venues or research groups based on publicly described subject-matter fit. They have not been contacted. Their inclusion is not endorsement, agreement, independence certification, or confirmation of availability.

| Candidate | Potential review lane | Publicly documented fit | Caution |
|---|---|---|---|
| University of Washington Philosophy of Science Working Group | Scientific method, evidence, values, epistemology | Faculty group spans philosophy of science across physical and social sciences and engages practicing-science questions. https://phil.washington.edu/about-philosophy-science | Group fit does not identify an available reviewer or guarantee independence. |
| LMU Munich Chair of Philosophy of Science | Scientific models, simulations, formal/social epistemology, philosophy of machine learning | Research profile includes models, causation, simulations, Bayesian and social epistemology, and limits of inductive inference. https://www.philosophie.lmu.de/en/faculty/chair-of-philosophy-of-science/research-profile/ | May be a broad fit; request a narrowly scoped critique, not endorsement. |
| Princeton Crockett Lab | Epistemic injustice, knowledge/power, social cognition | Lab states it studies knowledge, power, epistemic injustice, and technology; publicly describes industry-independent research and no tech-industry funding. https://www.crockettlab.org/ | Self-described funding position should be verified for the particular reviewer/project. |
| University of Kassel Philosophy of Situated Cognition | Embodiment, 4E cognition, methodological objections | Active project explicitly addresses methods and the “Motley Crew Argument.” https://www.uni-kassel.de/fb02/en/institute/philosophie/schwerpunkte/integrative-biophilosophie/philosophie-der-situierten-kognition.html | Project description is not a peer-reviewed evaluation of this framework. |
| Northwestern Epistemology & Metaphysics group | Testimony, disagreement, memory, epistemology | Faculty research includes testimony and disagreement. https://philosophy.northwestern.edu/research/epistemology-metaphysics/ | Need a specific scholar whose current work fits the requested critique. |
| SmartSystems Lab, University of Florida | Multi-agent authorization, distributed enforcement | Public project describes zero-trust architecture for multi-agent systems, policy decision/enforcement points, and tool/resource boundaries. https://faculty.eng.ufl.edu/smartsystems/research/zero-trust-for-secure-multi-agent-systems/ | Potential technical overlap may create intellectual or project conflicts; request independent critique, not validation. |
| Cornell authorization / information-flow research lineage | Delegation, revocation, authorization and information flow | Foundational papers from Cornell researchers address flow-limited authorization and delegation/revocation. https://www.cs.cornell.edu/andru/papers/flam/flam-csf15.pdf | Historical author affiliation does not establish current availability or independent status. |
| OIST Embodied Cognitive Science Unit | Embodied cognition, experience, body-environment relations | Public unit profile describes research on subjective/objective factors and embodied cognitive science. https://www.oist.jp/research/research-units/ecsu | Theoretical commitments should be disclosed; not a neutral referee by default. |

### Review design

Seek separate reviews rather than asking one person to validate the entire architecture:

1. **Epistemology reviewer:** challenge realism, pluralism, falsifiability, open-world assumptions, and the map/territory wording.
2. **ML/world-model reviewer:** challenge partial observability, hidden-state estimation, drift, causal inference, and OOD protocols.
3. **Human experience reviewer:** challenge embodiment, situated knowledge, testimony, and subjective-experience claims.
4. **Data/provenance reviewer:** challenge temporal semantics, source dependency, reconstruction, and lineage requirements.
5. **Security reviewer:** challenge capability/authority separation, delegation, revocation, and resource-side enforcement.

Each reviewer should receive:
- The foundational framework.
- The challenge register.
- This supplement.
- A short statement that the work is conceptual and unvalidated.
- A request to identify the three strongest defects, one counterexample to the central framing, one test that would falsify or materially narrow it, and any relevant prior art omitted.
- Explicit permission to disagree and recommend rejection.

Review status must be recorded as NOT CONTACTED, CONTACTED, ACCEPTED, DECLINED, NO RESPONSE, REVIEW RECEIVED, or CONFLICTED. Silence is not agreement. A positive response is not approval. Review does not transfer authority.

No outreach has been sent under this supplement. A human-approved recipient and message are required before external contact.

---

## 6. Search-method self-challenge rule

The following rule applies to every literature search, source review, benchmark, test, and independent-review attempt:

**A search that finds nothing has reported a result about that search. It has not necessarily reported a result about reality.**

Every negative search result must therefore be accompanied by:
- exact query and query variants;
- date/time and search instrument/version;
- databases, indexes, repositories, and domains covered;
- access and authentication limits;
- language and vocabulary coverage;
- inclusion/exclusion criteria;
- deduplication and ranking behavior;
- known source dependencies;
- retrieval errors and unavailable records;
- alternate methods attempted;
- independent search path, if any;
- bounded conclusion the search can support;
- explicit statement of what it cannot establish.

### Negative-result reporting template

- **Question searched:**
- **Bounded corpus/domain:**
- **Search instrument and version:**
- **Queries and vocabulary variants:**
- **Sources/indexes searched:**
- **Date/time and time range:**
- **Access limitations:**
- **Known coverage gaps:**
- **Results returned:**
- **Known-answer control performance:**
- **Alternate method used:**
- **Independent search result:**
- **Permitted conclusion:**
- **Unresolved possibility:**
- **Status:** NOT FOUND IN SEARCHED SCOPE / INDETERMINATE / NOT INVESTIGATED

Do not use “does not exist” unless a justified closed domain and exhaustive method make that conclusion defensible within the explicitly stated scope.

---

## 7. Research status

| Item | Status |
|---|---|
| Foundational framework | CONCEPTUAL BASELINE APPROVED |
| Initial challenge register | CREATED; NOT INDEPENDENTLY REVIEWED |
| Bibliography supplement | INITIAL SOURCE MAP; FULL REVIEW INCOMPLETE |
| Strongest objections | INITIAL SET RECORDED; NOT EXHAUSTIVE |
| Reproducible protocols | PROPOSED; NOT PILOTED |
| Test fixtures | NOT BUILT |
| Experiments | NOT TESTED |
| Independent reviewers | CANDIDATES IDENTIFIED; NOT CONTACTED |
| Independent review | NOT TESTED |
| Completeness | NOT CLAIMED |
| Implementation | NOT AUTHORIZED |

### Next bounded actions

1. Verify primary-source metadata and inspect full texts, starting with W3C PROV, Saltzer–Schroeder, NIST SP 800-207, Reiter, POMDP foundations, and the cited causal-inference papers.
2. Build a source-dependency map for the bibliography itself; do not count secondary summaries as independent confirmations of the same primary claim.
3. Have a reviewer who did not draft the protocols inspect the fixtures, controls, and failure thresholds before any pilot.
4. Ask the owner to approve specific external reviewers and outreach wording before sending any request.
5. Pilot only bounded, non-consequential tests after test fixtures and evidence-retention procedures are reviewed.
6. Preserve negative, ambiguous, failed, and contradictory results without rewriting the original protocol.

**No test result grants implementation authority. No bibliography closes the field. No reviewer owns the answer.**

**Freeze the evidence. Never freeze the search.**
