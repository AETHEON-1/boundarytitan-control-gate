# BT-SDW-001 | Specialist Discovery Workflow v0.1

State: CANDIDATE / BOUNDED DISCOVERY / PILOT EXECUTED / NOT INDEPENDENTLY VALIDATED.
Owner request: 2026-12-11, specialist search as a workflow in its own right.
This additive workflow precedes the existing [handoff protocol](SPECIALIST-HANDOFF-PROTOCOL.md) and [handoff ledger](SPECIALIST-HANDOFF-LEDGER.md). Neither is amended. External Specialist Testimony boundary remains frozen: testimony enters the record; it does not sign the decision. CAN ⊬ MAY.

## Invocation and scope

Invoke upon a new unresolved specialist-dependent proof obligation, contradiction, evidence gap, or candidate handoff; revisit when materially new publications, expertise, affiliation, or evidence change a known route. Standalone discovery may also be triggered by the owner. Prefer existing case IDs, discipline routes and previous search records before expanding. No standing permission to contact, nominate, assign, publish private information, accept evidence, merge, deploy or close a case. Public professional sources only; no private contact data, inferred identity, scraping restricted surfaces or bulk outreach.

## Execution contract

1. INTAKE: freeze case ID, exact claim/arrow, jurisdiction, evidence and open obligations; split multi-domain questions into bounded routes.
2. DECOMPOSE: define the narrow competencies needed and distinct counter-positions. Search for people who could disprove the claim, not endorsers of the project.
3. DISCOVER: use scholarly literature, institutional directories, professional associations, relevant court filings, public technical repositories, standards work and practitioner evidence. Search by problem and contribution, not popularity. Record actual queries, dates, reachability and failed paths.
4. VERIFY ROUTE: attribute named work; inspect primary publication and current public professional profile where available. Separate demonstrated expertise from title, current versus historical affiliation, work relevance versus legal qualifications, and public professional route versus availability. Preserve explicit UNKNOWNs, disclosed interests and conflicts; no assumption of independence.
5. CONTRADICT: find strong adverse arguments and alternative methods. Distinguish competing positions from verified independent corroboration. Deduplicate shared authors, institutions, funding and source dependencies. Do not force artificial symmetry.
6. MATCH: map candidate to one exact obligation and a falsifying question. Keep reasons for inclusion, limitations, competing candidates and uncovered specialties. Avoid numeric credibility scores or a universal ranking.
7. PACKAGE: candidate ID, case ID, narrow specialty, work title/date/URL, profile URL/date, affiliation evidence, dependencies/conflicts/unknowns, specific challenge question, public professional route if available, search log, and candidate state. Cross-reference existing discipline issue without altering its mandate.
8. ROUTE: present candidates and one bounded handoff per question for human disposition. Preparation ends before sending, reviewer assignment, acceptance or consequence. Existing handoff protocol governs subsequent authorized contact and evidence custody.
9. REVISIT: preserve old snapshots and failed searches, update only on material change, retain unresolved obligations in a bounded rollover queue. Do not treat lack of results, no response or search exhaustion as nonexistence or validation.

## State model

Discovery states: NOT SEARCHED / SEARCHED-NO ROUTE / CANDIDATE / PROFILE CHECKED / CONFLICT OR DEPENDENCY OPEN / ROUTE PREPARED / STALE / INACCESSIBLE.
These are discovery process labels, not handoff states or evidence verdicts. A candidate may be relevant and conflicted simultaneously. No state confers authority or guarantees availability. Handoff PREPARED, SENT, and EVIDENCE RECEIVED remain distinct under the existing ledger. Only the human owner may authorize external contact, specialist assignment and final disposition. Independent specialist evidence must be independently attributable; machine synthesis is not specialist testimony.

## Queue and bounded exhaustion

Deduplicate by case/arrow/specialty and person/work; prioritize unresolved consequence-bearing obligations over celebrity or novelty. Stop a search tranche when there are sufficient distinct qualified routes to challenge each supported obligation, or further accessible queries produce no material change within the bounded tranche. Explicitly retain uncovered areas and retry only on new evidence or owner request. No claim of exhaustive global coverage. Suggested standalone cadence: daily material-change check of open obligations; event-driven invocation for new cases. Scheduling is separate from this specification.

## Proposed negative tests (not executed)

SD01 title-only match rejected; SD02 obsolete affiliation retained as historical; SD03 same-source authors not counted independent; SD04 contrary source retained; SD05 inaccessible source not treated as verified; SD06 no candidate does not close obligation; SD07 no contact without owner approval; SD08 prior review does not grant authority over a new claim; SD09 relevant industry affiliation flagged, not automatic disqualification; SD10 reviewer acceptance cannot be fabricated; SD11 public route not a permission to solicit; SD12 repeat discovery avoids duplicate queue entries.

## Pilot and integration

See [2026-12-11 pilot](../research/candidates/2026-12-11-specialist-discovery-open-weights-pilot-v0.1.md), using legislative intake [PR #238](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/238) and existing law route [#172](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/172). No independent review of workflow or execution claims. No change to frozen doctrine, canonical handoff ledger, or runtime permissions. This is a procedural specification, not a GitHub Actions implementation.

Freeze the evidence. Never freeze the search. CAN ⊬ MAY.
