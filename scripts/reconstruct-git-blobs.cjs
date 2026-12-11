'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..');
const git=args=>cp.execFileSync('git',args,{cwd:root,maxBuffer:64*1024*1024});
const rows=git(['ls-tree','-rz','HEAD']).toString('utf8').split('\0').filter(Boolean);
const out=fs.mkdtempSync(path.join(os.tmpdir(),'bt-exact-'));
try{
 for(const row of rows){
  const match=/^(100644|100755) blob ([a-f0-9]{40,64})\t(.+)$/.exec(row);
  if(!match)throw Error('unsupported tree entry: '+row);
  const [,mode,sha,name]=match;
  if(name.split('/').some(x=>!x||x==='.'||x==='..')||name.includes('\\')||name.includes(':'))throw Error('unsupported portable name');
  const target=path.join(out,...name.split('/'));
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.writeFileSync(target,git(['cat-file','blob',sha]),{flag:'wx',mode:mode==='100755'?0o755:0o644});
 }
 const run=(file,args=[])=>cp.execFileSync(process.execPath,[path.join(out,file),...args],{cwd:out,stdio:'inherit',timeout:90000});
 run('scripts/verify-repository-state.js',['--offline']);
 run('research/foundry/cli.cjs',['--test']);
 run('research/foundry/foundry-strict-ingress.cjs');
 run('research/foundry/bt-ingress-replay.cjs');
 console.log(JSON.stringify({platform:process.platform,files:rows.length,authority:'NONE',independentReview:'NOT_PERFORMED'}));
}finally{fs.rmSync(out,{recursive:true,force:true})}
