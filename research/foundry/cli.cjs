'use strict';
const fs=require('node:fs');
const {parseIngress}=require('./foundry-strict-ingress.cjs');
const {observe,flow,validate}=require('./unified.cjs');
const {execute}=require('./recipes.cjs');
const {advance,atlas}=require('./scheduler.cjs');
const {compatibility,handoff,releaseReadiness}=require('./frontier.cjs');
const {baseline,indexed}=require('./alternatives.cjs');
function need(x,m){if(!x)throw Error(m)}
function adaptive(a,b){
 validate({a,b});
 need(Array.isArray(a)&&Array.isArray(b)&&[a,b].every(v=>v.length<=256&&v.every(x=>typeof x==='string'&&x.trim()&&x.length<=256)),'invalid labels');
 const route=a.length>=64&&b.length>=64?'indexed':'baseline';
 return {route,detail:(route==='indexed'?indexed:baseline)(a,b),authority:'NONE',disposition:'EXPERIMENTAL_ROUTE_NOT_PROMOTED'};
}
function dispatch(request){
 validate(request);need(request&&Object.getPrototypeOf(request)===Object.prototype&&Object.keys(request).sort().join(',')==='command,input','invalid request');
 const x=request.input;
 switch(request.command){
 case 'observe':need(x&&Object.keys(x).sort().join(',')==='id,value','fields');return observe(x.id,x.value);
 case 'flow':return flow(x);
 case 'recipe':need(x&&Object.keys(x).sort().join(',')==='name,value','fields');return execute(x.name,x.value);
 case 'discover':need(x&&Object.keys(x).sort().join(',')==='budget,value','fields');{const state=advance(x.value,null,x.budget);return {state,atlas:atlas(state),authority:'NONE'}}
 case 'compatibility':need(x===null,'expected null');return compatibility();
 case 'handoff':return handoff(x);
 case 'readiness':return releaseReadiness(x);
 case 'adaptive-gap':need(x&&Object.keys(x).sort().join(',')==='a,b','fields');return adaptive(x.a,x.b);
 default:throw Error('unknown command');
 }
}
function run(){
 const records=[];const check=(id,f)=>{try{records.push({id,pass:f()===true})}catch(e){records.push({id,pass:false,error:String(e)})}};
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),reject=f=>{try{f();return false}catch{return true}};
 for(const n of [0,4,16,63,64,65,256])for(const m of [0,4,16,63,64,65,256]){
 const a=Array.from({length:n},(_,i)=>'a'+i),b=Array.from({length:m},(_,i)=>'a'+(i+2));
 check('route-'+n+'-'+m,()=>{const o=adaptive(a,b);return eq(o.detail,baseline(a,b))&&o.authority==='NONE'&&o.route===(n>=64&&m>=64?'indexed':'baseline')});
 }
 check('observe',()=>dispatch({command:'observe',input:{id:1,value:{required:['a'],supplied:[]}}}).detail[0]==='a');
 check('recipe',()=>dispatch({command:'recipe',input:{name:'gaps',value:{claim:'p',required:['a'],supplied:[]}}}).final.detail.length===1);
 check('discover',()=>dispatch({command:'discover',input:{value:{required:['a'],supplied:[]},budget:1}}).atlas.pending.length===1);
 check('compatibility',()=>dispatch({command:'compatibility',input:null}).unknown===1219);
 check('unknown command',()=>reject(()=>dispatch({command:'authorize',input:null})));
 check('extra authority',()=>reject(()=>dispatch({command:'compatibility',input:null,authority:'ALLOW'})));
 check('invalid labels',()=>reject(()=>adaptive([''],[])));
 check('flow',()=>dispatch({command:'flow',input:[{id:'a',op:1,input:{required:['a'],supplied:[]},source:'s'},{id:'out',op:'join',refs:['a']}]}).rows.length===1);
 check('handoff',()=>dispatch({command:'handoff',input:{claim:'p',method:'m',evidence:['e'],limitations:['l']}}).reviewerDisposition===null);
 check('readiness',()=>dispatch({command:'readiness',input:{license:'PRESENT',dependencyReview:'PRESENT',independentReview:'PRESENT',reproducibility:'PRESENT',humanRelease:'PRESENT'}}).authority==='NONE');
 return {records,summary:{total:records.length,passed:records.filter(r=>r.pass).length},scope:'authored route-equivalence and CLI dispatch fixtures; no measured adaptive speedup or external containment'};
}
module.exports={dispatch,adaptive,run};
if(require.main===module){
 try{
 if(process.argv[2]==='--test'){const r=run();console.log(JSON.stringify(r));if(r.summary.total!==r.summary.passed)process.exitCode=1}
 else{
 need(process.argv.length===2,'use JSON on stdin or --test');
 const buf=Buffer.alloc(131073);let n=0;while(n<buf.length){const k=fs.readSync(0,buf,n,buf.length-n,null);if(!k)break;n+=k}
 need(n<=131072,'input byte limit');
 console.log(JSON.stringify(dispatch(parseIngress(buf.subarray(0,n))),null,2));
 }
 }catch(e){console.error(JSON.stringify({error:String(e),authority:'NONE'}));process.exitCode=1}
}
