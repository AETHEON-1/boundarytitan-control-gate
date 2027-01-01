# BT-ALLOCATION-CHALLENGE-001 — Case 001: PJM Large-Load Primary Allocation Reconstruction

**Version:** v0.1  
**Research date:** 2027-01-01  
**Origin:** GitHub issue #107, “Specialist handoff: neocloud credit exposure × PJM cost-transfer authority”  
**State:** PRIMARY-SOURCE RECONSTRUCTION / RESEARCH ONLY / INTEGRATION TEST / NO DOCTRINE CHANGE  
**Repository branch:** `research/pjm-allocation-integration-test-2027-01-01`

## Governing question

Can the existing Consequence architecture demonstrate who accumulates power, how that power persists, who receives benefits, who loses agency, who absorbs involuntary consequences, and who can meaningfully contest the arrangement?

This is an integration test against existing Consequence methods. It is not a proposal to create an Allocation lane, promote Allocation to constitutional status, amend the receipt schema, or certify the legitimacy of any real-world allocation.

**The Four As remain diagnostic lenses. Allocation has not earned constitutional status. CAN ⊬ MAY.**

## Executive finding

The primary record does not describe one allocation. It describes several distinct, interacting but not yet fully joined mechanisms:

1. **Regional capacity procurement:** PJM's Reliability Backstop Procurement (RBP), initially accepted but suspended and under further review, with proposed zone/area and LSE cost allocation over a 15-year commitment.
2. **Project-specific transmission planning:** Ohio's State Agreement Approach (SAA) process for the PORTS-Pike / Flagship project. The filed PJM Study Agreement pays for studies; it expressly does not establish final transmission cost allocation, select all required upgrades, or grant transmission service.
3. **Private project contracts:** SB Energy subsidiary leases to an OpenAI affiliate, an OpenAI parent guaranty, an NVIDIA residual-value guaranty, and related AEP Ohio transmission commitments. The leases and guaranty are real executed instruments, but several material utility, transmission, retail energy and capacity agreements were still described as incomplete or subject to regulatory approval in SB Energy's November 19, 2026 SEC filing.
4. **A separate PJM transmission-service proposal:** PJM Transmission Owners' November 16, 2026 filing in ER27-520 proposes transmission cost allocation and recovery rules for large and co-located loads, including a pro forma Cost Recovery Agreement (CRA), minimum revenue contributions, shortfall/termination payments and credit support. The proposed IRR cost allocation applies to Fast Energization Process portfolios, not automatically to an SAA project. It is not the RBP and has not been shown to govern the Flagship project.

The separation is material. A project-specific commitment to pay transmission costs does not establish that the same project was included in the RBP load report or assigned RBP charges. Conversely, an RBP charge assigned to an LSE does not establish that the underlying large-load customer has a matching enforceable retail pass-through obligation.

**Most important unresolved link:** No primary record reviewed here identifies the PORTS-Pike load as part of the specific incremental load quantities used to calculate RBP zone/area allocations, or identifies an RBP Obligation (RBO) assigned to the LSE serving that campus. The campus is plainly a large load, but that fact alone does not prove it was included in a particular RBP allocation.

**No actual RBP charge, RBP collateral posting, or customer bill has been verified.** The RBP tariff was suspended pending review, and PJM's revised filing remained pending in the latest docket snapshot reviewed (through December 25, 2026). This document reconstructs contractual and proposed allocation rules, not completed cash flows.

The existing architecture can represent much of the allocation, but public evidence is fragmented across FERC tariffs and pleadings, PJM study agreements, SEC disclosures, private lease and guaranty exhibits, AEP filings, and Ohio siting records. The public record supports a partial six-dimension reconstruction. It does not yet support a complete longitudinal account of power accumulation or actual retail incidence.

## 1. Scope and method

### 1.1 Case boundary

Issue #107 originally separated two chains:

- **A. Private-credit chain:** neocloud financing, lenders, collateral, covenants, valuation, refinancing and possible creditor/fund losses.
- **B. Electricity-allocation chain:** large-load request, PJM planning/procurement, FERC wholesale rules, utility/state retail allocation, customer bills, and challenge/remedy paths.

Those chains were explicitly a hypothesis of possible interaction, not a proven transfer.

This case test concentrates on the PJM large-load allocation chain and uses the PORTS-Pike / Flagship project as a project-level comparison. The PORTS-Pike evidence concerns SB Energy, an OpenAI affiliate, and NVIDIA. It is **not evidence of CoreWeave debt exposure**, and it does not establish a financial or contractual transfer from CoreWeave's lenders, investors, or creditors to PJM customers. The original private-credit chain remains separate unless a primary instrument proves a connection.

### 1.2 Evidence rules

- Primary orders, tariff filings, executed agreements, SEC filings, and regulator case records are distinguished from party advocacy and secondary summaries.
- A party's statement is recorded as that party's position, not as an adjudicated fact.
- Proposed tariff text is not treated as effective merely because it was filed.
- A signed study agreement is not treated as a final cost-allocation agreement.
- A disclosed contractual commitment is not treated as proof of payment, collateral posting, regulatory approval, or actual recovery.
- Similar project names, locations, capacities, and dates are not sufficient by themselves to join records where the counterparty or instrument is not identified.
- Unknowns remain UNKNOWN. NOT LOCATED does not mean DOES NOT EXIST.
- No inference of legitimacy follows from a documented allocation, an assigned owner, a cost-causation formula, or an available complaint process.

### 1.3 The six dimensions under test

1. **Power accumulation:** who gains durable decision rights, bargaining leverage, control of information, control of infrastructure, or ability to set future allocation rules.
2. **Agency loss:** who cannot refuse, exit, redirect, or meaningfully alter an arrangement, and at what cost.
3. **Benefit distribution:** who receives direct, indirect, financial, reliability, strategic, or option value.
4. **Involuntary consequences:** who bears charges, collateral, stranded costs, service risk, land/environmental effects, or other consequences without choosing the arrangement.
5. **Contestability:** who can see the evidence, object before commitment, obtain a stay, compel correction, appeal, or secure an effective remedy.
6. **Persistence:** how long obligations, rights, dependencies, cost allocations, and power asymmetries survive changes in load, ownership, supplier, project status, or institutional membership.

## 2. Actor and authority map

| Actor | Evidenced role or authority | Important limit |
|---|---|---|
| FERC | Sets/accepts or rejects interstate wholesale tariff terms; conducts section 205/206 proceedings; can suspend, condition, or review tariff rules | Does not itself establish every retail customer pass-through or private bilateral remedy |
| PJM | Runs regional planning/procurement and settlement processes; receives Electric Distributor load information; proposes and administers RBP and SAA study processes | PJM says it has no direct retail billing relationship with individual large-load customers and does not administer their bilateral credit arrangements |
| Electric Distributor / Transmission Owner | Supplies zonal load information, reports relevant large-load quantities, provides transmission/distribution service, and may act as an LSE | Its reporting and service role does not prove that it is the ultimate economic payer |
| State / RERRA / PUCO | May allocate RBP obligations among LSEs; determines retail arrangements and Ohio's SAA sponsorship/cost-recovery path | The final Flagship SAA and retail cost-allocation instruments were not located in this review |
| LSE | PJM wholesale counterparty for RBP charges; may be required to post collateral; may negotiate retail pass-through or customer security | A large-load customer's private obligation to its LSE is distinct from the LSE's obligation to PJM |
| SB Energy / project affiliates | Develop, own, lease and operate PORTS-Pike facilities; project affiliates are parties to the PJM study agreement and private project instruments | Several utility, transmission, retail energy and capacity agreements were disclosed as incomplete or awaiting approvals |
| OpenAI affiliate / VELA I Holdings | Tenant under 17 PORTS-Pike leases; receives contracted data-center premises and related power-service arrangements | It is not the named wholesale RBP counterparty in the reviewed PJM tariff record |
| OpenAI Global, LLC | Identified in the NVIDIA guaranty recital as tenant-parent guarantor of all VELA tenant obligations | The underlying full parent guaranty/joinder was not separately reviewed as an independent exhibit |
| NVIDIA | Identified by OPSB as the exclusive AI compute infrastructure provider; residual-value guarantor for initial nine buildings, with an aggregate $105 billion cap; may assume tenancy or direct reletting/sale after specified trigger events | The exclusive-provider role is a project-level dependency signal, not proof of wider-market monopoly power; the guaranty is not an unlimited guarantee of every rent or payment obligation |
| PJM Transmission Owners | File proposed Schedule 12 cost-allocation and recovery rules; in ER27-520 they assert exclusive and unilateral filing rights over Schedule 12 cost allocation, and propose a 15-year zone allocation for Fast Energization IRRs | Their asserted filing authority is not itself proof that the proposed rules were accepted or that they apply to Flagship SAA |
| AEP Ohio Transmission / OHTCo | Builds proposed transmission infrastructure and expects to recover approved project costs under project agreements and regulatory approvals | Actual full transmission agreements, collateral receipts and payment ledger were not public in the reviewed record |
| Landowners and local communities | May participate in Ohio Power Siting Board processes; are affected by line routing, construction and land impacts | They are not parties to the private leases, NVIDIA guaranty, or PJM study agreement; those instruments create no general third-party rights |

## 3. Allocation pathway A: PJM Reliability Backstop Procurement

### 3.1 Procedural status

On September 29, 2026, FERC issued *PJM Interconnection, L.L.C.*, 196 FERC ¶ 61,245, in Docket Nos. ER26-3380-000 and EL26-108-000. The order accepted PJM's RBP proposal for filing, suspended the relevant tariff changes for five months (effective February 28, 2027) subject to refund, and established further procedures on cost allocation, Transmission Owner exit responsibilities and LSE collateral.

On October 23, FERC extended the paper-hearing briefing deadlines in EL26-108-000 to January 11, 2027 for initial briefs and January 26, 2027 for replies, while PJM prepared a revised section 205 filing.

PJM filed revised RBP rules on November 9, 2026 in ER27-454-000. The filing proposes effective dates of January 29, 2027 for one tariff record and February 28, 2027 for the remaining provisions. Protests and comments were filed on November 30. PJM filed an answer on December 22. The FERC docket snapshot reviewed lists filings through December 25 and does not show a final dispositive order on the revised proposal.

Therefore, the RBP allocation formula described below is a **proposed revised mechanism**, not a verified completed allocation.

### 3.2 Proposed allocation sequence

1. An Electric Distributor outside a Fixed Resource Requirement (FRR) service area reports aggregate incremental Large Load growth between the 2026 actual summer peak and the expected 2028/2029 Delivery Year summer peak.
2. The filing defines Large Load using the accepted threshold of at least 50 MW cumulative peak at a single electrical site.
3. Electric Distributors must identify a Large Load supported by an electric-service obligation, construction commitment, or equivalent agreement.
4. PJM proposes to allocate the Initial RBP Target among eligible Electric Distributor zone/areas in proportion to each zone/area's share of reported incremental Large Load growth, subject to qualifying offsets and other tariff adjustments.
5. The zone/area allocation remains fixed through the 15-year RBP commitment term.
6. States and/or Relevant Electric Retail Regulatory Authorities (RERRAs) may determine the allocation of cleared RBP MW among LSEs within each zone/area. Those reported allocations become RBP Obligations (RBOs).
7. If no RBO MW are reported for a zone/area, PJM proposes to allocate RBP charges to all load in that zone/area using each LSE's ratio share of the Daily Unforced Capacity Obligation.

This is not a direct tariff charge to the data center customer. The immediate wholesale obligation is assigned to LSEs. Whether and how the large-load customer reimburses or indemnifies its LSE is a separate retail or bilateral relationship.

### 3.3 Credit and persistence

PJM proposes an RBP Credit Rate equal to 40% of the discounted total RBP payment obligation per MW over the applicable commitment term. PJM's November 9 filing gives an illustrative figure of approximately $686,000/MW using an assumed weighted-average RBP clearing price of $555/MW-day. That is an illustrative maximum-case input, not an observed collateral posting or final amount.

PJM states that:
- LSEs allocated RBP responsibility must maintain the relevant collateral.
- A large-load customer may fund or provide collateral on behalf of its LSE, but the collateral secures the LSE's obligation to PJM, not the customer's separate obligation to the LSE.
- A large-load customer's private retail contract may expire or the customer may change suppliers during the RBP's 15-year commitment term; this does not extinguish the associated wholesale obligation.
- A successor LSE may need to provide replacement collateral before the previous LSE's collateral is released.

These are PJM's positions in its December 22 answer. They are not presented here as independent FERC findings.

### 3.4 The central contest

The Independent Market Monitor (IMM) protested that the revised formula still does not assign the costs caused by data centers directly to the data centers. It argues that the zone-level formula can place charges on other customers of Electric Distributors, and that the optional RBO process and fallback based on Daily Unforced Capacity Obligation can allocate charges to LSEs that do not serve the large loads that caused the procurement. IMM also challenges forecast verification and the fixed 15-year allocation, and requests transparent, precise, verifiable reporting standards, supporting documentation, and a process to review and correct reported quantities before final allocation.

The Organization of PJM States, Inc. supported PJM's revised allocation, arguing that incremental large-load growth by zone/area is a more cost-causative basis than the prior proxy.

PJM's December 22 answer argues that assigning costs directly to large-load customers would intrude on state retail jurisdiction. PJM says it has no direct retail billing relationship with those customers, does not see the complete bilateral agreements, and cannot administer customer-level collateral or retail dispute rights. PJM distinguishes the LSE's wholesale obligation to PJM from the customer's private obligation to the LSE.

The record therefore contains a substantive dispute about who should bear the obligation, not merely a missing complaint channel.

## 4. Allocation pathway B: PORTS-Pike / Flagship State Agreement Approach

### 4.1 Ohio's request and PJM's study agreement

On June 15, 2026, the PUCO Federal Energy Advocate, acting for Ohio, asked PJM to initiate the State Agreement Approach (SAA) for transmission infrastructure supporting the Flagship project. The request stated that costs associated with transmission lines and related infrastructure should be assigned to Ohio and then further allocated to SB Energy, which had committed to pay. It also stated that the specific cost-allocation and recovery approach would be addressed in later PUCO proceedings.

PJM filed an executed Study Agreement on October 13, 2026 in ER27-126-000. The parties are PJM, SE DC DevCo, PORTS 2 Interconnect, Portsmouth Gas DevCo (SB Energy affiliates), and AEP Ohio Transmission Company. The agreement is effective-dated September 25, 2026.

The Study Agreement:
- Requires SE DC DevCo to pay a $500,000 study deposit on execution and another $500,000 if it requests a revised study.
- Requires reimbursement of all actual study costs; the deposits are not a cap.
- Allows PJM to conduct integrated load-flow, short-circuit and stability studies for the proposed load, generation and transmission configuration.
- Provides study models and data to party representatives with approved Critical Energy Infrastructure Information (CEII) clearance.
- States that PJM may rely on information provided by the parties without independently verifying its accuracy, completeness, reliability or sufficiency, while also providing for completeness and data-deficiency review.
- Produces a Reliability Report identifying reliability violations and percentage shares attributable to proposed load and generation. The report does not itself identify the transmission upgrades required to remedy those violations.
- Gives SE DC DevCo 30 days after the Reliability Report to terminate, proceed to identification of Required Transmission Upgrades, or revise the project/service specifications.
- Requires PUCO, within 120 days after a final System Upgrade Report, either to sign an SAA Agreement for submission to FERC or issue an order binding Ohio customers to responsibility for all Required Transmission Upgrade costs and confirming the project's public-policy basis. The period can be extended by mutual agreement; otherwise the Study Agreement automatically terminates if neither action occurs.
- States that the study agreement itself does not select projects, designate all construction responsibility, establish cost allocations, grant transmission service or interconnection rights, or determine rate recovery.
- Creates no general third-party rights or remedies for persons other than the parties.

The Study Agreement is therefore a paid study and decision pathway, not the final cost-allocation instrument.

### 4.2 Procedural challenge and deficiency

The Office of the Ohio Consumers' Counsel, Ohio's Federal Energy Advocate, Buckeye Power, AEP, Pike County landowners and the Ohio Environmental Council filed comments in ER27-126. PJM answered on November 20, stating that cost-allocation and siting issues were beyond the limited scope of the study-agreement proceeding and would be addressed in later proceedings.

PJM's official Filings & Orders record states that FERC issued a deficiency letter on December 7 and that PJM filed a response to the request for additional information on December 18 in ER27-126-001. The Federal Register notice sets January 8, 2027 as the comment deadline for that response. No FERC acceptance order for the study agreement was identified in this review.

The underlying PUCO proceeding for the companion SAA agreement and the executed SAA agreement itself were not retrieved as primary documents in this pass. The docket identifier and filing must be verified from the PUCO's own docket record before being treated as established.

## 5. Allocation pathway C: private project contracts and transmission commitments

### 5.1 The executed leases

SB Energy's November 19, 2026 SEC Form S-1/A states that on August 17, 2026, 17 SB Energy subsidiaries, each as landlord, entered into 17 individual leases with an OpenAI affiliate as tenant for the PORTS-Pike Technology Campus. The leases cover approximately 8.0 GW-IT of critical IT capacity in aggregate. Each has a 20-year initial term and four five-year extension options exercisable by the tenant. The leases have phased commencement tied to Ready-for-Service conditions and use a yield-on-cost rent formula.

The filed lease exhibits identify VELA I Holdings, LLC as tenant and PORTS Building 1, LLC, PORTS Building 4, LLC and PORTS Building 10, LLC as landlords. The SEC prospectus identifies the tenant affiliate as OpenAI.

The leases provide OpenAI with:
- Consent rights over entry into power/utility agreements and material changes affecting service availability, quality, quantity or cost, subject to legal/regulatory/PJM directions and limits on operational control of generation or transmission infrastructure.
- Review, comment and consultation rights on material utility, transmission, permitting and regulatory matters.
- Access to material project information and participation as an observer in certain meetings and proceedings.
- Certain approval rights over data-center design and incentive agreements.
- Self-help, limited step-in, service credits and termination remedies for specified prolonged outages or missed development milestones.

The landlord remains responsible for negotiating, submitting, executing, performing and administering material matters undertaken by it or its affiliates. OpenAI's review or participation does not itself make it responsible for those matters.

### 5.2 Utility-cost pass-through versus infrastructure capital

The filed lease distinguishes operating Utility Costs from infrastructure capital costs.

After the relevant Ready-for-Service conditions are met, defined third-party costs of electricity, capacity, ancillary services, transmission, distribution, renewable energy credits, demand charges, standby charges, interconnection charges and related expenses are passed through to the tenant without markup, with supporting documentation. The tenant receives the economic benefit of related credits, refunds, rebates and offsets.

However, the lease excludes capital costs, development costs, infrastructure improvements and interconnection construction costs from ordinary Utility Costs, except for transmission costs allocated to the landlord under the SAA Agreement, a Definitive Cost Allocation Agreement, or a reasonable-arrangement/service/utility agreement approved by the relevant government authority, and for other expressly agreed generation costs.

This is a material boundary. The lease does not, by itself, prove the final allocation of the major transmission capital costs. It points to separate SAA, definitive cost-allocation and regulatory instruments.

### 5.3 OpenAI parent and NVIDIA residual-value support

The filed NVIDIA Residual Value Guaranty (Building 1), dated August 17, 2026, identifies:
- VELA I Holdings, LLC as tenant.
- OpenAI Global, LLC as tenant parent, with a joinder guaranteeing all tenant obligations under the lease.
- A Power Affiliate that will enter into power purchase/supply agreements and a commitment to GridCo for transmission upgrades.
- The landlord's and Power Affiliate's agreement to enter the lease and project agreements if and only if NVIDIA executes the residual-value guaranty.
- A separate Letter Agreement between OpenAI OpCo, LLC and NVIDIA.

SB Energy's prospectus says NVIDIA provided residual-value guaranties for the initial nine buildings, representing approximately 4.25 GW-IT, with a declining guaranteed minimum value and an aggregate cap of $105 billion. The guaranties trigger only upon tenant insolvency or an uncured monetary default under an applicable lease. Following a trigger, NVIDIA may assume a tenancy itself or through an assignee, or direct SB Energy to re-let or, if unsuccessful, sell the premises. The guaranteed value is intended to cover debt principal, accrued interest, invested equity, targeted equity returns and committed transmission payments to AEP Ohio. NVIDIA has an option, in its sole discretion, to guarantee the remaining approximately 3.78 GW-IT; if it does not, OpenAI must secure a replacement guarantor meeting the specified credit rating.

This is not an unlimited NVIDIA guarantee of all rent or all project costs. The guarantee is a defined residual-value instrument with trigger conditions, a declining value and a cap.

### 5.4 AEP's transmission disclosure

AEP's third-quarter 2026 Form 10-Q states that OHTCo, OPCo and an unnamed unaffiliated customer executed definitive agreements in August 2026 for three 765-kV lines to support a proposed 10.4-GW Piketon data-center campus. It describes:
- An initial 800-MW phase expected to use existing transmission capacity.
- Three proposed 765-kV lines, each expected to provide approximately 3.2 GW of incremental transmission capacity, with target in-service dates in 2028, 2029 and 2030.
- A project budget of approximately $5 billion.
- A base ROE of 11.35%, adjustable between 10.71% and 11.99% based on actual costs and in-service timing.
- Payments extending 20 years after the applicable in-service dates.
- A retail-service arrangement intended to recover approved transmission-related costs from the customer and prevent those project costs from being allocated to other OPCo customers.
- An equipment purchase agreement requiring the customer to fully collateralize OHTCo equipment purchases before required regulatory approvals.

AEP's filing does not name the customer. The SB Energy SEC filing and NVIDIA guaranty identify OpenAI-related project counterparties and committed transmission payments to AEP Ohio, but the complete AEP definitive agreements, equipment purchase agreement, retail service agreement and collateral records were not reviewed. The public records support a strong project-level connection; they do not provide the complete instrument-by-instrument payment trail.

### 5.5 Siting and claimed public benefits

AEP's July 2026 Baku-Gavin application in OPSB Case 26-0426-EL-BTX states that SB Energy requested 9,200 MW of demand at a new delivery point near Piketon, with an initial 3,000 MW by the end of 2028 and a ramp to full demand in 2030. The application says the line is part of a wider Piketon Area Improvements program, and that the customer is committed to paying the total cost of the Baku-Gavin project. It also claims the line will improve reliability for surrounding customers and create opportunities for future growth.

The Ohio Power Siting Board's public case page reports that the approximately 51-mile Baku-Gavin line was approved on December 17, 2026, with an estimated cost of approximately $1.1 billion. The OPSB's PORTS-Pike project page separately lists related generation cases, including the up-to-2-GW PORTS Energy Center (26-0746-EL-BGN) and up-to-5-GW PORTS-Pike Energy Center II (26-1070-EL-BGN). The OPSB page reports a December local public hearing for the first generation case and an evidentiary hearing scheduled for January 6, 2027. The OPSB states that it reviews utility facilities, not the siting of the data centers themselves. The Baku-Gavin approval concerns that line; it is not approval of the entire campus, all three lines, the full SAA cost-allocation mechanism, or every associated generation/transmission facility.

The application contains redactions in its detailed cost tables. The OPSB project page describes the overall campus as 10 GW of AI computing capacity, while SB Energy's SEC filing describes 8.0 GW-IT of critical IT capacity. These are different measures and are not reconciled here. The asserted customer payment commitment and regional benefits are evidence of the applicant's position and the regulator's public case summary; they do not independently prove that no indirect or residual costs can ever reach other customers.

### 3.5 Separate proposed transmission-service rules: ER27-520

On November 16, 2026, the PJM Transmission Owners filed a separate section 205 proposal in ER27-520-000. It is responsive to FERC's June 18, 2026 large-load show-cause proceeding (EL26-67-000) and is designed to work with PJM's separate Fast Energization Process filing.

The proposal would:
- Require an Eligible Customer taking transmission service on behalf of a Large Load to enter a pro forma Cost Recovery Agreement (CRA), or a comparable accepted alternative.
- Require a minimum contribution toward the Transmission Owner's revenue requirement, shortfall and termination payments, and financial security/credit support.
- Allocate Interconnection Reliability Reinforcement (IRR) costs to zones containing Large Loads studied in the Fast Energization Process, using modeled electrical impacts.
- Keep the proportional-impact allocation in place for 15 years for each portfolio; remaining IRR costs would then shift to the regional Schedule 12 methodology.
- Credit generator-related fees and certain termination payments against transmission revenue requirements.
- Add formula-rate transparency for state regulators and other interested parties and protections for municipal, cooperative and other direct wholesale customers.

The filing states that the Transmission Owners have “exclusive and unilateral rights” regarding Schedule 12 cost-allocation provisions. That is the filing parties' asserted legal position, not an independent finding made in this research record.

This proposal is **not** the RBP, and it is **not** the Flagship SAA Study Agreement. The filing's Fast Energization scope and the Flagship SAA pathway are separate. No primary record reviewed here establishes that the ER27-520 pro forma CRA or IRR allocation applies to the PORTS-Pike project. Treating it as the Flagship cost-allocation mechanism would be an unsupported join.

## 6. Six-dimension crosswalk

| Dimension | What the primary record currently shows | What remains unproven or structurally difficult to see |
|---|---|---|
| **Power accumulation** | FERC/PJM control wholesale procurement and allocation rules; Electric Distributors supply the load data; states/RERRAs can allocate RBOs; PJM Transmission Owners assert exclusive and unilateral Schedule 12 filing rights; SB Energy controls project assets and utility procurement; OpenAI has substantial lease consent, information and participation rights; NVIDIA is identified as exclusive compute infrastructure provider and has defined residual-value options and trigger rights; AEP/OHTCo controls transmission development and seeks a regulated return. | No longitudinal measure of bargaining leverage, rule-setting power, control of alternatives, or how these rights change after commissioning, default, refinancing or ownership transfer. The project's exclusive compute-provider designation raises a dependency question, but no alternative-provider or switching-cost record was reviewed. A role map is not a power-accumulation measure. |
| **Agency loss** | Under RBP, LSE wholesale obligations can persist for 15 years even if a large-load customer changes suppliers; no RBO report can cause charges to be allocated across all LSEs in a zone/area. OpenAI has negotiated consent, self-help and termination rights; the SAA agreement gives SE DC DevCo a defined 30-day post-study election. | Actual customer-level pass-through, exit costs, default remedies, retail tariff coverage and whether affected non-large-load customers can avoid or redirect charges. The RBP-to-Piketon link is not established. |
| **Benefit distribution** | OpenAI receives leased data-center capacity; SB Energy receives yield-on-cost lease revenue; AEP/OHTCo expects long-term project cost recovery and a specified ROE; NVIDIA occupies the exclusive AI compute infrastructure provider role in the OPSB project description and has a defined guaranty-related role with assumption/reletting options; RBP resources would receive 15-year capacity commitments; project applicants claim wider grid reliability benefits. | Actual net benefit by actor, realized rent/return, realized reliability benefits, avoided costs, local economic benefit, and the share of grid-wide benefits accruing to existing customers. Applicant assertions are not independent benefit measurement. |
| **Involuntary consequences** | RBP charges are assigned to LSEs rather than directly to individual data-center customers; fallback allocation can include all load in a zone/area; LSE collateral protects PJM against LSE default; PJM says retail pass-through is a separate bilateral matter. The separate ER27-520 proposal is designed to require large-load revenue contributions and security, but it remains proposed and is not shown to apply to Flagship. Local landowners and communities are affected by transmission siting and construction. | Actual RBP charge incidence, actual retail bill pass-through, customer collateral, stranded cost, land compensation, environmental burden and whether the project-specific customer payment commitment covers every relevant upgrade and secondary system cost. |
| **Contestability** | FERC proceedings permit intervention, comments and protests; IMM and consumer advocates filed challenges; OPSI supported the revised RBP; Ohio has PUCO and OPSB proceedings; OpenAI has contract-based consent, review, self-help and termination rights; study parties receive CEII-cleared models. | Public/retail customer access to private contracts and CEII data; an independently verified load-reporting process; direct rights of nonparties under the SAA study agreement (which says no third-party rights); practical ability to obtain a pre-consequence stay or correction; whether local participation can change final cost allocation. |
| **Persistence** | RBP resource commitments and proposed zone/area allocations persist 15 years; LSE obligations may survive supplier changes; PORTS-Pike leases have 20-year initial terms plus four five-year extension options; AEP describes 20-year payments after each line enters service; NVIDIA guaranties decline over the lease term. | The exact final term, transfer, true-up, exit, default and reallocation rules in the unpublished SAA, definitive cost allocation, retail service, generation and capacity agreements. No actual post-exit or post-default performance has been observed. |

### 6.1 Result by dimension

- **Power accumulation:** partially traceable through decision rights and contractual leverage; not yet measured longitudinally.
- **Agency loss:** the RBP LSE/supplier-switch mechanism is traceable as a proposed rule; actual customer-level agency and pass-through remain unknown.
- **Benefit distribution:** direct contract benefits and financial terms are substantially traceable; broader public/reliability benefits remain claims pending independent measurement.
- **Involuntary consequences:** the tariff design exposes LSEs and potentially their customers to charges and collateral; actual incidence remains unobserved.
- **Contestability:** formal routes exist for market participants and regulators, and the tenant has unusually detailed private contract rights; public access and pre-consequence power for retail customers and affected communities are materially less clear.
- **Persistence:** contract and tariff durations are visible; the complete long-term allocation and exit mechanics are not.

## 7. Reconciliation and discrepancy register

### D-01 — Capacity figures are not interchangeable

The public record uses several different measures:
- 8.0 GW-IT of critical IT capacity across the 17 OpenAI-affiliate leases.
- 0.8 GW of utility service described in the SB Energy prospectus as covered by an AEP Ohio Electric Service Agreement and Letter of Agreement.
- 9.2 GW of transmission capacity described in the SB Energy prospectus as covered by separate agreements at various stages of execution and subject to regulatory approval.
- 9,200 MW of requested demand in AEP's July OPSB application.
- Approximately 9.57 GW of additional data-center load in the PJM Study Agreement record.
- 10.4 GW total campus load in AEP's third-quarter 10-Q.
- Approximately 10.17 GW of new generation in the PJM Study Agreement record.

These figures may describe different definitions, phases, gross/IT load, existing versus incremental service, or document dates. They must not be added, substituted, or treated as equivalent without the underlying schedules and engineering definitions.

### D-02 — Initial phase mismatch

AEP's July OPSB application describes an initial 3,000-MW load by the end of 2028. AEP's later Form 10-Q describes an initial 800-MW phase served from existing transmission capacity. SB Energy's prospectus likewise describes 0.8 GW of utility service. The timing, scope and contractual meaning of the 3,000-MW and 800-MW descriptions remain unreconciled.

### D-03 — Executed transmission agreements versus agreements still in progress

AEP's Form 10-Q says definitive agreements were executed in August 2026. SB Energy's November 19 prospectus says the utility service, transmission expansion and 9.2-GW transmission-cost allocation agreements were at various stages of execution and subject to final regulatory approvals. The records may concern different components or phases, but the complete executed agreements were not reviewed. Preserve as a scope/stage discrepancy, not a proven contradiction.

### D-04 — RBP inclusion of PORTS-Pike not established

The RBP proposal uses Electric Distributor reports of incremental Large Load growth between 2026 actual and 2028/2029 expected summer peaks. No reviewed primary record ties the PORTS-Pike load, its specific incremental MW, or its LSE to the RBP report, zone allocation, RBO or charge calculation. The project being in PJM and exceeding the Large Load threshold is not enough to establish inclusion.

### D-05 — Final SAA cost allocation not retrieved

The PJM Study Agreement expressly leaves cost allocation and rate recovery to later PUCO and FERC processes. The underlying PUCO SAA agreement and final definitive cost allocation instrument were not retrieved. The public lease itself points to those separate instruments for transmission-capital allocation. Their terms are essential to a complete cost-transfer ledger.

### D-06 — No actual charge/payment evidence

No actual RBP charge, LSE collateral posting, retail pass-through invoice, AEP customer collateral receipt, transmission payment, or final utility bill was verified. Contractual obligations and disclosed commitments must not be described as paid amounts.

### D-07 — Private-credit chain remains separate

No primary instrument reviewed here connects CoreWeave debt, lender syndicates, BDC/fund valuations, or creditor losses to the PORTS-Pike project or the RBP. The OpenAI/NVIDIA/SB Energy documents do not close the CoreWeave-to-PJM hypothesis in issue #107.

## 8. What would falsify or materially change this reconstruction?

The following primary records are required before any stronger conclusion:

1. The complete PUCO docket file for the companion Flagship SAA / reasonable-arrangement proceeding, including the verified docket identifier, application, SAA agreement, exhibits, comments, proposed orders and final order.
2. The executed Definitive Cost Allocation Agreement, Transmission Agreement, equipment purchase agreement, retail service agreement, and all related collateral/security instruments.
3. Actual collateral posting confirmations, invoices, payment histories, true-ups, refunds and cost-recovery schedules for the Piketon project.
4. The final PJM System Upgrade Report and associated CEII model/data package, reviewed by an independent qualified reviewer.
5. The final FERC disposition of ER27-126 / ER27-126-001 and the final accepted SAA/cost-allocation filing.
6. The final FERC disposition of ER27-520, the companion Fast Energization filing, and any accepted CRA or alternative agreement; then determine whether any such mechanism actually governs Flagship.
7. The full PJM/ED source data for the RBP incremental Large Load report, including the specific AEP Ohio zone/area quantities and any inclusion/exclusion of PORTS-Pike.
8. The relevant state/RERRA RBO determination, LSE allocation, RBP charge calculations, collateral requirement and any later reassignment.
9. The retail supply and capacity contracts, including the party responsible for RBP charges, pass-through rights, notice/cure, collateral, dispute, stay, termination and refund terms.
10. Actual retail bills and tariff/rider recovery data for affected customer classes, with customer privacy protected.
11. The complete OPSB docket records for the Baku-Gavin line, related Baku substation/extension and generation facilities (including 26-0746-EL-BGN and 26-1070-EL-BGN), including final orders, conditions, public-hearing transcripts, landowner objections, compensation and environmental mitigation.
12. Independent evidence of actual grid/reliability benefits, costs avoided, local economic benefits, and who receives them.
13. For the original #107 private-credit chain, primary loan/credit agreements, security schedules, issuer and fund exposures, valuation records and cash-flow evidence. No CoreWeave-to-PJM link should be asserted without a traceable contract or payment path.

## 9. Architecture challenge and disposition

### 9.1 What this test supports

The existing Consequence architecture already has concepts and methods for:
- named accountable and decision owners;
- affected parties and consequence surfaces;
- evidence, provenance and unresolved questions;
- cost transfer, beneficiary/payer and remedy analysis in existing research records;
- external review, stop paths, contestability and persistence.

This case does not establish broad conceptual blindness. It demonstrates that a complete allocation reconstruction requires cross-linking evidence from multiple legal and financial systems. A single receipt, tariff, lease, docket or project record is insufficient.

### 9.2 What remains structurally difficult

A simple owner/payer/receipt representation can miss:
- the difference between legal payer and ultimate economic bearer;
- the difference between a tenant's private consent rights and a public regulator's authority;
- the difference between a study deposit and a final infrastructure-cost allocation;
- the difference between a proposed 15-year wholesale obligation and an executed retail pass-through;
- the difference between a guaranteed residual value and a guarantee of all payment obligations;
- the difference between a documented appeal route and effective pre-consequence contestability;
- the difference between a project's claimed public benefits and independently measured benefits.

The six dimensions therefore need to be tested as a linked distribution, not as six isolated checkboxes. The architecture must preserve actor identity, legal instrument, time, evidence quality, dependency, reversibility, and who can still say no at each stage.

### 9.3 Disposition

**PARTIAL TRACEABILITY / CROSS-RECORD INTEGRATION GAP / MATERIAL PRIMARY EVIDENCE STILL MISSING.**

The public primary record supports meaningful reconstruction of:
- proposed RBP cost allocation and its default LSE fallback;
- PJM's wholesale-versus-retail boundary;
- the Flagship study and its limits;
- executed OpenAI-affiliate leases and NVIDIA residual-value support;
- AEP's disclosed project transmission payment structure and regulatory contingencies.

It does not yet support:
- a final SAA allocation;
- a complete transmission/retail cost ledger;
- actual RBP or project cash flows;
- direct assignment of PORTS-Pike to RBP charges;
- a complete measure of who accumulates power over time;
- proof that all affected retail customers or communities have meaningful power to contest.

The central challenge remains open:

**Can the architecture see who accumulates power, not merely who receives the consequences?**

No schema, doctrine, lane, or implementation change is proposed. No external outreach, regulatory filing, financial action, certification, or real-world intervention is authorized by this research record.

**The Four As remain diagnostic lenses. Allocation has not earned constitutional status. CAN ⊬ MAY.**

## 10. Primary-source register

Accessed/reviewed for this bounded reconstruction. Links point to the issuing body or the filed document where available.

| ID | Primary record | What it supports | Evidence class / limit |
|---|---|---|---|
| S01 | [FERC Order, 196 FERC ¶ 61,245, Sept. 29, 2026, ER26-3380-000 / EL26-108-000](https://www.pjm.com/pjmfiles/directory/etariff/FercOrders/9154/20260929-er26-3380-000.pdf) | RBP acceptance/suspension, further procedures, cost allocation and collateral issues | Commission order |
| S02 | [Federal Register notice of EL26-108-000, Oct. 6, 2026](https://www.govinfo.gov/content/pkg/FR-2026-10-06/html/2026-20421.htm) | Section 206 investigation and refund effective date | Formal notice |
| S03 | [FERC notice extending briefing deadlines, Oct. 23, 2026](https://www.pjm.com/-/media/DotCom/documents/ferc/orders/2026/20261023-notice-extending-deadlines-for-initial-briefs-reply-briefs-in-el26-108-000-et-al.pdf) | Paper hearing abeyance and Jan. 11 / Jan. 26 deadlines | Commission procedural notice |
| S04 | [PJM revised RBP filing, Nov. 9, 2026, ER27-454-000](https://www.pjm.com/pjmfiles/directory/etariff/FercDockets/9977/20261109%20er27-454-000.pdf) | Proposed incremental-load reporting, zone allocation, RBO, fallback, 15-year term and collateral | Applicant's proposed tariff and explanation; not final |
| S05 | [IMM protest, Nov. 30, 2026, ER27-454-000](https://www.monitoringanalytics.com/filings/2026/IMM_Protest_Docket_No_ER27-454_20261130.pdf) | Independent Market Monitor's challenge to cost allocation, forecast verification and collateral | Party protest; not an adjudicated finding |
| S06 | [PJM answer, Dec. 22, 2026, ER27-454-000](https://www.pjm.com/-/media/DotCom/documents/ferc/filings/2026/20261222-er27-454-000.pdf) | PJM's position on LSE wholesale obligations, retail contracts, collateral and supplier changes | Applicant's answer; not an adjudicated finding |
| S07 | [FERC docket sheet, ER27-454-000](https://elibrary.ferc.gov/eLibrary/docketsheet?docket_number=ER27-454&sub_docket=000) | Filing history through Dec. 25, 2026 | Procedural snapshot; later filings/orders may change status |
| S08 | [PJM Study Agreement filing, Oct. 13, 2026, ER27-126-000](https://www.pjm.com/pjmfiles/directory/etariff/FercDockets/9925/20261013-er27-126-000.pdf) | Parties, study scope, deposits, CEII access, no-allocation boundary, PUCO 120-day action | Executed study agreement filed under FPA §205 |
| S09 | [PJM answer to comments, Nov. 20, 2026, ER27-126-000](https://www.pjm.com/-/media/DotCom/documents/ferc/filings/2026/20261120-er27-126-000.pdf) | Scope of study agreement; later PUCO/FERC allocation processes | Applicant's answer |
| S10 | [PJM Filings & Orders page](https://www.pjm.com/library/filing-order) and [Federal Register combined notice](https://www.federalregister.gov/documents/2026/12/28/2026-26313/combined-notice-of-filings-1) | FERC deficiency letter Dec. 7, PJM response Dec. 18, Jan. 8, 2027 comment deadline for ER27-126-001 | Official procedural record; deficiency letter and response were not separately parsed in full in this pass |
| S11 | [Ohio FEA SAA request, included as Schedule A in S08](https://www.pjm.com/pjmfiles/directory/etariff/FercDockets/9925/20261013-er27-126-000.pdf#page=33) | Ohio's request to assign costs to Ohio and then further allocate them to SB Energy | State request reproduced in filed agreement |
| S12 | [AEP Baku-Gavin application, OPSB 26-0426-EL-BTX](https://aeptransmission.com/Ohio/Baku-Gavin/docs/Baku%20Gavin%20765%20kV%20Transmission%20Line%20Application.pdf) | 9.2-GW request, 3-GW initial phase, line purpose, claimed customer payment and local effects | Applicant's siting application; cost tables include redactions |
| S13 | [Ohio Power Siting Board case page, 26-0426-EL-BTX](https://opsb.ohio.gov/cases/26-0426-el-btx) | Baku-Gavin line approval status and project summary | Regulator's public case page; does not approve all Flagship infrastructure |
| S14 | [AEP Form 10-Q, quarter ended Sept. 30, 2026](https://www.sec.gov/Archives/edgar/data/4904/000000490426000072/aep-20260930.htm) | Executed definitive agreements, 10.4-GW project description, $5B budget, ROE, 20-year payments, collateral condition | Issuer SEC disclosure; customer is unnamed |
| S15 | [SB Energy Form S-1/A, filed Nov. 19, 2026](https://www.sec.gov/Archives/edgar/data/2133037/000162828026075026/sbenergy-sx1a3.htm) | 17 OpenAI-affiliate leases, 8.0-GW-IT, 20-year terms, NVIDIA guarantees, utility and retail-supply status | Issuer SEC disclosure |
| S16 | [Lease Agreement, PORTS Building 1 / VELA I Holdings, Exhibit 10.46](https://www.sec.gov/Archives/edgar/data/2133037/000162828026075026/exhibit1046-sx1a3.htm) | Utility cost pass-through, capex exclusion, tenant consent and participation rights | Filed contract exhibit; certain information redacted |
| S17 | [NVIDIA Residual Value Guaranty, Building 1, Exhibit 10.31](https://www.sec.gov/Archives/edgar/data/2133037/000162828026075026/exhibit1031-sx1a3.htm) | Tenant-parent guaranty recital, transmission commitment recital, $105B aggregate cap | Filed contract exhibit; certain information redacted |
| S18 | [PUCO release on AEP Ohio large-load protections, Aug. 5, 2026](https://puco.ohio.gov/news/process-protects-aep-customers-from-potential-data-center-costs) | 180-day notice for return to default service and customer-specific procurement costs | Commission public summary of order in 26-113-EL-ATA; applicability to PORTS-Pike contract must be verified |
| S19 | [PJM Transmission Owners' proposed large-load transmission tariff filing, ER27-520-000](https://www.pjm.com/pjmfiles/directory/etariff/FercDockets/9993/20261116-er27-520-000.pdf) | Separate proposed transmission cost allocation/recovery, CRA, minimum revenue contributions, credit support, 15-year IRR allocation, transparency, and asserted Schedule 12 filing authority | Applicant's proposed tariff and legal position; not final and not shown to govern Flagship SAA |
| S20 | [Ohio Power Siting Board PORTS-Pike project page](https://opsb.ohio.gov/about-us/resources/ports-pike) | Project overview, 10-GW campus description, 20-year OpenAI lease summary, NVIDIA role, related utility siting cases and public-hearing status | Regulator's public project summary; claims about funding and regional benefits are not independent outcome measurements |

## 11. Evidence custody note

This document is a research synthesis. It does not replace the source records. Preserve the original filings, their native metadata, accession numbers, docket dates, exhibit numbering, redactions and later amendments. Do not silently reconcile capacity figures, contract stages, or cost pathways. Future additions should append dated evidence and explicit corrections rather than overwrite the present uncertainty.

**Freeze the evidence. Never freeze the search.**
