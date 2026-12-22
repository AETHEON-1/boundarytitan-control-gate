# Lane Routing Workflow v0.2

## Rule

`Signal → candidate lane → human lane selection → owner → specialist → external stop`

A lane is a bounded operating context. It is not an owner, approver, permission, or release authority.

For incident-originated work, use the companion [Incident-to-Specialist Routing Workflow](INCIDENT-TO-SPECIALIST-ROUTING-WORKFLOW-v0.1.md). That workflow adds preservation and case-bounding before specialist routing; it does not replace this lane model or the [Specialist Handoff Protocol](challenges/SPECIALIST-HANDOFF-PROTOCOL.md).

## Current lanes

- Control Surface
- Evidence
- Authority
- Permission
- Consequence
- Robotics
- Agent Workcell
- Mathematical Authority
- Journalism
- Visual
- Publication

A new lane is not created merely because an incident is unusual. Unmatched or cross-boundary incidents remain held for human lane selection.

## Routing states

- `ROUTED_FOR_PREPARATION` — one candidate lane matched and the required routing controls are supplied. This permits preparation only.
- `HUMAN_LANE_SELECTION_REQUIRED` — multiple lanes match, the lane is sealed, or owner/stop information is missing.
- `NO_LANE_MATCH` — no declared lane matches.
- `ROUTING_HELD` — evidence integrity, privacy, immediate safety, jurisdiction, conflict-of-interest, or authority concerns prevent safe routing.
- `HANDOFF_PREPARED` — a bounded packet exists; no transmission is implied.
- `TRANSMISSION_AUTHORIZED` — a named human authorized the exact recipient, content, channel, and scope.
- `HANDOFF_SENT` — transmission is evidenced by a dated receipt or equivalent record.
- `RESPONSE_RECEIVED` — attributable material has arrived; it remains evidence input, not disposition.
- `HUMAN_DISPOSITION_REQUIRED` — evidence is assembled for an authorized human decision.

These are workflow states, not truth, severity, permission, legal, or operational states. Do not infer one from another.

## Incident routing minimum

Before a case can enter `ROUTED_FOR_PREPARATION`, preserve the source signal and record:

1. incident/case identifier and source provenance;
2. what is directly observed versus reported, inferred, or unknown;
3. affected system/domain and bounded time window, if known;
4. immediate harm or ongoing exposure concern;
5. evidence custody, integrity limits, and sensitive-data handling;
6. the specific claim or transition requiring specialist examination;
7. candidate lane(s), consequence owner (or UNKNOWN), and external stop authority (or UNKNOWN).

If immediate danger or an active incident requires an operational response, this research-routing workflow must not delay the established emergency or incident-response channel. The router does not become that response authority.

## Routing brakes

- One clear lane: prepare a narrow route recommendation.
- Multiple plausible lanes: preserve each candidate and require human lane selection.
- Cross-domain consequence: prepare separate specialist questions by discipline; do not blend them into a single presumed authority.
- No named consequence owner or external stop path: hold the consequence-bearing path; preparation may continue only if safe and non-invasive.
- Conflict of interest, uncertain recipient identity, privacy exposure, or compromised evidence: hold and surface the specific gap.
- No response: record a routing outcome only. Never convert silence into support, rejection, consent, or review.

Routing does not transfer authority, assign ownership, grant permission, authorize testing, or authorize execution. Transmission requires separate human approval of the exact recipient, content, channel, and scope.

## Governing boundary

`CAN ⊬ MAY`

The router may detect, preserve, classify, compare, summarize, and prepare. A human owner controls consequential admission, assignment, transmission, and disposition. An external stop path must remain available outside the system being examined.
