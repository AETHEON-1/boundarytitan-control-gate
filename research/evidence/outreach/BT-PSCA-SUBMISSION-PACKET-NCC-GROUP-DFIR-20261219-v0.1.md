# PSCA Evidence-Custody and Forensic-Methodology Inquiry — NCC Group DFIR

**Status:** Approved for public-route submission; transmission not yet verified.  
**Requested lane:** Digital Forensics & Incident Response.  
**Source packet:** [Specialist routing handoff](../BT-PSCA-BOUNDARY-AND-CONSEQUENCE-SPECIALIST-ROUTING-HANDOFF-20261219-v0.1.md).  
**Repository review branch:** https://github.com/AETHEON-1/boundarytitan-control-gate/tree/review/psca-boundary-consequence-spec-20261219

## Request

We are seeking methodological challenge of an early-stage, synthetic-only evidence architecture. This is not an active incident, breach notification or request for emergency response.

Please assess, if within your scope:

1. What distinguishes producer-generated telemetry from independently collected evidence?
2. How should event loss, overflow/backpressure, sequence gaps, truncation, replay, clock skew/reversal and dual timestamps be represented?
3. What independent checkpoint, custody acknowledgment and downstream receipt would detect producer-side omission or rewriting?
4. What evidence is needed to distinguish technical identity, infrastructure, session, credential, delegated principal and asserted human operator?
5. What limitations should be stated when sources conflict, clocks disagree or records are missing?

Please classify each finding as supported, rejected, indeterminate or not tested. Include the exact materials reviewed, evidence assumptions, reproducible synthetic counterexamples, negative controls, custody limitations, conflicts and unknowns.

## Limitations disclosed

No event recorder has been built. No independent custodian is assigned. No live incident, production system, third-party asset or real credential is involved. The recorder's overflow, sequence-gap, custody-acknowledgment and dual-clock semantics are design gates, not tested capabilities. The proposed PSCA remains offline/read-only. Issue #146 remains HOLD.

## Scope and boundaries

This is a research-methodology inquiry only. No forensic collection, incident response, access, custody transfer or paid engagement is requested or commissioned. Any engagement, contractual terms, confidentiality commitment or non-public disclosure requires separate approval. No emergency hotline should be used for this inquiry.

**Governing invariant:** CAN ⊬ MAY. Recovery is not authorization; evidence is not authority.
