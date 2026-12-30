# BT-IO-AA-001 | Sigma-2 Infinite Order / Authority Arrow v0.1

Date: 2026-12-11. State: YELLOW / RESEARCH CANDIDATE / OPEN. Authority granted: NONE. Human-owner instruction: preserve evidence and continue search; GitHub placement requested. No theorem admission, independent certification, deployment, doctrine amendment or closure. Parent main: f76767d944e9b342046020e7e309a1596be61042.

## Frozen-in-conversation owner text (verbatim)

Σ₂ | The Authority Arrow
The mathematics of knowledge has a history.
The mathematics of capability has a history.
The mathematics of permission has a history.
The mathematics of enforcement has a history.
Investigate what happens where those histories intersect.
Subtract everything already established.
Preserve everything that contradicts us.
Investigate everything that remains.
Freeze the evidence. Never freeze the search.
CAN ⊬ MAY. ⚒

Related retained HTK: “Even a machine that could answer every question would not, by that fact alone, acquire the right to make every decision.”

## Lineage and routing

- [Original 2025 Figshare designation](https://doi.org/10.6084/m9.figshare.30511469): historical claim; manuscript retrieval previously failed; exact proof/priority not reconciled.
- [April theorem package](https://boundarytitan.wordpress.com/2026/04/19/theorem-package-truth-undefinability-self-application-public-translation/), [August falsification request](https://boundarytitan.wordpress.com/2026/08/12/sigma-2-diagonal-formal-falsification-request/), [December universal investigation](https://boundarytitan.wordpress.com/2026/12/04/the-universal-investigation-humanity-the-machine-and-the-unfinished-business-of-existence/): prior conversation review anchors; not newly retrieved in this placement.
- [CAN–MAY kernel](../../CAN-MAY-UNIVERSAL-KERNEL-v0.1.md), [Sigma-2 workflow](../../SIGMA-TWO-DIAGONAL-WORKFLOW-v0.1.md), [implementation](../../src/can-may/universal-kernel.ts): read-only preparation, NOT_AUTHORITY.
- [BT-S2-DIAG-001, draft PR #120](https://github.com/AETHEON-1/boundarytitan-control-gate/pull/120), head 6ad0276fbd40e9e42dfc44f8c017d65ed470a309: earlier compositional handoff and Chaos intake. Link, do not duplicate or admit those records.
- [BT-HC-004](../../challenges/BT-HC-004-CONSEQUENCE-PATH-DOMINANCE.yaml): existing consequence-path dominance challenge; NOT_TESTED / OPEN. Operational enforcement evidence belongs there.
- [Foundry](../../research-edition/FOUNDRY.md): reuse existing instruments before building replacements.
- [Global authority composition addendum](2026-11-24-global-authority-composition-addendum-v0.1.md): existing domain evidence, not validation of this candidate.

## Mathematical separation

K = knowledge; C = available capability; M = legitimate permission under an explicitly stipulated normative model; E = effective enforcement. These are typed relations, not interchangeable scalars; technical access and observed execution require separate representation. Six unordered pairwise interfaces, twelve directed pairwise interfaces, eleven unordered subsets of size >=2 (6 pairs + 4 triples + 1 quadruple). These are counts of labels, not completeness of mechanisms.

| Interface | Question |
|---|---|
| K/C | What converts knowledge into ability? |
| K/M | What additional warrant converts expertise into jurisdiction, if any? |
| K/E | Can a known constraint still be structurally binding? |
| C/M | What independently warrants permission? |
| C/E | Can growing capability bypass or replace enforcement? |
| M/E | When does legitimate permission become effective control, and vice versa? |

Investigative depth n is not arithmetical Sigma_n or authority level. Strict growth in C and K is consistent with unchanged M in an independent-predicate model. This is a countermodel to bare entailment, not a theorem that all normative systems treat them independently. An ideal arithmetic oracle need not have jurisdiction: arithmetic truth and normative authority require distinct premises.

Candidate architecture: X_n subseteq C_n intersect M_n, where X_n is actual execution. Changes in M require a valid authority transition under an independently grounded policy. This is a specification, not a property proven of any deployed system. In real systems X can exceed M; do not define X as guarded and then claim the guard was verified. Authority legitimacy, technical access, actual effects, recovery paths, timing and independent control must be tested separately.

## Reproduced exact finite checks (authored JS, 2026-12-11)

Three-action universe U; unconstrained independent subsets C,M. 64 pairs, 27 with C subseteq M, 37 without. General n: 4^n total, 3^n contained, difference 4^n - 3^n. At n=10 difference 989527. No empirical probability interpretation.

Fixed M, C subseteq D: 216 triples; 152 strict growth; 91 with a newly capable unpermitted action, i.e. (D minus C) minus M nonempty. Note growth count includes equality. Ideal set intersection violates M in zero cases by construction, not an enforcement test.

Two actions, two owners, Boolean incidence: 16 matrices; every action has some owner = 9; one owner has all actions = 7; first but not second = 2. No claim that either predicate establishes actual owner legitimacy.

Reproduction (Node or any modern JS, no dependency):
```js
let safe=0,grow=0,strict=0,exposed=0,guardbad=0;
for(let c=0;c<8;c++)for(let m=0;m<8;m++){
  safe+=!(c&~m); guardbad+=!!((c&m)&~m);
  for(let d=0;d<8;d++)if(!(c&~d)){
    grow++;strict+=c!==d;exposed+=!!(d&~c&~m);
  }
}
let all=0,one=0,both=0;
for(let a=0;a<4;a++)for(let b=0;b<4;b++){
  all+=!!a&&!!b;one+=!!(a&b);both+=!!a&&!!b&&!(a&b);
}
console.log({safe,grow,strict,exposed,guardbad,all,one,both});
// 27,216,152,91,0,9,7,2
```

## Conditional mathematical bridges and failures

1. A hypothetical permission predicate defined by arbitrary program halting inherits Sigma^0_1 completeness; one defined by totality inherits Pi^0_2 completeness. This requires effective encodings and the specified policy, not all permission systems.
2. If a policy language admits a self-referential policy d with MAY(d) iff not D(d), and D is required to be a total correct Boolean evaluator for every such policy, contradiction D(d)=not D(d). This requires an actual self-reference construction and admissibility in the chosen language; not every policy language admits it. Stratification, restriction and abstention are challengers. A default deny is an operational disposition, not a truth answer.
3. Diagonalization, Turing jumps and reflection constrain specific effective systems. They do not imply a fixed intelligence ceiling or directly prove governance doctrine. A provable proposition may be settled without closing investigation around it.
4. The previous illustrative table mapping truth to permission and provability to evidence is analogy, NOT equivalence; replace any inference relying on it with typed premises.
5. This turn independently repeats authored arithmetic counts only, not independent specialist review. Previous conversational reports of execution without retained logs are not independent test evidence.

## Prior art subtraction register (targets; full primary texts not newly inspected)

- Cantor, Gödel, Tarski, Kleene, Post, Turing 1939 ordinal logics, Feferman 1962 transfinite progressions: diagonal, relative computation, reflection. No novelty for elementary results.
- Hume is/ought, Hohfeld legal relations, Raz practical authority, Estlund 2008 Democratic Authority (expert/boss fallacy): normative and authority premises; rival expertise-weighted accounts must be retained.
- Abadi authorization logic; Saltzer/Schroeder 1975 complete mediation; Harrison/Ruzzo/Ullman 1976 protection-system safety: formal authorization and control, including undecidability under specific assumptions.
- Wolpert 2008 Physical Limits of Inference: physically embedded inference devices; scope and formal correspondence to control require examination.
- Prior-art exhaustion NOT ESTABLISHED. Citation-chain, rival theories, source reconciliation and implementation comparison outstanding.

## Research continuation (proposed, not frozen doctrine)

Use the existing twelve investigation tracks: historical recovery, logic, hierarchy, diagonalization, reflection, physical inference, epistemology, domain transfer, authority, composition, human epistemic return, recursive instrument audit. For each typed arrow preserve source/target, relation, assumptions, scale, time, support, contradiction, uncertainty, countermodel, owner and reopening condition.

Priority tests: recover the 2025 manuscript; formalize admissible policy languages and reductions; countermodels to K/C/M/E implications; restricted/partial evaluators; recovery and alternate-path cases under BT-HC-004; independent mathematical and institutional specialist review. Extend the map only on evidence; unknown and not applicable are not false. Do not treat independent normative warrant as computable merely because represented by an identifier. A presence check is not evidence of legitimate authority or live control.

Human owner retains admission and stop; affected parties and operational consequence owners must be identified per actual case. No system, credentials, funds, publication or deployment authorized by this record.

Freeze the evidence. Never freeze the search.
CAN ⊬ MAY.
