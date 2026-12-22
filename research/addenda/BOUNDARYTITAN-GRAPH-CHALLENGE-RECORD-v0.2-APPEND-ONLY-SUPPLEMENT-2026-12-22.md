# BoundaryTitan Repository Connectivity and Backlog Diagnostic
## Graph Challenge Record v0.2: Append-Only Review Supplement

**Status:** YELLOW | AUDIT ONLY  
**Relationship to v0.1:** Append-only supplement  
**Baseline:** BoundaryTitan Repository Connectivity and Backlog Diagnostic v0.1  
**Original challenge record:** Graph Challenge Record v0.1 (WritingBlock id 73184; conversation artifact)  
**Approval:** Human approval to implement and synchronize this supplement, including a GitHub review PR and corresponding WordPress public article, recorded 2026-12-22.  
**Authority boundary:** This approval does not authorize schema adoption, edge promotion, repository-wide implementation, merge, deployment, or any other consequence beyond the specified branch/PR and publication actions.

---

## 1. Purpose and preservation rule

This supplement records additional adversarial findings arising from review of Graph Challenge Record v0.1.

It does not replace, rewrite, silently correct, or supersede the original diagnostic or its 26 edge dispositions.

The following remain frozen:

- The original v0.1 diagnostic wording and edge order.
- All 18 original edge dispositions.
- All 8 proposed-edge dispositions.
- The seven original graph-level findings, GCH-01 through GCH-07.
- The original evidence and verification boundaries.
- The original source and retrieval limitations.

This supplement adds findings and methodological proposals only.

**Preservation rule:** Corrections, disagreements, and later evidence must be appended with provenance. Historical findings must remain recoverable.

## 2. GCH-08: Classification-axis conflation

**Finding:** The v0.1 challenge record uses a relatively flat collection of evidence labels and verification states to describe questions that belong to different classification dimensions.

### 2.1 Failure mode

The following questions are distinct:

1. What is being claimed?
2. Who or what originated the claim?
3. What evidence supports it?
4. What relationship is asserted?
5. During what period is the relationship valid?
6. What verification has actually occurred?

A single classification field cannot reliably answer all six.

For example:

- A document can assert an intended dependency.
- A source inspection can observe an import relationship without establishing the author's intended architecture.
- A runtime test can observe a dependency that is absent from documentation.
- A once-valid relationship can become stale after a change.
- A documented relationship can remain untested.

Treating these as sibling evidence labels risks concealing rather than resolving their differences.

### 2.2 Disposition

**SUPPORTED** as a methodological concern visible in the supplied review record.

**NOT TESTED** against a formal graph implementation or complete repository-wide data model.

**INDETERMINATE** as to whether every existing repository artifact exhibits this problem.

### 2.3 Required challenge

Any future graph representation should demonstrate that claim origin, evidence basis, relationship semantics, temporal validity, and verification status can be recorded independently.

This is a design requirement for further investigation, not an adopted schema.

## 3. Orthogonal taxonomy proposal

The following is a candidate multidimensional classification model.

It is deliberately provisional.

| Dimension | Question | Candidate values |
|---|---|---|
| Claim origin | Where did the assertion originate? | AUTHOR_DECLARED, INVESTIGATOR_INFERRED, EXTERNAL_ASSERTION |
| Evidence basis | What supports the assertion? | DOCUMENTARY, STRUCTURAL_OBSERVATION, RUNTIME_OBSERVATION, TEST_RESULT, TESTIMONY |
| Relationship semantics | What connection is asserted? | GOVERNS, REFERENCES, DEPENDS_ON, IMPLEMENTS, TESTS, ROUTES, COORDINATES_WITH, COUPLED |
| Temporal validity | What is its time status? | CURRENT, STALE, SUPERSEDED, TEMPORALLY_UNKNOWN |
| Verification | What has actually been established? | NOT_TESTED, INDETERMINATE, FAILED, ESTABLISHED |

### 3.1 Interpretation constraints

**Claim origin is not evidence quality.** An author assertion may be supported by strong evidence or remain unverified.

**Evidence basis is not verification status.** Observing a structural relationship does not automatically establish its intended meaning or operational effect.

**Relationship semantics are not authority.** A graph edge describing a dependency does not authorize the dependent operation.

**Temporal validity is not historical truth.** SUPERSEDED does not mean the relationship never existed. STALE means current validity requires reassessment.

**Verification is scoped.** ESTABLISHED must identify exactly what was established, under which conditions, and by what evidence.

### 3.2 UNKNOWN refinement

UNKNOWN should not become an unrestricted catch-all.

Candidate reason codes:

- NOT_INSPECTED
- SOURCE_UNAVAILABLE
- RETRIEVAL_FAILED
- INSUFFICIENT_EVIDENCE
- CONFLICTING_EVIDENCE
- SCOPE_UNDEFINED
- TEMPORAL_STATUS_UNKNOWN

These codes describe why a conclusion cannot presently be reached. They do not imply the same underlying failure.

### 3.3 Supersession handling

A relationship that becomes obsolete must retain its historical record.

A future implementation should distinguish:

- Historical validity.
- Current validity.
- Date or version at which supersession occurred.
- Evidence supporting the transition.
- Whether dependent records require reassessment.

No existing edge is reclassified as STALE or SUPERSEDED by this proposal.

## 4. Four amended falsification tests

The original ten falsification requirements remain intact. The following amendments strengthen four areas without replacing the original tests.

### 4.1 Type integrity: primary and secondary relationship facets

**Original concern:** Relationship types can overlap or conceal different semantics.

**Additional requirement:**

A relationship may have multiple facets. The representation must distinguish its primary semantic purpose from secondary attributes.

Example:

An artifact may both govern and reference another artifact. Those are not necessarily mutually exclusive facts, but neither should silently substitute for the other.

**Falsification test:**

- Identify relationships with overlapping meanings.
- Record primary and secondary facets separately.
- Test whether two reviewers can recover the same relationship semantics.
- Identify cases where a single edge conceals multiple independently falsifiable claims.

**Failure condition:** The representation forces an unsupported single interpretation or merges distinct claims without preserving their separate evidence.

**Status:** PROPOSED | NOT TESTED.

### 4.2 Temporal integrity: endpoint-change impact assessment

**Original concern:** A relationship may become invalid or uncertain when either endpoint changes.

**Additional requirement:**

An endpoint update should trigger an impact assessment when it could affect the relationship's meaning.

The default response to a potentially material change is:

**INDETERMINATE | RE-CHECK REQUIRED**

It is not automatic deletion, automatic failure, or automatic preservation.

**Falsification test:**

- Record endpoint versions and relationship provenance.
- Change one endpoint while holding the other constant.
- Determine whether the relationship remains valid.
- Repeat with changes to the other endpoint.
- Preserve the evidence supporting continued validity, invalidation, or uncertainty.

**Failure condition:** A potentially invalidated relationship remains silently classified as current without reassessment.

**Status:** PROPOSED | NOT TESTED.

### 4.3 Independent review: independence of evidence and consequence ownership

**Original concern:** A second reviewer or different label does not automatically establish independent assurance.

**Additional requirement:**

Independent review should examine:

- Separate initial evidence collection.
- Independent initial interpretation.
- Shared dependencies and conflicts of interest.
- Separate ownership of consequential decisions.
- Preservation of disagreements.
- Reproducibility of the review process.

A staged review is proposed:

1. Independent first-pass inspection.
2. Separate recording of conclusions and uncertainty.
3. Controlled sharing of evidence.
4. Reconciliation of disagreements.
5. Preservation of unresolved differences.

Complete evidence isolation is not mandatory in every stage. Independent first-pass work followed by controlled evidence sharing can provide stronger reproducibility.

**Falsification test:**

Determine whether a reviewer can independently reach, challenge, or reject a conclusion without relying on the original investigator's interpretation.

**Failure condition:** Review independence depends only on reviewer identity or a different classification label, while evidence access, assumptions, or consequence authority remain undisclosed.

**Authority boundary:** Independent review does not confer permission to approve, deploy, merge, or certify.

**Status:** PROPOSED | NOT TESTED.

### 4.4 Retrieval reproducibility: failure classification and controlled replay

**Original concern:** Retrieval failures may be confused with missing source material or transient service problems.

**Additional requirement:**

Preserve the original request, response, timestamp or interaction context, and failure output before attempting recovery.

Conduct bounded retries using:

- The same request and parameters.
- A narrower request.
- An independently isolated resource request.
- A controlled alternative retrieval method, where available.

Distinguish:

- PATH_NOT_FOUND
- ACCESS_DENIED
- TRANSIENT_SERVICE_FAILURE
- OUTPUT_TRUNCATION
- ORCHESTRATION_FAILURE
- SOURCE_STATE_CHANGED
- UNKNOWN_FAILURE

These are candidate operational classifications, not an assertion that every failure can always be diagnosed.

**Falsification test:**

Determine whether the observed failure is reproducible and whether the recovery changes the result.

Preserve the original failure and every materially different retry result.

**Failure condition:** A successful retry silently replaces the original failure, or a single 404 or truncation is generalized beyond the exact request and scope tested.

**Status:** PROPOSED | NOT TESTED.

## 5. Cross-cutting safeguards

The amendments introduce no authority expansion.

The following constraints continue to apply:

- CAN ⊬ MAY.
- The machine cannot be the final judge of the machine.
- Documentary evidence is not runtime proof.
- Runtime observation is not universal assurance.
- Retrieval recovery does not erase retrieval failure.
- Historical validity does not establish current validity.
- A relationship classification does not authorize action.
- Delegation transfers work, not jurisdiction.
- No completeness claim may exceed the declared inspection boundary.

## 6. Impact on GCH-01–GCH-07

The seven original findings remain preserved.

This supplement qualifies their interpretation:

| Finding | Supplementary qualification |
|---|---|
| GCH-01 | Publish the baseline grouping rules before asserting definitive conflation. |
| GCH-02 | Define overlap, primary facets, and composition before adopting relationship vocabulary. |
| GCH-03 | Distinguish graph nodes from aggregate scopes and external references. |
| GCH-04 | Investigate undocumented runtime coupling as well as undocumented intent. |
| GCH-05 | Permit evidence-supported coupled or bidirectional relationships. |
| GCH-06 | Preserve temporal ranges and lineage, not only point-in-time identifiers. |
| GCH-07 | Measure coverage within declared sampling boundaries without claiming universal completeness. |

No original disposition is silently changed.

## 7. Verification and authority ledger

| Item | Disposition |
|---|---|
| GCH-08 | SUPPORTED as methodological concern |
| Orthogonal taxonomy | PROPOSED |
| UNKNOWN reason codes | PROPOSED |
| Temporal supersession handling | PROPOSED |
| Amended type-integrity test | PROPOSED |
| Amended temporal-integrity test | PROPOSED |
| Amended independent-review test | PROPOSED |
| Amended retrieval-reproducibility test | PROPOSED |
| Formal schema implementation | NOT AUTHORIZED |
| Repository-wide adoption | NOT ESTABLISHED |
| Runtime validation | NOT TESTED |
| Repository state | NOT RE-QUERIED |
| Repository modifications outside this approved branch artifact | NONE |
| Merge and deployment | NOT AUTHORIZED |
| WordPress synchronization | Separately authorized by human approval; publication record must be linked after completion |

## 8. Final disposition

**YELLOW | APPEND-ONLY REVIEW SUPPLEMENT | BASELINE PRESERVED**

Graph Challenge Record v0.2 adds one methodological finding, proposes an orthogonal taxonomy, and strengthens four falsification tests.

It does not establish that the proposed taxonomy is complete, that the relationship vocabulary is mutually exclusive, or that any implementation satisfies these requirements.

The original v0.1 record remains the historical baseline. Any later adoption, correction, implementation, or verification requires its own evidence and authorization.

**Freeze the evidence. Never freeze the search.**

**CAN ⊬ MAY.**
