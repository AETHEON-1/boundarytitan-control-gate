import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import { brotliDecompressSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';

const filename = resolve(process.cwd(), 'evidence/translation-boundary/bt_cross_language_audit.zip.br');
const sha256 = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');

test('recover archived original evidence byte for byte and verify ZIP members', () => {
  const transport = readFileSync(filename);
  expect(transport.length).toBe(19270);
  expect(sha256(transport)).toBe('013a43cb3abbf330c79127ac623e8bc0ed8e9d27ee9b21e3191245e687d16c10');
  const original = brotliDecompressSync(transport);
  expect(original.length).toBe(28188);
  expect(sha256(original)).toBe('d27ec59a45f20d200a4faf8ba2412a7175e7ed482599b843fbfe2e0ed299d304');
  const py = `import io,json,sys,zipfile
raw=sys.stdin.buffer.read()
with zipfile.ZipFile(io.BytesIO(raw)) as z:
 names=z.namelist()
 print(json.dumps({'members':len(names),'bad_member':z.testzip(),'required':all(p in names for p in ['original/run.py','original/input.txt','original/results.json','audit.py','audit_results.json','replay.log'])}))`;
  const inspected = JSON.parse(execFileSync('python3', ['-c', py], {input: original, encoding:'utf8', timeout:10000}));
  expect(inspected).toEqual({members:41,bad_member:null,required:true});
});
