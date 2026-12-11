import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
test('Foundry bounded scheduler and atlas projection',()=>{
 const report=JSON.parse(execFileSync(process.execPath,[resolve(__dirname,'../../research/foundry/scheduler.cjs')],{encoding:'utf8',timeout:60000}));
 console.log('FOUNDRY-V09-EVIDENCE '+JSON.stringify({summary:report.summary,example:report.example,failures:report.records.filter((x:{pass:boolean})=>!x.pass)}));
 expect(report.summary).toEqual({total:327,passed:327});
},65000);
