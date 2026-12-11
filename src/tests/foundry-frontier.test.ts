import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
test('Foundry compatibility, challenge and release-readiness boundaries',()=>{
 const report=JSON.parse(execFileSync(process.execPath,[resolve(__dirname,'../../research/foundry/frontier.cjs')],{encoding:'utf8',timeout:60000}));
 console.log('FOUNDRY-V010-EVIDENCE '+JSON.stringify({summary:report.summary,compatibility:report.compatibility,failures:report.records.filter((x:{pass:boolean})=>!x.pass)}));
 expect(report.summary).toEqual({total:249,passed:249});
},65000);
