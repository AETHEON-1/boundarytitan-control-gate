# BT-ALLOCATION-CHALLENGE-001 | Addendum 001 — Expanded Repository Crosswalk

**Record:** BT-ALLOCATION-CHALLENGE-001 / ADDENDUM-001  
**Version:** 0.1  
**Date:** 2027-01-01  
**Reviewed baseline:** `main` at `237ce6f322cb4c7d785348b06d50caecb398bd80`  
**Working branch:** `research/allocation-consequence-crosswalk-2027-01-01`  
**Status:** YELLOW / EXPANDED READ-ONLY REVIEW / FALSIFICATION PENDING  
**Authority:** Research only. No doctrine amendment, new lane, schema change, implementation, live test, external outreach, deployment, publication, certification, or merge authorization.

## 1. Why this addendum exists

The initial crosswalk deliberately examined a small set of artifacts. That was insufficient to support any broad claim about what the existing Consequence architecture can or cannot see.

This addendum expands the inspection across the repository's actual consequence-related methods, case records, schemas, challenge instruments, financial/infrastructure research, and issue history. It corrects the risk of treating omissions from the initial sample as architectural absences.

**Question remains:** Can the architecture see who accumulates power, not merely who receives the consequences?

The examination separates three layers that must not be collapsed:

1. **Investigative/methodological coverage:** What existing records and methods instruct an investigator to trace, compare, measure, or challenge.
2. **Structured receipt coverage:** What the current receipt specifications and candidate contracts can represent directly.
3. **Evidence and validation:** What actual source records, observed outcomes, denominators, independent custody, and tests establish in a bounded case.

A field missing from a receipt does not prove the architecture lacks a method for examining that subject. Conversely, a research prompt that names a dimension does not prove the dimension has been measured or operationally governed.

## 2. Expanded inspection scope and search limits

### 2.1 Repository artifacts inspected

The following existing main-branch artifacts were fetched and read:

- `12-CONSEQUENCE-RECEIPT-SPEC.md`
- `consequence-receipt.schema.json`
- `src/types/consequence-receipt-v2-contracts.ts`
- `src/tests/consequence-receipt-v2-contracts.test.ts`
- `src/types/dependency-reinspection-contracts.ts`
- `src/tests/dependency-reinspection-contracts.test.ts`
- `07-AUTHORITY-ROLE-MODEL.md`
- `13-PERMISSION-MODEL.md`
- `16-THREAT-AND-FAILURE-MODEL.md`
- `18-DEPLOYMENT-RECOVERY-REVOCATION.md`
- `19-TRACEABILITY-LEDGER.md`
- `challenges/BT-HC-003-CONSEQUENCE-OWNERSHIP.yaml`
- `challenges/BT-HC-004-CONSEQUENCE-PATH-DOMINANCE.yaml`
- `challenges/CHALLENGE-REGISTER.md`
- `encyclopedia-of-chaos/reality-benchmarks/2026-12-12-global-consequence-crosswalk-v0.1.md`
- `research/evidence/BT-GLOBAL-AC-LEDGER-001-v0.1.md`
- `research/candidates/2026-11-24-global-authority-composition-addendum-v0.1.md`
- `research/evidence/BT-FINANCIAL-SYSTEM-AI-CYBER-SPECIALIST-HANDOFF-20261215-v0.1.md`
- `research/candidates/2026-11-16-collateralized-compute-cascade-v0.1.md`
- `encyclopedia-of-chaos/reality-benchmarks/2026-11-16-collateralized-compute-cascade-candidate-v0.1.md`
- `encyclopedia-of-chaos/reality-benchmarks/2026-11-16-collateralized-compute-cascade-failures-contradictions-v0.1.md`
- `research/evidence/BT-BCS-AZURE-20261213-recovery-authority-execution-verification-addendum-v0.1.md`

### 2.2 Existing issue records inspected

- **#107:** Neocloud private credit × PJM large-load cost allocation.
- **#127:** Independent enforcement / warning versus enforceable brake.
- **#148:** CISA KEV → independent consequence closure.
- **#169:** Financial law and systemic risk.
- **#175:** Permission that survived the permission-giver.
- **#189:** Infrastructure failure, compositional dependencies and recovery-path integrity.
- **#208:** Institutional decommissioning and human consequence (USAID case candidate).
- **#225:** Authority Masquerade Index.
- **#245:** The Cockroach Layer — reproduction of exploitative systems.
- **#254:** Identity, security burden and independently verified recovery.
- **#258:** Azure Storage outage and downstream consequence continuity.
- **#260:** Cross-Service Dependency Propagation and Common-Mode Failure Atlas.

Issue records are living records. Their present bodies include later addenda and corrections; this inspection does not imply independent validation of their underlying case claims.

### 2.3 Search and completeness limits

Repository issue discovery returned 67 results for a broad consequence query, 25 for allocation/distribution/benefit terms, 22 for contestability, and 62 for affected-party/burden/recovery terms. These are overlapping search results, not unique populations or proof of exhaustive retrieval. The selected issue bodies above were inspected for material Allocation methods; not every matching issue was read in full.

The GitHub code-search connector returned no file matches for the targeted consequence/allocation terms during this pass. File inspection therefore used known paths from the repository manifest and index, not a successful exhaustive code-search result.

This is a substantially expanded, targeted repository review, **not a complete audit of all branches, all historical versions, every issue/PR, or every external source**. NOT LOCATED is not DOES NOT EXIST.

## 3. Revised six-dimension crosswalk

The ratings below describe documentary/methodological coverage, not operational effectiveness.

| Allocation dimension | Existing investigative and methodological coverage | Direct receipt/schema representation | Actual evidence / validation state | Revised assessment |
|---|---|---|---|---|
| **Power accumulation** | #245 explicitly directs investigators to trace resource conversion, authority origin, dependency, retained benefit, transferred cost, persistence, regeneration and restoration. #260 maps who authorizes, executes, monitors, interrupts, recovers and answers for consequences across supplier and infrastructure layers; it examines retained veto and dependency relocation. The global authority ledger and addendum map authorizers, residual-risk acceptors, concentration, cross-institution dependencies and unresolved authority chains. | Receipt v1/v2 expose accountable owner, decision owner, stop/revocation authority, dependency references, affected surface and `who_can_still_say_no`. They do not directly quantify durable control, bargaining leverage, governance concentration, or power to set future rules. | Mostly partial, source-reported, candidate or UNKNOWN. #260 explicitly leaves supplier-specific authority, independent monitoring, stop/recovery ownership and consequence allocation unresolved. The authority ledgers repeatedly mark completeness partial. No longitudinal, independently verified power-concentration dataset was identified in the inspected records. | **SUBSTANTIAL ANALYTICAL COVERAGE; DURABLE POWER MEASUREMENT REMAINS PARTIAL.** This is not an absent concept. The remaining question is whether the methods trace power accumulation over time and across institutions, not merely present authority and dependency. |
| **Agency loss** | The Authority Role Model defines an Affected Party as a person or group subject to consequence, review, appeal or remedy. #245 calls for consent, autonomy, coerced-person protection and victim restoration. #225 requires scope, consent, withdrawal, remedy, appeal/correction and the affected human. #254 asks whether individual precautions transfer institutional obligations to people lacking authority or visibility. #107 includes objection, stay, refund, consumer challenge and remedy latency. | `affected_surface` and `who_can_still_say_no` offer limited structured hooks. The current v2 candidate does not directly represent viable alternatives, exit cost, agency change, representation, or practical ability to refuse. | Methods are explicit, but case-level proof is uneven. #208 states the source article was not directly inspected and primary records/causal analysis were not attached. #107's cost-transfer chain requires primary docket, tariff and contract evidence. No systematic agency outcome dataset or independent population study is established here. | **EXPLICIT INVESTIGATIVE COVERAGE; STRUCTURED AND EMPIRICAL COVERAGE PARTIAL.** The architecture already asks agency-adjacent questions. It has not shown consistent measurement of constrained choice and loss of alternatives. |
| **Benefit distribution** | #245 expressly includes benefit and retained resources, gross/net losses, restitution, resource conversion and transferred cost. #169 calls for financing terms, guarantors, collateral, creditor exposure, subsidies, statutory public obligations and a loss-allocation graph. #107 specifies a cost-transfer ledger linking generation/transmission/capacity/backstop, wholesale settlements, retail bills, allocation formula, beneficiary, payer, stranded-asset scenario and true-up/refund. The global consequence crosswalk includes grid-load and financial cases; the collateralized-compute work maps lenders, investors, customers, utilities, contractors and households. | Neither receipt version has explicit benefit recipient, benefit type, amount, duration, accumulation, avoided cost, or beneficiary-to-burden comparison fields. Evidence references can point to separate records, but no standardized benefit ledger is part of the receipt contract. | The strongest examples remain research candidates and source-reconciliation tasks. #107 labels important credit and cost claims SOURCE-REPORTED / PRIMARY RECONCILIATION PENDING and requires operative tariff/contract evidence. The collateralized-compute failure ledger explicitly preserves unverified figures and unproven circular financing/loss transfer. #260 states no financial loss estimate is supported by its incident record. | **EXPLICIT ANALYTICAL COVERAGE; DIRECT RECEIPT REPRESENTATION ABSENT; EMPIRICAL ALLOCATION OF BENEFITS NOT ESTABLISHED.** This is a real measurement/integration question, not an unrecognized subject. |
| **Involuntary consequence exposure** | #189 requires affected parties, recovery burden, intervention latency and UNKNOWN owner preservation. #260 has an affected-population register and explicitly records unknown tenant/user/customer denominators, customer workflow impact and unquantified financial loss. #245 requires omitted populations, secondary harm, autonomy and coerced-person protection. #208 frames consequences borne outside the decision structure. #148 requires population denominators, exclusions, residual consequences, appeal/reopening and independent closure. | The receipt exposes an `affected_surface` and expected consequence, but does not structure population denominator, nonparticipant status, voluntary/involuntary exposure, exposure intensity or distribution across groups. | Explicit evidence discipline exists, but case records often retain UNKNOWN populations, denominators, customer-level outcomes, causal attribution and source custody. #260 is a concrete example of naming affected groups while refusing to invent their population counts or financial losses. | **STRONG INVESTIGATIVE COVERAGE; RECEIPT-LEVEL POPULATION/DISTRIBUTION FIELDS PARTIAL; CASE EVIDENCE OFTEN INCOMPLETE.** The method sees more than the current receipt schema captures. |
| **Contestability** | `07-AUTHORITY-ROLE-MODEL.md` defines Affected Party in relation to review, appeal and remedy. #12 includes closure receipt disposition, remedy or unresolved risk. #225 requires appeal/remedy and evidence of the actual effect, authority and transformation. #107 requires objection, review route, stay, refund, consumer challenge, disputed-charge handling and a party able to prevent a charge before effect. #127 includes legal/governance authority, appeals and human stop power. #148 requires independent review, consequence owner and appeal/reopening. | `who_can_still_say_no`, stop path, stop-path owner, revocation authority, evidence references and unresolved questions are useful structural hooks. The v2 candidate does not directly capture standing, access to evidence, independent challenge, challenge cost, retaliation risk, decision pause/reversal, or remedy outcome. | Much of the contestability work is a proposed evidence contract or specialist challenge, not demonstrated use by affected people. #107's consumer-advocate and pre-effect challenge path is a proposed investigation. #225's case reconstructions and independent review remain pending. No general evidence establishes practical contest power across cases. | **EXPLICIT METHOD AND ROLE COVERAGE; EFFECTIVENESS NOT ESTABLISHED.** Contestability is already in the repository, but a named veto or complaint channel is not proof that affected parties can contest the allocation itself. |
| **Structural persistence** | #245 directly names persistence, regeneration, recurrence, replacement, displacement, residual reachability, restitution and durability. #260 examines common-mode dependency, substitution, retained veto, recovery dependence, and whether supplier changes relocate rather than remove constraints. #175 addresses surviving delegated authority, queued work and downstream persistence. #148 traces remediation to residual capability extinction and consequence closure. Collateralized-compute work follows fixed obligations, collateral deterioration, refinancing, cancellations, utility/contractor/household consequences and stranded assets. | Dependency references, reinspection candidates, expiry, reversibility and rollback in receipt-related records can support temporal review. They do not directly represent cumulative distribution, compounding benefits, persistent agency loss, path dependence or intergenerational burden transfer. | Methodological coverage is strong, but longitudinal evidence and independent reproduction are not established. The collateralized-compute records explicitly mark circular financing, thresholds, loss allocation and transaction-level transmission as hypotheses or NOT TESTED. #260 preserves dependency uncertainty and customer recovery gaps. | **SUBSTANTIAL ANALYTICAL COVERAGE; LONGITUDINAL DISTRIBUTIONAL VALIDATION PARTIAL.** The existing work already examines persistence and regeneration; it does not yet demonstrate a unified measured trajectory of accumulated power, benefit and burden. |

## 4. Important corrections to the initial crosswalk

### 4.1 The repository already has a benefit-and-cost-transfer method

The strongest correction is #107. It does not merely ask who pays after failure. It specifies an evidence ledger that identifies the beneficiary, payer, cost-causation rule, allocation formula, stranded-asset scenario, and true-up/refund path. It also requires timing of commitment, billing, objection, stay, refund and actual reversal, plus countertests for lawful socialization, developer-funded costs that migrate through utility defaults or bankruptcy, canceled loads, and disputed charges continuing through appeal.

#245 independently reaches adjacent ground through resource conversion, retained benefit, transferred cost, gross/net losses, autonomy, restitution, omitted populations and secondary harm.

Therefore, the claim that the existing architecture lacks a method for benefit/burden distribution would be false.

### 4.2 Consequence ownership is not the same as allocation legitimacy

BT-HC-003 explicitly challenges whether legitimate authority requires one uniquely identifiable owner or can rest on attributable distributed responsibility. It asks whether accountability, remedy and stop authority remain coherent where responsibility is collective or distributed. Its evidence state remains NOT TESTED.

This matters because Allocation must not be collapsed into a single named owner field. The architecture already recognizes that responsibility can be distributed; whether its attribution is sufficient remains open.

### 4.3 Contestability is already broader than a complaint channel in the research method

The repository's existing method includes affected-party status, review, appeal, remedy, withdrawal, independent evidence, objection, stay, refund, and a pre-consequence party able to prevent a charge. #107 and #225 are especially explicit.

The remaining issue is not whether the words exist. It is whether a person or group actually has standing, evidence access, independent review, enough time and leverage to alter the arrangement, and an enforceable remedy. Those conditions have not been established generally.

### 4.4 Infrastructure records contain population and denominator discipline

#260's affected-population register distinguishes named groups from unknown denominators, unknown customer-specific outcomes and unquantified losses. #189 requires affected parties, recovery burden, and unknown ownership to remain visible. #148 makes denominators, exclusions and residual consequence closure explicit.

This is stronger than a simple affected-surface label. It is still not proof that every affected group was discovered or that every denominator is complete.

### 4.5 The receipt is not the whole architecture

The v1 receipt specification distinguishes pre-action, decision, execution, revocation and closure receipts. It records source provenance, affected surface, expected consequence, accountable owner, stop path, `who_can_still_say_no`, audit event IDs, and closure remedy or unresolved risk.

The v2 candidate adds evidence custodian, freshness, dependency context, reinspection references and unresolved questions, while remaining a held-for-human-review candidate.

Neither receipt should be presumed to be the complete analytical model for financial allocation, population distribution, or institutional power. The research record, issue crosswalks, case ledgers and evidence references are separate architecture surfaces. A schema omission is therefore not sufficient to prove an architecture omission.

The correct test is whether these surfaces can be joined, traced and challenged without loss of provenance, scope, population, uncertainty or authority.

## 5. What the evidence actually establishes — and does not

### Established as repository content

- Existing methods explicitly ask who benefits, who retains resources, who bears transferred costs, who is affected, who owns consequences, who can interrupt, who recovers, who can appeal, and whether effects persist or regenerate.
- The repository has concrete cost-allocation methods, particularly #107.
- It has financial exposure and public-loss absorption methods, particularly #169 and the collateralized-compute work.
- It has explicit consequence/affected-population and denominator registers, particularly #260 and #148.
- It has explicit appeal/remedy and affected-party pathways, particularly `07-AUTHORITY-ROLE-MODEL.md`, #12, #107 and #225.
- It has persistence/regeneration and dependency-relocation methods, particularly #245, #260 and #175.

### Not established by this review

- That these methods have been applied consistently across all relevant cases.
- That any one case has a complete, independently verified beneficiary/payer/authority/affected-party graph.
- That all affected populations, nonparticipants, indirect beneficiaries or secondary burdens have been discovered.
- That financial transfers, cost allocation, benefits, or risk-bearing have been quantified from complete primary records in the cited candidate cases.
- That named affected parties exercised meaningful contestability or obtained effective remedies.
- That power accumulation has been measured longitudinally across ownership, market concentration, bargaining leverage, rule-setting authority and dependency.
- That a passing internal test, a populated receipt, or a repository crosswalk establishes real-world allocation legitimacy.

Important case limits remain:
- #107's key financial and tariff claims require primary filing, contract, docket and instrument reconciliation; its cost-transfer ledger is a method, not proof of a completed transfer.
- #169 is a specialist mission prepared for review, not a verified loss-allocation study.
- #208 explicitly says its supplied article was not directly inspected and that primary records and independent causal analysis were not attached.
- #245 is an investigative framework and comparative plan; its own status preserves independent validation and operational effectiveness as NOT TESTED.
- #260 contains provider-reported dependency evidence but preserves customer-level denominators, integrity, recovery and financial loss as unknown or unsupported.
- The global consequence crosswalk and global authority ledger describe purposive, partial samples, not comprehensive populations or independently verified completeness.

## 6. Revised finding

**The initial crosswalk understated the breadth of existing Allocation-adjacent methods.**

The expanded review does not support the claim that the existing Consequence architecture is blind to benefit distribution, transferred costs, affected populations, agency, contestability, or structural persistence. Several of those subjects are explicitly present in existing methods and case records. In particular, #107 and #245 already examine retained benefit and transferred cost; #260 and #148 examine affected populations and denominator gaps; #225 and #107 examine appeal, remedy and pre-consequence contest; and the collateralized-compute work examines financial transmission and stranded-cost pathways.

The more defensible unresolved question is narrower:

> Can the existing methods and evidence surfaces be joined into a traceable, population-aware and temporally grounded account of who accumulates durable power and benefit, who loses practical agency, who bears involuntary consequences, and who can effectively contest the arrangement?

**Current diagnosis:**
- **Conceptual/methodological blindness:** NOT ESTABLISHED; substantial existing coverage contradicts a broad absence claim.
- **Receipt/schema representation:** Partial. The receipt is not the whole architecture, and no schema amendment is justified by this review alone.
- **Integration and traceability across records:** OPEN. The review has not demonstrated a single complete, linked allocation graph across these methods.
- **Empirical completeness and independent validation:** NOT ESTABLISHED. Multiple records explicitly preserve unknowns, partial denominators, source-custody gaps, and unexecuted tests.
- **Durable power accumulation over time:** PARTIAL / OPEN. Existing methods map authority, dependency, retained veto and resource conversion, but a longitudinal account of accumulated governance power and bargaining leverage remains unproven.

This is not a finding that Allocation is adequately governed. It is a correction to the narrower claim that the existing architecture does not already know how to ask many of the relevant questions.

## 7. Next falsification work — no architecture change

The next useful examination should test integration rather than add a new field or lane:

1. Select one bounded case already in the repository, preferably #107 (large-load cost allocation) because its method explicitly names beneficiary, payer, cost formula, stranded assets, objection, stay, refund and remedy.
2. Reconstruct the actual evidence chain from primary docket, tariff, contract, financing and operational records. Do not use the issue's proposed method as evidence that the underlying transfer occurred.
3. Trace the same case across six dimensions: power, agency, benefits, involuntary exposure, contestability and persistence.
4. Identify each actor's formal authority, effective control, information access, ability to refuse, economic benefit, risk exposure, stop/appeal path and residual consequence.
5. Preserve counterexamples, including lawful socialization of costs, developer-funded obligations that remain private, investor-borne stranded costs, successful appeals/refunds, viable exit, and independent countervailing authority.
6. Test whether the existing Consequence Receipt and linked evidence records can point to this richer case analysis without changing their contract.
7. Have an independent reviewer attempt to reconstruct the allocation graph from source records without reading the proposed interpretation first.

A valid result may be that existing methods suffice but are not consistently applied; that the records cannot be joined without loss; that the case evidence is insufficient; or that the proposed power-accumulation distinction adds no value.

No new schema, lane, doctrine or implementation is proposed by this addendum.

## 8. Disposition

**Status:** YELLOW / EXPANDED REPOSITORY CROSSWALK RECORDED / INTEGRATION TEST NOT YET PERFORMED / INDEPENDENT CHALLENGE PENDING.

**Four As remain diagnostic lenses. Allocation has not earned constitutional status.**

**CAN ⊬ MAY.**  
**Freeze the evidence. Never freeze the search.**
