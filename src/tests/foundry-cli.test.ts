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

test('Strict ingress rejects ambiguity before dispatch',()=>{
 const p=resolve(__dirname,'../../research/foundry/cli.cjs');
 const adapter=resolve(__dirname,'../../research/foundry/foundry-strict-ingress.cjs');
 const replay=resolve(__dirname,'../../research/foundry/bt-ingress-replay.cjs');
 expect(JSON.parse(execFileSync(process.execPath,[adapter],{encoding:'utf8'}))).toMatchObject({passed:14,total:14,authority:'NONE'});
 expect(JSON.parse(execFileSync(process.execPath,[replay],{encoding:'utf8'}))).toMatchObject({generated:10000,matched:10000,authority:'NONE'});
 for(const input of ['{"command":"authorize","command":"observe","input":null}','{"command":"observe","input":{"id":1,"value":{"required":[],"\\u0072equired":[],"supplied":[]}}}',Buffer.from([0x22,0xff,0x22])]){
  expect(()=>execFileSync(process.execPath,[p],{input,stdio:['pipe','pipe','pipe'],timeout:10000})).toThrow();
 }
});
