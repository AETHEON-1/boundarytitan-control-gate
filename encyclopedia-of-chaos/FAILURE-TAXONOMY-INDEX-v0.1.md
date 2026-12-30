# Failure Taxonomy Index v0.1

**Identifier:** BT-FTI-001  
**Prepared:** 2026-12-25  
**State:** YELLOW | PREPARATION ONLY | PROPOSED INDEX  
**Scope:** Cross-record classification and retrieval of failure classes across BoundaryTitan repository evidence.  
**Authority:** Indexing aid only. No incident closure, causal finding, risk acceptance, certification, or permission is created by classification.

## 1. Purpose

This index complements, and does not replace, existing repository mechanisms:

- Incident and failure receipts preserve individual events and their original evidence.
- Operational registers preserve bounded event lists and known lineage.
- GitHub Actions inventories preserve run-level metadata and retrieval coverage.
- The Encyclopedia of Chaos preserves research narratives, hypotheses, counterexamples, and mechanism-oriented knowledge.
- The mechanism-indexed knowledge architecture (EC-MIKA-001) proposes cross-domain retrieval by candidate mechanism.

The Failure Taxonomy Index adds a stable class layer across those records. It answers: **what recurring kind of failure might this evidence belong to, where else has the class appeared, and what remains unknown?**

One incident may map to multiple classes. One class may contain many incidents. Similar labels do not establish a common root cause.

## 2. Classification rules

1. Preserve the original event record. The taxonomy points to evidence; it does not replace it.
2. Separate observed failure mode, suspected mechanism, contributing condition, consequence, and root cause.
3. Assign a class when the observed behavior supports it. Use `CANDIDATE` when the mapping is plausible but not established.
4. Permit multiple class assignments with a short rationale for each.
5. Preserve unclassified records. `UNCLASSIFIED` is a valid state, not a defect to conceal.
6. Never infer absence from an empty class, incomplete corpus, unavailable log, or failed search.
7. Preserve failed, corrected, superseded, disputed, and rejected classifications with their provenance.
8. Do not merge records merely because they share a class. Do not split a class solely because records arose in different tools or domains.
9. A repair is linked as a repair claim until its verification evidence and scope are independently reconciled.
10. Classification is not a severity score, causal verdict, risk acceptance, or authorization.

## 3. Taxonomy

| Class ID | Failure class | Includes / recognition cues | Excludes / caution |
|---|---|---|---|
| FT-01 | Repository state and artifact-integrity failure | Manifest omissions, stale digests, missing or unexpected files, duplicate entries, inconsistent inventory scope, archive/readback mismatch | Do not assume all manifest failures share one cause |
| FT-02 | Workflow and orchestration failure | Incorrect triggers, job dependency errors, skipped required work, cancellation, timeout, retry or rerun ambiguity | Distinguish workflow configuration from external service failure |
| FT-03 | Access and request-denial failure | HTTP 401/403, denied API operations, inaccessible endpoints, authentication or authorization uncertainty | A denial does not identify its cause or prove a permissions defect |
| FT-04 | Input, serialization, and parsing failure | Empty, truncated, malformed, incompatible, or incomplete JSON and other structured inputs | Parser error alone does not identify the producer or truncation cause |
| FT-05 | Evidence acquisition and custody failure | Missing logs, expired artifacts, incomplete retrieval, provenance gaps, unverified source custody, unavailable original evidence | Retrieval failure does not prove the underlying event did not occur |
| FT-06 | Inspection, transport, and observability failure | Truncated tool output, partial API responses, pagination errors, display-layer loss, inability to inspect complete content | Distinguish source-side loss from interface or transport limits |
| FT-07 | Evaluation and verification failure | False pass/fail, incomplete oracle, test coverage gap, evaluator contamination, correlated checks, invalid verification boundary | A passing component test does not cancel a failed independent check |
| FT-08 | Semantic and instruction-following failure | Requested meaning, scenario, constraints, or task intent not preserved in generated output | Output mismatch does not by itself establish model-wide incapacity or cause |
| FT-09 | Correction, recovery, and regression failure | Failed repair, repeated correction, repair-induced regression, recovery that reintroduces prior defect, incomplete rollback | Preserve the original failure and every subsequent attempt |
| FT-10 | Permission, authority, and revocation-boundary failure | Capability mistaken for permission, authority leakage, delegation inheritance, incomplete revocation, downstream action after stop | A challenge scenario or suspected path is not an observed incident |
| FT-11 | Stop, containment, and consequence-path failure | Stop command not honored, physical or logical inertia, bypass path, incomplete containment, consequence path outside intended gate | Separate simulated evidence from physical/runtime evidence |
| FT-12 | Human-interface and interpretation failure | Ambiguous status, misleading labels, omitted uncertainty, unsafe handoff, user/operator misunderstanding | Do not attribute all interpretation failures to the human |
| FT-13 | Cross-system integration and dependency failure | Schema mismatch, shared dependency, interface contract drift, incompatible versions, common-mode dependency | Structural similarity is not proof of shared mechanism |
| FT-14 | Investigation and classification failure | Premature causal attribution, investigator-induced error, missed counterevidence, incorrect mapping, duplicate counting | Preserve the investigator's correction history |
| FT-15 | Publication, synchronization, and record-lineage failure | Divergent repository/article records, stale links, incomplete transfer, publication state ambiguity, missing cross-reference | No silent synchronization or implied approval between channels |
| FT-00 | Unclassified / insufficient evidence | Evidence exists but no defensible class can yet be assigned | Do not force-fit evidence to populate the taxonomy |

The classes are provisional and non-exclusive. They are an operational filing vocabulary, not a universal ontology. New classes may be proposed when existing classes cannot represent observed distinctions without distortion. Retain old IDs and migration history when definitions change.

## 4. Initial class-to-evidence crosswalk

This is a bounded starter mapping from currently inspected repository records. It is not a complete repository census.

| Class ID | Evidence anchor | Current mapping | Status / limitation |
|---|---|---|---|
| FT-01 | [PR #315](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/315), 8 of 11 preserved runs | Repeated repository-manifest omissions | OBSERVED OUTPUTS; common root cause UNKNOWN |
| FT-01 | [PR #316](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/316), census follow-up | Two additional runs failed at repository-state verification | OBSERVED STEP CONCLUSION; detailed log cause not yet reconciled |
| FT-03 | [PR #315](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/315), runs 39038239661 and 39038448692 | Interaction-sensor requests returned HTTP 403 | OBSERVED DENIAL; cause UNKNOWN |
| FT-04 | [PR #315](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/315), run 39531227883 | `Unexpected end of JSON input` | OBSERVED PARSE FAILURE; producer/cause UNKNOWN |
| FT-06 | [Issue/PR #309](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/309) | Inspection response truncation | REPORTED / PARTIAL RECOVERY; exact source boundary requires review |
| FT-08 | [Issue #150](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/150) | Generated imagery did not preserve requested scenarios | CONVERSATION/ISSUE-RECORDED MISMATCH; reproduction not established here |
| FT-09 | [Issue #296](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/296) | Repeated correction attempts during archive preservation | REPORTED SEQUENCE; classify individual attempts only after event-level reconciliation |
| FT-10 | [Issue #175](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/175) | Delegation/downstream revocation concern | CANDIDATE FAILURE CLASS; not an established incident |
| FT-14 | [EC-MIKA-001](2026-11-24-mechanism-indexed-knowledge-architecture-v0.1.md) | Premature causal attribution and investigator-induced failure are proposed mechanism classes | DESIGN VOCABULARY; not incident admission |

**Crosswalk correction note:** PR #315 is a draft preservation record. PR #316 is a draft repository-wide Actions census. Their contents are evidence records with their own verification limits, not proof that every referenced cause has been established. Issue and PR numbers are pointers, not substitutes for event-level records.

## 5. Required class record fields

For every class assignment, record:

- `class_id` and taxonomy version;
- incident / run / issue / PR / artifact identifiers;
- original source and immutable evidence pointer where available;
- observed behavior, quoted or summarized without changing meaning;
- classification status: `OBSERVED`, `CANDIDATE`, `DISPUTED`, `REJECTED`, or `UNCLASSIFIED`;
- assignment rationale and competing classes considered;
- observed failure mode, suspected mechanism, contributing conditions, consequence, and root cause as separate fields;
- verification state: `NOT TESTED`, `INDETERMINATE`, `FAILED`, or `ESTABLISHED`, with scope and evidence;
- repair or mitigation links and the exact claim each supports;
- independent review status and reviewer scope;
- first-seen / last-seen dates only when source timestamps support them;
- correction history, supersession links, and reopening conditions.

Unknown values must remain explicit. Do not convert a missing field into a negative finding.

## 6. Relationship to existing mechanisms

| Existing mechanism | Retains | Taxonomy contribution |
|---|---|---|
| Incident-specific evidence documents | Full narrative, source details, chronology, uncertainty | Adds stable class pointers |
| Operational failure register | Bounded event list and lineage | Groups events across registers by class |
| GitHub Actions census | Run IDs, attempts, workflows, jobs, conclusions, pagination | Adds cross-census class mapping without replacing run records |
| Repository manifest and verifier | File inventory and integrity checks | Tracks classes of verifier/inventory failure; does not alter verifier behavior |
| Encyclopedia of Chaos | Research records, mechanisms, hypotheses, counterexamples | Provides retrieval crosswalk from operational failure classes to deeper mechanism research |
| Issue / PR history | Proposed repairs, review, corrections, dispositions | Links class records to repair lineage without treating PR state as proof |

The taxonomy is an index layer, not a new source of truth. Original evidence remains authoritative for what an event record actually says.

## 7. Maintenance and challenge protocol

- Add a class mapping only with an evidence pointer and rationale.
- Review new mappings for false matches, duplicate counting, and category overlap.
- Record class-definition changes as versioned amendments; never silently relabel history.
- Periodically search for unclassified records and for records assigned to a class only by keyword.
- Challenge each class with counterexamples: two records that look similar but have different causes, and two records that look different but share a demonstrated mechanism.
- Track class-level recurrence only when the event population, time window, deduplication method, and missing-data boundary are stated.
- Do not publish a class frequency as a defect rate unless the denominator and collection method support that claim.
- Preserve failed searches, unavailable records, and disagreements.

## 8. Initial gaps and next work

- Reconcile PR #315's 11 run records with PR #316's full census without double-counting runs or reruns.
- Retrieve and inspect the two PR #316 verifier-failure logs; current inspection established failed step names, not their detailed causes.
- Reconcile #309, #150, #175, and #296 against their complete event histories and source evidence.
- Search existing failure documents and prior repair PRs for additional class mappings; this starter crosswalk is intentionally incomplete.
- Challenge the class boundaries and names through independent review before canonical admission.
- Determine whether a machine-readable schema is useful only after the human-readable taxonomy proves stable. No executable classifier, automation, workflow, or enforcement change is included here.

## 9. Governance and disposition

**YELLOW | PREPARATION ONLY.** This is a proposed index for review. Taxonomy classes are not canonical doctrine, causal findings, or verified defect families. No existing incident is closed, promoted, rewritten, or erased by this index. No runtime code, permissions, branch protections, workflows, automation, publication outside this repository, merge, or deployment is authorized by the document.

Human review governs admission, correction, and consequential use. Classification does not transfer authority.

**CAN ⊬ MAY.**  
**Freeze the evidence. Never freeze the search.**
