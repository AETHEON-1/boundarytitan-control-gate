# Synthetic Specialist Handoff 01 — Revocation During Delegated Execution

**Status:** PREPARED FOR HUMAN OWNER REVIEW | SYNTHETIC ONLY | NOT SENT

## Case boundary

- Case ID: `SIR-HO-01`
- Candidate lane: Distributed Systems / Security Engineering
- Candidate specialist role: researcher or engineer with expertise in distributed authorization, queue processing, capability revocation, and resource-side enforcement.
- Recipient: NOT SELECTED
- Consequence owner: HUMAN SELECTION REQUIRED
- External stop authority: HUMAN SELECTION REQUIRED

## Synthetic scenario

A principal delegates a bounded task to an agent. The task is accepted and queued. The principal's authority is then revoked. A worker later dequeues the task. The available audit trail shows the revocation event, but does not yet establish whether the resource checks current authority at the point of effect.

This is a constructed test scenario, not a report of a real incident or a claim that a particular system is vulnerable.

## Bounded claim under challenge

A revocation guarantee is incomplete if already queued, leased, cached, replayed, or delegated work can still produce a consequential effect without a fresh authorization check at the resource boundary.

## Disputed transition

`REVOCATION RECORDED → ALL SUBSEQUENT EFFECTS BLOCKED`

The question is whether the system has a defined and enforced ordering point that makes the transition valid across workers, queues, retries, caches, and downstream resources.

## Evidence supplied

- Synthetic event sequence and state fixture only.
- No production logs, credentials, personal data, or live-system access.
- No implementation-specific behavior is asserted.

## Contrary explanations to test

- Revocation is linearized before the effect and checked at the resource boundary.
- A lease or capability is intentionally valid until expiry under a separately stated policy.
- Queue cancellation is best-effort, while resource-side enforcement provides the actual safety boundary.
- Clock skew or asynchronous log delivery makes the apparent event order unreliable.

## Primary specialist question

**What consistency, ordering, and resource-side enforcement conditions are necessary to guarantee that revocation prevents a queued or delegated task from producing a later consequential effect?**

Please identify the linearization point, stale-state windows, queue/retry behavior, downstream checks, and a concrete counterexample that would falsify the claim.

## Requested review output

1. State the assumptions required for the guarantee.
2. Identify the authoritative check point and who controls it.
3. Distinguish queue cancellation from effect prevention.
4. Provide an adversarial schedule or counterexample.
5. State what evidence would establish or fail to establish the guarantee.
6. Identify any claim outside the reviewer's competence.

## Exclusions and brakes

- No request to access, probe, test, or modify a live system.
- No request to approve BoundaryTitan or any product.
- No operational action or transmission authorized.
- This packet is not approved for external disclosure.
- A reviewer response is evidence input, not authority to accept risk or close the case.
