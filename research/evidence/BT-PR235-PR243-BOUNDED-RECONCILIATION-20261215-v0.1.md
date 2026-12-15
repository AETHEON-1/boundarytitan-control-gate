# Bounded reconciliation record — PR #235 and PR #243

**Record date:** 2026-12-15  
**Repository:** `AETHEON-1/boundarytitan-control-gate`  
**Review posture:** Read-only comparison; record placement on the isolated candidate branch only  
**Gate:** YELLOW  
**Operating posture:** PREPARATION ONLY  
**Authorization:** NONE for merge, close, rebase, branch mutation outside the named candidate record, deployment, release, publication, or outreach

## 1. Purpose and boundary

Separate the work proposed by PR #235, already-integrated material in current `main`, and the remaining branch-specific content. Preserve PR #243 as historical evidence of a manifest repair whose intended entries are now present in current `main`.

This record is not a merge recommendation, pull-request disposition, independent review, or authorization. No PR was merged or closed. No main-branch mutation was performed.

## 2. Compared references

| Reference | Value |
|---|---|
| Current main snapshot inspected | `436421e1b665ff93f2051fec821518f134752d3a` |
| PR #235 head | `7ef2e5422bfed080c605b9f1c38cf4a1e31f9ff4` |
| PR #235 base recorded by GitHub | `f76767d944e9b342046020e7e309a1596be61042` |
| PR #235 branch | `research/unified-workshop-2026-12-11` |
| PR #243 head | `f7a27dce82db78e429ce17e52d138d57398dcae0` |
| PR #243 base recorded by GitHub | `f6602f904ea7ac3d6fee3a53576d42c0baee9316` |
| PR #243 branch | `repair/manifest-20261212-49019332728` |
| Candidate branch receiving this record | `candidate/2026-12-15-manifest-reconciliation` |

Both pull requests are open drafts at the time of inspection. PR #235 reports six changed files, 750 additions and five deletions across three commits. PR #243 reports one changed file, ten additions and zero deletions across one commit.

The PRs use different historical base snapshots. Their branch diffs must not be mistaken for a direct comparison against today's main tree.

## 3. PR #235: six-file scope and disposition against current main

PR #235 is titled **“Unify Yard Sale Toolbox and Foundry through the Open Workshop.”** Its recorded scope is broader than manifest repair: workshop navigation, capability discovery, and integration-preparation documentation.

| PR #235 file | PR-branch state | Current-main comparison | Bounded disposition |
|---|---|---|---|
| `encyclopedia-of-chaos/2026-12-12-unrung-bell-research-intake-v0.1.md` | Added relative to PR base | Same Git blob is present in current main; current manifest entry matches size and SHA-256 | Already integrated; do not count as outstanding PR #235 work |
| `encyclopedia-of-chaos/reality-benchmarks/2026-12-12-global-consequence-crosswalk-v0.1.md` | Added relative to PR base | Same Git blob is present in current main; current manifest entry matches size and SHA-256 | Already integrated; do not count as outstanding PR #235 work |
| `CURRENT-REPOSITORY-MANIFEST.json` | Modified; PR branch contains 364 entries | Current main contains 362 entries and already includes both Encyclopedia records. PR branch additionally indexes the two research-edition files described below. | Requires fresh current-main reconciliation; do not transplant the historical manifest wholesale |
| `OPEN-WORKSHOP.md` | Modified | PR branch adds a “Unified capability discovery” entry point and links to the unified workshop and machine-readable index. Current main has a different entry-point revision and does not contain those two research-edition files. | Outstanding workshop revision; compare and selectively prepare against current main before any integration decision |
| `research-edition/CAPABILITY-INDEX.json` | Added; blob `db9d47612b99f10ba3a37d79becbe972bdab9784` | Not present in current main at inspected snapshot | Outstanding research-edition artifact; review scope, provenance, license references, and references before any integration decision |
| `research-edition/UNIFIED-WORKSHOP.md` | Added; blob `d504a99008a188417aaea790d84f6323c65699d7` | Not present in current main at inspected snapshot | Outstanding research-edition artifact; review scope, custody separation, and references before any integration decision |

### 3.1 Already-integrated Encyclopedia records

Current main contains the exact same Git blobs as PR #235 for both Encyclopedia documents:

- Unrung Bell research intake: blob `1f6495de0b7437286855ad74bdb53aa528aed2c8`, 21,559 bytes.
- Global consequence crosswalk: blob `2769bd2a4864792db20e14e1ffb11ca61146300f`, 15,227 bytes.

Current-main manifest entries also match the recorded sizes and SHA-256 values:

- Unrung Bell: `f093c2ce2d3f7fd6dd15c3f8b4b43452fb48ea9a9aaed372be438e55056b3020`.
- Global consequence crosswalk: `bd612c75110cd61ecd0bc4b1b9ac4441d077cceedf021b7a084d4b099a2dd53a`.

The fact that these paths appear as additions in PR #235's historical diff is explained by its older base snapshot. They are not missing from current main.

### 3.2 Two outstanding research-edition files

The two research-edition files are present on PR #235's head and absent from current main at the inspected snapshot:

1. `research-edition/CAPABILITY-INDEX.json`
2. `research-edition/UNIFIED-WORKSHOP.md`

Their presence in PR #235's manifest is not evidence that they are integrated into main. Conversely, their absence from main is not itself approval to add them. They remain review candidates with no integration authorization.

The capability index describes itself as discovery-only, authority none, independent review not performed, and the historical 300-entry Yard Sale Toolbox registry not recovered. Those limitations must travel with any future review; the index must not be represented as recovery of the original workbook or as registry admission.

### 3.3 Workshop entry-point revision

PR #235's `OPEN-WORKSHOP.md` adds a unified capability-discovery route linking the two research-edition artifacts and describing the 35 pinned Foundry instrument IDs. Current main's version has a different navigation structure and does not link to those absent files.

This is a genuine content difference, not a manifest-only issue. A future preparation pass should create a current-main-based, minimal patch that:
- preserves current-main navigation and later changes;
- adds only links whose targets are independently reviewed and intentionally included;
- preserves the distinction between discovery, recommendation, adoption, registry admission, and authorization;
- retains the unrecovered 300-entry workbook limitation; and
- recalculates the manifest from the resulting exact tree bytes.

No such patch was created by this reconciliation.

## 4. Inherited base drift observed in PR #235

The PR #235 branch's `CONTRIBUTING.md` blob differs from current main, but `CONTRIBUTING.md` is not among PR #235's six changed files. It is inherited branch-base divergence, not a seventh PR change.

- PR #235 branch blob: `c19d54589fad072dcb748b837dd505d2bb415fb0`.
- Current main blob: `eead72d68b4bf9ec79f483307703474b70cb3bd0`.

Do not attribute this difference to PR #235's authored patch. A current-main-based preparation must retain the current-main version unless a separate, explicit change is proposed and reviewed.

## 5. PR #243: preserve as historical manifest-repair evidence

PR #243 is titled **“[DRAFT][YELLOW] Reconcile two missing manifest entries.”** It changes only `CURRENT-REPOSITORY-MANIFEST.json`. Its stated repair added manifest entries for the same two Encyclopedia files listed in §3.1, preserving the earlier failed verification run `49019332728`.

Recorded references:
- Repair commit: `f7a27dce82db78e429ce17e52d138d57398dcae0`.
- Earlier failed run: [49019332728](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/49019332728).
- Repair push run: [49021692436](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/49021692436).
- Repair pull-request run: [49021697105](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/49021697105).

The PR #243 branch is based on an older snapshot. Its intended two manifest entries are now present in current main with matching sizes and SHA-256 values. The branch's manifest is not a replacement for the current-main manifest and should not be merged merely to reintroduce entries already present.

Disposition: preserve PR #243, its failed-run reference, repair commit, and passing CI references as historical evidence. No recommendation is made here to close the draft; closure remains a human-controlled repository decision.

## 6. CI and evidence limits

Recorded CI results for the relevant historical PR heads:
- PR #235 head `7ef2e542...`: push run `49020088364` passed; pull-request run `49020093137` passed.
- PR #243 head `f7a27dce...`: push run `49021692436` passed; pull-request run `49021697105` passed.

These are historical CI results for those commits. They do not establish that either branch is current-main compatible, independently reviewed, authorized for merge, or safe to deploy.

The current candidate branch's own manifest correction and verification are separate work. Candidate CI success does not validate PR #235's remaining artifacts or substitute for independent reproduction.

## 7. Bounded next steps

1. Keep PR #243 as historical repair evidence; do not merge its redundant manifest-only branch on the basis of this record.
2. Keep PR #235 open and unchanged pending human disposition; do not merge or close it automatically.
3. If further preparation is requested, create a separate current-main-based patch candidate containing only the two research-edition artifacts and a carefully reconciled `OPEN-WORKSHOP.md` revision. Preserve current-main files and recompute the manifest from exact bytes.
4. Independently review the capability index and unified workshop before treating them as suitable for inclusion.
5. Preserve the missing original 300-entry workbook as an explicit unresolved custody gap.
6. Obtain human review and authorization before any PR update, merge, closure, publication, or deployment.

## 8. No-action and authority ledger

| Action | This reconciliation |
|---|---|
| Read-only comparison of PR metadata, changed-file lists, commits, manifests, and selected tree blobs | Performed |
| New reconciliation record on isolated candidate branch | Prepared for placement |
| Main-branch mutation | None |
| PR #235 update, merge, or closure | None |
| PR #243 update, merge, or closure | None |
| Rebase or cherry-pick | None |
| Independent reviewer assignment or outreach | None |
| Independent validation | Not established |
| Deployment or release | None |

**Gate:** YELLOW  
**Operating posture:** PREPARATION ONLY  
**Authorization:** NONE  
**Main mutation:** ZERO  
**PR disposition:** unchanged  
**Independent validation:** NOT ESTABLISHED

CAN ⊬ MAY.  
The existence of a candidate patch does not authorize its integration.
