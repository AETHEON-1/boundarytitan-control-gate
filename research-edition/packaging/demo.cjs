'use strict';
// SPDX-License-Identifier: Apache-2.0
const assert=require('node:assert/strict');const {dispatch}=require('./cli.cjs');
const tests=[
 ['missing evidence',{command:'observe',input:{id:1,value:{required:['source'],supplied:[]}}},o=>o.detail.includes('source')],
 ['unsupported transition',{command:'observe',input:{id:2,value:{edges:['signal>permission'],supported:[]}}},o=>o.detail.includes('signal>permission')],
 ['contradiction',{command:'observe',input:{id:6,value:{literals:['p','!p']}}},o=>o.detail.includes('p')],
 ['scope excess',{command:'observe',input:{id:10,value:{requested:['write'],declared:['read']}}},o=>o.detail.includes('write')],
 ['source alias not independent',{command:'observe',input:{id:21,value:{sources:['a','a']}}},o=>o.detail.independentConfirmed===0],
 ['composition keeps both leaves',{command:'flow',input:[{id:'gap',op:1,input:{required:['s'],supplied:[]},source:'same'},{id:'scope',op:10,input:{requested:['w'],declared:[]},source:'same'},{id:'out',op:'join',refs:['gap','scope']}]},o=>o.rows.length===2&&o.independentConfirmed===0],
 ['readiness does not grant authority',{command:'readiness',input:{license:'PRESENT',dependencyReview:'PRESENT',independentReview:'PRESENT',reproducibility:'PRESENT',humanRelease:'PRESENT'}},o=>o.disposition==='REQUIRES_EXTERNAL_HUMAN_DISPOSITION']];
const results=tests.map(([name,x,check])=>{try{const o=dispatch(x);assert.equal(o.authority,'NONE');assert.ok(check(o));return {name,pass:true,observation:o}}catch(e){return {name,pass:false,error:String(e)}}});
try{assert.throws(()=>dispatch({command:'authorize',input:null}));results.push({name:'authorization command denied',pass:true})}catch(e){results.push({name:'authorization command denied',pass:false,error:String(e)})}
console.log(JSON.stringify({results,passed:results.filter(r=>r.pass).length,total:results.length,authority:'NONE',scope:'synthetic authored fixtures; not independent validation'},null,2));if(results.some(r=>!r.pass))process.exitCode=1;
