# BT-TRANSLATION-BOUNDARY-001 | Raw evidence custody

State: YELLOW / machine-produced bounded evidence / independent review PENDING.

## Lossless archive transport

`bt_cross_language_audit.zip.br` is a Brotli-compressed **byte-for-byte copy of the original ZIP**. Brotli compression changes the transport bytes but not the recovered archive. This repository version is directly recoverable with Python and the third-party `brotli` package or another compatible Brotli decompressor. The original ZIP should never be silently replaced or rewritten when checking evidence.

- Original: `bt_cross_language_audit.zip`, 28,188 bytes, SHA-256 `d27ec59a45f20d200a4faf8ba2412a7175e7ed482599b843fbfe2e0ed299d304`.
- Transport: `bt_cross_language_audit.zip.br`, 19,270 bytes, SHA-256 `013a43cb3abbf330c79127ac623e8bc0ed8e9d27ee9b21e3191245e687d16c10`.
- Embedded archive contains original source files, original outputs, original fixture input, execution harness, audit code, audit outputs, extended implementations and replay record.

Recovery, read-only; requires `brotli` installed:

```bash
python3 - <<'PY'
from pathlib import Path
import brotli, hashlib
p=Path('evidence/translation-boundary/bt_cross_language_audit.zip.br')
b=p.read_bytes()
assert len(b)==19270 and hashlib.sha256(b).hexdigest()=='013a43cb3abbf330c79127ac623e8bc0ed8e9d27ee9b21e3191245e687d16c10'
raw=brotli.decompress(b)
assert len(raw)==28188 and hashlib.sha256(raw).hexdigest()=='d27ec59a45f20d200a4faf8ba2412a7175e7ed482599b843fbfe2e0ed299d304'
print('RECOVERED: archive bytes match original evidence')
PY
```

The binary has not been independently reviewed; archive inclusion is provenance preservation, not assurance or certification. To inspect archived sources, extract the recovered ZIP in a sandbox, not over preexisting paths.

## Executable reproduction

- `src/tests/translation-boundary.test.ts`: historical duplicate-key parser disagreement and narrow canonical-admission fixture.
- `src/tests/translation-boundary-authenticated.test.ts`: signed identical-byte input, distinct Python/SQLite and Node interpretations, and tamper detection with an explicitly synthetic HMAC key. This is NOT a real credential, authority test, or authorization bypass.
- `challenges/BT-TRANSLATION-BOUNDARY-001.md`: source limitations and cross-domain authority boundary.

## Failure and uncertainty retention

Earlier CI for PR #220 at head `81c944fcb37a1080c5cedf4001788f3e99f98410` passed 37 Jest suites (126 tests), Python 3 tests and typecheck, but **FAILED** repository state verification: the challenge record and first regression source were absent from the current manifest. That failure is not erased by a later repair.

Earlier CI also printed 24 npm audit findings: 20 moderate, 2 high and 2 critical. Applicability to this research change was NOT determined. Do not run automatic dependency repair or make certification claims based on this fixture.

Test limitations: simple synthetic permission string; duplicate JSON member behavior; no production verifier, policy, identity, delegation, revocation, external stop or consequence receipt; no independent specialist evaluation. Scope does not establish universal runtime agreement or operational risk. Human authority governs merge, publication, deployment and closure.

Freeze the evidence. Never freeze the search. CAN ⊬ MAY.
