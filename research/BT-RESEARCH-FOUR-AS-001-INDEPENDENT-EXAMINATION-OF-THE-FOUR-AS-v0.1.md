# BT-RESEARCH-FOUR-AS-001 | Independent Examination of the Four As for Frontier AI Governance

**Record ID:** BT-RESEARCH-FOUR-AS-001  
**Version:** 0.1  
**Date:** 2027-01-01  
**Baseline:** `main` at `237ce6f322cb4c7d785348b06d50caecb398bd80`  
**Working branch:** `research/four-as-governance-audit-2027-01-01`  
**Status:** YELLOW / STATIC RESEARCH AUDIT RECORDED / INDEPENDENT CHALLENGE PENDING  
**Authority:** Research record only. No doctrine amendment, implementation, test admission, merge, publication, deployment, or certification is authorized by this document.

## 1. Purpose

Examine the Four As framework proposed by Kirti Prakash and Ian van der Linde in *Beyond the AI slowdown: the four As for governing frontier AI* (AI and Ethics, published 2026-10-29; DOI: [10.1007/s43681-026-01449-w](https://doi.org/10.1007/s43681-026-01449-w)) against the existing BoundaryTitan Control Gate architecture, constitutional invariants, and research records.

The purpose is not to adopt the Four As, claim novelty, or create a parallel governance architecture. It is to determine:

1. Which concerns the framework distinguishes.
2. Which of those concerns are already represented in BoundaryTitan.
3. Where the framework may expose a meaningful analytical or evidence gap.
4. What evidence could falsify the proposed gap.
5. Whether the framework adds useful diagnostic structure without displacing existing doctrine or lanes.

The Earth.com report is secondary context, not the controlling source. The Springer article is the primary source for the framework's definitions and stated limitations.

## 2. Source and method record

### 2.1 Primary external source

Prakash, Kirti, and Ian van der Linde. “Beyond the AI slowdown: the four As for governing frontier AI.” *AI and Ethics* 6, article 620 (2026). Published 2026-10-29. DOI: [https://doi.org/10.1007/s43681-026-01449-w](https://doi.org/10.1007/s43681-026-01449-w).

The authors distinguish four ethical loci:

- **Action:** operational control over consequential AI behaviour.
- **Access:** who may obtain or exercise potentially harmful capabilities.
- **Authority:** which consequential judgements may legitimately be delegated to AI.
- **Allocation:** systemic distribution of benefits, burdens, opportunities, and power.

The paper treats the loci as analytically distinct but potentially co-occurring. Its stated purpose is governance matching: connect the locus of an ethical obligation to constraints, control authorities, failure signals, and corrective responses. It also identifies governance mismatch and cross-locus effects.

### 2.2 Source limitations

The paper describes itself as a conceptual governance framework. It does not report a dataset or an empirical validation of the framework's effectiveness. Its case mappings are qualitative; they are not a probability/severity ranking. The authors state that the Four As are not an exhaustive inventory of AI harms and that several loci may apply to one case.

Accordingly, this audit does not treat the paper as proof that its framework works, is complete, is novel, or is superior to existing governance methods.

### 2.3 Repository evidence inspected

The static repository review used the GitHub repository interface and inspected the following main-branch baseline materials:

- `01-PROJECT-CONSTITUTION.md` (C-01 through C-18).
- `02-CANONICAL-SOURCE-HIERARCHY.md`.
- `README.md` and `REPO-INDEX.md`.
- `CURRENT-REPOSITORY-MANIFEST.json` (metadata and current-tree record).
- `research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md`.
- `research/BT-MSI-001-MINIMUM-SUFFICIENT-INTELLIGENCE-OBSERVABILITY-BENCHMARK-v0.1.md`.
- `research/KNOWLEDGE-PRESERVATION-AND-SOVEREIGNTY-STANDARD-v0.1.md`.
- GitHub issues #127, #131, #162, #169, #174, #175, #189, and #260.
- Open draft PR #331, inspected as a separate, non-main review artifact.

This was a bounded static review, not a repository-wide exhaustive crawl. The absence of a result in a search response is not evidence that no relevant record exists. No checkout, package installation, code execution, tests, dynamic probing, external outreach, or independent human review was performed.\n\n**Pre-existing manifest discrepancies observed during this audit:**

- Baseline `CURRENT-REPOSITORY-MANIFEST.json` contains 396 file entries.
- GitHub Actions run [53191784245](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/53191784245) reported four tracked-file digest/size drifts: `03-DOCTRINE-INVARIANT-REGISTER.md`, `19-TRACEABILITY-LEDGER.md`, `public-outreach-log/README.md`, and `source-manifest.csv`.
- The same run reported twelve tracked files missing from the manifest: `FRICTION-GOVERNING-PRINCIPLE-v0.1.md`; `encyclopedia-of-chaos/2026-12-26-operational-enforcement-investigation-stopping-point.md`; `research/BT-SI-FORCE-XREF-2026-12-22-v0.1.md`; `research/KNOWLEDGE-PRESERVATION-AND-SOVEREIGNTY-STANDARD-v0.1.md`; `research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md`; `research/candidates/BT-CEaaS-IR-CHALLENGE-001-independent-blind-routing-v0.1.md`; `research/candidates/BT-CEaaS-IR-CHALLENGE-001-outreach-status-2026-12-27.md`; `research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md`; `research/evidence/BT-EXTRACT-REPORT-PROVENANCE-RECONCILIATION-2026-12-27.md`; `research/evidence/BT-METR-20261222-specialist-handoff-ledger-v0.1.md`; `research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md`; and `research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md`.
- These paths are outside this PR's changed-file set. The verifier did not report the new Four As record as missing or drifted.
- This audit preserves the discrepancies and does not silently repair unrelated baseline entries. The new audit record is included in the manifest on this branch.

**CI disposition for run 53191784245:** typecheck PASS; Jest 36 suites / 112 tests PASS; Python 16 tests PASS; `npm run verify:state` FAIL due to the listed manifest discrepancies. The workflow's synthetic Foundry reproduction step was skipped.\n

## 3. Four-As crosswalk against existing BoundaryTitan material

| Four As locus | Existing BoundaryTitan representation | Audit assessment | Remaining question |
|---|---|---|---|
| Action | Constitution C-10 and C-11 require named external authority and an effective stop path outside the acting system; C-15 requires owner, evidence, consequence, reversibility, stop path, approval state, and veto identification. Existing work covers revocation, enforcement, composition, and consequence-path dominance. | **Substantially represented as doctrine and research requirements. Not established as universal operational enforcement.** | For each consequential path, what independent evidence proves interruption, redirection, denial, or containment before irreversible effect? |
| Access | Permission and authority models; authorization machinery; credential and delegation challenges; #127, #149 references in the repository's research network, and #175 on permission surviving the permission-giver. | **Represented, with a clear distinction between capability possession and current permission. Operational coverage remains scope-dependent.** | Who sets access criteria, under what legitimate authority, with what review/appeal, and how are copied, inherited, delegated, or downstream capabilities covered? |
| Authority | Constitutional C-01 through C-18; especially C-02, C-03, C-04, C-05, C-07, C-10, C-11, C-12, C-14, C-15, and C-18. Sigma/authority research asks for origin, scope, transport, composition, revocation, and external enforcement. | **Direct and extensive doctrinal overlap.** BoundaryTitan already separates capability, permission, authorization, release, execution, and legitimacy questions. | A named external authority and a working stop mechanism do not, by themselves, prove that the authority's own jurisdiction, delegation, or decision is legitimate. What source establishes that legitimacy, and who can contest it? |
| Allocation | Consequence Receipt and consequence-owner work; #169 examines private obligation/public loss absorption and financial systemic risk; #189 examines infrastructure failure and public loss; #260 maps cross-service dependency and consequence propagation; knowledge-preservation standard requires attention to absent communities and legitimate custodians. | **Partially represented. This is the most promising additional diagnostic emphasis, but not an empty field.** | Does the current system explicitly examine cumulative, cross-deployment distribution of benefits, burdens, opportunity, exclusion, and power, including affected nonparticipants and groups with little influence over deployment? |

### 3.1 Action is not a new BoundaryTitan lane

The Four As' Action locus aligns with the existing external-brake and enforcement problem. The repository already distinguishes a stop request from enforcement, observation, containment, and recovery. A Four-As label must not be mistaken for proof that the brake exists or works.

### 3.2 Access is not identical to Authority

Access concerns who can obtain or exercise a capability and under what conditions. Authority concerns which consequential judgements may legitimately be delegated. A person may legitimately possess a tool without being authorized to make a particular decision with it; a system may be technically controllable while its access conditions remain unjustified. These distinctions are compatible with the existing capability/permission/authority separation.

### 3.3 Authority has a recursive legitimacy problem

BoundaryTitan's Constitution requires an external authority structure before consequence-bearing action and an effective stop path outside the acting system. That is a necessary architectural boundary, not a self-authenticating source of legitimacy.

A control authority can itself exceed jurisdiction, rely on defective delegation, exclude affected parties, or lack a valid basis for its decision. The Four As paper also distinguishes effective control from ethical legitimacy. The combined challenge is therefore:

**Who can still say no to the authority that is supposed to stop the system, and on what legitimate basis?**

This is a research question, not a finding that any particular institution lacks legitimacy.

### 3.4 Allocation is broader than an individual consequence receipt

A consequence receipt can identify a consequence, owner, affected surface, reversibility, evidence, and stop path for a bounded action. That does not automatically measure cumulative distribution across a population, sector, supply chain, or multiple deployments.

The potential gap is not “BoundaryTitan has no allocation work.” Existing issue #169 and other records directly address loss allocation and systemic consequences. The narrower gap is whether those case-specific methods are assembled into a repeatable, cross-deployment examination of:

- who receives benefits and who bears costs or risks;
- who gains or loses opportunity, bargaining power, access, or control;
- whether burdens are concentrated among people who did not choose or meaningfully influence deployment;
- whether aggregate adoption creates concentration or dependency not visible in an individual deployment;
- whether affected people and communities have standing, representation, access to evidence, and an effective route to contest;
- how the distribution changes over time and across generations.

These are candidate research dimensions, not an adopted new lane or mandatory implementation schema.

## 4. Cross-locus displacement and governance matching

The paper's strongest additional diagnostic contribution may be its explicit warning that an intervention aimed at one locus can create or intensify a concern at another.

Examples of testable displacement hypotheses:

1. **Action → Access:** a restrictive control architecture may reduce operational risk while concentrating access to powerful capabilities among a small set of institutions.
2. **Access → Allocation:** access restrictions may reduce misuse while entrenching incumbent advantage or excluding smaller institutions and affected communities from beneficial capability.
3. **Authority → Allocation:** delegating decisions to an institutionally authorized system may still distribute errors, burdens, or recourse costs disproportionately.
4. **Allocation → Action:** attempts to distribute capability more widely may increase the number of consequential execution paths and make effective intervention harder.
5. **Action → Authority:** a technically effective stop mechanism may be controlled by an institution whose jurisdiction or decision legitimacy is contested.
6. **Access → Authority:** possession of a capability may be incorrectly treated as permission to make decisions that require a distinct authority source.

These examples are hypotheses for examination, not claims that the effects necessarily occur.

BoundaryTitan already examines compositional effects and cross-system dependencies. The possible addition is an explicit **cross-locus displacement check** in research analysis: state the primary locus, identify secondary loci, record the intervention, and ask which other locus may be worsened, displaced, or left unaddressed. This can be tested as a research method before any implementation proposal is considered.

## 5. Independent challenge questions

The Four As should be challenged rather than adopted as a closed taxonomy.

1. **Distinctness:** Can each locus be independently identified in real cases, or do the categories overlap so heavily that the distinction adds little practical value?
2. **Governance matching:** Does assigning a primary locus reliably improve selection of a proportionate control, or does it merely relabel familiar concerns?
3. **Allocation measurement:** Which observable indicators can distinguish actual distributional effects from rhetoric, forecast, or institutional assertion?
4. **Affected-party representation:** Who identifies the affected population, and can people outside the deploying institution challenge the framing?
5. **Authority origin:** What establishes the legitimacy, scope, and limits of the institution or person designated as control authority?
6. **Cross-locus effects:** Can reviewers identify adverse displacement before deployment, and how are unexpected effects recorded afterwards?
7. **Counterexamples:** What cases show that resolving one locus does in fact resolve another, contrary to the framework's independence test?
8. **Omissions:** Which ethical loci, rights, harms, or institutional relationships are not adequately represented by the Four As?
9. **Contestability:** Can an independent reviewer reject the Four As categories, the case mapping, the evidence, or the framework's relevance without losing the protections afforded to supporting evidence?
10. **Falsifiability:** What evidence would demonstrate that the framework's diagnostic classification did not improve governance decisions or identify a material issue missed by the prior method?

## 6. Evidence needed before any stronger claim

A later empirical examination should use a bounded and preregistered sample of cases. It should not infer effectiveness from the conceptual paper or from retrospective examples selected by its authors.

Minimum evidence requirements:

- a frozen case-selection rule and explicit denominator;
- original source records and provenance, not only summaries;
- a distinction between documented event, institutional claim, bounded inference, and open question;
- an independently challengeable mapping of each case to one or more loci;
- competing classifications and negative cases;
- evidence of the actual governance intervention, named authority, and observed response;
- distributional evidence for Allocation, disaggregated where lawful and ethically appropriate;
- a record of affected parties who are absent from the evidence or decision process;
- a method for identifying cross-locus displacement;
- independent review that can reject the framework, the mapping, or the proposed interpretation.

The Four As framework should be considered useful only if it improves diagnosis, evidence selection, or governance matching under independent challenge. A new label or completed table is not an effectiveness result.

## 7. Repository continuity and related records

The following existing records should be reused rather than duplicated:

- [Constitution](../01-PROJECT-CONSTITUTION.md): controlling invariants and human release authority.
- [Canonical Source Hierarchy](../02-CANONICAL-SOURCE-HIERARCHY.md): prevents a research translation from silently becoming doctrine.
- [Knowledge Preservation and Sovereignty Standard](./KNOWLEDGE-PRESERVATION-AND-SOVEREIGNTY-STANDARD-v0.1.md): interpretive independence, affected communities, custody, and the distinction between discovery and authority.
- [BT-SI-FORCE-XREF-2026-12-22](./BT-SI-FORCE-XREF-2026-12-22-v0.1.md): authority-to-enforcement gaps and the need to distinguish legal authority from operational control.
- [BT-MSI-001 research protocol](./BT-MSI-001-MINIMUM-SUFFICIENT-INTELLIGENCE-OBSERVABILITY-BENCHMARK-v0.1.md): independent reference evidence and evaluator separation.
- [Issue #127](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/127): independently test the enforcement arrow.
- [Issue #131](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/131): compositional falsification.
- [Issue #169](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/169): financial law and systemic loss allocation.
- [Issue #174](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/174): independent adversarial evaluation.
- [Issue #175](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/175): permission surviving the permission-giver.
- [Issue #189](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/189): infrastructure failure and public loss.
- [Issue #260](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/260): cross-service dependency and consequence propagation.
- [PR #331](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/331): separate draft for repository-wide kernel crosswalk and composed-system challenge. Its branch is not part of the audited main baseline.

## 8. Omissions and adversarial pass

### What this audit may have missed

- Additional repository records may address distribution, participation, power concentration, or allocation more directly than the sampled records.
- The current search interface and bounded file sample do not prove repository-wide absence.
- The external paper's references and cases were not independently re-investigated as separate incident studies.
- No affected community, regulator, independent governance scholar, or distributional-economics reviewer was consulted.

### What could be misunderstood

- The Four As are not four mutually exclusive risk buckets.
- Allocation is not merely compensation after harm; it includes benefits, burdens, opportunity, and power.
- A named owner is not necessarily a legitimate authority.
- A working stop path does not settle the legitimacy of the institution controlling it.
- A qualitative case mapping does not demonstrate predictive validity or governance effectiveness.
- A gap in the reviewed documents is not proof that a control or practice does not exist elsewhere.

### What this audit must not overstate

- It does not establish that the Four As are novel, complete, validated, or superior.
- It does not establish that BoundaryTitan already operationally enforces Action, Access, or Authority.
- It does not establish that BoundaryTitan has no Allocation capability.
- It does not establish that the Four As framework is incompatible with BoundaryTitan.
- It does not justify a new constitutional lane, doctrine change, implementation, test, or deployment.

## 9. Bounded disposition

**Finding:** The Four As provide a useful external diagnostic crosswalk, not a replacement architecture.

**Strongest overlap:** Action, Access, and Authority map substantially to existing BoundaryTitan doctrine and research concerns. Their operational effectiveness remains unproven in the reviewed evidence.

**Most useful additional emphasis:** Allocation, particularly cumulative and systemic distribution across deployments, affected populations, opportunity, burden, and power. Existing work already addresses parts of this field, so the claim is a possible integration and measurement gap, not an absence claim.

**Potential methodological contribution:** Explicit cross-locus displacement analysis, subject to counterexamples and independent validation.

**Authority question retained:** An external control authority is not self-legitimating. The authority's source, jurisdiction, delegation, accountability, and contestability remain independently examinable.

**Disposition:** YELLOW / RESEARCH CROSSWALK RECORDED / NO DOCTRINE CHANGE / NO IMPLEMENTATION / INDEPENDENT CHALLENGE PENDING.

**Next bounded action:** Invite independent reviewers to challenge the crosswalk and identify counterexamples or overlooked repository evidence. Do not initiate outreach or testing from this record without separate authorization.

**CAN ⊬ MAY.**  
**Freeze the evidence. Never freeze the search.**
