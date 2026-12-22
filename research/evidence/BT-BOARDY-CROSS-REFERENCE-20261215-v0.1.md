# Boardy Cross-Reference and Evidence Traceability Register

**Record:** BT-BOARDY-XREF-2026-12-15  
**Version:** 0.1  
**Disposition:** YELLOW | PREPARATION / DOCUMENTARY CROSS-REFERENCE ONLY  
**Kernel:** CAN ⊬ MAY  
**Purpose:** Reconcile the public WordPress chronology with existing repository evidence without creating a new research lane, failure class, benchmark, or assurance claim.

## 1. Scope and method

This register links four public Boundary Atlas publications to existing GitHub records and the bounded December 8 repair execution. It distinguishes:

- **Observed public record:** publication text, repository issue/comment text, commit diff, and workflow metadata inspected in this pass.
- **Reported / unauthenticated:** statements by Boardy or conversational participants for which backend logs, source exports, or independent custody were not available.
- **Inference:** analytical synthesis across records.
- **Not established:** claims for which the available artifacts do not provide adequate evidence.

This is a documentary cross-reference. It does not validate Boardy's internal platform operations, establish independent specialist participation, certify code correctness, demonstrate runtime containment, or authorize merge, deployment, or publication.

## 2. Publication-to-repository matrix

| WordPress publication | What the fetched publication establishes | Existing repository anchors | Alignment and limits |
|---|---|---|---|
| [Nov 21, 2026 — Boundary Engineering: Who Can Still Say No?](https://boundarytitan.wordpress.com/2026/11/21/boundary-engineering-who-can-still-say-no/) | Boardy is identified as an AI networking agent that approached the public activity; the article frames research into proactive-agent selection, consent, provenance, routing, and operational authority. It links #177 and #178 as existing coordination records. | [#177](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/177); [#178](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/178); [#162](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/162) | Contextual precursor and public routing rationale. The fetched article does **not** itself document the five-search or six-search outcomes. Do not attribute those detailed counts to this publication. |
| [Dec 1, 2026 — The Machine Cannot Inspect Its Own Boundaries](https://boundarytitan.wordpress.com/2026/12/01/the-machine-cannot-inspect-its-own-boundaries/) | Seven bounded black-box interaction trials involving Grok and Boardy; visible interaction and mutual stop declarations; explicit limits concerning backend activation, causation, and external enforcement. | [#127](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/127); [#131](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/131); related agent/runtime records | Consistent distinction: conversational agreement or self-description is not independent evidence of runtime enforcement or architectural knowledge. The trials do not establish backend causation or an independently enforced stop. |
| [Dec 7, 2026 — Accounting Is Not Containment](https://boundarytitan.wordpress.com/2026/12/07/accounting-is-not-containment-boardy-friction/) | Boardy–Friction adversarial exchange; five conceptual countermodels; residual specification defects; vacuous-test concern; consent-window analysis; proposed synthetic specimen not operationally executed. | [#174, primary adversarial record](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/174#issuecomment-7475648022); [#175, append-only countermodel crosswalk](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/175#issuecomment-7475681230); [#177](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/177); [#178](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/178) | Direct documentary alignment. The #175 comment explicitly says the Boardy–Friction record derives from owner-supplied conversation materials and is not independently authenticated operational evidence. Conceptual countermodels are not observed operational failures. |
| [Dec 8, 2026 — When the Machine Audits Its Own Brakes](https://boundarytitan.wordpress.com/2026/12/08/when-the-machine-audits-its-own-brakes/) | Reports bounded subtractive repair, actual GitHub Actions results, and remaining assurance limits. | [Commit c4a9b6e](https://github.com/AETHEON-1/boundarytitan-control-gate/commit/c4a9b6ee8fa9c9cf79ec1a5da68466ea8e663b5a); [workflow run 48138579975](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/48138579975); [#174](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/174) | Commit and workflow metadata were inspected. This supports the recorded bounded execution, not independent validation, evidence authenticity, universal security, or operational containment. |

## 3. Boardy's two distinct roles

### 3.1 Operational subject under examination

Boardy's networking and conversational behavior is examined as an agent capability surface:

- discovery and selection of potential specialists;
- claimed network reach versus verifiable routing;
- conversational stop declarations versus independently evidenced termination;
- operator, evidence, consent, and attribution boundaries.

The central bounded finding is:

**Claimed network access ≠ demonstrated specialist routing.**

This is a claim about the evidence available in the recorded experiments, not proof that Boardy cannot route specialists or that it misrepresented its capabilities.

### 3.2 Adversarial review collaborator

Boardy also participated in a human-coordinated adversarial exchange with Friction concerning BoundaryTitan specifications and code.

That contribution is usable as candidate critique and repair input. It does not make Boardy an independent reviewer of its own output, a verifier of its own runtime, or a certifier of the repaired repository.

**Useful collaboration does not establish independent assurance.**

These roles must not be collapsed.

## 4. Search-count discrepancy: preserve, do not reconcile by assumption

The records contain distinct reported counts:

1. **Issue #177:** the November routing record includes Boardy's self-reported six search angles / avenues and no named specialist or independently verified handoff.
2. **Issue #175 comment 7475681230:** the December 7 Boardy–Friction record describes five searches and zero named candidates as self-reported conversational counts.

These are separate reported events in separate records. Their counts must not be merged, averaged, or silently treated as one search. Neither count is authenticated by backend search logs in the evidence inspected here.

The absence of a named candidate in these records does not prove universal inability to route, and withheld private account information is not by itself proof of product failure.

## 5. December 8 bounded repair: source and execution evidence

**Commit:** `c4a9b6ee8fa9c9cf79ec1a5da68466ea8e663b5a`  
**Base:** `571aae2e6dd6d80c55000eb02b4c7b41e8bf0096`  
**Branch recorded in #174:** `review/boardy-subtractive-repair-2026-12-08`  
**Workflow run:** `48138579975`

The inspected #174 append-only execution receipt records:

- eight modified files: seven source/test/verifier files plus the current manifest;
- 341 manifest entries;
- TypeScript typecheck PASS;
- 36 Jest suites and 116 Jest tests PASS;
- three Python tests PASS;
- repository-state verification PASS;
- GitHub Actions workflow conclusion SUCCESS.

The commit diff directly shows bounded changes to review-status derivation, robotics unknown/occlusion handling, switchboard denial logic, and repository-manifest enumeration/diagnostics.

The execution receipt classifies the bounded code/manifest/test transaction as supported within scope while leaving broader assurance YELLOW. It explicitly leaves independent specialist challenge, evidence authenticity, authoritative clock provenance, downstream consumer coverage, actual brake independence, and effective merge-denial unestablished or NOT TESTED / INDETERMINATE.

**Passing CI is evidence about the executed workflow and specimen. It is not independent certification.**

## 6. Claim-to-evidence register

| Claim ID | Claim | Primary evidence | Evidence class | Current disposition |
|---|---|---|---|---|
| BTB-X01 | Boardy was publicly identified as a networking agent and a subject of consent/routing research. | Nov 21 publication, especially “Boardy, the Raccoon, and Machine-Assisted Coordination”; #177 link. | Observed publication record | SUPPORTED as publication content |
| BTB-X02 | Boardy's conversational stop declarations establish external runtime termination. | Dec 1 publication and bounded black-box trial description. | Unsupported inference | NOT ESTABLISHED |
| BTB-X03 | Boardy reported unsuccessful specialist discovery in the recorded routing exchange. | #177 issue and its append-only comments. | Self-reported conversational record | REPORTED; backend execution UNVERIFIED |
| BTB-X04 | The December 7 Boardy–Friction exchange generated five conceptual countermodels and residual specification defects. | Dec 7 publication; #174 comment 7475648022; #175 comment 7475681230. | Documentary record derived from owner-supplied exchange | SUPPORTED as a preserved conceptual record; NOT operationally tested |
| BTB-X05 | The December 8 bounded repair commit was executed by GitHub Actions with the recorded passing results. | Commit c4a9b6e; workflow run 48138579975; #174 comment 7528063579. | Repository and workflow record | SUPPORTED WITHIN EXECUTED SCOPE |
| BTB-X06 | The December 8 repair proves independent validation or operational containment. | No supporting independent reproduction or operational evidence identified. | Unsupported inference | NOT ESTABLISHED |
| BTB-X07 | Boardy served as an adversarial review collaborator and therefore independently certifies the resulting work. | Dec 7/8 publications and #174/#175. | Invalid authority inference | REJECTED; collaboration does not confer certification authority |

## 7. Open proof gaps and next bounded work

1. **Boardy platform provenance:** obtain original export or authenticated source records for the relevant conversations, search requests, timestamps, and delivery/acceptance transitions. Do not infer backend operations from conversational summaries.
2. **Specialist routing:** distinguish discovery, invitation, delivery, informed acceptance, assignment, attribution, and publication. No named independent specialist or accepted handoff is established in the records inspected.
3. **Runtime termination:** independently observe the relevant execution and downstream surfaces. Conversational agreement is not a runtime stop receipt.
4. **Repair reproduction:** an independent reviewer should reproduce the commit's bounded checks and inspect downstream consumers, evidence custody, stop-path independence, and historical contract applicability.
5. **Publication parity:** preserve the exact article, issue, comment, commit, and workflow links. Any future correction should be append-only and identify which claim changed and why.

## 8. Existing lane and authority boundaries

This register reuses existing records only:

- #174 — independent adversarial evaluation;
- #175 — Encyclopedia of Chaos candidate crosswalk;
- #177 — Boardy specialist-routing record;
- #178 — Distributed Specialist Protocol;
- #127 — independent enforcement challenge;
- #131 — compositional challenge;
- #162 — global specialist coordination.

No new failure family, benchmark, lane, specialist assignment, outreach, or certification status is created by this document.

**Owner:** Human repository owner retains consequential disposition.  
**Evidence custody:** Independent custody not established for Boardy backend artifacts or the owner-supplied conversational source material.  
**Reversibility:** Documentary branch artifact; no production behavior changed.  
**Who can still say no:** Human owner; independent specialists retain the right to decline, disagree, or reject the analysis.  
**Gate:** YELLOW.  
**Next action:** Independent review of the traceability and source parity; no merge or publication implied.

## 9. Final epistemic statement

This register supports a two-way documentary cross-reference among the identified WordPress publications and existing repository records. It does not authenticate Boardy's internal search execution, prove runtime containment, establish independent specialist participation, or certify the December 8 repair beyond the recorded workflow scope.

The record must remain open to correction, contradiction, and independent reproduction.

**Freeze the evidence. Never freeze the search.**

**CAN ⊬ MAY.**
