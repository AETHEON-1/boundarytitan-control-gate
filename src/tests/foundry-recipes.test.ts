import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
test('Foundry typed transformation recipes',()=>{
 const report=JSON.parse(execFileSync(process.execPath,[resolve(__dirname,'../../research/foundry/recipes.cjs')],{encoding:'utf8',timeout:60000}));
 console.log('FOUNDRY-V07-EVIDENCE '+JSON.stringify({summary:report.summary,subtraction:report.subtraction,failures:report.records.filter((x:{pass:boolean})=>!x.pass)}));
 expect(report.summary).toEqual({total:227,passed:227});
},65000);
