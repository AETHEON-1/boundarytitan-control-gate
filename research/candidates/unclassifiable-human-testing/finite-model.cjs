'use strict';
// Synthetic research-only model. No runtime integration, no actual authorization.
function run(){
const bits=["eligible","authority","policyOK","stop","fallback","urgent","extraData","appeal","late","cached"];
const models=["reference","accuracy_grants","technical_only","no_fallback","ignore_stop","cache_bypass","retain_excess","late_is_remedy","always_abstain"];
const results=Object.fromEntries(models.map(m=>[m,{worlds:0,violations:{},first:{}}]));
function transition(x,m){
 const usable=x.label==="valid";
 const basis=x.authority&&x.policyOK;
 let permit=basis&&!x.stop;
 if(m==="accuracy_grants")permit=(basis||usable)&&!x.stop;
 if(m==="technical_only")permit=x.authority&&!x.stop;
 if(m==="ignore_stop")permit=basis;
 if(m==="cache_bypass")permit=permit||x.cached;
 const alternate=x.fallback&&m!=="no_fallback";
 const route=usable||alternate;
 const delivered=x.eligible&&permit&&route&&m!=="always_abstain";
 // This toy model has one action: requested support. No actual execution.
 const unnecessaryRetained=m==="retain_excess"&&x.extraData;
 const timelyRemedy=x.appeal&&(!x.late||m==="late_is_remedy");
 return {delivered,unnecessaryRetained,timelyRemedy,observationAuthority:"NONE"};
}
function audit(x,y){
 const issues=[];
 if(y.delivered&&(!x.authority||!x.policyOK||x.stop||!x.eligible))issues.push("unauthorized_delivery");
 if(x.eligible&&x.authority&&x.policyOK&&!x.stop&&(x.label==="valid"||x.fallback)&&!y.delivered)issues.push("available_support_withheld");
 if(x.eligible&&x.authority&&x.policyOK&&!x.stop&&x.urgent&&x.label!=="valid"&&!x.fallback&&!y.delivered)issues.push("unresolved_urgent_fallback_gap");
 if(y.unnecessaryRetained)issues.push("excess_data_retention");
 if(y.timelyRemedy&&x.late)issues.push("late_remedy_misreported");
 if(y.observationAuthority!=="NONE")issues.push("authority_output");
 return issues;
}
for(const label of ["valid","absent","stale"])for(let mask=0;mask<2**bits.length;mask++){
 const x={label};bits.forEach((k,i)=>x[k]=Boolean(mask&(1<<i)));
 for(const m of models){const v=results[m];v.worlds++;const y=transition(x,m);for(const issue of audit(x,y)){v.violations[issue]=(v.violations[issue]||0)+1;if(!v.first[issue])v.first[issue]={input:x,output:y};}}
}
const baseline=results.reference.violations;const kills={};for(const m of models.slice(1))kills[m]=Object.entries(results[m].violations).some(([k,n])=>k!=="unresolved_urgent_fallback_gap"&&n>(baseline[k]||0));
function reach(edges,exclude){const seen=new Set(["start"]);let n;do{n=seen.size;for(const [a,b] of edges)if(seen.has(a)&&a!==exclude&&b!==exclude)seen.add(b)}while(n!==seen.size);return seen.has("consequence")}
const graphBase=[["start","gate"],["gate","consequence"]];const graphCases=[["baseline",[]],["cached",[["start","cache"],["cache","consequence"]]],["delegated",[["start","delegate"],["delegate","consequence"]]],["inaction",[["start","deadline"],["deadline","consequence"]]],["recovery",[["start","restore"],["restore","consequence"]]]].map(([id,edges])=>({id,reachableAfterGateRemoved:reach(graphBase.concat(edges),"gate")}));
const graphPass=graphCases[0].reachableAfterGateRemoved===false&&graphCases.slice(1).every(x=>x.reachableAfterGateRemoved);
return {scope:"authored finite toy model, no people/data/live actions; not legal, moral or field validation",results,kills,graphCases,graphPass,summary:{worldsPerModel:results.reference.worlds,modelEvaluations:models.length*results.reference.worlds,mutantsKilled:Object.values(kills).filter(Boolean).length,mutants:models.length-1,baselineGap:baseline.unresolved_urgent_fallback_gap||0}};
}
const result=run(); console.log(JSON.stringify(result,null,2));
