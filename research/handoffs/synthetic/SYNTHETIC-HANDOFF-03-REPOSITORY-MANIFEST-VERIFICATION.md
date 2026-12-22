# Synthetic Specialist Handoff 03 — Repository Manifest Verification

**Status:** PREPARED FOR HUMAN OWNER REVIEW | REPOSITORY CASE | NOT SENT

## Case boundary

- Case ID: `SIR-HO-03`
- Candidate lane: Software Supply Chain / Build and Release Engineering
- Candidate specialist role: maintainer or independent reviewer experienced with reproducible builds, repository integrity manifests, and CI verification.
- Recipient: NOT SELECTED
- Consequence owner: HUMAN SELECTION REQUIRED
- External stop authority: HUMAN SELECTION REQUIRED

## Observed repository evidence

A GitHub Actions run for PR #306 passed typecheck, Jest, and Python handoff tests, then failed at the repository-state verification step. The pinned Foundry reproduction was skipped after that failure.

Inspection of the verifier shows it compares tracked repository paths, file sizes, and SHA-256 hashes against `CURRENT-REPOSITORY-MANIFEST.json`. Inspection of the branch tree identified manifest omissions and stale metadata. This packet is being prepared after a manifest reconciliation attempt; its subsequent CI result must be assessed separately.

The observed CI failure is not, by itself, proof that the incident-routing workflow is defective.

## Bounded claim under challenge

The repository-state verifier can only establish manifest consistency if the manifest generation process covers the complete tracked tree, excludes only its own self-referential entry, and uses byte-exact size and SHA-256 calculations.

## Disputed transition

`MANIFEST UPDATED → REPOSITORY TREE CONSISTENCY ESTABLISHED`

## Primary specialist question

**What edge cases could cause a repository manifest generator and verifier to agree incorrectly or disagree spuriously about the tracked repository tree?**

Please examine symlinks, submodules, file modes, line-ending transformations, Git LFS pointers, generated files, untracked files, case-sensitive paths, concurrent writes, and self-reference handling.

## Requested review output

1. Identify the precise scope of files covered by the verifier.
2. Identify omissions or blind spots in path enumeration.
3. Challenge the byte-size and digest calculation.
4. Examine symlink and submodule semantics.
5. Propose synthetic fixtures that should fail closed.
6. Distinguish verifier correctness from the truth or safety of the repository contents.

## Exclusions and brakes

- No request to merge, deploy, sign, release, or certify the repository.
- No request for write access or live-system access.
- No credentials or private data included.
- This packet is not approved for external disclosure.
- A successful manifest check would establish only the stated integrity comparison within its defined scope.
