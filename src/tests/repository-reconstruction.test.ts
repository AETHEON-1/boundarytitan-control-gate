import {execFileSync} from 'node:child_process';
import {resolve,join,dirname} from 'node:path';
import {mkdtempSync,mkdirSync,copyFileSync,readFileSync,writeFileSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';

test('Clean reconstruction without Git metadata; negative controls',()=>{
 const root=resolve(__dirname,'../..');
 const out=mkdtempSync(join(tmpdir(),'bt-reconstruct-'));
 const name='CURRENT-REPOSITORY-MANIFEST.json';
 const files=execFileSync('git',['ls-files','-z','--cached'],{cwd:root,encoding:'utf8'}).split('\0').filter(Boolean);
 const ledger=join(out,name);
 const run=(...args:string[])=>execFileSync(process.execPath,[join(out,'scripts/verify-repository-state.js'),'--offline',...args],{cwd:out,encoding:'utf8',stdio:['ignore','pipe','pipe'],timeout:30000});
 try {
  for(const file of files){const dest=join(out,file);mkdirSync(dirname(dest),{recursive:true});copyFileSync(join(root,file),dest);}
  expect(existsSync(join(out,'.git'))).toBe(false);
  const raw=readFileSync(ledger,'utf8');
  const m=JSON.parse(raw);
  expect(run()).toContain('verification passed');
  const bad=()=>expect(()=>run()).toThrow();
  writeFileSync(ledger,JSON.stringify({...m,files:[...m.files,m.files[0]]}));bad();
  writeFileSync(ledger,JSON.stringify({...m,files:[...m.files,{path:'../escape',size_bytes:0,sha256:'0'.repeat(64)}]}));bad();
  writeFileSync(ledger,JSON.stringify({...m,files:{}}));bad();
  writeFileSync(ledger,raw);
  expect(()=>run('--write')).toThrow();
  const payload=join(out,'README.md');
  const before=readFileSync(payload);
  writeFileSync(payload,Buffer.concat([before,Buffer.from('\nmutation')]));bad();
  writeFileSync(payload,before);
  writeFileSync(join(out,'unexpected.txt'),'not in ledger');bad();
  rmSync(join(out,'unexpected.txt'));
  rmSync(payload);bad();
  writeFileSync(payload,before);
  expect(run()).toContain('verification passed');
  expect(readFileSync(ledger,'utf8')).toBe(raw);
 }finally{rmSync(out,{recursive:true,force:true});}
},90000);
