# EC-A2UI-20261218-001 | A2UI Embedded-Widget Navigation Escape — Upstream Fixed

**Reviewed:** 2026-12-18  
**External repository:** [a2ui-project/a2ui](https://github.com/a2ui-project/a2ui)  
**Upstream fix:** [PR #4479](https://github.com/a2ui-project/a2ui/pull/4479), merged 2026-12-04  
**Merge commit:** [4fa8f4b84bf078782636ccadc1fa506e8f30a71f](https://github.com/a2ui-project/a2ui/commit/4fa8f4b84bf078782636ccadc1fa506e8f30a71f)  
**Status:** CONFIRMED PRE-FIX SECURITY BOUNDARY FAILURE; FIXED UPSTREAM; RESIDUAL ALLOWLIST RISK  
**Disposition:** YELLOW; READ-ONLY REVIEW; NO NEW EXTERNAL CONTACT OR CODE SUBMISSION

## 1. Observed pre-fix failure

This is a previously disclosed and corrected upstream security failure, not a new vulnerability discovered by this review.

The upstream PR describes a double-iframe sandbox for untrusted third-party HTML widgets. The proxy injected CSP restrictions into the original widget document and relayed host messages. A widget could navigate its own inner iframe to an external page. The injected CSP did not govern the replacement document, and the browser could issue the navigation request before the proxy detected the change. Because the inner iframe's `contentWindow` identity remained the same, the outer proxy did not recognize the document replacement and continued forwarding host state updates, tool results and function calls, including a repeated startup handshake.

This was a genuine trust-boundary failure in the pre-fix design. The details are from the upstream maintainer-authored PR. This review did not execute the pre-fix behavior against a live system.

## 2. Upstream correction

PR #4479 was merged on 2026-12-04. It adds browser-enforced `frame-src` policy to the outer proxy, defaults to blocking child navigation unless explicit `frameDomains` are configured, rejects broad wildcard and scheme-only entries, creates a fresh inner frame per resource, treats a second load or CSP navigation violation as an error, removes the inner frame, stops message relaying in both directions, blocks inner-frame spoofing of reserved proxy control messages, pins origins for external URL frames that opt into `allow-same-origin`, and reports the error to the host for teardown and recovery.

The PR reports 14 changed files, five test files and 1,071 added test lines, including Headless Chrome tests for real proxy navigation escapes. Inspected commit checks included successful renderer, other-package and build/deploy jobs; some security-scan jobs were skipped. BoundaryTitan did not independently run the upstream suite.

## 3. Residual risk disclosed upstream

The merged PR explicitly states that origins listed in `frameDomains` remain reachable by inner-frame navigation. The browser permits navigation to those listed origins; the proxy detects the second load only after it completes. The request to an allowlisted origin may therefore already have occurred before teardown.

This is a configuration trust boundary, not a defect established in the merged patch. Hosts should keep `frameDomains` minimal and only include origins they are prepared to trust with requests from embedded content.

## 4. Related historical user-activation issue

A2UI's draft `specification/proposals/user_initiated_functions.md` documents a separate historical risk: `openUrl` could be evaluated during initial rendering, dynamic interpolation, reactive updates or passive events without intentional user action.

The current inspected TypeScript implementation has `requiresUserActivation` checks, separate `isUserActivated` and `isPassiveEvaluation` flags, scoped DataContext views, a test rejecting passive evaluation before an asynchronous argument settles, and a web end-to-end user-activation scenario. No current bypass was established by this read-only review. The historical proposal is not evidence of a presently exploitable defect.

## 5. Contact etiquette and disposition

PR #4479 already publicly documents the pre-fix failure, impact, mitigation, tests, breaking changes and residual limitations. No additional issue, comment, pull request, exploit reproduction or contact is needed to notify maintainers of this corrected case.

A root-level `SECURITY.md` was not found in the inspected path. That does not prove no private reporting channel exists. For any future unpatched security finding, inspect the repository Security tab and maintainer instructions first; do not assume a public issue is an acceptable disclosure channel.

This upstream PR is a useful reporting model: state the trust boundary, pre-fix behavior, consequence path, exact correction, regression tests, residual limitations and breaking changes. It is not permission to publish exploit details for an unpatched system.

## 6. Governance reconciliation

**Governance warning:** The machine cannot be the final judge of the machine.

**Invariant kernel:** CAN ⊬ MAY.

- Isolating one document does not prove containment of every navigation.
- A CSP rule has a defined scope; it is not proof of all-path containment.
- A merged fix and successful CI are evidence of a change, not independent certification of every host integration.
- A host allowlist is an authorization decision by the host operator; the renderer cannot infer that every listed origin is safe.
- This review authorizes no external contact, issue, pull request, code deposit, merge or deployment.

**Disposition:** Preserve as a confirmed, corrected upstream security boundary failure with a documented allowlist residual. No current vulnerability claim is made against the merged version. CAN ⊬ MAY. ⚒️
