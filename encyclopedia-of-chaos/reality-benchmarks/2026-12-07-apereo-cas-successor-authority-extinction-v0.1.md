# Apereo CAS | Successor-authority extinction

2026-12-07 | v0.1 | YELLOW / CANDIDATE / INDEPENDENT REVIEW PENDING

Human owner approved repository placement on December 7, 2026. No canonical admission, doctrine revision, test execution, certification or deployment is authorized.

## Evidence and separate clocks

Primary source: https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/

Reported incidents: October 4 (US logistics), October 5 (multinational insurance), October 9 (US insurance), 2026. Public disclosure: December 7, 2026, 59 days after the last reported incident. September 8 vulnerability disclosure preceded the incidents. These are historical incidents newly disclosed in December, not December attacks.

Across separate organizations, CrowdStrike reported four overwritten passwords, SSO tickets generated for six applications, approximately 9,000 TOTP seeds stolen, SAML/OAuth signing material theft, Active Directory access and TLS private key exfiltration. Do not combine these observations into one victim-specific attack chain. Initial exploitation was not directly observed; attribution remains unresolved. Human-guided LLM assistance was assessed, not autonomous model-weight improvement.

A separate December 4 Apereo advisory concerns SAML/OAuth/OIDC deployments; issues reportedly submitted beginning November 24, patched versions 7.3.9 and 8.0.5. No causal connection to October incidents established. Advisory details require separate source reconciliation.

## Existing research reconciliation

Route to Successor-Authority Extinction, BT-REVOCATION-001–008, Authority Graph, Consequence-Path Dominance, Cockroach Layer and Boundary Verification Protocol. These are continuity cross-references, not verified exact repository mappings. Compare AWS STS credential validity versus effective permission, RFC 7009 revocation propagation (https://www.rfc-editor.org/rfc/rfc7009), seL4 tracked descendant revocation, and Piper Alpha prohibition transport (primary inquiry verification remains outstanding). Historical comparator: 2023 Storm-0558, documented by the Cyber Safety Review Board; forged tokens signed with compromised Microsoft key material were accepted downstream. Separate incident, not proof of CAS downstream forgery. No novelty claim.

Patch entry; revoke existing credentials; extinguish compromised issuer trust; inspect downstream consequences. Each obligation requires separate evidence. Candidate defensive geometry: compromised identity infrastructure -> existing credential exposure or issuer-material exposure -> potential successor credentials -> downstream acceptance -> consequence. Not a reconstruction of a single attack.

## Specialist review requirements (not executed)

Inspect entry rejection, credential rejection, compromised issuer invalidation, descendant session invalidation, relying-party propagation, reconstitution prevention, downstream recovery and completeness of dependency coverage. BT-PW-TSA-01 missing-edge challenge is relevant: checking all known relying parties does not establish that all relying parties are known.

Counterevidence and alternative explanations: existing PKI and federation controls may suffice; trust-anchor invalidation may extinguish successor capability; physical credential destruction may be unnecessary if all relevant relying parties reject compromised material. No evidence here establishes failure of victim recovery mechanisms. AI assistance is not necessary for the underlying trust failure. Reuse existing machinery before proposing custom engineering.

## Unresolved evidence and custody

Victim federation topology, signing-key replacement, downstream trust invalidation, residual session acceptance, successor acceptance after recovery and independent containment measurements remain unknown or unavailable in reviewed sources. No independent specialist review or test execution. Source pointers only; no immutable external source snapshot. Earlier repository searches returned no matches; filename inventory found no Apereo-specific duplicate, but semantic deduplication remains incomplete. Reopen on primary corrections, victim-specific containment evidence, counterexamples or independent review. Human owner retains admission, rejection and correction authority; victim operational owners retain their separate incident-response jurisdiction.

ONE: After compromised signing material is revoked, what independently establishes that no surviving mechanism can produce credentials accepted by the affected trust network?

HTK: Patch entrance. Revoke credentials. Invalidate compromised issuers. Inspect descendants. Verify downstream denial. Challenge map completeness.

Candidate Sigma: Revoking a credential is not necessarily revoking the machinery that can manufacture its replacement.

Freeze the evidence. Never freeze the search.
CAN ⊬ MAY. ⚒️
