# BT-OW-20261213-HERZIG-NORMATIVE-PRIOR-ART-v0.1 | Ability, permission, higher-order authority and constitutive rules

**Status:** PRIOR-ART / ATTRIBUTION-COMPLETION CANDIDATE. Novelty, priority and universality NOT ESTABLISHED. Human disposition RESERVED.
**Lane:** Global Invariance / formal methods and normative systems.
**Source task definition ID:** `6ae2b9d15f8481919d0cdff95cf9f06a`. **Execution run ID:** null / NOT EXPOSED.
**Observation:** 2026-12-13, America/Chicago; exact per-page retrieval seconds not instrumented.

## Primary works and citation path

1. Andreas Herzig, Emiliano Lorini, Frédéric Moisan and Nicolas Troquard, “A Dynamic Logic of Normative Systems,” IJCAI 2011, pp. 228–232. Official proceedings page: https://ijcai.org/proceedings/2011/49 . Version-of-record PDF: https://www.ijcai.org/Proceedings/11/Papers/049.pdf . DOI: https://doi.org/10.5591/978-1-57735-516-8/IJCAI11-049 .
2. Guido Boella and Leendert van der Torre, “Regulative and Constitutive Norms in Normative Multiagent Systems,” KR 2004, pp. 255–266. AAAI proceedings PDF: https://cdn.aaai.org/KR/2004/KR04-028.pdf .
3. Emiliano Lorini, Dominique Longin, Benoit Gaudou and Andreas Herzig, “The Logic of Acceptance: Grounding Institutions on Agents’ Attitudes,” Journal of Logic and Computation 19(6), 2009, pp. 901–940. DOI: https://doi.org/10.1093/logcom/exn103 . Publisher abstract: https://academic.oup.com/logcom/article-abstract/19/6/901/954110 .

These are distinct publications but related research line/authorship, not independent corroborations of one another. The 2011 paper cites institutional power (Jones and Sergot, 1996) and other normative-systems work; that backward citation branch was identified but not retrieved in this pass.

## Exact formal contribution

The 2011 PDL-PA paper represents ability and permission with distinct propositions: (A_i(\alpha)) (“i is able to perform α”) and (P_i(\alpha)) (“i is allowed to perform α”). It explicitly allows an agent to be able without permission, or permitted without ability; both abilities and permissions can change. It also models higher-order abilities and permissions, including permission to authorize another agent, and extends the logic with constitutive “counts as” rules.

The 2004 paper distinguishes regulative norms (obligations, prohibitions and permissions) from constitutive norms that create institutional facts and can modify the normative system. It discusses both legislative roles and ordinary agents creating specific normative relations.

The 2009 acceptance-logic paper proposes that institutions may be created, maintained and changed through individual and collective acceptance by their members, rather than requiring an external designer for every institutional change.

## Comparison with CAN ⊬ MAY

**Attribution result:** this is substantial prior art for the formal distinction between practical ability, permission, higher-order permission and constitutive rule-making. The retrieved works predate the present BoundaryTitan formulation. The current repository `CITATIONS.md` (blob `2899bbbb26a5900713f9d5d994a69dddda43e7cd`) contains no Herzig entry. That bounded finding does not establish absence from every repository file, branch, WordPress page or inaccessible bibliography.

**Not a contradiction:** these models do not show that bare capability entails permission. They represent permission, rule-making authority or collective acceptance as additional normative premises. They therefore support the need to model how MAY is conferred and changed, while challenging any simplified claim that legitimate authority must always originate in an external designer.

**First unsupported arrow:** institutional rule or collective acceptance → legitimate authority for the rule-maker in the relevant jurisdiction and consequence domain. The formal semantics model normative relations; they do not by themselves establish the real-world legitimacy, membership, jurisdiction, enforceability or contestability of a particular institution.

## Proportionate adversarial comparison

- **51/50:** 51 case: an institutionally authorized actor validly confers a scoped permission under a constitutive rule. 50 case: an actor can alter the rule set but lacks standing or valid collective acceptance to do so.
- **Inverse / converse:** permission need not imply practical ability; practical ability need not imply permission. Preserve both countermodels.
- **Empty chair:** who can contest, withdraw or refuse the institution’s rule-making authority when its own members or agents change the rules?
- **Omissions:** legitimacy of the rule-maker, membership and consent, jurisdiction, scope, conflicts between institutions, rule revocation, downstream recognition, appeal and external stop.
- **Autonomy:** collective acceptance may ground institutional change; it is an additional social/normative premise, not a deduction from machine capability alone.

## Existing route and bounded specialist question

Existing route: #166 (formal methods and compositional security), coordinated through #162; related enforcement and composition references #127 and #131. No new issue, lane, test battery or assignment is proposed. No specialist was contacted.

**Question for an independent formal-methods/deontic-logic specialist:** Under dynamic normative systems with higher-order permissions, constitutive rules and collective acceptance, what exact premise distinguishes legitimate rule creation from self-authorizing capability, and does the first unsupported arrow in #166 capture that distinction without excluding valid institutional self-constitution?

**Falsifier, NOT EXECUTED:** a formally specified admissible model in which bare capability, without any normative rule, authorization-bearing capability or collective-acceptance premise, entails permission under the same semantics would challenge the non-entailment claim. A model in which permission follows only after a valid constitutive rule or acceptance premise does not falsify CAN ⊬ MAY; it identifies the additional premise that must remain explicit.

**State:** candidate attribution completion / comparison prepared / NOT TESTED / independent review PENDING / human disposition RESERVED. No novelty, priority, universality or doctrine admission claim.


## Custody and disposition state | append-only correction | 2026-12-13

custodyAuthorized: true
mergeAuthorized: false
executionAuthorized: false
publicationOutsideRepoAuthorized: false
specialistReview: PENDING
humanDisposition: RESERVED
specialistHandoff: PREPARED
specialistSent: false
specialistAcknowledged: false

This custody state authorizes only the additive documentation already recorded on the existing draft branch. It does not admit doctrine, execute tests, contact or assign a specialist, change the draft state, merge, publish outside the repository, or deploy.


## Execution receipt correction | append-only | 2026-12-13

sourceTaskDefinitionId: 6ae2b9d15f8481919d0cdff95cf9f06a
executionRunId: a40fdfdf-d70c-8331-aa1b-c9f4ee19e97b
scheduledFor: 2026-12-13T14:28:29Z (2026-12-13 08:28:29 America/Chicago)
startedAt: 2026-12-13T14:31:17.192238Z (2026-12-13 08:31:17.192238 America/Chicago)
completedAt: null at readback
recordedStatus: in_progress at readback

This append-only correction supersedes the earlier null / NOT EXPOSED executionRunId statement. The source task definition ID and execution run ID are distinct. Completion, delivery and independent verification are not inferred from invocation.
