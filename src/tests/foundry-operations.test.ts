import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
test('Foundry durable snapshot and measured subtraction',()=>{
 const report=JSON.parse(execFileSync(process.execPath,[resolve(__dirname,'../../research/foundry/operations.cjs')],{encoding:'utf8',timeout:60000}));
 console.log('FOUNDRY-V011-EVIDENCE '+JSON.stringify(report));
 expect(report.summary).toEqual({total:10,passed:10});
},65000);
