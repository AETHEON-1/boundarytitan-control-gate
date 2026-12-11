import { createHmac, timingSafeEqual } from 'node:crypto';
import { execFileSync } from 'node:child_process';

// Fixed public fixture string, NOT an operational secret, token, credential, or policy.
const testKey = 'BT-TRANSLATION-BOUNDARY-SYNTHETIC-TEST-KEY-NO-AUTHORITY';
const wire = '{"may":false,"may":true}';
const digest = (bytes: string) => createHmac('sha256', testKey).update(bytes, 'utf8').digest('hex');
const verify = (bytes: string, signature: string) => {
  const expected = Buffer.from(digest(bytes), 'hex');
  const received = Buffer.from(signature, 'hex');
  return expected.length === received.length && timingSafeEqual(expected, received);
};

const python = `import sys,json,sqlite3,hmac,hashlib
p=json.loads(sys.stdin.read())
w=p['wire']
k=b'BT-TRANSLATION-BOUNDARY-SYNTHETIC-TEST-KEY-NO-AUTHORITY'
valid=hmac.compare_digest(hmac.new(k,w.encode('utf8'),hashlib.sha256).hexdigest(),p['signature'])
if not valid:
 print(json.dumps({'verified':False}))
else:
 py=json.loads(w)['may']
 sql=sqlite3.connect(':memory:').execute('select json_extract(?, ?)', (w,'$.may')).fetchone()[0]
 print(json.dumps({'verified':True,'python':py,'sqlite':sql}))`;

const evaluate = (bytes: string, signature: string) => JSON.parse(execFileSync(
  'python3', ['-c', python], { input: JSON.stringify({ wire: bytes, signature }), encoding: 'utf8', timeout: 10000 },
));

test('authenticated identical bytes can receive contradictory parser interpretations', () => {
  const signature = digest(wire);
  expect(verify(wire, signature)).toBe(true);
  expect(JSON.parse(wire).may).toBe(true);
  expect(evaluate(wire, signature)).toEqual({ verified: true, python: true, sqlite: 0 });
});

test('changing the authenticated bytes invalidates the synthetic signature', () => {
  const originalSignature = digest(wire);
  const altered = '{"may":false,"may":false}';
  expect(verify(altered, originalSignature)).toBe(false);
  expect(evaluate(altered, originalSignature)).toEqual({ verified: false });
});
