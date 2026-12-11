'use strict';
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {createHash}=require('node:crypto');
const {performance}=require('node:perf_hooks');
const {advance,atlas}=require('./scheduler.cjs');
const {evidenceFull,evidenceTextOnly}=require('./discovery.cjs');
const {validate}=require('./unified.cjs');
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
function need(v,m){if(!v)throw Error(m)}
// Caller chooses a trusted directory. No network, credentials or external execution.
function save(dir,input,prior,budget){
 const state=advance(input,prior,budget);
 const receipt={version:'0.11.0',authority:'NONE',state,atlas:atlas(state)};
 const id=hash(receipt);
 fs.mkdirSync(dir,{recursive:true});
 const file=path.join(dir,id+'.json');
 const bytes=JSON.stringify(receipt);
 // Exclusive creation; never overwrite historical experiment snapshots.
 let fd;
 try{fd=fs.openSync(file,'wx',0o600)}catch(e){if(e.code!=='EEXIST')throw e;need(fs.readFileSync(file,'utf8')===bytes,'existing receipt mismatch');return id}
 try{fs.writeFileSync(fd,bytes);fs.fsyncSync(fd)}finally{fs.closeSync(fd)}
 return id;
}
function load(dir,id){
 need(typeof id==='string'&&/^[a-f0-9]{64}$/.test(id),'receipt id');
 const file=path.join(dir,id+'.json');
 need(fs.statSync(file).size<=4*1024*1024,'snapshot size');
 const bytes=fs.readFileSync(file,'utf8'),receipt=JSON.parse(bytes);
 need(hash(receipt)===id,'receipt digest mismatch');
 const state=advance(receipt.state.input,receipt.state,0);
 need(JSON.stringify({version:'0.11.0',authority:'NONE',state,atlas:atlas(state)})===bytes,'receipt replay mismatch');
 return receipt;
}
function benchmark(repeats=2000){
 need(Number.isInteger(repeats)&&repeats>=100&&repeats<=10000,'benchmark budget');
 const x={kind:'INFERENCE',source:'s',premises:['p']};
 const fns={full:evidenceFull,textOnly:evidenceTextOnly};
 const samples={full:[],textOnly:[]};
 for(const fn of Object.values(fns))for(let i=0;i<200;i++)fn(x);
 for(let round=0;round<5;round++){
  for(const name of round%2?['textOnly','full']:['full','textOnly']){
   const start=performance.now();for(let i=0;i<repeats;i++)fns[name](x);
   samples[name].push((performance.now()-start)/repeats);
  }
 }
 const median=a=>a.slice().sort((x,y)=>x-y)[2];
 return {runtime:process.version,platform:process.platform,arch:process.arch,repeats,samplesMsPerCall:samples,medianMsPerCall:{full:median(samples.full),textOnly:median(samples.textOnly)},textMatches:evidenceFull(x).text===evidenceTextOnly(x).text,custodyEquivalent:false,heapSnapshotBytes:process.memoryUsage().heapUsed,scope:'one synthetic input, process-wide heap snapshot not per-function allocation; timing not a promotion decision'};
}
function run(){
 const records=[];function check(id,fn){try{records.push({id,pass:fn()===true})}catch(e){records.push({id,pass:false,error:String(e)})}}
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'foundry-'));
 const reject=f=>{try{f();return false}catch{return true}};
 try{
 const input={required:['a','b'],supplied:[]};
 const first=save(dir,input,null,1);
 const initial=load(dir,first);
 check('roundtrip',()=>initial.state.records.length===1&&initial.atlas.pending.length>0);
 check('idempotent',()=>save(dir,input,null,1)===first);
 const second=save(dir,input,initial.state,256);
 const final=load(dir,second);
 check('resume',()=>final.atlas.disposition==='FINITE_QUEUE_EXHAUSTED'&&final.state.records.length===6);
 check('history',()=>load(dir,first).state.records.length===1&&first!==second);
 check('path traversal',()=>reject(()=>load(dir,'../outside')));
 check('missing receipt',()=>reject(()=>load(dir,'0'.repeat(64))));
 check('tampered bytes',()=>{const file=path.join(dir,first+'.json');fs.writeFileSync(file,'{}');return reject(()=>load(dir,first))&&reject(()=>save(dir,input,null,1))});
 check('zero authority',()=>final.authority==='NONE'&&final.atlas.independentConfirmed===0);
 }finally{fs.rmSync(dir,{recursive:true,force:true})}
 const cost=benchmark();
 check('timing shape',()=>Object.values(cost.samplesMsPerCall).every(v=>v.length===5&&v.every(n=>Number.isFinite(n)&&n>=0)));
 check('subtraction distinction',()=>cost.textMatches&&!cost.custodyEquivalent);
 return {version:'0.11.0',records,summary:{total:records.length,passed:records.filter(x=>x.pass).length},cost,independentReview:'NOT_PERFORMED'};
}
module.exports={save,load,benchmark,run};
if(require.main===module){const r=run();console.log(JSON.stringify(r));if(r.summary.total!==r.summary.passed)process.exitCode=1}
