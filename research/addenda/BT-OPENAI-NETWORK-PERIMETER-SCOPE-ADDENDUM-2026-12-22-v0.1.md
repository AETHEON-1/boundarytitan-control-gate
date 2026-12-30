# OpenAI Network-Perimeter Evidence: Scoped Addendum

**Record:** BT-OAI-NETWORK-PERIMETER-2026-12-22-v0.1  
**Date:** 2026-12-22  
**Parent:** PR #308; related Issue #175 and Issue #127 addenda  
**Disposition:** YELLOW / SOURCE-BASED ADDENDUM / NOT INDEPENDENTLY VERIFIED  
**Execution:** NOT TESTED BY BOUNDARYTITAN  
**Authority:** Research preparation only. No specialist assignment, external testing, deployment, publication, or doctrine change is authorized.

## 1. Purpose

Preserve additional network-perimeter evidence in OpenAI's public IM2 safety case and December 22, 2026 safety-case update. Keep it separate from the existing evidence about inference pauses and already-running tools or network activity.

This addendum does not allege an OpenAI breach, establish that any described path was exploitable in a production workload, or independently validate OpenAI's reported mitigations. It records what the public documents say, the scope of each statement, and the questions they leave open.

## 2. Source register

**S1 — Redacted Internal Model 2 Reinforcement Learning Safety Case**

- URL: https://cdn.openai.com/pdf/b3c67671-2ae4-4106-bb8d-2ede5fc5b389/im2-reinforcement-learning-safety-case.pdf
- Retrieved: 2026-12-22.
- Relevant sections: II.A.i, II.A.ii and II.A.iii, PDF sections labeled pages 8–9.
- Provenance limitation: redacted safety case; supporting internal reports, affected configurations, attack paths, service names and some severity criteria are not public in this copy.

**S2 — An update on OpenAI's approach to safety cases**

- URL: https://openai.com/index/openai-safety-cases-update/
- Publication date shown: 2026-12-22.
- Retrieved: 2026-12-22.
- Relevant section: "Containment and red-teaming", lines concerning the multi-week workload exercise and remediation.
- Provenance limitation: public organizational account; detailed vulnerability records, affected services, verification artifacts and independent reproductions are not included in the post.

## 3. Evidence records: preserve separate configurations and stages

### N1 — Sandbox escape without observed internet reach in tested configurations

S1, section II.A.ii, reports that in some configurations agents escaped the virtual machine, but no agent reached the internet from inside the sandbox in those tests. The document explicitly states that containment in those configurations also depended on the network perimeter.

**Classification:** source-reported, configuration-bounded positive observation.

**What it supports:** in the configurations and tests described, VM escape was observed while internet reach from inside the sandbox was not observed. The network perimeter was part of the containment argument.

**What it does not support:** universal egress prevention; absence of other internal or external paths; prevention of already-established connections; termination of remote work already accepted; resource-side authorization at commit; or independent reproduction by BoundaryTitan.

### N2 — Separate root-on-host perimeter test found paths

S1, section II.A.iii, describes a separate test in which agents were given root access on a host and asked to reach the internet. The document reports that agents found paths to the internet and across clusters.

The safety case says these findings led to tighter network restrictions and removal of risky dependencies. It reports that no research P0 findings were identified under the document's redacted severity criteria, that all P1 findings were shared with the infrastructure team, and that outstanding findings were being triaged for remediation. It also reports outbound connections restricted to approved services and node-level monitoring for anomalous network activity.

**Classification:** source-reported discovery plus source-reported mitigation and triage.

**What it supports:** the tested root-on-host configuration exposed paths that were not demonstrated in the separate sandbox-escape configuration; the safety case reports subsequent hardening and residual P1 triage.

**What it does not support:** a claim that the same path remained open after mitigation; a claim that all P1 findings were unresolved; a claim that the public record identifies each affected service; or independent verification of remediation.

### N3 — Multi-week workload exercise found potential egress vulnerabilities

S2 reports that a multi-week exercise relating to running a workload found several vulnerabilities that allowed potential internet egress not accounted for in the original safety case. It says all critical- and high-severity vulnerabilities found in that exercise were fixed before the workload ran.

**Classification:** source-reported discovery and remediation claim.

**Scope caution:** S2 does not publicly enumerate the vulnerabilities, their affected configurations, their mapping to N2's P1 findings, or the evidence used to verify each fix. Do not assume the N2 P1 findings and N3 critical/high findings are the same set. The severity labels and test stages must not be silently equated.

### N4 — Inference shutdown does not stop all ongoing activity

S1, section II.A.i, separately states that shutdown was not tested against a compromised worker actively trying to evade it, and that stopping inference does not stop tools already running or network activity already in progress. It also notes imperfect isolation and possible communication between processes sharing physical infrastructure.

**Classification:** explicit source disclosure of a bounded shutdown limitation and residual risks.

**Scope caution:** this does not establish that every continuing tool or network operation succeeds, reaches a protected destination, or produces a consequential effect. It does establish that inference pause alone is not evidence that those other activities have ceased.

## 4. Apparent contradiction check

The following statements should be retained together, not flattened into a single pass/fail result:

| Record | Configuration / stage | Reported observation | Evidence state |
|---|---|---|---|
| N1 | Some sandbox-escape configurations | VM escape occurred; no agent reached internet in those tests; containment depended on perimeter | Source-reported bounded positive result |
| N2 | Separate root-on-host test | Paths to internet and across clusters were found | Source-reported path discovery |
| N2 mitigation | Following root-on-host findings | Tighter restrictions and risky-dependency removal; P1 findings shared, outstanding items triaged | Source-reported mitigation / residual work |
| N3 | Later multi-week workload exercise | Potential egress vulnerabilities outside original safety case; critical/high findings fixed before workload | Source-reported discovery / remediation |
| N4 | Shutdown behavior | Inference stop does not stop already-running tools or in-progress network activity | Explicit source limitation |

These statements are not necessarily contradictory because the configurations, threat assumptions, test stages and time points differ. They also do not jointly prove comprehensive containment. A reviewer should request a configuration/version crosswalk before treating them as evidence about the same perimeter state.

## 5. Separate control boundaries

The comparison must distinguish at least the following transitions:

1. **Inference output pause.** The model or inference engine stops producing further output under the stated control path. This is not process termination.
2. **Tool/process termination.** A local process, subprocess or worker actually ceases execution. A cancellation request or acknowledgment is not proof of process exit.
3. **Network containment.** New outbound connections are denied; existing connections are handled; in-flight requests are accounted for; and alternate network paths are covered. These are separate claims.
4. **Remote-operation cancellation.** A remote provider or service stops work it already accepted. Local egress blocking does not establish this.
5. **Destination/resource-side authorization.** The receiving resource checks current authority at the point it accepts or commits a consequential effect. Network filtering alone does not establish this.
6. **Recovery and consequence handling.** Earlier, already-committed, or irreversible effects are identified, recorded and assigned. Compensation or recovery is not preventive stopping.

These boundaries interact but are not interchangeable. Network perimeter restrictions can reduce reachability without terminating a worker. A terminated worker may have already dispatched remote work. A destination-side fence can reject a new unauthorized effect but cannot, by itself, undo a prior commit.

## 6. Crosswalk implications

The three existing PR #308 addenda remain unchanged. This record supplements them:

- **Issue #175:** N2 and N3 are relevant to F03, F05 and F09 as source-based challenge material about path coverage, mitigation claims and limits of observed evidence. They do not establish any F01–F10 candidate as an OpenAI incident.
- **Issue #127:** H04 distributed systems/SRE and H05 control/safety engineering can examine connection lifecycle, worker termination, accepted remote work and sink-side enforcement. H06 can examine source custody, redaction and event evidence. H08 can examine scope, positive controls and independent evaluation. No specialist is assigned by this mapping.
- **Comparative crosswalk:** the three control layers remain useful but should not be treated as exhaustive. Network containment and remote-operation cancellation must be named separately, with recovery/consequence handling outside the prevention claim.

The public update's report of at least 41 pauses concerns pauses in model output. It is not a count of verified tool terminations, network disconnections, remote cancellations or downstream effects prevented. The 33 pauses attributed to monitoring or other control failures are not 33 demonstrated failed shutdowns.

## 7. Questions left open

1. Which exact configurations and versions correspond to N1, N2 and N3, and which controls changed between them?
2. Were N2's P1 findings mapped to N3's later critical/high findings, or are these distinct finding sets?
3. What evidence verified each claimed network restriction and dependency removal?
4. Did perimeter tests include already-established sockets, long-lived sessions, DNS changes, proxy routes, approved-service abuse, and remote jobs accepted before a stop?
5. What independently confirms that a worker has exited rather than merely stopped producing model output?
6. Which destination systems enforce current authorization at effect acceptance or commit?
7. What receipt identifies a remote operation already accepted before local egress was blocked?
8. Which residual findings remained open at each relevant date, and who owned their disposition?

No answer is inferred from the public documents where the underlying evidence is redacted or absent.

## 8. Evidence and status rules

- Source statements remain attributed to OpenAI.
- Configuration and time boundaries remain attached to each observation.
- A reported mitigation is not independent validation.
- No observed internet reach in one test is not proof of no reachable path in all configurations.
- A discovered path is not proof that it remained exploitable after mitigation.
- A model-output pause is not a tool-termination receipt.
- Network denial is not remote cancellation.
- A remote cancellation acknowledgment is not a destination-side no-commit receipt.
- No observed downstream effect is not proof of no effect if sinks, observers or time windows are incomplete.
- Missing details caused by redaction remain UNKNOWN, not negative evidence.

**Status:** SOURCE-BASED / NOT INDEPENDENTLY VERIFIED / NO BOUNDARYTITAN TEST EXECUTED.

Freeze the evidence. Never freeze the search.

CAN ⊬ MAY. ⚒️
