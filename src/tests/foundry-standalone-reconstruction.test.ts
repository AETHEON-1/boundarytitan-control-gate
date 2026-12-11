import {execFileSync} from 'node:child_process';
import {resolve,join,dirname} from 'node:path';
import {mkdtempSync,mkdirSync,copyFileSync,readFileSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
test('Foundry reconstructs from its own tracked source, without npm installation',()=>{
 const root=resolve(__dirname,'../..');
 const out=mkdtempSync(join(tmpdir(),'bt-foundry-'));
 const prefix='research/foundry/';
 const manifest=JSON.parse(readFileSync(join(root,'CURRENT-REPOSITORY-MANIFEST.json'),'utf8'));
 try{
  for(const entry of manifest.files.filter((x:{path:string})=>x.path.startsWith(prefix))){
   const dest=join(out,entry.path.slice(prefix.length));
   mkdirSync(dirname(dest),{recursive:true});
   copyFileSync(join(root,entry.path),dest);
  }
  expect(existsSync(join(out,'node_modules'))).toBe(false);
  expect(existsSync(join(out,'.git'))).toBe(false);
  const run=(file:string,args:string[]=[],input?:string)=>JSON.parse(execFileSync(process.execPath,[join(out,file),...args],{cwd:out,input,encoding:'utf8',env:{...process.env,NODE_PATH:''},timeout:60000}));
  expect(run('cli.cjs',['--test']).summary).toEqual({total:59,passed:59});
  expect(run('foundry-strict-ingress.cjs')).toMatchObject({passed:14,total:14});
  expect(run('bt-ingress-replay.cjs')).toMatchObject({matched:10000});
  expect(run('cli.cjs',[],JSON.stringify({command:'observe',input:{id:1,value:{required:['source'],supplied:[]}}}))).toMatchObject({authority:'NONE',detail:['source']});
 }finally{rmSync(out,{recursive:true,force:true});}
},90000);
