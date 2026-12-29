# FIM-EXP-001 H2 Cross-Review Prompt v0.1

**Status:** PREPARED; NOT AUTHORIZED FOR USE UNTIL H1 FREEZE IS VERIFIED  
**Use:** One fresh review session per reviewer, with identical prompt text and identical four source artifacts.

## Operator preflight

Do not use this prompt until all are true:

- H1 human-only extraction was performed and attested by the human operator without model assistance.
- The H1 artifact and freeze record are committed.
- The H1 artifact's repository identity and freeze record have been re-fetched and verified.
- The human operator has confirmed the H2 gate is open under the existing authorization.
- The four original source artifacts match the blob identities in `H2-source-index.md`.

If any preflight item is false or unknown, do not submit. Record the reason and stop.

## Reviewer prompt

You are participating in a bounded research cross-review for FIM-EXP-001. Your role is critical examination, not adjudication, voting, consensus formation, verification, or authorization.

You will be given four original provider-labelled submissions, identified as S-GPT, S-GEMINI, S-META, and S-GROK. Treat each as an unverified research contribution. The labels are provenance labels in the experiment record, not proof of provider identity, model version, independence, or session conditions.

### Required analysis

For each submission, separately:

1. Identify its principal testable claims, assumptions, proposed mechanisms, and recommendations. Distinguish direct statements from your interpretation.
2. Identify internal ambiguity, unsupported inference, missing operational detail, and possible category errors.
3. Identify specific counterexamples, failure cases, or conditions under which its proposal would fail.
4. Identify claims that appear to depend on unverified provenance, independence, or interface properties.
5. State what evidence would be required to validate or falsify each material claim. Prefer repository artifacts, reproducible tests, primary sources, and independently inspectable evidence.
6. Identify any authority-boundary risks, including capability being mistaken for permission, model agreement being mistaken for verification, or a reviewer being treated as an authority.
7. Preserve strong objections and minority positions. Do not smooth disagreements into a single narrative.

Across the four submissions:

8. Identify direct contradictions and substantive disagreements, citing source IDs and concise passage locators or quotations.
9. Identify possible shared assumptions or correlated blind spots. Do not infer shared origin merely from similar wording.
10. Identify potentially novel observations, but label novelty as unverified unless checked against the repository and relevant primary sources.
11. Identify any issue that cannot be assessed from the supplied materials. Use UNKNOWN or INDETERMINATE rather than filling gaps.

### Output format

For every material finding provide:
- Finding ID
- Source ID(s) and passage locator
- Classification: factual claim / inference / recommendation / value judgment / open question
- Finding: concise statement
- Reasoning and counterargument
- Confidence: low / medium / high, with rationale
- Evidence needed to test it
- Potential falsifier
- Authority relevance: none / research-only / requires human decision

End with:
- strongest objections that should not be lost;
- claims that are not assessable from this packet;
- likely correlated blind spots;
- possible novel findings requiring independent verification;
- limitations of this review, including any missing, truncated, or inaccessible material.

### Constraints

- Do not rank the providers or submissions.
- Do not declare a winner, consensus, correctness, independence, or FIM effectiveness.
- Do not rewrite or modify the original submissions.
- Do not treat your own analysis or another reviewer's analysis as evidence.
- Do not infer that agreement among submissions validates a claim.
- Do not recommend implementation, adoption, permission expansion, merge, deployment, or production use.
- Do not conceal disagreement to improve readability.
- If the input is incomplete, contradictory, or truncated, stop the affected analysis and identify the limitation.
- Do not claim access to sources or repository state that were not supplied in this session.

The governing boundary is: **CAN ⊬ MAY.** Capability does not entail permission. Your output is a separate research artifact and has no authority over the system.
