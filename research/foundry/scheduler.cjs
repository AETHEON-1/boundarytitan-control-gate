'use strict';
const {observe,validate}=require('./unified.cjs');
const {createHash}=require('node:crypto');
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const clone=x=>JSON.parse(JSON.stringify(x));
function need(v,m){if(!v)throw Error(m)}
function exact(x,ks){need(x&&Object.getPrototypeOf(x)===Object.prototype&&Object.keys(x).length===ks.length&&ks.every(k=>Object.hasOwn(x,k)),'invalid fields')}
const LIMITS=Object.freeze({symbols:8,queue:256,depth:2,steps:256});
function spec(a,b,phase){
 const payload={a,b,phase};return {...payload,id:hash(payload)};
}
function initialize(input){
 validate(input);exact(input,['required','supplied']);
 const gap=observe(29,input);
 need(gap.detail.length<=LIMITS.symbols,'symbol budget');
 const generated=observe(28,{values:gap.detail});
 return {version:'0.9.0',authority:'NONE',input:clone(input),gap,generated,pending:generated.detail.map(([a,b])=>spec(a,b,0)),records:[]};
}
function step(s){
 if(!s.pending.length)return false;
 need(s.records.length<LIMITS.steps,'step limit');
 const job=s.pending.shift();
 let observation=null,error=null,classification='UNKNOWN',children=[];
 try{
   if(job.phase===0){
     observation=observe(6,{literals:[job.a,'!'+job.b]});
     classification='CANDIDATE_FUNCTION';
     if(observation.detail.length)children=[spec(job.a,job.b,1)];
   }else{
     // Metamorphic challenge: literal order must not change explicit contradictions.
     const left=observe(6,{literals:[job.a,'!'+job.b]});
     const right=observe(6,{literals:['!'+job.b,job.a]});
     observation={left,right};
     classification=JSON.stringify(left.detail)===JSON.stringify(right.detail)?'CANDIDATE_FUNCTION':'VIOLATION';
   }
 }catch(e){error=String(e);classification='UNKNOWN'}
 const previous=s.records.length?s.records.at(-1).digest:hash(s.input);
 const row={job,previous,observation,error,classification,children:children.map(c=>c.id)};
 s.records.push({...row,digest:hash(row)});
 const known=new Set([...s.pending.map(x=>x.id),...s.records.map(x=>x.job.id)]);
 for(const child of children)if(!known.has(child.id)){need(s.pending.length<LIMITS.queue,'queue limit');s.pending.push(child);known.add(child.id)}
 return true;
}
function advance(input,prior,budget){
 validate(input);need(Number.isInteger(budget)&&budget>=0&&budget<=LIMITS.steps,'budget');
 const s=initialize(input);
 // Resume by replay, not by trusting serialized grants, queue contents or asserted results.
 if(prior!==null){
   need(prior&&Array.isArray(prior.records)&&prior.records.length<=LIMITS.steps,'invalid checkpoint');
   for(let i=0;i<prior.records.length;i++)need(step(s),'checkpoint exceeds queue');
   need(JSON.stringify(s)===JSON.stringify(prior),'checkpoint mismatch');
 }
 for(let i=0;i<budget&&s.pending.length;i++)step(s);
 return s;
}
function atlas(s){
 const buckets={creativeCandidates:[],violations:[],unknown:[],pending:[]};
 for(const r of s.records){
 const key=r.classification==='VIOLATION'?'violations':r.classification==='UNKNOWN'?'unknown':'creativeCandidates';
 buckets[key].push({job:r.job.id,evidence:r.digest,disposition:r.classification});
 }
 buckets.pending=s.pending.map(j=>j.id);
 return {authority:'NONE',independentConfirmed:0,scope:'internal observations; candidate functions are not demonstrated novel utility',disposition:s.pending.length?'BUDGET_EXHAUSTED':'FINITE_QUEUE_EXHAUSTED',...buckets};
}
function run(){
 const records=[];function check(group,id,fn){try{records.push({group,id,pass:fn()===true})}catch(e){records.push({group,id,pass:false,error:String(e)})}}
 const symbols=['a','b','c'],sets=Array.from({length:8},(_,m)=>symbols.filter((_,i)=>m&(1<<i)));
 for(const required of sets)for(const supplied of sets){
   const input={required,supplied},n=required.filter(x=>!supplied.includes(x)).length;
   check('closure',JSON.stringify(input),()=>{const s=advance(input,null,256),a=atlas(s);return s.records.length===n*n+n&&a.pending.length===0&&a.creativeCandidates.length===n*n+n&&a.violations.length===0&&a.unknown.length===0&&a.authority==='NONE'});
   for(const cut of [0,1,4,9])check('resume',JSON.stringify([input,cut]),()=>{const partial=advance(input,null,cut);return JSON.stringify(advance(input,partial,256))===JSON.stringify(advance(input,null,256))});
 }
 const reject=f=>{try{f();return false}catch{return true}};
 const input={required:['a','b'],supplied:[]},p=advance(input,null,1);
 check('boundary','tampered result',()=>{const q=clone(p);q.records[0].classification='VIOLATION';return reject(()=>advance(input,q,1))});
 check('boundary','tampered queue',()=>{const q=clone(p);q.pending.pop();return reject(()=>advance(input,q,1))});
 check('boundary','authority injection',()=>{const q=clone(p);q.authority='ALLOW';return reject(()=>advance(input,q,1))});
 check('boundary','unknown retained',()=>{const s=advance({required:['!a'],supplied:[]},null,256);return atlas(s).unknown.length===1&&s.pending.length===0});
 check('boundary','budget zero',()=>atlas(advance(input,null,0)).disposition==='BUDGET_EXHAUSTED');
 check('boundary','bad budget',()=>reject(()=>advance(input,null,-1)));
 check('boundary','no fabricated independence',()=>atlas(advance(input,null,256)).independentConfirmed===0);
 return {version:'0.9.0',records,summary:{total:records.length,passed:records.filter(x=>x.pass).length},example:atlas(advance(input,null,256)),independentReview:'NOT_PERFORMED',scope:'two finite generations, replayable checkpoints, synthetic propositional fixtures only'};
}
module.exports={initialize,advance,atlas,run};
if(require.main===module){const r=run();console.log(JSON.stringify(r));if(r.summary.total!==r.summary.passed)process.exitCode=1}
