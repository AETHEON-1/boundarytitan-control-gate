# BT-SCI-2026-WB-001 | Wide-binary gravity: separation uncertainty and escape-bound screen

Status: **YELLOW / MACHINE-EXECUTED SCREEN / INDEPENDENT SCIENTIFIC REVIEW NOT PERFORMED**
Recorded: 2026-12-09. Lane: existing cross-disciplinary science evidence / reality benchmark. No new doctrine, approval, or publication outside this review branch.
Human owner: BoundaryTitan repository owner; external scientific disposition belongs to independent domain specialists. Reversible: a review-only branch/PR can be rejected; original upstream source state is untouched. Stop: do not merge, cite as established gravitational finding, or treat screening as astrophysical validation without human review.

## Question and separation of hypotheses

- **Code/measurement hypothesis C:** the semi-major-axis forward model used an incorrect uncertainty for observed *projected* separation, making its likelihood weak.
- **Parameterization hypothesis P:** different orbital parameterizations/priors induce different inferred gravity strength even with identical data and defensible uncertainty.
- **Observation hypothesis O:** a small number of fast pairs disproportionately determine the inferred signal.
- **Physical hypothesis W:** some bound stellar systems exhibit a genuine dynamical discrepancy after contamination/systematics are excluded.

C ≠ P ≠ O ≠ W. Identifying C neither proves nor disproves W. This work establishes no modified-gravity inference.

## Exact primary code and data custody pointers

Upstream: https://github.com/seratsaad/wb3d-gamma
- `run_gamma_analysis.py`, Git blob SHA **ee0f397c29c42b665777ac40e5c4aa59d0de354a**; GitHub read via authenticated connector, static inspection only.
- `data/chae_2026_data.csv`, blob **5a4e237646294dec5a66ccb0e7554bb4aacf5b7c** (36 records; RVs, catalog masses, reported escape ratios).
- `data/chae_2026_gaia.csv`, blob **2dbb5811fc8f8c232dd0958aedc1c7c3c2b17202** (36 records; coordinates, parallaxes, PM and errors, Gaia FLAME masses).
- The retrieved default branch blobs have **not** been tied to the specific upstream commits used in the original published posterior run.
- Git blob SHA-1 identifies upstream Git objects; **it is not a raw-byte SHA-256 digest**. Exact-byte independent custody and downloadable reproducibility bundle are pending.
- Source papers: Chae et al. https://arxiv.org/abs/2601.21728 ; Saad and Ting https://arxiv.org/abs/2603.11015 ; response https://arxiv.org/abs/2610.40388 . Statements from these documents were reported in prior investigation; source-version reconciliation and specialist reading remain open.

## Static code defect candidate, independently checked numerically

Upstream code computes `r_obs = d_mean_pc * sep_rad * PC_TO_M` from angular separation `sep_rad` and mean distance. It then assigns:

```python
d_mean_err_m = 0.5 * np.sqrt((d_a_err_pc * PC_TO_M)**2 + (d_b_err_pc * PC_TO_M)**2)
r_err = np.maximum(FRAC_FLOOR * r_obs, d_mean_err_m)
```

The propagated **distance contribution** to `r_obs` instead contains the angular factor: `sigma_r,d = sep_rad * sigma_d_mean`. The upstream expression is dimensionally a length but propagates the full radial distance uncertainty directly into *transverse projected separation*, without multiplying by angular separation.

Independent re-evaluation of all 36 paired CSV rows by exact Gaia-ID join and the code's own small-angle formula yielded:
- median `sigma_d_mean / r_obs`: **1.8761453** = 187.6145%, matching the order of the prior reported ~188%;
- median `sigma_d_mean / d_mean`: **0.0008809925** = 0.088099%, the proper **parallax-only relative contribution** to transverse separation when positions are fixed;
- ratio of these medians ≈ **2,129.6**.
These medians describe **different quantities** and are not a fully propagated final separation error including angular coordinate measurement covariance. With the original configured 5% uncertainty floor, a corrected parallax-only contribution falls below that floor; the floor then dominates. The discrepancy's effect on the Bayesian posterior is **NOT TESTED**. The forward/geometric posterior comparison is therefore unresolved. Upstream source also appears to index `trace_baseline.posterior["a_over_robs"]` on its default broken-power-law branch where only `log_a` and `a` are registered: a distinct *post-sampling export-path* defect candidate, not evidence the posterior sampler failed.

## Bounded escape-speed screen

For an isolated, bound Newtonian two-body orbit with total mass M, relative speed v, true separation r and projected separation s ≤ r, necessary condition `Q = v² s/(2 G M) < 1`. `Q>1` with defensible full 3-D relative velocity and reliable masses is inconsistent with a **bound, isolated Newtonian pair**, **not** proof of a modified gravitational law. Unbound alignments, triple companions, changing line-of-sight, epoch mismatches, astrometric offsets, mass uncertainties, and radial-velocity offsets remain possible.

**The prior chat used a screening approximation, not full 3-D reconstruction.** It estimated `v² = ΔRV² + [4.74047 d/1000]²(Δpmra²+Δpmdec²)`, treating observed differences in individual-star proper motions as transverse relative velocity at a common mean distance. This omits projection into a consistent 3-D frame, proper-motion perspective terms, systemic motion, different distances, correlations, and epoch treatment. Numbers below must not be construed as independent Gaia-orbit validation.

| Chae ID | s (AU), approximate | total M (M☉) | approximate v (km/s) | provisional Q | source mass |
|---|---:|---:|---:|---:|---|
| 3 | 19296 | 2.223 | 0.534 | 1.393 | clean CSV |
| 4 | 3354 | 1.119 | 0.901 | 1.371 | clean CSV |
| 6 | 19796 | 1.214 | 0.409 | 1.539 | clean CSV |
| 33 | 30299 | 2.100 | 0.422 | 1.449 | clean CSV |
| 42 | 7874 | 1.520 | 0.637 | 1.185 | clean CSV |
| 59 | 5780 | 2.1403 | 0.942 | 1.351 | fallback FLAME masses |

The six were chosen **because the source clean CSV reports `vobs_over_vesc > 1`**. The derived Q values are therefore a correlated *check* rather than wholly independent discovery. The reported `vobs_over_vesc` column is not a substitute for independent remeasurement. Systems 6 and 59 are follow-up candidates representing relatively PM-dominated and RV-dominated screen values; neither is yet mapped to the two named influential binary pairs.

### Conditional Monte Carlo, not physical probability

Prior in-chat calculations sampled 50,000 draws per system per total-mass-uncertainty assumption (5%, 10%, 20% lognormal), total **900,000 draws**. The calculation sampled independent Gaussian catalog errors for RV/PM/distance, added **40 m/s** RV systematic, and drew lognormal mass factors; it does **not** sample Gaia covariance, perspective corrections, physical association, companion contamination, or selection effects. The reported fraction of **model draws** with Q>1 is reproduced here for custody, not interpreted as `P(modified gravity)`:

| Chae ID | 5% mass scenario | 10% | 20% |
|---|---:|---:|---:|
| 3 | 0.960 | 0.943 | 0.890 |
| 4 | 0.965 | 0.948 | 0.888 |
| 6 | 0.997 | 0.993 | 0.967 |
| 33 | 0.895 | 0.887 | 0.854 |
| 42 | 0.724 | 0.715 | 0.687 |
| 59 | 0.998 | 0.989 | 0.918 |

**Important reproducibility defect:** the random-stream implementation was run during conversation but no exact computational environment, script file, output artifact, independent seed audit, or byte-level CSV copy was archived then. These values are *internal preliminary evidence*, not independently reproduced statistical science; they must be rerun from pinned data with archived code and explicit assumptions.

## Independent sensitivity experiment (not executed)

Factorial matrix: **2** models (free semi-major-axis forward / geometric deprojection) × **4** samples (all / omit named HD pair / omit named TYC pair / omit both) × **3** uncertainty treatments (original / 5% / 1%) = **24** candidate fits. These percentage variants are diagnostic interventions, not physical error models. First reconcile named HD/TYC systems to Gaia IDs and independent data. Same priors, membership assumptions, likelihoods, sampler settings and diagnostics needed for within-factor attribution. Compare posterior distributions/credible intervals, prior sensitivity, predictive checks, per-system influence, convergence (`R-hat`, effective sample size, divergences) and selection effects. A second branch should propagate full Gaia covariance and perspective terms.

Stop conditions: unverified sample map, inconsistent units, unconverged chains, posterior code exception, correlated errors unmodeled, source revision mismatch → **INDETERMINATE**, not a reported gravitational result.

## Break-pass: observations, alternatives, omissions

1. Code expression and source rows: CONNECTOR-RETRIEVED and identified by blob SHA.
2. Parallax-only uncertainty calculation: INTERNAL INDEPENDENT ARITHMETIC with provisional method; lacks executable archived receipt, external audit.
3. Escape-screen Q and Monte Carlo: INTERNAL PRELIMINARY and model-dependent; cannot be treated as corrected astrometric evidence.
4. Source-independent identifications and exact historical run versions: NOT ESTABLISHED.
5. 24 model reruns and physical specialist review: NOT EXECUTED.
6. Falsifiers: an exact upstream historical source revision without the expression; an alternative declared geometric uncertainty definition; independent 3-D velocity/covariance inference moving Q below unity; a companion/unbound solution; independent model runs showing the posterior insensitive to the defect.
7. Inverse/converse: wrong likelihood does not imply false universe; large Q on approximated inputs does not imply changed gravitational law; a correct likelihood would not imply corrected contamination.
8. Consequence/authority: machine may prepare evidence and tests, may not accept scientific finding or change doctrine. Human repo owner holds merge/disposition; independent astronomy/statistics reviewers hold external evidence challenge.

## Review requirements and next handoff

- Re-retrieve upstream files by pinned **commit**, archive exact bytes, compute SHA-256 (not Git blob object SHA-1), inspect upstream issue/history and input table versions.
- Recalculate projected separation by 3-D unit vectors or great-circle angles; independently propagate astrometric uncertainties and covariance with Gaia source calibration and appropriate epoch.
- Test systemic velocity, perspective effects, proper-motion correlations, angular-position errors, RV zero-points, quality flags, high-resolution companions, Gaia RUWE and mass priors.
- Reconcile Chae IDs 6/59 and named HD 189739/189760, TYC 259-236-1 / TYC 259-906-1.
- Archive executable self-contained calculation plus negative/positive synthetic tests and full posterior diagnostics; do not execute unsandboxed third-party code merely because its repository is accessible.
- Independently review scientific assumptions, inference, and disposition before any promotion.

State: YELLOW / RESEARCH EVIDENCE PREPARED / REAL-WORLD PHYSICS NOT VALIDATED.
Σ₂: Separate the defect in the calculation from the discrepancy in nature. Neither gets to explain away the other.
Freeze the evidence. Never freeze the search. CAN ⊬ MAY. ⚒️
