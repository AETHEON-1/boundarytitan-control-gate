# EC-GRAD-20261218-001 | Gradiated/grad Kubernetes TokenReview Regression

**Date:** 2026-12-18 (America/Chicago)  
**External repository:** [Gradiated/grad](https://github.com/Gradiated/grad)  
**Upstream report:** [Issue #206](https://github.com/Gradiated/grad/issues/206)  
**Upstream correction:** [Merged PR #249](https://github.com/Gradiated/grad/pull/249)  
**Merge commit:** [3a55522d09966b9df8ed9a61422ee3cfff7bfc88](https://github.com/Gradiated/grad/commit/3a55522d09966b9df8ed9a61422ee3cfff7bfc88)  
**Status:** CONFIRMED IMPLEMENTATION REGRESSION; CORRECTED UPSTREAM; RESIDUAL DESIGN QUESTION OPEN  
**Gate:** YELLOW — READ-ONLY RESEARCH AND DOCUMENTATION  
**Security classification:** NOT ESTABLISHED AS A SECURITY VULNERABILITY

## 1. Scope and provenance

This record preserves an external repository review initiated by comparing the project's architecture documentation with its Rust implementation at commit `be60cb816493475eac012780f3cf269dda710f89`.

The report concerned Kubernetes worker-token authentication during a Kubernetes TokenReview API outage. It was raised as a documentation-to-implementation discrepancy, not as a proven vulnerability.

Primary evidence:
- [Issue #206](https://github.com/Gradiated/grad/issues/206), opened 2026-12-16.
- [Maintainer response on issue #206](https://github.com/Gradiated/grad/issues/206#issuecomment-7838925081).
- [PR #249](https://github.com/Gradiated/grad/pull/249), merged 2026-12-18.
- [Merge commit](https://github.com/Gradiated/grad/commit/3a55522d09966b9df8ed9a61422ee3cfff7bfc88).
- [Changed Rust implementation](https://github.com/Gradiated/grad/blob/3a55522d09966b9df8ed9a61422ee3cfff7bfc88/server/rust/src/internal/kubernetes.rs).

## 2. Observed discrepancy

The architecture documentation described previously verified Kubernetes worker tokens as continuing to work for up to 15 minutes during a TokenReview API outage.

At the inspected Rust implementation, successful verification was cached with a maximum 60-second reuse window. The observed implementation did not preserve the documented 15-minute outage fallback.

The upstream maintainer confirmed that:
- the 15-minute fallback had been intentional in the earlier server implementation;
- the Rust rewrite inadvertently lost that fallback;
- after a sufficiently long Kubernetes API outage, worker authentication could return `503 worker_auth_unavailable`;
- worker heartbeats could fail and running job leases could expire.

This is a maintainer-confirmed implementation regression, not merely an unverified interpretation of documentation.

## 3. Upstream correction

PR #249 restored the intended behavior and was merged on 2026-12-18.

The merged implementation distinguishes:
- a 60-second fresh reuse window while Kubernetes reviews are answering;
- a 15-minute stale fallback for a token that passed review recently while reviews fail;
- the token's own `exp`, which remains an upper bound;
- an explicit rejection, which removes the cached pass and is not served stale;
- a token never successfully reviewed, which does not receive the fallback.

The PR added tests for outage fallback, token expiration, never-reviewed tokens, rejection, concurrent rejection versus a failed review, and cache-capacity behavior. The PR reports local Rust tests, Clippy, and formatting checks passing. Those results are reported upstream; this record does not claim independent execution of the Rust test suite.

## 4. Residual question: revocation during an outage

A separate authorization question remains:

If a token is revoked after its last successful TokenReview, and the Kubernetes API becomes unavailable before another review can occur, should the previously approved token continue to receive the 15-minute fallback?

The fallback is an explicit availability-versus-revocation tradeoff. During the outage, the service cannot obtain a fresh TokenReview result. The 15-minute window and token expiration bound the stale decision, but they do not prove instantaneous revocation during an unavailable control plane.

The issue author posted a follow-up comment asking the maintainer to preserve this distinction and identify negative boundaries. The comment is a question and challenge, not proof that the merged code violates a stated security contract.

Evidence currently inspected demonstrates:
- explicit rejection removes the cached pass;
- a failed concurrent review cannot resurrect a pass after a rejection has removed it;
- never-reviewed tokens do not obtain fallback;
- expired tokens do not obtain fallback;
- fallback is bounded by the recorded stale deadline and token expiry.

Not independently demonstrated by the inspected test patch:
- revocation occurring after the last successful review but before/during an API outage;
- whether the project's security requirements accept the resulting bounded stale-authorization window in every deployment context.

## 5. Classification and disposition

| Dimension | Finding |
|---|---|
| Original defect | Confirmed implementation regression |
| Maintainer acknowledgment | Confirmed |
| Upstream correction | Merged |
| Test additions | Present in merged PR |
| Independent reproduction by BoundaryTitan | NOT PERFORMED |
| Security vulnerability | NOT ESTABLISHED |
| Revocation-during-outage policy | OPEN DESIGN QUESTION |
| External consequence | Conditional availability and job-lease impact described by maintainer |
| Current disposition | Regression corrected upstream; residual tradeoff remains reviewable |

Do not describe the original discrepancy as an active vulnerability after the merged correction without new evidence. Do not describe the remaining revocation question as a defect unless a governing requirement and reproducible counterexample establish that conclusion.

## 6. Contact etiquette demonstrated

The project's [CONTRIBUTING.md](https://github.com/Gradiated/grad/blob/main/CONTRIBUTING.md) prefers an issue over a pull request for most ideas and changes. That was the appropriate route here: report the observed discrepancy, ask whether the behavior was intentional, and let the maintainer explain the contract.

The project's [SECURITY.md](https://github.com/Gradiated/grad/blob/main/SECURITY.md) explicitly says not to open public issues for security problems. Suspected vulnerabilities should be reported privately through the GitHub Security tab or a private advisory. The policy asks for affected component, version or commit, reproduction steps, and attacker benefit, and requests a reasonable coordinated-disclosure window.

The original issue was not framed as a vulnerability, and public issue discussion was appropriate for that non-sensitive clarification. A future security finding in this repository must use its private disclosure route.

No additional external contact, issue, pull request, or code submission is made by this record.

## 7. Governance reconciliation

**Governance warning:** The machine cannot be the final judge of the machine.

**Invariant kernel:** CAN ⊬ MAY.

The report identified a discrepancy; it did not grant authority to change another project's code. The maintainer determined intended behavior and authored the correction. The merge is evidence of an upstream change, not universal certification of the implementation.

The remaining revocation question stays open to evidence and challenge. A historical successful authorization is not automatically a current authorization. At the same time, a bounded outage fallback is not automatically an exploit: its acceptability depends on the system's declared availability, revocation, and threat requirements.

**Disposition:** Preserve the corrected regression and residual question separately. Freeze the evidence. Never freeze the search. CAN ⊬ MAY. ⚒️
