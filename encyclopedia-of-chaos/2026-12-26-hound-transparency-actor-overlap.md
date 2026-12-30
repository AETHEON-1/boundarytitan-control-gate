# EC-HOUND-TRANSPARENCY-20261226-001 | Transparency Actor-Overlap Counterexample

**Record state:** INVESTIGATION / CANDIDATE FINDING  
**Observed:** 2026-12-26 UTC  
**Repository:** `AETHEON-1/boundarytitan-control-gate`  
**PR context:** [#322](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/322)  
**Inspected source:** `src/workflows/end-to-end-transparency.ts`  
**Inspected source blob:** `f354b971406253920311280a47a4a03f7069e599`  
**Related test:** `src/tests/end-to-end-transparency.test.ts`  
**Primary class candidate:** FT-13  
**Secondary:** FT-15 for unresolved real-world independence semantics  
**Disposition:** YELLOW | PREPARATION ONLY

## 1. Observed implementation

The inspected implementation computes actor separation using:

```ts
const authoritySeparated = authorityActors.size > 0 &&
  dispositionActors.size > 0 &&
  [...authorityActors].some((actor) => !dispositionActors.has(actor));
```

The final condition is existential: it asks whether at least one authority actor is absent from the disposition set. Set separation requires that every authority actor be absent from the disposition set. A single overlapping actor must prevent a positive disjointness result.

## 2. Independent execution of the predicate

The exact predicate expression was copied from the inspected source and executed in a separate JavaScript orchestration isolate against five explicit cases. This is independent execution of the expression, not an import of the workflow module and not a repository Jest run.

| Authority actors | Disposition actors | Expected ID-set result | Current expression | Result |
|---|---|---|---|---|
| `{A}` | `{A}` | FALSE | FALSE | PASS |
| `{A,B}` | `{A}` | FALSE | TRUE | **FAIL** |
| `{A,B}` | `{C}` | TRUE | TRUE | PASS |
| `{A}` | empty | FALSE | FALSE | PASS |
| empty | `{B}` | FALSE | FALSE | PASS |

The overlap counterexample is reproduced. The defect is not that the code cannot detect any separation. It is that the existential predicate can return TRUE despite a real overlap in the supplied actor-ID sets.

## 3. Existing test coverage gap

The existing Transparency test includes a positive case with distinct authority and human-disposition actors. It does not include:

- Same actor in both sets.
- Partial overlap with additional non-overlapping authority actors.
- Empty actor sets.
- Alias identities or shared organizational control.

No production code or repository test was changed. No repository Jest command was executed for this counterexample.

## 4. Interpretation boundary

A corrected universal/disjointness predicate would establish only that the supplied identifier sets do not overlap. It would not establish that the actors are independent principals, have separate credentials, lack shared control, or are institutionally independent.

The current boolean `authority_separated` risks collapsing:
1. identifier-set disjointness;
2. identity resolution and alias detection;
3. operational/institutional independence.

Do not create an identity-governance service to repair a boolean. First decide whether the existing field should be narrowed to its actual claim or whether a richer review status is genuinely needed. Human reviewers must not treat the current TRUE result as proof of independent authority.

## 5. Failure classification

Candidate FT-13 (classification/interpretation failure): the inspected expression can classify an overlapping actor set as separated under the stated ID-set criterion.

FT-08 is NOT assigned yet. The actual workflow function has not been run through a valid repository test for this counterexample, and the governing semantics of institutional independence remain broader than ID-set disjointness. No target runtime or HOUND runtime failure is established.

## 6. Reopening conditions

- Run the actual workflow function with the overlap fixture in the repository's test environment.
- Independently review the expected semantics and the exact code path.
- Test empty sets, multiple actors, aliases, shared principals and identity-resolution uncertainty.
- Inspect consumers of `authority_separated` to determine whether any downstream decision treats it as stronger than the field can support.
- Record any correction as a new source revision and preserve this original counterexample record.

**No source change, test-file change, merge, deployment, publication or authority change was made.**  
**Freeze the evidence. Never freeze the search. CAN ⊬ MAY.**
