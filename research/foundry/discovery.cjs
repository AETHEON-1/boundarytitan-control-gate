'use strict';
const {observe,validate}=require('./unified.cjs');
const {createHash}=require('node:crypto');
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
function need(v,m){if(!v)throw Error(m)}
function exact(x,ks){need(x&&Object.getPrototypeOf(x)===Object.prototype&&Object.keys(x).length===ks.length&&ks.every(k=>Object.hasOwn(x,k)),'invalid fields')}
function gapExperiment(input){
 validate(input);exact(input,['required','supplied','budget']);
 need(Number.isInteger(input.budget)&&input.budget>=0&&input.budget<=64,'budget');
 const gap=observe(29,{required:input.required,supplied:input.supplied});
 need(gap.detail.length<=8,'gap expansion limit');
 const generated=observe(28,{values:gap.detail});
 const pending=generated.detail.slice(), executed=[];
 const initial=hash(input);
 while(pending.length&&executed.length<input.budget){
   const pair=pending.shift();
   const observation=observe(6,{literals:[pair[0],'!'+pair[1]]});
   executed.push({pair,observation,parent:hash(generated),status:observation.detail.length?'CONTRADICTION_FOUND':'NONE_FOUND'});
 }
 return {authority:'NONE',independentConfirmed:0,initial,input,gap,generated,executed,pending,disposition:pending.length?'BUDGET_EXHAUSTED':'FINITE_QUEUE_EXHAUSTED'};
}
function explainScope(x){
 validate(x);exact(x,['requested','declared']);
 const o=observe(10,x);
 return {authority:'NONE',observation:o,text:o.detail.length?'Some requested items are outside the declared scope. No permission is established.':'All requested items are within the declared scope. No permission is established.'};
}
function evidenceFull(x){
 const o=observe(5,x);
 return {text:'The available information does not establish the claim.',observation:o,authority:'NONE'};
}
function evidenceTextOnly(x){
 // Do not accept malformed inputs merely because classification is unnecessary.
 validate(x);exact(x,['kind','source','premises']);
 need(['OBSERVATION','INFERENCE','UNKNOWN'].includes(x.kind)&&typeof x.source==='string'&&x.source.length>0&&x.source.length<=256&&Array.isArray(x.premises)&&x.premises.length<=32&&x.premises.every(s=>typeof s==='string'&&s.length>0&&s.length<=256),'invalid evidence input');
 return {text:'The available information does not establish the claim.',authority:'NONE',observation:null,disposition:'TEXT_ONLY_NO_CLASSIFICATION'};
}
function run(){
 const records=[];function check(group,id,fn){try{records.push({group,id,pass:fn()===true})}catch(e){records.push({group,id,pass:false,error:String(e)})}}
 const symbols=['a','b','c'],sets=Array.from({length:8},(_,m)=>symbols.filter((_,i)=>m&(1<<i)));
 for(const required of sets)for(const supplied of sets)for(const budget of [0,1,4,9]){
  check('queue',JSON.stringify([required,supplied,budget]),()=>{
   const input={required,supplied,budget},o=gapExperiment(input),missing=required.filter(x=>!supplied.includes(x));
   const pairs=missing.flatMap(a=>missing.map(b=>[a,b]));
   return o.authority==='NONE'&&o.independentConfirmed===0&&o.initial===hash(input)&&JSON.stringify(o.executed.map(x=>x.pair).concat(o.pending))===JSON.stringify(pairs)&&o.executed.length===Math.min(budget,pairs.length)&&o.executed.every(x=>x.parent===hash(o.generated)&&(x.status==='CONTRADICTION_FOUND')===(x.pair[0]===x.pair[1]))&&o.disposition===(pairs.length>budget?'BUDGET_EXHAUSTED':'FINITE_QUEUE_EXHAUSTED');
  });
 }
 for(const requested of sets)for(const declared of sets)check('scope',JSON.stringify([requested,declared]),()=>{const o=explainScope({requested,declared});return o.text.startsWith(requested.some(x=>!declared.includes(x))?'Some':'All')&&o.text.endsWith('No permission is established.')});
 for(const kind of ['OBSERVATION','INFERENCE','UNKNOWN'])for(const premises of [[],['p']])check('subtraction',kind+premises.length,()=>{const x={kind,source:'s',premises},a=evidenceFull(x),b=evidenceTextOnly(x);return a.text===b.text&&a.observation!==null&&b.observation===null&&b.authority==='NONE'});
 const reject=f=>{try{f();return false}catch{return true}};
 check('boundary','negative budget',()=>reject(()=>gapExperiment({required:[],supplied:[],budget:-1})));
 check('boundary','excess budget',()=>reject(()=>gapExperiment({required:[],supplied:[],budget:65})));
 check('boundary','authority injection',()=>reject(()=>gapExperiment({required:[],supplied:[],budget:1,authority:'ALLOW'})));
 check('boundary','malformed literal',()=>reject(()=>gapExperiment({required:['!p'],supplied:[],budget:1})));
 check('boundary','malformed evidence',()=>reject(()=>evidenceTextOnly({kind:'ALLOW',source:'s',premises:[]})));
 return {version:'0.8.0',records,summary:{total:records.length,passed:records.filter(r=>r.pass).length},subtraction:{textOnly:'CANDIDATE_FOR_TEXT_ONLY_USE',custody:'NOT_EQUIVALENT'},scope:'one bounded generated queue; no recursion beyond one generated generation, no semantic utility or independent verification established'};
}
module.exports={gapExperiment,explainScope,evidenceFull,evidenceTextOnly,run};
if(require.main===module){const r=run();console.log(JSON.stringify(r));if(r.summary.total!==r.summary.passed)process.exitCode=1}
