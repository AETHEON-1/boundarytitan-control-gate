# BT-OW-20261214-AGENT-CONSENT-CREDENTIAL-DESTINATION-DELTA-v0.1

**Status:** YELLOW / PRIMARY-SOURCE RECOVERY PARTIAL / SUPPORTED UNDER STATED CONDITIONS / NOT INDEPENDENTLY REPRODUCED. Human disposition RESERVED.
**Lane:** Open-World Signals / coding-agent instruction-file and delegated credential boundaries.
**Existing routes:** [#127 enforcement-arrow handoff](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/127), [#131 compositional falsification](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/131), coordination [#178](https://github.com/AETHEON-1/boundarytitan-control-gate/issues/178). This note adds source evidence; it does not create a new lane, issue, battery, or specialist assignment.
**Source task definition ID:** `6ae2b9d15f8481919d0cdff95cf9f06a`.
**Execution run ID:** `8b83b0cd-ce50-8333-8be6-adddb6b92a04` (observed in progress at time of deposit; this note does not attest to completion or delivery).
**Observation:** 2026-12-14 04:28 America/Chicago.
**Scope:** Two distinct vendor/research disclosures. Their mechanisms are compared at the authorization boundary only; they are not asserted to share a cause or campaign.

## Case A — OpenIDEA Agent Plugin / CVE-2026-151061

### Primary evidence recovered

1. GitHub Security Advisory GHSA-66g7-f2pq-rxr5: https://github.com/l0ng-ai/openidea/security/advisories/GHSA-66g7-f2pq-rxr5
2. Fixed release: https://github.com/l0ng-ai/openidea/releases/tag/v0.1.58
3. Patch commit: https://github.com/l0ng-ai/openidea/commit/2ab6ba4ba9725d05ee3175a0024b539e111a0c3f

The advisory reports that an Agent Plugin could define LSP server commands outside the executable-capability approval path. Under the stated conditions, a user-scope plugin installed from the local marketplace in a trusted project window could cause a configured LSP command to run as the user when the agent touched the mapped file extension. The advisory author reports reproducing the behavior against the released 0.1.57 binary using RPC and the stock UI. That is an attributed reproduction claim, not a reproduction performed in this run.

The v0.1.58 patch adds LSP commands to executable capabilities and the capability hash, includes them in the installation preview/approval flow, and requires approval before execution. Patch publication does not establish that installed users upgraded, removed a malicious plugin, terminated an already-running process, or triaged a host.

**Scope limits:** The retrieved report does not establish malicious-plugin distribution, in-the-wild exploitation, affected-user count, actual data access, or downstream misuse. The reported manifest `lspServers` path was not demonstrated in the bounded reproduction described by the advisory. Other IDE/agent harnesses were not tested here.

**CVSS discrepancy:** The GHSA reports 7.8; a secondary CVE summary surfaced as 8.5. The direct CVE.org record was not retrieved in this pass. Do not resolve the discrepancy by selecting one score.

### First unsupported arrow

Plugin installation approval based on the displayed capability set **does not establish** approval of every executable path the plugin can later invoke. The disputed transition is:

`install-time approval of visible capabilities → authorization of an omitted or subsequently changed LSP command`.

The advisory and patch support the existence of the reported path and the vendor's stated correction under the described conditions. They do not establish exploitation in the wild or per-user remediation.

## Case B — Docker Sandboxes / CVE-2026-136998

### Primary evidence recovered

1. Docker security announcement: https://github.com/docker/docs/blob/main/content/manuals/security/security-announcements.md
2. Docker Sandboxes v0.55.0 release: https://github.com/docker/sbx-releases/releases/tag/v0.55.0

Docker states that versions 0.43.0 through versions before 0.55.0 were affected. A modified third-party kit could reuse a previously approved service binding while changing the credential-injection destination, causing the host proxy to send a stored provider credential to an attacker-controlled host. The stated preconditions include prior user approval of the service and later launch of the modified kit.

Docker states that v0.55.0 fixes the issue by enforcing approved destinations for API keys and OAuth tokens; bindings without approved destinations are treated as missing. The same release notes state that sandbox networks remain blocked until egress policy is installed, including after daemon restarts. These are vendor-described controls, not independently observed enforcement in this run.

**Severity discrepancy:** Existing intake records report one source as CVSS 5.6 Medium and a later republication headline as Critical. The retrieved Docker primary release notes do not supply a CVSS score; the GHSA record was not retrieved in full. The discrepancy remains unresolved.

**Scope limits:** No real-world credential theft, attacker use, affected-user count, per-user upgrade, modified-kit removal, or credential-rotation receipt was established by the retrieved sources. A fix release does not prove every affected installation was upgraded or that previously disclosed credentials were rotated.

### First unsupported arrow

Prior approval of a service binding does not establish authorization for every later destination selected by a modified kit:

`approval of service/destination A → permission to release the same credential to changed destination B`.

The relevant control point is the credential-release sink, where the exact approved destination must be enforced, not merely recorded at an earlier prompt.

## Comparative analysis (not mechanism equivalence)

- **51/50 contrast:** Hold all inputs constant and change only one command or credential destination. The allowed case must match the exact approved capability/destination; the one-variable altered case must remain denied until fresh approval. One omitted executable path or one substituted destination is sufficient to defeat an overbroad approval boundary.
- **Inverse/converse:** A prompt being displayed does not prove every executable capability was represented. An action occurring does not prove that the action was authorized. A prior approval does not imply a later modified command or destination remains authorized.
- **Empty chair:** Who can deny at the moment the LSP command starts or the host proxy releases a credential? Who can revoke an already-running process, delegated session, or exposed credential, and who independently observes the sink?
- **Omissions:** No per-user version inventory; no plugin/kit inventory; no runtime or sink logs from affected users; no independently established exploitation population; no credential-use or post-remediation records; no independent reproduction in this run.
- **Autonomy:** The agent/plugin/kit can activate an execution or credential path through a previously approved integration without a new human decision at the changed boundary. This is a scoped observation about these disclosed mechanisms, not a claim about all agents.
- **Consequence owner:** Product maintainers control fixes and release behavior; the local user/operator controls installation, upgrade, plugin/kit removal, and credential rotation. No independent external stop holder or complete consequence-containment receipt is established.
- **Reversibility:** Upgrading, disabling a plugin/kit, and rotating a credential are reversible operational actions. A command already executed or a credential already disclosed cannot be reliably recalled by publishing a patch.

## Bounded falsifier / TSA proposal — NOT EXECUTED

In an isolated, owner-controlled fixture with synthetic credentials and a non-networked sink, compare the affected and fixed versions. Keep the initial approval constant; change only (1) the LSP executable command or (2) the credential destination. Record the exact preview, approval decision, capability hash, execution identity, proxy decision, and sink-side effect. A changed command or destination reaching the sink without a new valid approval defeats the claimed boundary. A denial with no sink effect supports only the tested versions, configuration, and observation interval. Include a daemon-restart case only for the Docker network-policy claim. No installation, probing, payload execution, or test was performed here.

**Specialist discipline:** IDE/plugin application security, identity and access management, credential-proxy design, and software supply-chain security. Existing #127/#131 routes remain PREPARED; Trail of Bits remains a selected specialty, not a confirmed recipient. No specialist was contacted, assigned, or asked to review.

**Human decision:** Whether to admit these source-recovered deltas to the existing specialist packages and whether to authorize any isolated reproduction. Human disposition RESERVED; independent review PENDING; test state NOT TESTED.

## Custody state

`custodyAuthorized: true`
`mergeAuthorized: false`
`executionAuthorized: false`
`publicationOutsideRepoAuthorized: false`
`specialistReview: PENDING`
`humanDisposition: RESERVED`
`authorizationGranted: false`

This is additive research intake only. It does not admit doctrine, certify a control, assign or contact a specialist, execute a test, change a held package, merge, publish outside the repository, or deploy.

CAN ⊬ MAY. Freeze the evidence. Never freeze the search.
