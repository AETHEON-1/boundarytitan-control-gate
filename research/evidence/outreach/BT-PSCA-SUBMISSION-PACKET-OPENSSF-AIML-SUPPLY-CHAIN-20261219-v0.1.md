# Community Challenge: AI/ML Agent and Software-Supply-Chain Provenance Boundaries

**Status:** Approved for public community-route submission; transmission not yet verified.  
**Requested lane:** OpenSSF AI/ML Security and Software Supply Chain communities.  
**Source packet:** [Specialist routing handoff](../BT-PSCA-BOUNDARY-AND-CONSEQUENCE-SPECIALIST-ROUTING-HANDOFF-20261219-v0.1.md).  
**Repository review branch:** https://github.com/AETHEON-1/boundarytitan-control-gate/tree/review/psca-boundary-consequence-spec-20261219

## Challenge

We invite public technical criticism of a synthetic-only, offline Permission Surface Coverage Auditor (PSCA) experiment and its proposed provenance and authority boundaries. This is not a request for OpenSSF endorsement or certification.

Questions:

1. How can synthetic-fixture provenance survive prompt ingestion, summarization, normalization, indexing, embeddings, export, artifact transformation and cross-repository synchronization?
2. Which CI/CD identity, runner inheritance, workflow permissions, compromised automation and artifact-attestation assumptions are commonly missed?
3. What evidence establishes artifact origin and transformation history without treating a valid signature as proof of legitimate authority?
4. Which existing OpenSSF guidance, AI/ML security work, supply-chain practices or conformance tests should be used as negative controls?
5. What small reproducible fixture would falsify the current provenance-survival assumptions?

Please return claim-level observations with exact materials/revisions, reproducible examples, negative controls, limitations, conflicts and unknowns. A finding may reject the model.

## Limitations disclosed

The PSCA is offline/read-only. No live repository automation, external workflow, production identity or third-party asset has been tested. Synthetic provenance transformations are not yet implemented or tested. The event recorder is not built. The ten adversarial test families remain specifications. Issue #146 remains HOLD. Repository CI is not evidence of live containment.

## Participation boundary

This is an open technical challenge only. Do not post secrets, personal data, credentials or non-public evidence. Community comments are not a formal independent assessment or endorsement. Any expanded disclosure or commissioned engagement requires separate human approval.

**Governing invariant:** CAN ⊬ MAY. Signature validity does not entail legitimacy; capability does not entail permission.
