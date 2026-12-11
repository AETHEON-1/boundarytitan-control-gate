import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
test('Foundry set difference alternative and finite equivalence',()=>{
 const r=JSON.parse(execFileSync(process.execPath,[resolve(__dirname,'../../research/foundry/alternatives.cjs')],{encoding:'utf8',timeout:60000}));
 console.log('FOUNDRY-V012-EVIDENCE '+JSON.stringify({summary:r.summary,timings:r.timings,failures:r.failures,runtime:r.runtime}));
 expect(r.summary).toEqual({total:1029,passed:1029});
},65000);
