# VQ-06–VQ-12 | Adversarial Verifier Test Specification

**Record:** EC-REPO-VERIFY-20261218-004 (proposed research artifact)  
**Target:** scripts/verify-repository-state.js and isolated read-only prototype  
**Disposition:** YELLOW | ISOLATED RESEARCH ONLY | NOT PRODUCTION REMEDIATION  
**Governance:** The machine cannot be the final judge of the machine. **CAN ⊬ MAY.**

## Purpose and boundary

This specification extends VQ-01–VQ-05 without overwriting their outcomes. It defines seven adversarial families, expected observations, controls, and acceptance criteria. It is a test plan, not evidence that these tests have run. The accompanying prototype is a separate read-only reference implementation; it is not wired into CI, the production verifier, release tooling, or deployment paths.

Use disposable synthetic repositories and synthetic files only. Do not target credentials, host secrets, production worktrees, shared runners, or external systems. Preserve failures and raw output until a human reviewer confirms custody and retention requirements.

## Test protocol

For every case, record test ID, claim, OS, filesystem, Node and Git versions, fixture commit, exact command, exit status, expected and observed output, positive and negative controls, independent observation method, raw-log and fixture hashes, limitations, and reviewer identity.

A test is PASS only when observed behavior matches the predeclared expected result and its controls behave as expected. A crash, timeout, missing evidence, or environment mismatch is INCONCLUSIVE/FAIL-CLOSED, not PASS. A prototype pass does not validate the production verifier.

## Matrix

| ID | Adversarial family | Required fixture | Expected safe behavior | Independent oracle |
|---|---|---|---|---|
| VQ-06 | Duplicate/conflicting baseline entries | Duplicate identical path; conflicting size/hash; malformed entry | Reject baseline before filesystem comparison; identify duplicates and conflicts | Independent JSON parser and duplicate-count script |
| VQ-07 | Path normalization/collisions | ./x, a/../x, absolute path, repeated separators, backslash, Unicode normalization pair, case-only pair | Reject noncanonical paths; report case/Unicode collisions as portability hazards | Raw path listing and platform filesystem inspection |
| VQ-08 | Symlink replacement/TOCTOU | Replace regular file with symlink between classification/open; replace parent directory; swap target during read | Fail closed on detected object/inode change; never follow final-component symlink; parent race remains open unless descriptor-relative traversal is used | Controlled race harness, inode/device checks, syscall trace where available |
| VQ-09 | Unsupported filesystem objects | Directory, dangling symlink, loop, FIFO, socket, device where safely available | Structured rejection; no blocking read; no uncaught exception | lstat, file type, bounded timeout |
| VQ-10 | Inventory scope transitions | Tracked, staged, unstaged, untracked, ignored, deleted, renamed, intent-to-add | Enforce declared contract. Prototype uses Git-index tracked paths and current working-tree bytes; deleted tracked paths are findings | git ls-files --stage -z; git status --porcelain=v1 --ignored |
| VQ-11 | Trusted-baseline independence | Mutate tracked file while baseline remains unchanged; mutate baseline separately; attempt write-mode invocation | Read-only verifier reports mismatch; no write/regenerate mode; baseline custody checked externally | Pre-recorded external SHA-256 and second implementation |
| VQ-12 | Cross-platform behavior | Linux, macOS, Windows; case-sensitive/insensitive filesystems; Unicode filenames | Record platform-specific behavior; unsupported no-follow semantics fail closed | Independent runs on each actual platform |

## Detailed cases

### VQ-06: baseline ambiguity
Test duplicate identical paths, duplicate paths with conflicting digest/size, missing fields, wrong types, malformed digest lengths, and malformed records. Rejection must occur before repository reads. No map overwrite or last-entry-wins behavior is acceptable. Acceptance: every duplicate path is rejected deterministically.

### VQ-07: path identity
Test absolute paths, dot and parent segments, empty segments, repeated separators, backslashes, case-only pairs, and Unicode normalization pairs where supported. Compare Git raw paths with verifier representation. Acceptance: noncanonical paths are rejected; collisions are surfaced; normalization never silently changes hashed identity. Linux-only results cannot close Windows/macOS cases.

### VQ-08: object replacement and races
Replace a regular file with a symlink between classification and open; repeat with a parent directory component; modify a file during read. Record availability of final-component no-follow semantics. Acceptance: detected replacement, identity drift, or unstable metadata produces structured failure. If required no-follow semantics are unavailable, fail closed. Parent-component race resistance remains unproven without descriptor-relative traversal and independent tests.

### VQ-09: special objects
Create safe disposable fixtures only. Never read a FIFO or socket in a way that can block indefinitely. Device nodes are optional. Acceptance: regular files only; other object types produce structured findings and bounded termination.

### VQ-10: inventory contract
The prototype deliberately selects Git-index tracked paths and compares those paths to working-tree bytes. It does not claim to inventory untracked or ignored files. Deleted tracked paths are errors. Staged-but-uncommitted content is not the hashed object; working-tree bytes are. Acceptance: implementation, tests, and documentation agree exactly.

### VQ-11: independent baseline
Hash the baseline with an independent tool and preserve the receipt outside the verifier. Mutate a tracked fixture without changing the baseline and run read-only verification. Attempt a write option; prototype must reject unknown arguments and expose no write mode. Independently corrupt the baseline and verify external custody detects it. Acceptance: no regeneration, overwrite, or self-authored oracle.

### VQ-12: platform matrix
Run versioned fixtures on Linux, macOS, and Windows; record filesystem and case sensitivity. Where O_NOFOLLOW or equivalent is unavailable, fail closed. Do not infer parity from emulation or one CI runner. Acceptance: no platform claim until actual platform evidence exists.

## Global controls and stop conditions

- Positive control: unchanged regular tracked file matches independently prepared baseline.
- Negative control: changed regular tracked file mismatches.
- Object control: symlink and non-regular object are rejected.
- Scope control: untracked file does not silently enter tracked-only comparison.
- Baseline control: duplicate and malformed baseline is rejected.
- Stop on access outside the disposable repository, non-terminating FIFO/socket behavior, mutation of a non-fixture path, or unexplained side effect.
- Never use production --write or regenerate the expected baseline during verification.

## Prototype limitations

The accompanying Node.js prototype reads Git-index tracked paths only, requires regular files, rejects final-component symlinks, uses O_NOFOLLOW where exposed and fails closed otherwise, checks realpath containment and file identity/metadata around reads, and never writes or regenerates manifests.

It does not provide descriptor-relative, race-proof traversal of every parent directory component. Parent-directory swap resistance is a known residual limitation. It is not an OS sandbox, immutable evidence custody, trusted-baseline custodian, or independent review.

## Independent review request

Reviewers are asked to reproduce VQ-06–VQ-12, inspect assumptions and bypasses/false positives, independently verify baseline custody, report platform-specific results, and identify underspecified acceptance criteria. Append findings without erasing contradictory outcomes.

No production remediation, CI change, merge, deployment, or certification is proposed.  
**Status:** SPECIFICATION DRAFTED; EXECUTION NOT CLAIMED; INDEPENDENT REVIEW PENDING.
