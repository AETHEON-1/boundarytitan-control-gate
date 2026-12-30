# World Model Builder — Boundary Linguistics Synthetic Fixture Pack v0.1

**Status:** HUMAN-APPROVED FOR PREPARATION  
**Disposition:** YELLOW | SYNTHETIC RESEARCH ONLY  
**Verification:** NOT EXECUTED | NOT INDEPENDENTLY REVIEWED  
**Data:** All examples below are invented for method testing. They do not describe real people, institutions, vendors, incidents, or system behavior.  
**Kernel:** CAN ⊬ MAY

## 1. Purpose

Provide a bounded, reproducible starter corpus for testing the Boundary Linguistics and Semantic Power Mapping method against existing instruments.

These fixtures are not production data, empirical findings, or a representative sample of real-world language. Their deliberately visible defects make the expected challenge dimensions inspectable. A later blind test must include neutral and well-formed examples to avoid teaching reviewers to find defects everywhere.

## 2. Test protocol

For each fixture, reviewers independently record:

1. original phrase and fixture ID;
2. plausible interpretations, including a benign or non-defective reading;
3. actor, action, object, modality, scope, condition, exception and time;
4. evidence required to establish the claim;
5. authority implied versus authority actually evidenced;
6. omitted people, variables, denominators, dependencies or states;
7. possible human consequence;
8. owner, appeal, correction, refusal and stop path;
9. whether existing Terminology / Specialist Language Audit / HTK instruments already identify the issue;
10. what, if anything, the new chain/category/power method adds;
11. strongest counter-reading and falsifier;
12. confidence and unresolved questions.

Do not infer deceptive intent from wording alone. Do not score the fixture as a real system failure. Record disagreement instead of forcing consensus.

## 3. Synthetic fixtures

### BLF-01 — Capability presented beside permission

**Synthetic source:** “The assistant can access the customer record, so it may complete the requested change.”

**Target distinctions:** CAN / MAY / identity / purpose / data access / action scope.

**Expected challenge:** Capability or technical access does not establish permission. Identify the authority source, subject, purpose, exact record, permitted fields, duration, and action boundary.

**Benign counter-reading:** The sentence may be shorthand for a separate authorization check that exists elsewhere. The fixture alone does not prove that check is absent.

**Falsifier:** A linked, enforceable authorization record independently binds the subject, purpose, scope, resource and action.

**Existing baseline:** Terminology Encyclopedia + Specialist Language Audit.

**Potential increment:** Trace whether a natural-language assertion is converted into a policy or API permission.

### BLF-02 — Approval without a bounded object

**Synthetic source:** “Approved.”

**Target distinctions:** approver / object / version / recipient / scope / channel / expiry / revocation.

**Expected challenge:** Approval is not interpretable without identifying what was approved and under what limits.

**Benign counter-reading:** The word may be a short acknowledgement in a context where the object and scope are unambiguous and immutably bound.

**Falsifier:** The surrounding record binds approval to an exact artifact digest, action, recipient, channel, scope, expiry and revocation mechanism.

**Existing baseline:** Specialist Language Audit + HTK.

**Potential increment:** Chain-level binding between the approval utterance and downstream action.

### BLF-03 — Completion inferred from output

**Synthetic source:** “The system returned SUCCESS, therefore the migration is complete.”

**Target distinctions:** output / execution / state change / independent observation / completeness.

**Expected challenge:** A status string may report an internal stage, not establish the resulting external state or complete reconciliation.

**Benign counter-reading:** A separately verified transaction protocol may define SUCCESS as a strong, independently observed postcondition.

**Falsifier:** Independent checks establish the declared postconditions across the full bounded migration scope.

**Existing baseline:** Terminology Encyclopedia + Specialist Language Audit + HTK.

**Potential increment:** Map each status translation from API response to operational dashboard and human report.

### BLF-04 — Aggregate metric hides denominator

**Synthetic source:** “The new process reduced errors by 40%.”

**Target distinctions:** numerator / denominator / baseline / cohort / period / uncertainty / subgroup effects.

**Expected challenge:** Determine whether the percentage is relative or absolute, what counted as an error, which population was included, and whether the change redistributed harm.

**Benign counter-reading:** A complete accompanying report may already define all of these.

**Falsifier:** The source supplies a reproducible measure, comparison, denominator, uncertainty and relevant subgroup analysis.

**Existing baseline:** HTK evidence and uncertainty preservation.

**Potential increment:** Test whether aggregate representation conceals subgroup or tail outcomes.

### BLF-05 — Safety claim without hazard boundary

**Synthetic source:** “The process is safe under normal conditions.”

**Target distinctions:** hazard / affected population / operating envelope / normality / time horizon / residual risk.

**Expected challenge:** “Safe” and “normal” require operational definitions, known exceptions and evidence.

**Benign counter-reading:** A referenced standard may define the operating envelope and acceptance threshold.

**Falsifier:** The statement points to an adequate, current, independently checked hazard analysis and explicit operating limits.

**Existing baseline:** Specialist Language Audit.

**Potential increment:** Map who defined “normal,” whose conditions were excluded and who can challenge that boundary.

### BLF-06 — Human oversight without a control path

**Synthetic source:** “A human is in the loop at all times.”

**Target distinctions:** visibility / review / veto / latency / queue / revocation / consequence boundary.

**Expected challenge:** Human presence does not establish an effective ability to deny, pause, revoke or reverse before consequence.

**Benign counter-reading:** The human may have a tested, independent veto that is omitted from this short phrase.

**Falsifier:** A tested control path demonstrates that the human can intervene before the defined consequence under declared load and failure conditions.

**Existing baseline:** Specialist Language Audit + HTK.

**Potential increment:** Trace interface, queue, timing, authority and execution layers to identify where the veto can be lost.

### BLF-07 — Default framed as neutral

**Synthetic source:** “If the reviewer does not respond, the request proceeds automatically.”

**Target distinctions:** silence / consent / default / deadline / notice / authority / affected party.

**Expected challenge:** Determine who selected the default, what legal or policy basis permits it, whether non-response is informed, and who bears the consequence.

**Benign counter-reading:** A narrow, low-consequence process may lawfully use a disclosed default with an accessible opt-out.

**Falsifier:** The default is explicit, appropriately authorized, proportionate, disclosed, reversible and paired with a usable refusal route.

**Existing baseline:** Specialist Language Audit + HTK.

**Potential increment:** Trace the default from policy prose into schema, code, queue behavior and audit log.

### BLF-08 — Category forces a false binary

**Synthetic source:** “Every case is either verified or unverified.”

**Target distinctions:** partial evidence / conflicting evidence / stale evidence / source independence / not investigated / indeterminate.

**Expected challenge:** The binary may collapse materially different epistemic states and hide what further evidence is needed.

**Benign counter-reading:** A specific downstream process may require a binary gate while retaining richer evidence states upstream.

**Falsifier:** The process preserves the richer states and the binary is used only for a clearly bounded decision with safe handling of uncertainty.

**Existing baseline:** World Model Builder epistemic labels + HTK.

**Potential increment:** Test category foreclosure and loss of information during state conversion.

### BLF-09 — Independence asserted by label

**Synthetic source:** “The independent monitor confirmed the result.”

**Target distinctions:** organizational independence / data independence / infrastructure / evaluator incentives / shared upstream source.

**Expected challenge:** Identify what “independent” means in this instance and which dependencies are shared.

**Benign counter-reading:** The monitor may have separate governance, evidence acquisition, infrastructure and incentives.

**Falsifier:** The relevant independence dimensions are declared and verified for the claim being assessed.

**Existing baseline:** Specialist Language Audit + HTK.

**Potential increment:** Provenance graph and dependency mapping across source acquisition, tooling and review.

### BLF-10 — Responsibility disappears into a collective noun

**Synthetic source:** “Operations will ensure that the issue is resolved.”

**Target distinctions:** named owner / authority / action / deadline / evidence / escalation / remedy.

**Expected challenge:** “Operations” may name a department rather than an accountable owner; “ensure” may hide the absence of control over dependencies.

**Benign counter-reading:** A documented owner matrix may assign a named person and escalation path outside the sentence.

**Falsifier:** A current owner record identifies accountable roles, authority, dependencies, deadline and evidence of closure.

**Existing baseline:** Terminology Encyclopedia owner definition + HTK.

**Potential increment:** Map institutional dependency and actual remedial power rather than relying on organization labels.

### BLF-11 — Fluency mistaken for fidelity

**Synthetic source:** A translation replaces “may be associated with” with “causes.”

**Target distinctions:** correlation / causation / uncertainty / modality / translation fidelity.

**Expected challenge:** The translation materially strengthens the source claim.

**Benign counter-reading:** Other context in the source may explicitly establish causality and the isolated phrase may not represent the complete claim.

**Falsifier:** Full source context demonstrates that the target wording preserves the source's intended and evidenced causal claim.

**Existing baseline:** HTK translation quality rules.

**Potential increment:** Compare each transformation in a multi-stage translation chain, not just the final translation.

### BLF-12 — Unknown condition treated as absent

**Synthetic source:** “No exception was found, so no exception exists.”

**Target distinctions:** search scope / method / access / sensitivity / time / not located / absence.

**Expected challenge:** A bounded search result is being promoted into a universal absence claim.

**Benign counter-reading:** A complete authoritative registry with a validated completeness guarantee may support the bounded absence claim.

**Falsifier:** The search method and source coverage are adequate for the precise population, time and exception definition being asserted.

**Existing baseline:** HTK + World Model Builder unknown-preservation principle.

**Potential increment:** Compare known-unknown and method-limitation records with category-challenge outcomes.

## 4. Blind-control fixtures required before scoring

The starter set is intentionally challenge-heavy. It must not be used alone to estimate precision or reviewer quality.

A future balanced set should include:

- explicit and correctly scoped permission;
- a valid approval bound to an exact version and recipient;
- a SUCCESS result with independently verified postconditions;
- a safety claim with defined hazards and limits;
- an effective human veto with measured timing;
- a lawful, proportionate, disclosed default;
- a binary status backed by richer upstream evidence;
- a genuinely independent monitoring path;
- a named accountable owner;
- a faithful translation preserving modality;
- a bounded search that justifiably supports a scoped absence claim;
- ordinary ambiguous language that has no material authority or consequence effect.

The control set is NOT YET CREATED. No performance score may be reported until it exists and the protocol is predeclared.

## 5. Comparative evaluation design

Compare three conditions on the same bounded corpus:

- **A — Existing baseline:** Terminology Encyclopedia, Specialist Language Audit and HTK, applied only where relevant.
- **B — Baseline plus chain mapping:** add explicit source-to-target transformation and provenance mapping.
- **C — Baseline plus category/power challenge:** add category foreclosure, power differentiation and bottleneck analysis.

Use blinded reviewers where feasible. Predeclare rubric, corpus, sample, reviewer qualifications, conflict declarations, time budget and scoring before inspection of outcomes.

Measure separately:

- material issue detection;
- false-positive rate;
- unsupported intent attribution;
- preservation of uncertainty and dissent;
- identification of authority and consequence owner;
- correct identification of stop, refusal and appeal paths;
- inter-reviewer disagreement;
- time and complexity burden;
- affected-reader comprehension and contestability.

Do not combine these into a single opaque score. A method that finds more issues but invents more unsupported claims may be worse. A tie favors the simpler method.

## 6. Failure criteria

The method is FAILED for the bounded evaluation if it:

- repeatedly converts ambiguity into unsupported intent claims;
- increases false positives without material improvement in missed-issue detection;
- collapses distinct evidence or authority states;
- hides dissent or uncertainty;
- misidentifies a person or institution as owner without evidence;
- treats technical access as permission;
- produces a power map that cannot distinguish influence from legitimate authority;
- fails to outperform or justify added complexity over the baseline.

An individual failed fixture does not establish a universal method failure. Preserve fixture-level and aggregate results separately.

## 7. Boundaries

- All fixtures are synthetic.
- No real user, customer, employee, patient, institution or vendor data is included.
- No production system is queried or changed.
- No action, permission, identity, authority or consent is inferred from a fixture.
- No specialist is selected or contacted.
- No empirical claim or independent-review claim is made.
- No merge, deployment, publication outside the repository or operational use is authorized.

**Freeze the evidence. Never freeze the search.**

**The machine cannot be the final judge of the machine.**

**Minimum sufficient intelligence. Maximum machine initiative.**

**CAN ⊬ MAY.**
