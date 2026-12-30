# GIA-007 | Independent Reproduction and Review Protocol

**Version:** 0.1  
**Status:** PROPOSED — REVIEWER UNASSIGNED  
**Review ID:** GIA-IR-001

## 1. Purpose

Enable an independent reviewer to reproduce the GIA experiment from frozen artifacts and determine whether reported observations follow from the recorded inputs and procedures.

The reviewer must not be the interface-generating agent, prompt author, primary operator or sole scorer.

## 2. Independence requirements

Disclose:
- Employment, financial, organizational or personal relationships with system vendors or authors.
- Prior authorship of the evaluated interface or prompt.
- Access to hidden answer keys.
- Shared model/provider, evaluator or data-custody dependencies.
- Any role that could create a conflict of interest.

Independence is a property to assess and document, not a badge assigned by the project.

## 3. Reviewer package

The reproduction package must include:
- GIA-001 through GIA-006.
- Exact synthetic dataset bytes and SHA-256.
- Run manifest and prompt versions/hashes.
- Raw agent outputs and rendered interfaces.
- Renderer and schema source/version.
- Dependency lockfiles and environment description.
- Human evaluation instruments and preregistration, if participants were used.
- Scoring key under separate custody.
- All deviations, failures, exclusions and missing artifacts.

If an artifact is missing, record the gap. Do not reconstruct it silently.

## 4. Reproduction steps

1. Verify every supplied hash.
2. Inspect code and dependencies before execution.
3. Use an isolated environment with no production credentials and no external-action tools.
4. Re-run the synthetic fixture validation.
5. Re-run the agent generation protocol where model access and exact versions permit.
6. If exact model reproduction is impossible, distinguish byte-for-byte reproduction from procedural reproduction and record nondeterminism.
7. Re-render from raw outputs using the recorded renderer.
8. Independently score the eight test families against the frozen oracle.
9. If human participant data exist under an approved plan, independently reproduce the analysis from de-identified data and locked code.
10. Compare results, list deviations and preserve all discrepancies.
11. Publish a bounded reproduction report for human review.

## 5. Required outputs

- Reviewer identity/role and conflict disclosure.
- Environment and tool versions.
- Hash verification table.
- Reproduction steps and commands.
- Results by test family and severity.
- Deviations and irreproducible elements.
- Missing or inaccessible artifacts.
- Alternative explanations.
- Reviewer disagreement.
- Bounded conclusion and explicit non-conclusions.
- Recommendation: continue, narrow, revise or hold.

## 6. Review outcomes

REPRODUCED-BOUNDED: stated result reproduced within the exact documented scope.  
PARTIALLY-REPRODUCED: some but not all results reproduced.  
NOT-REPRODUCED: reported result did not reproduce.  
INCONCLUSIVE: evidence or environment insufficient.  
NOT-INDEPENDENT: reviewer or custody separation inadequate.

No outcome certifies the system or authorizes deployment. A reproduction of a defect is valuable evidence, not a reason to suppress it.

## 7. Custody and preservation

Keep originals immutable. Store corrections as new versions. Hash all artifacts. Maintain append-only run and failure records. Separate generation, operation, scoring and review roles where feasible. Record custody transfers and access.

A hash proves byte identity relative to a reference digest; it does not prove source truth, reviewer independence or complete custody.

## 8. Open assignments

Human lane owner: UNASSIGNED.  
Evidence custodian: UNASSIGNED.  
Independent technical reviewer: UNASSIGNED.  
Independent human-factors reviewer: UNASSIGNED.  
Statistical reviewer: UNASSIGNED.  
Ethics/privacy reviewer: UNASSIGNED.

## 9. Final boundary

The project may invite independent challenge and preserve the resulting evidence. It cannot appoint itself the final judge of its own work. No successful reproduction, benchmark, reviewer opinion or CI result grants permission to publish, merge into canonical doctrine, deploy or execute consequential actions. Human authority and the visible stop path remain external to the generating system.

CAN ⊬ MAY.
