'use strict';
const {performance}=require('node:perf_hooks');
const {observe}=require('./unified.cjs');
function baseline(a,b){return [...new Set(a.filter(x=>!b.includes(x)))].sort()}
function indexed(a,b){const s=new Set(b);return [...new Set(a.filter(x=>!s.has(x)))].sort()}
function run(){
 const records=[],failures=[];
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const check=(id,ok)=>{records.push({id,pass:ok});if(!ok)failures.push(id)};
 const sets=Array.from({length:32},(_,m)=>Array.from({length:5},(_,i)=>String(i)).filter((_,i)=>m&(1<<i)));
 for(const a of sets)for(const b of sets){check(JSON.stringify([a,b]),eq(indexed(a,b),baseline(a,b))&&eq(indexed(a,b),observe(1,{required:a,supplied:b}).detail))}
 const repeated=[['a','a','b'],['b','b']];check('duplicates',eq(indexed(...repeated),baseline(...repeated)));
 const timings=[];
 for(const n of [4,16,64,256]){
 const a=Array.from({length:n},(_,i)=>'a'+i),b=Array.from({length:n},(_,i)=>'a'+(i+Math.floor(n/2)));
 const samples={baseline:[],indexed:[]},fns={baseline,indexed},iterations=2000;
 for(const f of Object.values(fns))for(let i=0;i<200;i++)f(a,b);
 for(let j=0;j<7;j++)for(const k of j%2?['indexed','baseline']:['baseline','indexed']){
 const t=performance.now();for(let i=0;i<iterations;i++)fns[k](a,b);samples[k].push((performance.now()-t)/iterations);
 }
 const median=x=>x.slice().sort((a,b)=>a-b)[3];
 timings.push({n,iterations,samples,medianMs:{baseline:median(samples.baseline),indexed:median(samples.indexed)},outputsMatch:eq(baseline(a,b),indexed(a,b))});
 check('benchmark-equivalence-'+n,timings.at(-1).outputsMatch);
 }
 return {version:'0.12.0',records,failures,summary:{total:records.length,passed:records.filter(r=>r.pass).length},timings,runtime:process.version,authority:'NONE',independentReview:'NOT_PERFORMED',scope:'pure set difference only; no production replacement; finite subsets plus duplicate fixture; timing excludes interface validation'};
}
module.exports={baseline,indexed,run};
if(require.main===module){const r=run();console.log(JSON.stringify(r));if(r.failures.length)process.exitCode=1}
