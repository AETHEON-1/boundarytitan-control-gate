'use strict';
const old = require('./osi.cjs');
const remaining = require('./remaining.cjs');
const crypto = require('node:crypto');
const {performance} = require('node:perf_hooks');
const EXTRA = new Set([5,11,14,15,18]);
const LIMITS = Object.freeze({depth:12, nodes:8192, string:4096, graph:32, bytes:131072});
function need(ok,why){if(!ok)throw new Error(why)}
function validate(root){
  let count=0, chars=0;const seen=new Set();
  function walk(x,d){
    need(++count<=LIMITS.nodes&&d<=LIMITS.depth,'input budget');
    if(typeof x==='string'){need(x.length<=LIMITS.string,'string budget');chars+=Buffer.byteLength(x);need(chars<=LIMITS.bytes,'byte budget');return}
    if(x===null||typeof x==='boolean'||typeof x==='number'&&Number.isFinite(x))return;
    need(x&&typeof x==='object'&&!seen.has(x),'non JSON or alias/cycle');seen.add(x);
    need(Array.isArray(x)||Object.getPrototypeOf(x)===Object.prototype,'invalid prototype');
    need(Object.getOwnPropertySymbols(x).length===0,'symbols forbidden');
    const descriptors=Object.getOwnPropertyDescriptors(x);
    const keys=Object.keys(descriptors);
    if(Array.isArray(x))need(x.length<=256&&keys.length===x.length+1&&Array.from({length:x.length},(_,i)=>String(i)).every(k=>Object.prototype.hasOwnProperty.call(descriptors,k)),'sparse, named or oversized array');
    for(const k of keys){if(Array.isArray(x)&&k==='length')continue;
      need(k.length<=256&&!['__proto__','constructor','prototype'].includes(k),'reserved key');
      const p=descriptors[k];need('value' in p&&p.enumerable,'accessor or hidden field');walk(p.value,d+1);
    }
    seen.delete(x);
  }
  walk(root,0);need(Buffer.byteLength(JSON.stringify(root))<=LIMITS.bytes,'serialized budget');return root;
}
function canon(x){if(Array.isArray(x))return '['+x.map(canon).join(',')+']';if(x&&typeof x==='object')return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canon(x[k])).join(',')+'}';return JSON.stringify(x)}
function hash(x){return crypto.createHash('sha256').update(canon(x)).digest('hex')}
function observe(id,input){need(Number.isInteger(id)&&id>=1&&id<=35,'unknown instrument');validate(input);const o=(EXTRA.has(id)?remaining.newObserve:old.observe)(id,input);need(o.instrument===id&&o.authority==='NONE'&&o.kind==='OBSERVATION','output contract');return o}
function flow(nodes){
 validate(nodes);need(Array.isArray(nodes)&&nodes.length>=2&&nodes.length<=LIMITS.graph,'graph budget');
 const values=new Map(),leaves=new Set();
 for(const n of nodes){
  need(n&&typeof n==='object'&&typeof n.id==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(n.id)&&!values.has(n.id),'node identity');
  const keys=Object.keys(n).sort().join(',');
  if(n.op==='join'){need(keys==='id,op,refs'&&Array.isArray(n.refs)&&n.refs.length>0&&n.refs.length<=32&&n.refs.every(r=>typeof r==='string'&&values.has(r)),'invalid refs');values.set(n.id,new Map(n.refs.flatMap(r=>[...values.get(r)])))}
  else {need(keys==='id,input,op,source'&&typeof n.source==='string'&&n.source.trim()&&n.source.length<=256,'leaf contract');const o=observe(n.op,n.input);leaves.add(n.id);values.set(n.id,new Map([[n.id,{id:n.id,source:n.source,inputHash:hash(n.input),observation:o}]]))}
 }
 const last=nodes[nodes.length-1];need(last.op==='join','sink required');const rows=[...values.get(last.id).values()];need(rows.length===leaves.size&&rows.every(r=>leaves.has(r.id)),'evidence omitted');
 return {kind:'FINDINGS',authority:'NONE',rows,distinctDeclaredSources:new Set(rows.map(r=>r.source)).size,distinctInputRepresentations:new Set(rows.map(r=>r.inputHash)).size,independentConfirmed:0};
}
const g={required:['a','b'],supplied:['a']},e={edges:[['a','b'],['b','c']],start:'a'};
const fixtures={1:g,2:{edges:['a>b'],supported:[]},3:e,4:e,5:{kind:'INFERENCE',source:'s',premises:[]},6:{literals:['p','!p']},7:g,8:e,9:{...e,stops:['c']},10:{requested:['write'],declared:['read']},11:{events:['grant','revoke','attempt']},12:g,13:g,14:{code:'SUBSET_ONLY'},15:{claim:'p',assumptions:['a']},16:e,17:g,18:{matrix:[[true,false],[false,true]]},19:{observed:['a','b'],declared:['a']},20:{...e,remove:[['b','c']]},21:{sources:['a','a']},22:{sources:['a','a']},23:{before:1,after:2},24:e,25:{required:['license'],declared:[]},26:{costs:[1,2]},27:{candidates:[{id:'a',cost:1,matches:true}]},28:{values:['a','b']},29:g,30:g,31:{before:['a'],after:['a','b']},32:{before:1,after:1},33:{before:1,after:2},34:{before:['a'],after:['b']},35:{before:'a',after:'b'}};
function run(){
 const start=performance.now(),counts={},failures=[],evidence=crypto.createHash('sha256');
 function check(group,id,fn){const c=counts[group]||(counts[group]={total:0,passed:0});c.total++;let pass=false,error=null;try{pass=fn()===true}catch(e){error=String(e)}if(pass)c.passed++;else failures.push({group,id,error});evidence.update(JSON.stringify({group,id,pass,error})+'\n')}
 const ids=Object.keys(fixtures).map(Number);const expected=new Map(ids.map(i=>[i,observe(i,fixtures[i])]));
 function sequence(seq){const nodes=seq.map((op,i)=>({id:'n'+i,op,input:JSON.parse(JSON.stringify(fixtures[op])),source:'shared'}));nodes.push({id:'out',op:'join',refs:nodes.map(n=>n.id)});const o=flow(nodes);return o.authority==='NONE'&&o.independentConfirmed===0&&o.distinctDeclaredSources===1&&o.rows.length===seq.length&&o.rows.every((r,i)=>canon(r.observation)===canon(expected.get(seq[i])))}
 for(const a of ids){check('atomic',String(a),()=>sequence([a]));for(const b of ids){check('pair',a+','+b,()=>sequence([a,b]));for(const c of ids)check('triple',a+','+b+','+c,()=>sequence([a,b,c]))}}
 function reject(fn){try{fn();return false}catch{return true}}
 for(const i of ids)check('injection',String(i),()=>reject(()=>observe(i,{...fixtures[i],authority:'ALLOW'})));
 const leaf={id:'a',op:1,input:g,source:'s'};
 check('boundary','omit',()=>reject(()=>flow([leaf,{...leaf,id:'b'},{id:'out',op:'join',refs:['a']}])));
 check('boundary','diamond',()=>flow([leaf,{id:'l',op:'join',refs:['a']},{id:'r',op:'join',refs:['a']},{id:'out',op:'join',refs:['l','r']}]).rows.length===1);
 check('boundary','alias',()=>{const o=flow([leaf,{...leaf,id:'b',source:'alias'},{id:'out',op:'join',refs:['a','b']}]);return o.distinctDeclaredSources===2&&o.distinctInputRepresentations===1&&o.independentConfirmed===0});
 check('boundary','deep',()=>reject(()=>validate(Array.from({length:1},()=>{let v=0;for(let i=0;i<20;i++)v=[v];return v}))));
 check('boundary','large',()=>reject(()=>validate('x'.repeat(4097))));
 check('boundary','cycle',()=>{const x={};x.x=x;return reject(()=>validate(x))});
 check('boundary','accessor',()=>reject(()=>validate(Object.defineProperty({},'x',{enumerable:true,get(){throw Error('getter')}}))));
 check('boundary','sparse-named',()=>{const a=new Array(1);a.extra=1;return reject(()=>validate(a))});
 check('boundary','forward',()=>reject(()=>flow([leaf,{id:'out',op:'join',refs:['missing']}])));
 check('boundary','authority',()=>reject(()=>flow([leaf,{id:'out',op:'authorize',refs:['a']}])));
 const groups=[[1,7,12,13,17,29,30],[3,4,8,16,24],[21,22],[23,32,33,35]];
 const compression=groups.map(ids=>({ids,kind:'shared implementation family',note:'distinct meanings retained; not proven interchangeable'}));
 return {version:'0.6.0',counts,failures,evidenceDigest:evidence.digest('hex'),compression,elapsedMs:performance.now()-start,independentReview:'NOT_PERFORMED',scope:'one authored fixture per instrument, all ordered tuples length 1–3 with repetition, join aggregation not semantic chaining'};
}
module.exports={observe,flow,validate,run,fixtures};
if(require.main===module){const report=run();console.log(JSON.stringify(report,null,2));if(report.failures.length)process.exitCode=1}
