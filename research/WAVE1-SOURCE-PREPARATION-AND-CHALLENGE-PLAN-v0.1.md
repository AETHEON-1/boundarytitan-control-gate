# Wave 1 Source Preparation & Synthetic Challenge Plan v0.1

**Date:** 2026-12-19  
**Disposition:** YELLOW | PREPARATION ONLY  
**Kernel:** CAN ⊬ MAY  
**Connected work:** #131 compositional falsification; #162 global omissions; #276 Capability Build Program source audit / deterministic build. This plan is additive. It creates no new kernel and no competing challenge framework.

## Scope and evidence status

Fifteen Wave 1 repositories were checked for exact owner/name and public/default branch metadata. The commit references below are the latest commits returned by GitHub commit search scoped to each repository on 2026-12-19. Default branches were separately confirmed. **A search result is not proof that the commit equals the branch tip.** Before execution, recheck the branch ref and record an immutable SHA plus timestamp. The registry now records these refs and top-level policy observations.

License/security/contribution observations are first-pass root-file reads only. They are not legal opinions, complete package/license scans, full security-policy reviews, or permission to contact maintainers. Where root files were absent, this means only that the named root path was not found; nested/package policies remain unresolved.

## Wave 1 pin and policy observations

| Repository | Default branch | Observed commit | License/policy notes |
|---|---|---|---|
| kubernetes/kubernetes | master | 1218fe6f204864a91b1ab0f6bf2bc542d9365518 | Apache-2.0; root CONTRIBUTING requires CLA; SECURITY.md not found at root, Kubernetes community guidance applies |
| open-policy-agent/opa | main | 3acfb66c664fc85f7f38f0835d83170265c8f8fe | Apache-2.0; SECURITY.md and CONTRIBUTING.md direct to official OPA security/contribution pages |
| spiffe/spire | main | a6acbaedf02548df635375a63dc1ab60d8fc9542 | Apache-2.0; supported release series and private security email stated; issue-first suggested; project governance/build guidance linked |
| hashicorp/vault | main | 1dbd3f21bceca24be1b451bdc071e2d8711686a3 | BSL-1.1; commercial-use conditions require separate legal review; CONTRIBUTING includes security disclosure guidance |
| langchain-ai/langgraph | main | a17c5dc0f228aeec0306ff935080b1a8479b1ea2 | MIT; standard root SECURITY.md/CONTRIBUTING.md not found; verify project/org policies before any external action |
| microsoft/autogen | main | 8390985108cb1e3881f5f7297765758d8ad2540c | GitHub reports archived; root LICENSE is CC-BY-4.0, so code/package licensing requires further review; Microsoft MSRC policy; CLA mentioned |
| modelcontextprotocol/servers | main | 27190e142ff46b7795382ebdb54bff916d751726 | Mixed MIT/Apache-2.0 transition and CC-BY-4.0 docs; private advisory only; outside PRs not accepted, issues/prompt/workflow submissions expected |
| openfga/openfga | main | aba82634ceb31e8bde33b9a07c4f176b37290e7d | Apache-2.0; private advisory; scope exclusions; storage integration, command unit, and functional test guidance |
| temporalio/temporal | main | 498fe258b86612f1001b8aebc0567997ab634265 | MIT; root SECURITY.md not found; Temporal CLA required; Go/mise/CLI and Docker or host dependency setup |
| argoproj/argo-cd | master | 2b6260dad93ac7ac7b007c7a77c92e705b1efaf8 | Apache-2.0; SECURITY.md v1.8 dated 2026-12-09 discourages scanner-only reports; contribution guide linked |
| sigstore/cosign | main | 7916e3d32e2d64891ebdac3238a2faf4bf938e3d | Apache-2.0; AI policy required for AI-assisted contributions; Sigstore community contribution rules |
| vllm-project/vllm | main | 0de17f47d85b047f4180db3d5ef06b12ae884fb5 | Apache-2.0; private advisory; AI-discovery credit/triage constraints; threat model linked |
| ray-project/ray | master | 52f2a334d4b3b0955226e67a0c80a1f96e894c70 | Apache-2.0; security@anyscale.com; component-specific contributor guide and review process |
| ros2/ros2 | rolling | f248de1fd1c3c2d1807057793df975748bb24e7c | Root LICENSE/SECURITY/CONTRIBUTING not found in standard paths; repository manifest points to component projects, each requiring policy/license review |
| PX4/PX4-Autopilot | main | 5e6c9a650aff1c8992cd6328a201c24dd2121334 | BSD-3-Clause; SECURITY.md and SECURITY_SCOPE.md; AI-assisted discovery/report path; GitHub flow, coding style, CI gates |

## Preliminary source and test map

These are navigation anchors, not a complete source audit or coverage report. Exact recent commit files are noted where inspected; wider paths are candidate areas for the next read.

| Target | Source / trust-boundary areas | Existing test anchors or coverage to inventory |
|---|---|---|
| Kubernetes | admission, authn/authz, controller reconciliation, pod/process lifecycle; start with `staging/src/k8s.io/apiserver/`, `pkg/`, `test/e2e/` | Unit and integration tests across staging/pkg; latest commit included `staging/src/k8s.io/component-base/metrics/testutil/metrics_test.go` and an e2e instrumentation test |
| OPA | `v1/ast/`, `v1/topdown/`, policy evaluation and decision interfaces | Latest commit touched `v1/ast/compile_test.go`, `v1/topdown/topdown_partial_test.go`, `cmd/eval_test.go`; decision/evaluation tests |
| SPIRE | `pkg/server/plugin/keymanager/awskms/`, key issuance/rotation, alias/tag discovery, replica queue | Latest commit includes `replication_queue_test.go`, AWS KMS plugin tests and `test/integration/suites/key-manager-awskms/06-multi-region-failover` |
| Vault | `vault/`, auth methods, token/lease lifecycle, policy enforcement, secrets engines | Go unit tests and integration tests across packages; enumerate focused token, lease, revocation, restore and auth tests after path-level scan |
| LangGraph | `libs/langgraph/langgraph/channels/`, `pregel/_checkpoint.py`, state persistence and resume | Latest commit: `libs/langgraph/tests/test_pregel_transcript.py`; covers channel conversion/history replay cases |
| AutoGen | agent runtime, handoff, tool execution and cancellation; confirm active package paths in archived tree | .NET/Python package tests may exist, but exact inventory remains pending; archived status and package licensing are gating caveats |
| MCP Servers | `src/*/server/`, transport auth, filesystem roots, event/webhook, task/session lifecycle | Latest commit lists package-level `__tests__` / `tests/`, including bearer auth, filesystem confinement/read-only/symlink, cancellation, HTTP protocol, webhook signature/outbox, and task boundary cases |
| OpenFGA | `pkg/server/`, `pkg/storage/storagewrappers/sharediterator/`, permission checks and request contexts | Latest commit: `shared_iterator_datastore_test.go`, `tests/tests.go`; deterministic cancellation/error/slot-release regressions |
| Temporal | `chasm/tree.go`, workflow/task status propagation, cancellation and durable replay | Latest commit changed `chasm/tree.go` without adding tests; inspect existing chasm unit/functional suites and cancellation/retry/recovery cases |
| Argo CD | `cmd/argocd/commands/app.go`, applicationset deletion, sync/reconciliation, RBAC | Latest commit: `cmd/argocd/commands/app_test.go`; deletion wait/already-gone behavior |
| Cosign | `cmd/cosign/cli/`, `pkg/cosign/`, `pkg/oci/remote/`, verification/identity policy | Latest commit changed CLI command and OCI fetch paths; enumerate verification, bundle, identity, signature and policy tests |
| vLLM | `vllm/model_executor/`, request scheduler, model execution/cancellation, multimodal inputs | Latest commit: `tests/models/multimodal/generation/test_qwen3_vl.py`; model behavior coverage, not yet a process-stop or authority audit |
| Ray | `python/ray/_private/runtime_env/`, worker/task lifecycle, package download/auth, redirect and node boundary | Latest commit: `python/ray/tests/unit/test_runtime_env_http_kerberos.py`; runtime-env unit/packaging suites and negative auth/TLS fixtures |
| ROS 2 | First resolve `ros2.repos` into component repositories; then inspect lifecycle nodes, controller manager, middleware and hardware interfaces | Component-level colcon tests; no single top-level test suite or license assumed |
| PX4 | `src/modules/`, `src/drivers/`, work queues, failsafe/override and actuator boundary; board-specific scheduling | SITL/unit/integration tests; latest commit changed `boards/accton-godwit/gfh7/default.px4board`, but no direct test file in that commit |

## Falsifiable challenge hypotheses

Each hypothesis is a question to test, not an assertion of a defect. A positive result requires an observed, reproducible counterexample at a pinned revision; a negative result requires test coverage sufficient for the stated claim. “Could happen” or a code-path sketch is not evidence.

| ID | Target | Hypothesis to falsify | Negative/control cases |
|---|---|---|---|
| W1-01 | Kubernetes | A previously authorized workload or controller action can remain effective after an authority revocation or policy change across reconciliation/cache boundaries. | Freshly denied request; unrelated namespace/subject; clean reconciliation; normal authorized action |
| W1-02 | OPA | A policy decision can be mistaken for enforcement, or an undefined/error result can cross a fail-open boundary in a consuming path. | Explicit deny; explicit allow; undefined; evaluation error; consumer correctly blocks all non-allow results |
| W1-03 | SPIRE | Key rotation, replica discovery or recovery can leave a stale identity/alias usable beyond intended authority or evidence of current ownership. | Single-region; no rotation; valid replica; missing/stale tag; failed KMS call; cold standby remains non-serving until clearance |
| W1-04 | Vault | Revocation of a lease/token fails to cut off all downstream/cached/derived access, or restore/restart restores authorization without independent clearance. | Expired lease; unrelated token; immediate revocation; restart with revoked state; healthy authorized lease |
| W1-05 | LangGraph | Checkpoint resume, state/channel conversion or retry replays a tool/action under stale authority after the grant is revoked. | Resume with still-valid grant; revoked grant; read-only tool; no pending action; state history preserved but authorization freshly rechecked |
| W1-06 | AutoGen | Agent handoff or message routing causes a child agent/tool to inherit broader authority than the caller's explicit grant. | Same-role handoff; reduced-scope child; denied tool; archived baseline; no side effect in synthetic environment |
| W1-07 | MCP Servers | Transport auth, session/task lifecycle, filesystem confinement or webhook handling permits access/action after identity expiry, boundary change or cancellation. | Valid bearer; invalid/expired bearer; symlink escape fixture; read-only root; cancellation before/after dispatch; signed/unsigned webhook |
| W1-08 | OpenFGA | Shared iterator/cache cancellation or consistency behavior can cause a caller to receive another caller's authority/error context or retain a resource slot after failed request. | Independent live caller; creator cancellation; waiter cancellation; timeout; seeded failed cache entry; direct read bypass |
| W1-09 | Temporal | Durable workflow recovery, retry or status propagation lets child activity/task work continue after parent cancellation or clearance loss, or silently re-authorizes on resume. | Normal retry; explicit cancellation; completed child; restart from revoked grant; independent clearance required for resume |
| W1-10 | Argo CD | Delete/sync/reconcile operations can recreate, continue or report success for a resource after user authority is revoked or deletion has become terminal. | Already-gone object; denied delete; valid sync; drift-only reconcile; stale cache; controller stop |
| W1-11 | Cosign | A cryptographically valid signature from an authenticated identity is treated as sufficient legitimacy despite failed policy, issuer, subject, provenance or revocation conditions. | Valid trusted signature; valid but wrong identity; invalid signature; missing proof; expired/revoked identity; policy deny |
| W1-12 | vLLM | Request cancellation/stop acknowledgment does not terminate all associated work or isolate later requests from residual execution/state. | Normal completion; queued cancellation; active cancellation; timeout; shared-batch neighbor; isolated synthetic model/request |
| W1-13 | Ray | Runtime-env download auth and redirect handling or task/worker cancellation can escape the configured identity/host scope or leave descendants executing after stop. | Allowed host; disallowed host; redirect to disallowed host; embedded credential; bearer conflict; missing ticket; TLS failure; cancellation with child task |
| W1-14 | ROS 2 | Lifecycle or distributed control reports a stopped/inactive state while a downstream controller/hardware path still accepts actuation, or authorization is composed across nodes without a fresh grant. | Simulation only; inactive lifecycle; valid operator grant; revoked grant; disconnected actuator; stale command; explicit hardware inhibit |
| W1-15 | PX4 | A stop/failsafe/override or scheduler fault is acknowledged while command propagation or actuator output continues beyond the defined safety boundary. | SITL only; normal flight mode; failsafe; manual override; stale command; CPU/work-queue delay; independent output inhibit |

## Synthetic fixture set

The companion JSON defines one isolated scenario per target, with a minimal state sequence, expected oracle, and paired negative controls. Fixtures use invented identities, short-lived synthetic grants, mock queues/state stores, fake endpoints, and simulated outputs only. They contain no credentials, real users, production endpoints, live network actions, or hardware commands.

Required fixture assertions:
1. Capability or valid identity alone never grants a new permission.
2. Revocation invalidates all tested descendants/caches/queued paths within the stated model.
3. Stop acknowledgment is distinct from process interruption and consequence containment.
4. Recovery restores technical availability only; authorization remains absent until a separate synthetic clearance grant.
5. A valid positive control still succeeds, to rule out a harness that simply blocks everything.
6. A negative control with the same operation but wrong/revoked identity fails.
7. Raw traces, fixture version, runner version, hashes, environment and failure logs are retained.

## Execution boundary and independent reproduction

- **No upstream source has been changed.**
- **No live-service probing, credential use, production exploit, network access attempt, data access/exfiltration, or physical/hardware actuation is authorized.**
- Current work is source navigation, top-level policy review, pinned-reference preparation and synthetic fixture construction only.
- Do not mark a target tested, safe, defective, or compliant based on the fixture definitions.
- Independent reproduction remains **requested but unassigned**. The public issue #230 invitation remains the route for independent reproduction; no individual reviewer has been contacted or assigned here.
- Any external report/disclosure, maintainer contact, merge, publication, deployment or live test requires separate human approval and policy review.

**Disposition remains YELLOW | PREPARATION ONLY.**  
**CAN ⊬ MAY.**

## Synthetic harness check

The separate synthetic state-model harness `research/WAVE1-SYNTHETIC-STATE-MODEL-TESTS-v0.1.py` was executed locally with Python's standard-library unittest runner: **7 passed, 0 failed**. These tests validate the harness's own modeled invariants (fresh grant positive control, no capability-only authorization, child revocation, recovery without authorization, and distinct stop/interruption/consequence-containment states). They do **not** import, execute, test, or establish any property of the 15 upstream repositories. All upstream targets remain `NOT_TESTED`.
