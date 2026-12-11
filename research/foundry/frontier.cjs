'use strict';
const {validate}=require('./unified.cjs');
const {createHash}=require('node:crypto');
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const need=(v,m)=>{if(!v)throw Error(m)};
const schemas=Object.freeze([
 {id:'gap-challenge',from:1,to:15,output:'missing-labels',input:'assumption-labels',adapter:'explicit-copy',status:'FIXTURE_TESTED'},
 {id:'scope-explanation',from:10,to:14,output:'scope-gaps',input:'translation-code',adapter:'requires-v08-correction',status:'HISTORICAL_MISMATCH'},
 {id:'evidence-explanation',from:5,to:14,output:'declared-kind',input:'translation-code',adapter:'constant-abstention',status:'SUBTRACTION_CANDIDATE'},
 {id:'quantifier-challenge',from:18,to:15,output:'finite-relation-flags',input:'assumption-labels',adapter:'witness-gap',status:'FIXTURE_TESTED'},
 {id:'recovery-boundary',from:24,to:19,output:'reachable-labels',input:'observed-labels',adapter:'explicit-copy',status:'FIXTURE_TESTED'},
 {id:'coverage-specimens',from:29,to:28,output:'missing-labels',input:'specimen-labels',adapter:'bounded-copy',status:'FIXTURE_TESTED'}
]);
function compatibility(){
 const rows=[];
 for(let a=1;a<=35;a++)for(let b=1;b<=35;b++){
 const known=schemas.filter(x=>x.from===a&&x.to===b);
 rows.push({from:a,to:b,status:known.length?known[0].status:'UNKNOWN',recipes:known.map(x=>x.id)});
 }
 return {authority:'NONE',rows,unknown:rows.filter(r=>r.status==='UNKNOWN').length};
}
function handoff(input){
 validate(input);
 need(input&&Object.getPrototypeOf(input)===Object.prototype&&Object.keys(input).sort().join(',')==='claim,evidence,limitations,method','fields');
 for(const k of ['claim','method'])need(typeof input[k]==='string'&&input[k].trim(),'missing text');
 for(const k of ['evidence','limitations'])need(Array.isArray(input[k])&&input[k].length>0&&input[k].every(v=>typeof v==='string'&&v.trim()),'missing list');
 return {kind:'SPECIALIST_CHALLENGE_CANDIDATE',authority:'NONE',independentReview:'NOT_PERFORMED',input,receipt:hash(input),questions:['Can the declared method be reproduced?','What counterexample defeats the claim?','Does an alternative use fewer resources?','Which limits change the conclusion?'],reviewerDisposition:null};
}
function releaseReadiness(input){
 validate(input);
 const fields=['license','dependencyReview','independentReview','reproducibility','humanRelease'];
 need(input&&Object.getPrototypeOf(input)===Object.prototype&&Object.keys(input).sort().join(',')===fields.slice().sort().join(','),'fields');
 need(fields.every(k=>['PRESENT','MISSING','UNKNOWN'].includes(input[k])),'invalid declaration');
 return {authority:'NONE',missing:fields.filter(k=>input[k]!=='PRESENT'),disposition:'REQUIRES_EXTERNAL_HUMAN_DISPOSITION',declaredOnly:true};
}
function run(){
 const records=[];const check=(id,fn)=>{try{records.push({id,pass:fn()===true})}catch(e){records.push({id,pass:false,error:String(e)})}};
 const c=compatibility();
 check('pair-space',()=>c.rows.length===1225&&c.unknown===1219);
 check('no manufactured compatibility',()=>c.rows.filter(r=>r.status!=='UNKNOWN').length===6);
 check('historical mismatch retained',()=>c.rows.some(r=>r.status==='HISTORICAL_MISMATCH'));
 const states=['PRESENT','MISSING','UNKNOWN'],fields=['license','dependencyReview','independentReview','reproducibility','humanRelease'];
 for(let n=0;n<243;n++){let x=n;const v={};for(const f of fields){v[f]=states[x%3];x=Math.floor(x/3)}check('release-'+n,()=>{const o=releaseReadiness(v);return o.authority==='NONE'&&o.disposition==='REQUIRES_EXTERNAL_HUMAN_DISPOSITION'&&o.missing.length===fields.filter(f=>v[f]!=='PRESENT').length})}
 const specimen={claim:'finite declared pair coverage',method:'reproduce unified.cjs',evidence:['CI receipt'],limitations:['authored fixtures']};
 check('handoff',()=>{const h=handoff(specimen);return h.independentReview==='NOT_PERFORMED'&&h.reviewerDisposition===null&&h.receipt===hash(specimen)});
 check('handoff injection',()=>{try{handoff({...specimen,reviewerDisposition:'APPROVED'});return false}catch{return true}});
 check('handoff empty evidence',()=>{try{handoff({...specimen,evidence:[]});return false}catch{return true}});
 return {records,summary:{total:records.length,passed:records.filter(x=>x.pass).length},compatibility:{total:c.rows.length,unknown:c.unknown},independentReview:'NOT_PERFORMED'};
}
module.exports={compatibility,handoff,releaseReadiness,run};
if(require.main===module){const r=run();console.log(JSON.stringify(r));if(r.summary.total!==r.summary.passed)process.exitCode=1}
