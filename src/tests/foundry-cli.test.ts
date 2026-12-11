import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
test('Foundry CLI and candidate adaptive routing',()=>{
 const p=resolve(__dirname,'../../research/foundry/cli.cjs');
 const report=JSON.parse(execFileSync(process.execPath,[p,'--test'],{encoding:'utf8',timeout:60000}));
 console.log('FOUNDRY-V013-EVIDENCE '+JSON.stringify(report));
 expect(report.summary).toEqual({total:59,passed:59});
 const result=JSON.parse(execFileSync(process.execPath,[p],{input:JSON.stringify({command:'observe',input:{id:1,value:{required:['source'],supplied:[]}}}),encoding:'utf8',timeout:10000}));
 expect(result.authority).toBe('NONE');
 expect(result.detail).toEqual(['source']);
},65000);
