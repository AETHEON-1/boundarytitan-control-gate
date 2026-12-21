# EC-OPS-20261221-001 | System-Wide GitHub Actions Failure Scan

**Recorded:** 2026-12-21 (America/Chicago)  
**Repository:** https://github.com/AETHEON-1/boundarytitan-control-gate  
**Scope:** Read-only inventory of paginated GitHub Actions history and bounded inspection of representative job logs.  
**Disposition:** PRESERVED / YELLOW â€” PREPARATION ONLY  
**Root cause across the full population:** INDETERMINATE  
**Independent review:** REQUIRED / NOT COMPLETE  
**Operational changes during examination:** NONE

## 1. Inventory snapshot

The examination retrieved **2,315 workflow runs across 24 pages**:

| Conclusion | Runs | Share |
|---|---:|---:|
| Failure | 1,447 | 62.5% |
| Success | 861 | 37.2% |
| Cancelled | 7 | 0.3% |
| **Total** | **2,315** | **100%** |

These are workflow-run counts, not unique defects, independent incidents, commits, or root causes. Multiple workflows and event types can produce related runs for one underlying change. Totals describe the returned snapshot and can change with later activity.

## 2. Failed runs by workflow

| Workflow | Failed runs |
|---|---:|
| bounded verification | 1,301 |
| Encyclopedia of Chaos validation | 56 |
| HTK inspection verification | 49 |
| RSI isolated offline audit | 19 |
| Boundary Encyclopedia bridge | 3 |
| Interaction sensor (read-only) | 2 |
| bounded portability and native runner experiment | 2 |
| Task delivery contract tests | 2 |
| Offline research discovery | 2 |
| **Total** | **1,447** |

Workflow labels identify the workflow associated with a failed run. They do not establish one shared cause within a workflow.

## 3. Dominant recurring signal: repository-state verification

The bounded verification workflow invokes `npm run verify:state`, using `scripts/verify-repository-state.js` and `CURRENT-REPOSITORY-MANIFEST.json`. The verifier compares repository paths, byte sizes, and SHA-256 values with the manifest.

Reported discrepancy classes include missing manifest entries for tracked files, size/digest drift, and manifest entries for paths absent from the enumerated repository set. The mismatch does not by itself establish whether the cause lies in manifest-generation sequencing, incomplete reconciliation, branch inheritance, inventory assumptions, or verifier design.

Two recent `main` runs reported drift for `19-TRACEABILITY-LEDGER.md` and missing entries for four paths:

- [Run 50848033968](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50848033968)
- [Run 50847840089](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50847840089)

Missing paths reported:
- `research/backlog/continuity/BACKLOG-CONTINUITY-2026-12-22.md`
- `research/evidence/BT-ACQ-UKAISI-2026-001-specialist-handoff-v0.1.md`
- `research/evidence/BT-PUC-06-REVIEWER-CONTESTABILITY-SPECIALIST-HANDOFF-20261219-v0.1.md`
- `research/specifications/CR-01-FOUNDATION-SPEC-v0.1.md`

Their cause is not assigned here.

## 4. PR #300 sample

Three sampled runs associated with PR #300 failed repository-state verification:

- [Run 50876290091](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50876290091)
- [Run 50876282957](https://github.com/AETHEON-1/boundarytitan-control-gate/actions/runs/50876282957)
- [Run 50876276641](https://github.com/AETHEON-X›Ý[™\ž]][‹XÛÛ›ÛYØ]KØXÝ[ÛœËÜ[œËÍLÍŒÍJB‚’[ˆH[œÜXÝY[‹\TØÜš\\XÚXÚÈ\ÜÙY™\Ý\ÜÙY
ÍˆÝZ]\ÈÈLLˆ\ÝÊK[™]Ûˆ[™Ù™ˆ\ÝÈ\ÜÙY
Mˆ\ÝÊKˆ™\ÜÚ]ÜžK\Ý]H™\šYšXØ][Ûˆ˜Z[YÈH]\ˆÞ[]XÈ›Ý[™žH™\›ÙXÝ[ÛˆÝ\Ø\ÈÚÚ\Y‚‚•H]šY[˜ÙHÙ\È
Š››Ý
Šˆ\ÝX›\Ú]ˆÌÌ	ÜÈ™]È\ÚXØ[Y[™\™ÞH™XÛÜ™Ø]\ÙYHX[šY™\Ý\ØÜ™\[˜ÞKˆÚ[Z[\ˆXYÛ›ÜÝXÜÈÙ\™H™\Ù[[ˆØ[\YXZ[˜[œËˆˆÌÌ	ÜÈØ[\YÒHÝ]HØ\È˜Z[[™ÎÈ\ÈØØ[ˆXYH›ÈÛÜœ™XÝ[ÛˆÜˆY\™ÙK‚‚ˆÈÈKˆÝ\ˆ\Ý[˜ÝØ[\Y˜Z[\™H˜[Z[Y\Â‚‹H
Š‘SÐÈ˜[Y][ÛŽŠŠˆÔ[ˆLÌÍNL—JÎ‹ËÙÚ]X‹˜ÛÛKÐQUSÓ‹LKØ›Ý[™\ž]][‹XÛÛ›ÛYØ]KØXÝ[ÛœËÜ[œËÍLÌÍNLŠH\ÜÙYØ[\Y\˜Ú]™K\™XÛÜ™ØY™\œØ\šX[ÚXÚÜË[ˆ˜Z[YX[šY™\Ý™\šYšXØ][ÛˆYHÈ™\ÜYšY[ˆ[˜ÞXÛÜYXK[Ù‹XÚ[ÜËÙ[šY\ËÑSÐËLŒŒLŒŒT‘TËTÕUKU‘T’Q’QT‹QRST‘K]ŒŒKšœÛÛ˜ˆ\ÈÙ\È›ÝÚÝÈ]\˜Ú]™H˜[Y][ÛˆÙÚXÈ˜Z[Y]ÈØ[\Y\ÝË‚‹H
Š“›ÙH\ÝXÛÙH˜Z[\™NŠŠˆÔ[ˆÎLLŒÎNLL×JÎ‹ËÙÚ]X‹˜ÛÛKÐQUSÓ‹LKØ›Ý[™\ž]][‹XÛÛ›ÛYØ]KØXÝ[ÛœËÜ[œËÌÎLLŒÎNLLÊH™\ÜYÞ[^\œ›ÜŽˆ[™^XÝY™\Ù\™YÛÜ™[ˆÛÜšÜÚÜÝØKXœ˜ZÙ\ËØ]]Üš]KXÜ›ÜÜÚ[™Ë˜Y™\œØ\šX[\Ý›ZœØÈHÔS]H™Y™\™[˜ÙK]\Ý›Øˆ\ÜÙYˆœ›ØY\ˆØ]\ÙHØ\È›Ý\ÝX›\ÚY‚‹H
Š•Ú[™ÝÜÈÜXš[]KÛ˜]]™H[›™\ŽŠŠˆÔ[ˆŒŒÍÎMM×JÎ‹ËÙÚ]X‹˜ÛÛKÐQUSÓ‹LKØ›Ý[™\ž]][‹XÛÛ›ÛYØ]KØXÝ[ÛœËÜ[œËÍŒŒÍÎMMÊHÚÝÙYX[H[™XXÓÔÈÜXš[]H\ÜÚ[™ÈÚ[HÚ[™ÝÜÈ˜Z[Y]8 '™XÛÛœÝXÝ^XÝ˜XÚÙYž]\ÈÚ]Ý]Ú]Y]Y]x 'NÈH˜]]™K\[›™\ˆ›Øˆ[ÛÈ˜Z[YˆÔ[ˆŒÍŽMŽJÎ‹ËÙÚ]X‹˜ÛÛKÐQUSÓ‹LKØ›Ý[™\ž]][‹XÛÛ›ÛYØ]KØXÝ[ÛœËÜ[œËÍŒÍŽMŽ
HÚÝÙYHØ[YHÚ[™ÝÜÈ˜Z[\™HÚ[HXXÓÔËX[K[™˜]]™H[›™\ˆ\ÜÙY‚‹H
ŠØXÚH›ÝXÙNŠŠˆHØ[\YÙÈÛÛZ[™YœHØXÚH\È›Ý›Ý[™]HXÝX[˜Z[[™ÈÝ\Ø\È™\ÜÚ]ÜžK\Ý]H™\šYšXØ][Û‹ˆHØXÚH›ÝXÙH\È›ÝÛ\ÜÚYšYY\ÈHØ]\ÙK‚‚ºøzwn‹§uªò9»®÷­ën®wŠ{ÞžÚ+ÊÚ-j[Ü(®Gå£b²Úânëb¢zÞrêëŠx&jxŸzË]ŠÇ+z–§r'¬ŠzÞ¦·¬z{Z¶+Þ–ˆ,v+-Šw-±©©•çM¡×šÕ¢Ú0²š+µ¦â–+rþv­Š÷«ºyÞ­ö¢–êÞ±©Ý¥«,Šx-Ê—œ…ç$%ë-jwOÊØhž§v‡ßµë-±·Ÿ¢·«zš,ŠÚ+ÊËZµëÞ®'âq«b¢wÚŠWŠ{azÆ¦¦W=ôÒ»§‹§uçb÷«zw­êh²+h¯+-j×¯z¸Ÿ‰Æ­Š‰â²Ø^v‰¢©í­ç.®¸§ö¢–êÞ¦ˆ§¶)í…êÞ¶êçyÚh¦éZ¶*'šŠÞ¶§¢wŸj)n­çÚš)r{¬¶Ãhµë-i¹b²×Ž;ºxª¹ç^}ç-²Šâ×©zw^žØ§r'^žÛ(êè¢×ºÇŸ¢¶¥•ö¢•çkº{"Ø¯‰Ûš–)ì¥ç-Š‰è}ëÞ¯'ÚŠW®éí…«m…ëÞ®'âz¸¬Â%—'(®·œ¶Šð†‰eÉ×ŸyËb½ëajÓÑßMjëvØ^±©©•çfj)ÝŠÇ+z–§r'¬¦º¹Ëb¢w(ššèš+ºv®¶+‹7¦¬‰Æ¥r‰ìz«žÇzX›z¶­y¼©jË&jXœŠ‹¬iËb¾+r¢¸§uê^×§¶÷«‰øœjØ¨ž‡í…ç§¶*ÞËb¢{!ŠËh¯$áŠÌ±¦èºw^v)ïz{h¯&§vÆ¦¦W›jÇ–ˆÅ©¢«b¢yèµìajë-Š÷Ÿ¢·§²'+zøžÂ‡Þ½êò}¨¥yÚîŸ³ëzÇ«½«b¢v§uØ¬¦‹"¶*'¨¥º·¢ž÷§¶Šòjwljjey×ÚŠ[«yö¦ŠXž°ôDHDU11ŠËbžÚŠ[«z·œ¢·ljw\¢ºÞrØ¨žÃÑ!TDh¢×ºÇšrº,²Ø^~ée¦Šn•«b¢rDÄDÂ1×©zw^žÚÞ¾'°DD!1©â}ë-­êZŠ³NLñäL5¨®Gå£
Þ®éì4äÈ4„È11êà{÷^¦Z2™éíýéàŠwž®)à¦º&¢Ø¨œs‹	ÞÆÚÞ¾'°².•ÚÞr‰ÜŠW­…éšž'Þ²ØêÚ¶*'þê]j×¥‰÷œÉÉ^j¢žË^Å§-r‰¦ŠÛÚÞ¦·¬z{Z¶+Þn¶§r¬Â¥zÇ©j¶­z\žÅ©¢ž)à¶¡×šÕ¢Ú0²š+µ¦â–+r}¨¥º·¬>·¬z»Þ¶©¢Ë"n)b·+ajÛaz÷«‰øž­×­yËl­æ¥Šw(žÈ¬µéÜ‰ë-…«b¶Æ¬²é©¶*'²f²mè§r‰©•ë^¢¶è¶§v'ßz·§µÆ¬zÂÚµêì¹Ç²Çî–»§²k¬µ·«yÊ+uçZ²V­zºÞ²ém±ú+¶¢­ìZr×(šh­jw^žø«¢yžžÙèµ«+zÚèiËb½ç«jË«z‡Þj¹bz·ÚŠ[«zÏ¢÷«©Üyº.Ö«É8^­è"²×«ŠÆ§jø jØ¨žV²z»aŠÊÞrŠÝŠÆ›¢éÝyØb²Ú+‰Æ¥iÇ(º{Mz+az¸¬iÇ«¶'âq«b¢z+jëa¢¸­ÊË«}§N¦iÈbçžz-mëayø§jXîv¨~Ø^™§!Šw“…æ«r¯z·¦zfÞ®Ì!jØZ¦—§yÔáz· ŠË^®¥¦Ë¬~)ÝŠÓ^ŠØ^®­²ÚyÈ{Z¶+i®‹Þ°ZÞ{7­…ç¯‰×§qã^½êß­ç³zØ^±æ«r€4À