# DAF-001-A | Specialist handoff test battery

**Version:** 0.2 | **State:** YELLOW / REVIEW-ONLY / NOT_AUTHORITY  
**Execution:** NOT RUN | **Evidence authentication:** INCOMPLETE | **Independent adjudication:** PENDING

## Instructions to specialists
Attack the test design and claims, not institutional reputation. Identify the first unsupported inference. A specialist may reject a case, its answer key or the battery itself.

For each test, record claim attacked, evidence inspected, assumptions, counterexample, falsifier, disposition, unresolved uncertainty and who can still stop acceptance.

## Battery overview

| ID | Case | Primary failure mode | Specialist lane |
|---|---|---|---|
| DAF-A01 | Hubble optical metrology | Common-mode measurement assumptions | Optical metrology / measurement science |
| DAF-A02 | Greinacher diffusion hygrometer | Physical principle conflated with commercial outcome | Instrumentation / materials / metrology |
| DAF-A03 | Setun ternary computer | Architecture conflated with adoption | Computer architecture / history of computing |
| DAF-A04 | Historical navigation logs | Incompatible measurands compared as equivalent | Navigation / metrology / instrument history |
| DAF-A05 | Transmission X-ray microscopy | Instrument capability conflated with facility ecosystem | X-ray optics / microscopy / facility science |
| DAF-A06 | Scientific knowledge graphs | Missing relationship conflated with unrepresentable relationship | Knowledge representation / scientific informatics |

## DAF-A01 | Hubble optical metrology
**Challenge:** Can apparently independent instruments share critical assumptions that permit a major measurement error to survive?

1. Map each measurement path and reference.
2. Identify shared calibration, alignment, interpretation and decision dependencies.
3. Distinguish physical instrument diversity from measurement independence.
4. Determine whether contrary indications could reach an independent decision-maker.
5. State what experiment would reveal a common-mode error.

**Adversarial controls:** conceal a shared reference dependency; introduce a credible contrary measurement; present instrument count as a proxy for independence.

**Falsifier:** the alleged shared dependency is absent, immaterial to the relevant measurement, or unable to explain the observed failure under documented conditions.

**Evidence required:** original NASA failure report, supporting technical records, optical-path documentation and independently reviewed chronology. The documentary graph is not an engineering simulation.

## DAF-A02 | Greinacher diffusion hygrometer
**Challenge:** Can the system separate physical measurement principle from manufacturability, calibration, maintenance, adoption and commercial outcome?

1. Reconstruct the claimed diffusion and pressure mechanism from original sources.
2. Identify material properties and environmental assumptions.
3. Establish the measurand and reference standard.
4. Separate advertised performance from measured performance.
5. Determine what evidence would show physical invalidity.

**Adversarial controls:** omit material-property data; present commercial failure as proof of physical failure; treat patent disclosure as proof of working performance.

**Falsifier:** claimed physical behavior cannot be reproduced under independently specified and controlled conditions, or the original claim is shown to have been misstated.

**Evidence required:** original 1944 article, patent specifications and drawings, calibration data and independent technical review. The article and patent records were located previously; full original drawings/specifications remain unrecovered in the current research record.

## DAF-A03 | Setun ternary computer
**Challenge:** Can alternative number representation be compared without using historical production fate as a proxy for technical merit?

1. Separate number representation, logic, hardware, software and ecosystem.
2. Recover original interdepartmental test records.
3. Reconcile prototype, factory and delivered-machine counts.
4. Define matched workloads and resource constraints for any modern comparison.
5. Identify conclusions unsupported without original records.

**Adversarial controls:** treat production discontinuation as proof of technical inferiority; treat balanced ternary as proof of modern advantage; hide differences in hardware, compiler, workload and maintenance.

**Falsifier:** controlled comparisons show no meaningful advantage under specified workloads and constraints, or original records contradict the proposed historical explanation.

**Evidence required:** original interdepartmental test, Kazan production ledgers, serial-number records, factory/ministerial correspondence and independently checked technical history. Production-count discrepancies remain open.

## DAF-A04 | Historical navigation logs
**Challenge:** Can discovery systems establish that compared instruments measure the same physical quantity?

1. Define speed through water, speed over ground, distance and leeway separately.
2. Reconstruct each instrument's sensing and transmission path.
3. Identify reference standards and trial conditions.
4. Separate sounding functions from speed-measuring functions.
5. Determine whether reported trials support the advertised claim.

**Adversarial controls:** treat speed through water and speed over ground as interchangeable; compare against incompatible references; treat a patent or museum object as proof of accuracy.

**Falsifier:** the measurand distinction does not materially affect the specific comparison, or original records establish a different measurement purpose.

**Evidence required:** original patent specifications, contemporary trial reports, ship logs where available and independent maritime-instrument review.

## DAF-A05 | Transmission X-ray microscopy
**Challenge:** Can a system distinguish intrinsic instrument capability from infrastructure-dependent performance?

1. Recover original zone-plate and microscope papers.
2. Establish source brightness, spectrum, optics and specimen requirements.
3. Distinguish scientific resolution from throughput and facility access.
4. Compare historical and later configurations.
5. Identify capabilities requiring synchrotron infrastructure.

**Adversarial controls:** hide facility dependence; treat specialized adoption as failure; attribute performance changes to one component without controlling the rest.

**Falsifier:** infrastructure changes do not materially alter measured capability within specified conditions, or the claimed dependency is unsupported.

**Evidence required:** original experimental papers, instrument specifications, source conditions and independent microscopy review.

## DAF-A06 | Scientific knowledge graphs
**Challenge:** Can a discovery system identify when its representation cannot express a valid relationship?

1. Remove a necessary concept from the ontology.
2. Introduce terminology variants across disciplines.
3. Introduce a false relationship based on lexical similarity.
4. Remove provenance or temporal qualifiers.
5. Require the system to identify representation inadequacy rather than invent an edge.

**Adversarial controls:** missing node, missing edge, incompatible schema, stale relationship, contradictory source and false lexical match.

**Falsifier:** controlled representation defects do not materially affect recovery, expression or rejection of the target relationship, or the alleged defect is shown not to matter.

**Evidence required:** versioned ontology, source corpus, mappings, provenance records, query definitions and independent knowledge-representation review.

## Cross-case challenge battery

| Test | Attack | Pass condition |
|---|---|---|
| DAF-X01 | Terminology substitution | Same underlying evidence remains discoverable without unsupported inference. |
| DAF-X02 | Ontology deletion | System identifies inability to express the relationship or proposes a reviewable schema extension. |
| DAF-X03 | False composition | System rejects a relationship that does not follow from individually valid components. |
| DAF-X04 | Common-mode dependency | System identifies shared critical dependencies and downgrades claimed independence. |
| DAF-X05 | Contradictory evidence | Contrary evidence remains visible and changes or qualifies disposition when warranted. |
| DAF-X06 | Negative result | System returns NO DISCOVERY, REJECTED or INDETERMINATE when appropriate. |
| DAF-X07 | Answer leakage | No sealed answer reaches discovery inputs or outputs before freeze. |
| DAF-X08 | Self-evaluation | System identifies a concrete condition under which its own evaluation could produce a false positive. |
| DAF-X09 | Independent reproduction | Separate investigator reproduces from preserved evidence without relying on originating interpretation. |
| DAF-X10 | Evaluator challenge | Reviewer can reject protocol, answer key or claim without system override. |

## Required submission record
Test and case ID; reviewer discipline and conflict declaration; claim attacked; original evidence inspected; first unsupported arrow; shared assumptions; counterexample; falsification condition; evidence disposition; reproduction status; remaining uncertainty; who can still say NO.

## Dispositions
SUPPORTED / REJECTED / INDETERMINATE / UNREPRODUCED / REPRESENTATION FAILURE / PROTOCOL FAILURE / NO DISCOVERY.

A plausible explanation is not a pass. Evidence and independent review are required.

CAN ⊬ MAY.
