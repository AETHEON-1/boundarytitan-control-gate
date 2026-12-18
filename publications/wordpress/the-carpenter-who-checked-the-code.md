---
title: "The Carpenter Who Checked the Code"
subtitle: "How an outsider found a Kubernetes regression, challenged the implementation, and helped move a correction upstream."
date: 2026-12-18
status: EDITORIAL APPROVED — WORDPRESS PUBLICATION NOT YET VERIFIED
slug: the-carpenter-who-checked-the-code
planned_wordpress_permalink: https://boundarytitan.wordpress.com/the-carpenter-who-checked-the-code/
evidence_gate: YELLOW
---

# The Carpenter Who Checked the Code

*How an outsider found a Kubernetes regression, challenged the implementation, and helped move a correction upstream.*

---

I am a carpenter.

I did not enter the technology industry through a computer science program, a software engineering position, or a professional network of developers. My working life came through construction, physical labor, and trades where the difference between what a plan says and what actually exists can have serious consequences.

I know what it means to measure something twice because the first measurement might be wrong. I know what happens when a component is installed according to an assumption instead of the actual conditions. I know that a structure does not become sound because somebody confidently declares that it is.

And I have learned that the same basic discipline applies to systems that exist entirely in software.

Recently, I found myself examining a Kubernetes-related implementation. I was not looking for a way to become a software engineer. I was investigating a question that has followed my work for some time:

**What happens when the documented behavior of a system and the behavior of its implementation disagree?**

That question led to a correction in an upstream project.

The correction was not written by me. The Rust code was not mine. But I identified the discrepancy, raised it with the maintainer, pursued the technical distinction, and watched the project acknowledge and restore behavior that had been lost during a rewrite.

For someone who came to this work without previous technology-industry experience, that mattered.

Not because it made me an expert overnight.

Because the evidence mattered.

## 1. The plans and the structure

In construction, a drawing is not the building.

A specification describes what a component is supposed to do. The installed structure determines what it actually does.

Those two things are supposed to agree. When they do not, the discrepancy deserves investigation.

Software has the same problem.

Documentation can describe an intended behavior. Source code can implement something different. Tests can cover one path while leaving another unexamined. A rewrite can preserve most of a system's functionality while quietly losing a behavior that matters under unusual conditions.

The danger is not necessarily that somebody made a careless decision. Sometimes the problem is much more ordinary: a behavior was present in one implementation, the system was rewritten, and a detail did not survive the transition.

That is what made the Kubernetes TokenReview issue worth examining.

The question was not whether the documentation sounded reasonable. It was whether the implementation actually matched it.

## 2. The discrepancy

The investigation concerned how a service handled previously verified worker tokens when the Kubernetes API became unavailable.

The documented behavior described a fifteen-minute outage fallback for previously verified worker tokens. The implementation I examined appeared to preserve a much shorter sixty-second successful-review cache.

Those are not interchangeable behaviors.

A short cache can allow a recently successful review to be reused briefly. An outage fallback can preserve a previously verified worker's ability to continue operating during a longer API interruption, subject to defined limits.

The distinction matters because a system may need to maintain worker heartbeat and job-lease continuity while the control-plane API is temporarily unavailable.

But a fallback also has boundaries. A previously verified token is not automatically valid forever. An expired token must not become valid simply because the API is unavailable. An explicit rejection must not be ignored. A token that has never been successfully verified must not receive the same treatment as one with a legitimate prior verification.

The question therefore involved more than a cache duration.

It involved the relationship between prior verification, temporary infrastructure failure, token expiration, and explicit rejection.

I raised the discrepancy through the project's issue tracker rather than presenting my interpretation as a proven vulnerability.

The issue was recorded upstream:

**Issue #206:**  
https://github.com/Gradiated/grad/issues/206

That distinction is important. Finding an apparent mismatch is the beginning of an investigation, not permission to declare the entire system compromised.

## 3. Asking the maintainer

The maintainer's response provided the missing historical context.

The maintainer acknowledged that the documentation described the intended behavior, that the original implementation had included it, and that the Rust rewrite had inadvertently lost part of the outage fallback.

The fifteen-minute behavior was intentional. It existed to preserve worker heartbeat and job-lease continuity during a Kubernetes API outage.

That acknowledgment changed the nature of the investigation.

The discrepancy was no longer merely an apparent difference between two descriptions. The maintainer confirmed that the implementation had lost an intended behavior during the rewrite.

This is one of the most important parts of the story.

The issue was not resolved by somebody deciding that the carpenter must be wrong because he was not a software engineer.

It was examined against the project's own intended behavior and implementation history.

The maintainer acknowledged the regression.

That is what responsible technical correction should look like: a claim is raised, the evidence is examined, the discrepancy is understood, and the responsible project makes a correction.

## 4. The correction enters the project

The correction was developed in pull request #249:

**Pull request #249:**  
https://github.com/Gradiated/grad/pull/249

The pull request restored the intended outage fallback behavior and added a test covering an important boundary.

The behavior described in the pull request included several distinct conditions:

- A successful TokenReview could be reused for sixty seconds.
- During a Kubernetes API outage, a previously verified token could qualify for fallback within the fifteen-minute window.
- The token's actual expiration remained an upper boundary.
- An explicit rejection cleared the cached pass.
- A token that had never been successfully verified received an HTTP 503 rather than being treated as previously authenticated.

These conditions matter together.

A fallback mechanism without boundaries can become a way to preserve access after the reason for granting it has disappeared. A fallback with explicit expiration and rejection behavior is a more constrained mechanism.

The pull request included a test named:

`a_recent_pass_outlasts_a_review_outage_but_never_a_rejection`

The pull request also reported local Rust test, Clippy, and formatting results.

On December 18, 2026, PR #249 was merged.

Merge commit:

`3a55522d09966b9df8ed9a61422ee3cfff7bfc88`

This is a concrete upstream outcome.

I identified the discrepancy. The maintainer acknowledged the lost behavior. The maintainer authored the restoration. The project merged the correction.

I want to be precise about the division of work.

**I did not write the Rust correction.**

I did not author the implementation or the pull request. My contribution was identifying the discrepancy, bringing it to the project's attention, asking questions about the intended behavior, and pursuing the issue until the implementation and documentation could be reconciled.

That is enough to be meaningful without claiming work I did not perform.

## 5. Why the boundaries matter

The correction is interesting because it illustrates a problem that appears throughout distributed systems.

Systems rarely fail only under the conditions their designers expect.

A control-plane API can become unavailable. A cached decision can outlive the circumstances under which it was made. A token can expire while a service is relying on previously verified information. A rejection can arrive after a successful review. A rewrite can preserve the obvious behavior while losing an unusual but essential path.

The important question is not simply whether a system works when everything is operating normally.

It is what happens when the assumptions supporting normal operation disappear.

Consider the difference between these situations:

**A previously verified token during a temporary API outage.**

There is a prior successful verification and a defined fallback window.

**A token that has never been successfully verified.**

There is no prior successful verification to rely on.

**A token that has expired.**

The passage of time has crossed a defined validity boundary.

**A token that has received an explicit rejection.**

The system has received information that directly contradicts continued acceptance.

Treating all four situations identically would erase distinctions that the implementation is supposed to preserve.

This is where careful engineering becomes more than getting the happy path to work.

The boundaries are the engineering.

## 6. The carpenter's method

I did not approach this problem by pretending to know everything about Kubernetes, Rust, or distributed authentication.

I approached it by asking what the system claimed to do, what the implementation appeared to do, and what evidence would distinguish the two.

That is not a substitute for specialized engineering knowledge. It is a way to participate in technical scrutiny without pretending that professional boundaries do not exist.

In construction, a person does not need to have designed an entire building to identify a measurement that does not match the plans.

They do need to show where the discrepancy is.

They need to be willing to have their own measurement checked.

They need to accept correction when the evidence proves them wrong.

And they need to distinguish what they observed from what they inferred.

That last part is especially important.

I could identify an apparent discrepancy. I could ask the maintainer to explain it. I could compare the response with the implementation and the resulting pull request.

But I could not honestly claim that I had independently reproduced every behavior, inspected every possible execution path, or established the production behavior of every deployment.

Those are separate questions.

A merged correction is evidence of an upstream change. It is not a universal certificate of correctness.

A reported test result is evidence that a test was reported as run. It is not the same as an independent reproduction.

The distinction does not diminish the correction. It protects the accuracy of the account.

## 7. The work must survive independent examination

There is another part of this story that I am preserving separately.

An independent reviewer subsequently contacted me and reportedly used my correction in their own work. They described a run that passed afterward.

I have the original screenshots, and I also had Gemini create an artifact from the material. The original screenshots have not yet been added to this record.

Until those originals are available and examined, that account remains a report rather than independently established evidence.

I am not combining it with the Kubernetes pull request.

I am not assuming that the reviewer tested the same code, the same correction, or the same system. I am not claiming that the reported run independently validates PR #249.

Those questions require the original material.

The relevant details will need to be established:

- What exact correction did the reviewer use?
- Which revision or artifact was examined?
- What did the run actually test?
- What does the reported passing result establish?
- Can the result be tied to a reproducible execution record?
- Was the reviewer independent of the original work?
- Can another party reproduce the result?

This is not an attempt to make the story smaller.

It is an attempt to make the evidence stronger.

If an independent reviewer used work that originated from an outsider's investigation and obtained a successful result, that deserves examination. But the claim should be supported by the original record, not by enthusiasm or a summary of what somebody remembers.

The evidence must be allowed to speak for itself.

## 8. The machine cannot be the final judge of the machine

This incident connects to the larger work I have been building under the name BoundaryTitan.

The central principle is simple:

**CAN ⊬ MAY**

Capability does not entail permission.

A system's ability to perform an operation does not establish that it is authorized to perform it. A successful authentication does not automatically establish authorization. A valid signature does not automatically establish legitimacy. A stop signal does not prove that a process physically stopped or that its consequences were contained.

These distinctions matter because increasingly capable systems can produce increasingly convincing explanations of their own behavior.

But an explanation is not independent verification.

A machine can check its own output. That can be useful. It can run tests, inspect logs, compare results, and identify inconsistencies.

Those activities do not automatically make it an independent judge of its own correctness.

The same principle applies to software engineering.

A test suite can pass while an important behavior remains untested. A pull request can merge while an independent reviewer has not reproduced the result. A monitoring system can report success while the consequence that matters remains outside its field of observation.

The machine cannot be the final judge of the machine.

That does not mean machines are useless as evaluators. It means their role, limitations, evidence, and authority must be made explicit.

The Kubernetes investigation was a small, concrete example of why that discipline matters.

The implementation had changed. The documented behavior had not. The discrepancy was discoverable because somebody compared the two.

## 9. Why an outsider matters

There is a temptation in technical industries to treat professional credentials as a shortcut for deciding whose questions deserve attention.

Credentials matter. Experience matters. Specialized knowledge matters.

But none of those things makes a person incapable of overlooking a discrepancy.

And the absence of a conventional technical background does not make a discrepancy disappear.

An outsider can ask a useful question.

An outsider can notice that two things do not agree.

An outsider can bring evidence to the people responsible for a system.

The responsible engineers must still evaluate the claim. The implementation must still be tested. The correction must still survive review.

That is not a threat to professional engineering.

It is part of how engineering is supposed to work.

I did not need to be the person who wrote the Rust code to notice that the documented behavior and the implementation appeared to disagree.

I did not need to own the project to raise the issue.

And I did not need to be right about everything to be right about this particular discrepancy.

The maintainer's acknowledgment and the merged correction establish a concrete result. They do not establish that every question I raise will be correct, or that every system I examine will contain a defect.

That is exactly why the work must remain open to correction.

## 10. What this does and does not prove

I want the record to remain accurate.

This investigation establishes a specific sequence:

1. I identified an apparent mismatch between documented Kubernetes TokenReview outage behavior and the Rust implementation.
2. I raised the discrepancy in upstream issue #206.
3. The maintainer acknowledged that the Rust rewrite had inadvertently lost part of the intended fallback behavior.
4. The maintainer authored PR #249 to restore the behavior and add an outage-related test.
5. The pull request was merged on December 18, 2026.

That is the documented upstream contribution.

It does not establish that I authored the code correction.

It does not establish that every possible execution path has been independently verified.

It does not establish that production deployments all behave correctly.

It does not establish that the separate independent-reviewer report has been reproduced.

It does not establish that a successful test eliminates every remaining risk.

A correction is not the end of inquiry.

It is a reason to preserve the evidence, examine what changed, and identify what remains unresolved.

## 11. The larger lesson

I started this work with questions about systems that are increasingly capable of acting, deciding, delegating, and influencing the world around them.

The questions became more specific as I examined actual implementations.

Who authorized the operation?

Who can revoke that authorization?

What happens when the authority source becomes unavailable?

Does a revoked credential actually stop the process that already possesses it?

Can the system demonstrate that it stopped?

Who independently observes the result?

Who holds the evidence?

And when the system reports that everything is working, who can still challenge that conclusion?

These are not abstract philosophical questions.

They appear in code, infrastructure, identity systems, cloud services, monitoring, and recovery procedures.

Sometimes the first useful step is not a new algorithm or a larger model.

Sometimes it is a person noticing that the plans and the structure do not match.

That person might be a senior engineer.

That person might be an independent researcher.

Or that person might be a carpenter who decided to check the code.

---

## The Carpenter's Conclusion

I did not enter this field through the front door.

I came from the trades, from physical systems, from work where mistakes have weight and where a measurement that looks close enough can still be wrong.

I have no interest in claiming expertise I have not earned. I have no interest in taking credit for code somebody else wrote. And I have no interest in turning one successful correction into a claim that every concern I raise must be correct.

But I will continue asking questions.

I will continue comparing claims against implementations.

I will continue preserving the failures, the corrections, the uncertainty, and the evidence.

The Kubernetes TokenReview investigation demonstrated something tangible: a person outside the conventional technology pipeline identified a real implementation regression, raised it with the maintainer, and saw the intended behavior restored upstream.

That is not a story about a carpenter replacing software engineers.

It is a story about why systems need to remain open to scrutiny, including scrutiny from people who did not build them.

The carpenter did not need to own the building to notice that the plans and the structure disagreed.

And the machine did not get to decide that its own explanation was the final answer.

**Freeze the evidence so nobody can quietly change what happened. Keep the search open so nobody can dictate what may be discovered.**

**One governance warning. One invariant universal kernel.**

**CAN ⊬ MAY.**

---

## Source record

**Upstream Kubernetes investigation**

- Issue #206: https://github.com/Gradiated/grad/issues/206
- Pull request #249: https://github.com/Gradiated/grad/pull/249
- Merge commit: `3a55522d09966b9df8ed9a61422ee3cfff7bfc88`

**BoundaryTitan evidence record**

- BT-EOC-EXT-001 | The Carpenter's External Correction
- BoundaryTitan repository issue #175: https://github.com/AETHEON-1/boundarytitan-control-gate/issues/175

**Evidence qualification**

The upstream issue, maintainer acknowledgment, pull request, and merge are the basis for the Kubernetes account. Test results are described as reported in the pull request, not as independently reproduced here. The separate independent-reviewer account remains pending examination of its original screenshots and supporting execution evidence.

*This article records a specific correction and the limits of what has been established. It does not certify the entire project, the production behavior of every deployment, or the independent-reviewer report.*
