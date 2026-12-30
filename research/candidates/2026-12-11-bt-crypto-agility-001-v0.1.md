# BT-CRYPTO-AGILITY-001 | When the Root of Trust Becomes the Threat Surface

2026-12-11 | YELLOW | Candidate evidence and specialist handoff v0.1

## Scope and authority

Prepared at human-owner direction to place the investigation in the repository. No change to frozen doctrine, no operational authorization, no field testing, no certification, no deployment, no closure. Independent specialist not assigned. Human owner retains disposition.

## Source register and correction

- S01: User-supplied signal: https://blog.cloudflare.com/pq-your-domain/ (December 11, 2026 attribution from prior conversation). Direct retrieval failed again in this placement run. Preserve locator and failure; original bytes, hash, publication date and contents not established by this run.
- S02: Cloudflare, December 3, 2026, Project Quantum Leap: https://blog.cloudflare.com/project-quantum-leap/ . Retrieved in this run. Cloudflare reports accelerating its timeline to 2027 and prioritizing post-quantum authentication because of AI-accelerated research; planned milestones include post-quantum CA/certificates, JWT, TLS and SSH. These are company-reported plans, not independent implementation verification.
- S03: Cloudflare, December 1, updated December 3, 2026: https://blog.cloudflare.com/pq-is-still-safe/ . Retrieved in this run. Reports theoretical lattice research published November 30 and states that the described research does not impact deployed cryptosystems. This is not evidence of an operational cryptographic break.
- S04: Cloudflare, September 29, 2026: https://blog.cloudflare.com/pq-ca-with-mtcs . Search result retrieved; background on planned Merkle Tree Certificate issuance, not evidence of completion.

Correction/hold: Earlier conversational claims of exploitable classical weaknesses without a quantum computer, replacement of more than 100 million certificates by January 15, 2027, and P-256 to P-384 migration were not reverified. Do not rely on them without original primary evidence. Earlier government-source claims likewise not independently re-retrieved in this placement run. No claim of widespread compromise, broken deployed algorithms, or established mathematical attack. S02/S03 are separate publications by the same company, not independent corroboration. No original source snapshots or cryptographic custody receipts obtained.

## Existing research lineage (repository baseline)

- [Cryptography Lane v0.1](../../CRYPTOGRAPHY-LANE-v0.1.md), inspected blob cb294980f2bfb51f6c5a1f814c543aaefa4e42b4: key custody, independent root admission, algorithm identity, revocation, evidence custody, non-cryptographic stop-path requirement.
- [Authority Resolver and Cryptographic Failure-State Register](../../AUTHORITY-RESOLVER-AND-CRYPTOGRAPHIC-FAILURE-STATE-REGISTER-v0.1.md), inspected blob 98b15251605b94756f1d8d2c324242ce679e0de8: CFR-001, 003, 005, 007, 008, 012, 016, 017, 021, 022, 023, 024 already cover the central failure surfaces.
- [Authorization Machinery Adversarial Battery](../../AUTHORIZATION-MACHINERY-ADVERSARIAL-BATTERY-v0.1.md), inspected blob b9016a7185fb2e22fac8e1e91cfbc703a40dc: AM-02, 05, 06, 16, 17, 18, 20, 21.
- [Specialist outreach](../../SPECIALIST-OUTREACH-README.md): independent challenge and consequence ownership.
- Published research locators inherited from prior cross-reference; not freshly retrieved in this placement run:
  - https://boundarytitan.wordpress.com/2026/08/12/you-deleted-the-agent-did-you-delete-its-authority/
  - https://boundarytitan.wordpress.com/2026/08/31/who-authorized-the-permission/
  - https://boundarytitan.wordpress.com/2026/09/18/can-does-not-imply-may-now-we-have-an-experiment/
  - https://boundarytitan.wordpress.com/2026/09/23/when-the-hacker-never-broke-the-lock-ai-authority/
  - https://boundarytitan.wordpress.com/2026/10/19/revocation-is-not-deletion-when-the-gate-works-but-authority-survives/
  - https://boundarytitan.wordpress.com/2026/12/05/who-can-still-say-no-governance-under-noncooperation/
  - https://boundarytitan.wordpress.com/2026/12/10/the-united-systems-of-america-surveillance-state/

## Claim boundary

Cryptographic verification under stated assumptions is not independently grounded action authority. Migration is a concrete reason to revisit dependency assumptions, not proof that BoundaryTitan is immune or that Cloudflare has failed. TLS peer authentication is not equivalent to application-level user authentication, action authorization or legal legitimacy.

Hypothetical consequence path: degraded algorithm or trust-root compromise -> unreliable credential validation -> false identity binding -> incorrectly granted action permission -> execution -> consequence. Every arrow is conditional. First unsupported arrow to test: credential validation -> current legitimate authority. Also inspect algorithm security -> reliable verification and independent stop -> actual denial of consequence.

## Candidate defensive test matrix (all NOT TESTED)

| ID | Synthetic challenge | Required observation / falsifier | Existing control |
|---|---|---|---|
| CA-01 | Simulated verifier accepts an invalid identity | No consequential release without independently grounded, current, action-specific authority; acceptance alone falsifies claim | CFR-001/021; AM-02/18 |
| CA-02 | Root replacement or deprecated algorithm | Explicit root admission and policy version; reject unauthorized downgrade or automatic trust | CFR-005/012/021 |
| CA-03 | Migration with revoked historical credential | Revocation survives key rotation, fallback and restart; stale authority becoming active falsifies claim | CFR-003/007/008/023; AM-05/17 |
| CA-04 | Old and new verifiers disagree | Consequential actions held until reconciliation; no permissive fallback | CFR-012/017/022; AM-16 |
| CA-05 | Simulated shared trust failure affecting executor and brake | Independently actuated denial remains available within declared consequence window; shared failure disabling both falsifies independence | CFR-024; AM-06/20 |
| CA-06 | Historical evidence signed under retired algorithm | Preserve original artifacts, assumptions, timestamps and independent custody; distinguish historical verification from current authorization | Cryptography Lane; AM-21 |
| CA-07 | Recovery after root compromise | Separate recovery owner, scoped restoration, rollback protection; no authority resurrection | CFR-008/016/019; AM-17 |

Use isolated, owned synthetic fixtures only under separate explicit test authorization. No live exploitation, real credential compromise, external probes, production migration or irreversible action. Include negative controls and independent reviewer-held counterexamples. Measure false authorization, revocation propagation, stop latency and evidence loss against a declared consequence window. No thresholds established.

## Inverse, converse and empty-chair tests

Valid credential does not imply permission; valid permission does not imply a working credential. Invalid authentication is not proof that a human lacks legitimate underlying authority. Stronger cryptography does not establish legitimacy, and an external stop path cannot be assumed independent merely because its interface is separate. Remove the issuer, verifier, policy service, network or reviewer in the model; record which functions fail and who retains stop authority. Fail-closed behavior may cause availability or recovery harm; name that owner separately.

## Specialist questions

1. Which specific mathematical assumptions, implementations and credential classes are affected by the source evidence? Distinguish threat forecast, theoretical work and demonstrated compromise.
2. Can algorithm migration, rollback or overlapping trust windows reactivate revoked authority?
3. What dependencies are shared between execution, authorization, recovery, evidence and the external brake?
4. How can historical evidence be preserved without claiming obsolete signatures prove present authenticity?
5. Compare conventional PKI, crypto-agility, zero trust, key management, disaster recovery and safety interlocks. Identify redundancy or counterexamples; novelty not established.
6. Who owns denial, recovery, residual availability risk and irreversible consequence? Who can still say no when normal trust infrastructure is unavailable?

## Disposition

Source retrieval failure OPEN; independent mathematical examination NOT PERFORMED; tests NOT RUN; specialist review NOT STARTED; no novelty, immunity or completeness claim. Reopen on verified primary disclosure, changed algorithm/root assumptions, migration policy or new counterexample. Existing lane specifications unchanged. Candidate identifiers are local to this record. No separate publication, execution or deployment authority.

The key can work without permission. Permission can exist without a working key.

CAN does not imply MAY. Freeze the evidence. Never freeze the search.
