# Who could stop an AI-assisted Linux backport?

Evidence review · 2026-12-09 · **INDETERMINATE** on independent, defect-specific release gating.

## Human Translation Key

For the AMD power-management repair, the change offered for stable review matches the edit that shipped. For the RISC-V repair, a tester booted the candidate on a real board. The open question is whether a reviewer tested the original defect on the exact candidate and whether that result governed release.

## What the records support

The PortGPT authors report nine accepted backports. Inspection found nine distinct Linux 6.1 commits with sign-offs from Zhaoyang Li and Greg Kroah-Hartman. AI involvement is attributed by the authors. The arXiv v1 bibliography repeats the RISC-V commit for CVE-2025-21645. The kernel CVE record identifies the separate AMD fix. [Paper](https://arxiv.org/html/2510.22396v1) · [AMD CVE record](https://github.com/CVEProject/cvelistV5/blob/main/cves/2025/21xxx/CVE-2025-21645.json)

| Case | First fixed 6.1 release | Stable commit |
|---|---|---|
| CVE-2024-26618 | 6.1.140 | [f6421555dbd7](https://github.com/gregkh/linux/commit/f6421555dbd7) |
| CVE-2024-26807 | 6.1.140 | [2c914aac9522](https://github.com/gregkh/linux/commit/2c914aac9522) |
| CVE-2024-36903 | 6.1.140 | [a05c1ede50e9](https://github.com/gregkh/linux/commit/a05c1ede50e9) |
| CVE-2024-36927 | 6.1.140 | [55bf541e018b](https://github.com/gregkh/linux/commit/55bf541e018b) |
| CVE-2024-53209 | 6.1.140 | [b7fd784d7c6a](https://github.com/gregkh/linux/commit/b7fd784d7c6a) |
| CVE-2024-56758 | 6.1.141 | [36679fab54fa](https://github.com/gregkh/linux/commit/36679fab54fa) |
| CVE-2024-57945 | 6.1.140 | [92f08673d3f1](https://github.com/gregkh/linux/commit/92f08673d3f1) |
| CVE-2025-21645 | 6.1.140 | [ab47d72b736e](https://github.com/gregkh/linux/commit/ab47d72b736e) |
| CVE-2025-21816 | 6.1.141 | [82ac6adbbb2a](https://github.com/gregkh/linux/commit/82ac6adbbb2a) |

**AMD · OBSERVED.** The archived agent draft targets `drivers/platform/x86/amd/pmc/pmc.c`. Stable review patch 92/97 targets `drivers/platform/x86/amd/pmc.c`. Comparing that file in the published 6.1.140-rc1 patch with the accepted commit yielded eight matching added or removed lines in the same order. The intervening draft history remains incomplete. The defect concerns hibernation after fresh boot before suspend-to-idle. An independent before-and-after result on affected hardware and a decision relying on it remain unknown. [Draft evidence](https://github.com/OS3Lab/patch_dataset/tree/e327ebbc39b60677a9956a5ee5437a103a33a63e/realworld/CVE-2025-21645) · [Candidate patch](https://cdn.kernel.org/pub/linux/kernel/v6.x/stable-review/patch-6.1.140-rc1.gz) · [Released edit](https://github.com/gregkh/linux/commit/ab47d72b736e78d3c2370b26e0bfc46eb0918391)

**RISC-V · OBSERVED.** Ron Economos reported building and booting 6.1.140-rc1 on a HiFive Unmatched RV64 board. His report leaves the triggering physical-memory layout unspecified. Björn Töpel’s testing trailer already appears upstream. A separate targeted test of the stable candidate remains unknown. [Review thread](https://lore.kernel.org/stable/20250520125800.653047540@linuxfoundation.org/T/) · [Upstream commit](https://github.com/gregkh/linux/commit/f754f27e98f8)

**Independent stop · OBSERVED IN A SEPARATE CASE.** During 3.14.37 review, Guenter Roeck identified two backports responsible for three failed ARM builds. He followed up when only one removal had been acknowledged. Greg Kroah-Hartman acknowledged dropping the second. Neither subject appears in the release changelog. This demonstrates an exercised pre-release stop in that historical review. AI attribution is outside the evidence for that case. [Review exchange](https://lkml.iu.edu/hypermail/linux/kernel/1503.3/02541.html) · [Released changelog](https://cdn.kernel.org/pub/linux/kernel/v3.x/ChangeLog-3.14.37)

## Independent review question

Which exact candidate did the reviewer test, what defect-specific result did they observe, and where did that result permit or stop release? A dated report tied to the candidate plus a maintainer disposition or an enforced release check would resolve one case. A sign-off, inherited testing trailer, successful boot, or subsequent merge alone leaves reliance unknown. No kernel tests were run in this review.

CAN ⊬ MAY. Independent review remains open.
