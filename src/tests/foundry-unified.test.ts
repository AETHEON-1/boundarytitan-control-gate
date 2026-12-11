import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

test('Foundry unified fixture surface and boundary checks', () => {
  const output = execFileSync(process.execPath, [resolve(__dirname, '../../research/foundry/unified.cjs')], { encoding: 'utf8', timeout: 60000, maxBuffer: 4 * 1024 * 1024 });
  const report = JSON.parse(output);
  console.log('FOUNDRY-V06-EVIDENCE ' + JSON.stringify(report));
  expect(report.failures).toEqual([]);
  expect(report.counts.atomic).toEqual({ total: 35, passed: 35 });
  expect(report.counts.pair).toEqual({ total: 1225, passed: 1225 });
  expect(report.counts.triple).toEqual({ total: 42875, passed: 42875 });
  expect(report.counts.injection).toEqual({ total: 35, passed: 35 });
  expect(report.counts.boundary).toEqual({ total: 10, passed: 10 });
}, 65000);
