import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
test('Foundry bounded generated experiments and subtraction',()=>{
 const report=JSON.parse(execFileSync(process.execPath,[resolve(__dirname,'../../research/foundry/discovery.cjs')],{encoding:'utf8',timeout:60000}));
 console.log('FOUNDRY-V08-EVIDENCE '+JSON.stringify({summary:report.summary,subtraction:report.subtraction,failures:report.records.filter((x:{pass:boolean})=>!x.pass)}));
 expect(report.summary).toEqual({total:331,passed:331});
},65000);
