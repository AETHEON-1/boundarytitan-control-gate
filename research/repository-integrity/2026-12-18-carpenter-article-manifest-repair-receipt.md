# Manifest omission repair receipt: Carpenter article

- Record ID: BT-REPO-MANIFEST-2026-12-18-001
- Disposition before repair: YELLOW | REPAIR IDENTIFIED | CHANGE NOT APPLIED
- Disposition at this receipt: YELLOW | ISOLATED-BRANCH REPAIR IN PROGRESS | VALIDATION PENDING
- Governing kernel: CAN ⊬ MAY
- Scope: repository manifest integrity only. Article content is not modified.
- Source branch: main
- Pinned source commit: 99597cc177c72bc8436d56ce5c0fe3291f640cda
- Repair branch: fix/manifest-carpenter-article

## Preserved original state

The current repository manifest at the pinned source commit contained 378 file entries and did not list the article below.

- Manifest path: CURRENT-REPOSITORY-MANIFEST.json
- Original manifest Git blob SHA-1: 6dc05c4b7e56988d656a3435e6b07e3c5021040f
- Original manifest UTF-8 byte count: 68,811
- Original manifest SHA-256: 92c1251c60d0d6976b7e7471c72a3cd847c75e64695de6d98ffb7eceb29edfb3
- Original entry count: 378

## Omitted artifact

- Path: publications/wordpress/the-carpenter-who-checked-the-code.md
- Git blob SHA-1 at pinned source: 893572c7971dc14601f21818ee439462956dd84a
- UTF-8 byte count: 20,811
- SHA-256: 00fd85aba429bbfe8f1eabd6109593825552185210a9db3e1b4dd346c586652a
- Article content modified: false

The byte count and SHA-256 were computed from the UTF-8 content retrieved for the pinned main revision. The Git blob SHA is recorded separately and is not represented as a SHA-256 digest.

## Generator and validator inspection

The repository's existing generator/validator is scripts/verify-repository-state.js, invoked by package script verify:state.

- `currentEntries()` enumerates `git ls-files -z --cached --others --exclude-standard`, excludes CURRENT-REPOSITORY-MANIFEST.json itself, and records each file's path, raw byte size, and SHA-256.
- `--write` regenerates the manifest using the existing artifact name, version, scope, and authority flags.
- The verifier compares the expected tracked/eligible file inventory against manifest entries, checks byte sizes and SHA-256 values, rejects missing and extra paths, and requires machine_certification=false and deployment_authority=false.
- The inspected script does not explicitly validate manifest ordering, a formal JSON schema version, or duplicate path entries. No new schema or generator behavior is introduced by this repair.

## Repair boundary

Only these repository artifacts are in scope:
1. CURRENT-REPOSITORY-MANIFEST.json: add the omitted article and this append-only repair receipt, retaining all existing entries and metadata.
2. This receipt: preserve the original discrepancy, pinned provenance, exact article identity, generator behavior, and validation limits.

The article is not edited. No other manifest omissions are presumed absent or repaired by this targeted change.

## Validation and limitations

- Source commit and source file identities: retrieved from GitHub at the pinned main revision.
- Manifest and article byte counts / SHA-256: computed from retrieved UTF-8 content.
- Local checkout: unavailable in this execution environment.
- The repository generator command `npm run verify:state -- --write`: NOT RUN.
- The unmodified repository validator `npm run verify:state`: NOT RUN locally.
- CI result for the final repair commit: PENDING.
- Full tracked-tree reconciliation beyond the targeted additions: NOT ESTABLISHED.
- Independent review: NOT ESTABLISHED.
- Merge to main: NOT AUTHORIZED by this receipt.
- Publication status: unchanged and not inferred.

If CI or later review identifies additional omissions, preserve each finding and its provenance separately. Do not silently expand this repair's scope or describe the repository as fully reconciled.

CAN ⊬ MAY.
