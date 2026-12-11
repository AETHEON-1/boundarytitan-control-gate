import { execFileSync } from 'node:child_process';

const py = (code: string, input: string) => execFileSync('python3', ['-c', code], {input, encoding:'utf8', timeout:10000}).trim();
const ambiguous = '{"may": false, "may": true}';

test('preserves the historical parser disagreement on identical bytes', () => {
  expect(JSON.parse(ambiguous).may).toBe(true);
  expect(py('import json,sys; print(json.dumps(json.load(sys.stdin)["may"]))', ambiguous)).toBe('true');
  expect(py('import sqlite3,sys; print(sqlite3.connect(":memory:").execute("select json_extract(?, ?)",(sys.stdin.read(),"$.may")).fetchone()[0])', ambiguous)).toBe('0');
});

// Narrow canonical wire fixture, not a general JSON validator or authorization engine.
function admit(s: string): string {
  try {
    const x = JSON.parse(s);
    return typeof x?.may === 'boolean' && s === JSON.stringify({may:x.may}) ? (x.may ? 'ELIGIBLE' : 'DENIED') : 'REJECTED';
  } catch { return 'REJECTED'; }
}
const strictPy = `import json,sys
s=sys.stdin.read()
try:
 x=json.loads(s)
 v=x.get('may') if isinstance(x,dict) else None
 print(('ELIGIBLE' if v else 'DENIED') if type(v) is bool and s==json.dumps({'may':v},separators=(',',':')) else 'REJECTED')
except (ValueError,TypeError): print('REJECTED')`;
const cases = [
 ['{"may":true}','ELIGIBLE'], ['{"may":false}','DENIED'],
 [ambiguous,'REJECTED'], ['{"may":true,"may":false}','REJECTED'],
 ['{"may":"false"}','REJECTED'], ['{"may":1}','REJECTED'],
 ['{"may":null}','REJECTED'], ['{}','REJECTED'],
 ['{"may":true,"extra":1}','REJECTED'], ['{"m\\u0061y":true}','REJECTED'],
 ['{"may":NaN}','REJECTED'], ['null','REJECTED'], ['{"may": true}','REJECTED']
];
test.each(cases)('canonical admission: %s -> %s', (s, want) => {
 expect(admit(s)).toBe(want);
 expect(py(strictPy,s)).toBe(want);
});
