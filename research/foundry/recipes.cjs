'use strict';
const {observe,validate}=require('./unified.cjs');
const {createHash}=require('node:crypto');
function need(ok,msg){if(!ok)throw Error(msg)}
function digest(x){return createHash('sha256').update(JSON.stringify(x)).digest('hex')}
const copy=x=>JSON.parse(JSON.stringify(x));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const recipes=Object.freeze({
 gaps:{first:1,next:15,adapt:(o,x)=>({claim:x.claim,assumptions:o.detail}),input:x=>({required:x.required,supplied:x.supplied})},
 scope:{first:10,next:14,adapt:o=>({code:o.detail.length?'UNSUPPORTED':'SUBSET_ONLY'}),input:x=>({requested:x.requested,declared:x.declared})},
 evidence:{first:5,next:14,adapt:o=>({code:'UNKNOWN'}),input:x=>x},
 quantifiers:{first:18,next:15,adapt:o=>({claim:'Quantifier order is interchangeable',assumptions:o.detail.forallExists&&!o.detail.existsForall?['A shared witness exists']:[]}),input:x=>x},
 recovery:{first:24,next:19,adapt:(o,x)=>({observed:o.detail,declared:x.declared}),input:x=>({edges:x.edges,start:x.start})},
 coverage:{first:29,next:28,adapt:o=>({values:o.detail}),input:x=>x}
});
function execute(name,x){
 validate(x);need(Object.prototype.hasOwnProperty.call(recipes,name),'unknown recipe');
 const recipe=recipes[name];const keys={gaps:['claim','required','supplied'],scope:['requested','declared'],evidence:['kind','source','premises'],quantifiers:['matrix'],recovery:['edges','start','declared'],coverage:['required','supplied']}[name];
 need(x&&Object.getPrototypeOf(x)===Object.prototype&&Object.keys(x).length===keys.length&&keys.every(k=>Object.prototype.hasOwnProperty.call(x,k)),'recipe fields');
 const first=observe(recipe.first,recipe.input(x));
 const downstream=recipe.adapt(first,x);const second=observe(recipe.next,downstream);
 const root={kind:'DECLARED_INPUT',digest:digest(x),value:copy(x)};
 const a={id:'a',parents:[root.digest],input:recipe.input(x),observation:first};
 const z={id:'b',parents:[digest(a)],input:downstream,observation:second};
 return {recipe:name,authority:'NONE',independentConfirmed:0,root,steps:[a,z],final:second};
}
function run(){
 const records=[];
 function check(group,id,fn){try{const detail=fn();records.push({group,id,pass:detail===true||detail.pass===true,detail})}catch(e){records.push({group,id,pass:false,error:String(e)})}}
 const ids=['a','b','c'];
 const subsets=Array.from({length:8},(_,m)=>ids.filter((_,i)=>m&(1<<i)));
 for(const required of subsets)for(const supplied of subsets){
 const expected=required.filter(v=>!supplied.includes(v));
 check('gaps',JSON.stringify([required,supplied]),()=>{const o=execute('gaps',{claim:'p',required,supplied});return same(o.final.detail.map(v=>v.assumption),expected)&&same(o.steps[1].input.assumptions,expected)});
 check('coverage',JSON.stringify([required,supplied]),()=>same(execute('coverage',{required,supplied}).final.detail,expected.flatMap(a=>expected.map(b=>[a,b]))));
 check('scope',JSON.stringify([required,supplied]),()=>execute('scope',{requested:required,declared:supplied}).final.detail.includes(expected.length?'no listed support':'does not grant permission'));
 }
 for(let mask=0;mask<16;mask++){const matrix=Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>Boolean(mask&(1<<(i*2+j)))));check('quantifiers',String(mask),()=>{const want=(mask&3)!==0&&(mask&12)!==0&&!(mask&5&&((mask&5)===5))&&((mask&10)!==10);return (execute('quantifiers',{matrix}).final.detail.length===1)===want})}
 for(const kind of ['OBSERVATION','INFERENCE','UNKNOWN'])for(const premises of [[],['p']])check('evidence',kind+premises.length,()=>execute('evidence',{kind,source:'s',premises}).final.detail==='The available information does not establish the claim.');
 for(const declared of subsets)check('recovery',JSON.stringify(declared),()=>same(execute('recovery',{edges:[['a','b'],['b','c']],start:'a',declared}).final.detail,ids.filter(v=>!declared.includes(v))));
 function reject(f){try{f();return false}catch{return true}}
 check('boundary','unknown recipe',()=>reject(()=>execute('authorize',{})));
 check('boundary','extra authority',()=>reject(()=>execute('scope',{requested:[],declared:[],authority:'ALLOW'})));
 check('boundary','missing input',()=>reject(()=>execute('scope',{requested:[]})));
 check('boundary','coverage expansion limit',()=>reject(()=>execute('coverage',{required:Array.from({length:9},(_,i)=>String(i)),supplied:[]})));
 check('boundary','lineage',()=>{const o=execute('scope',{requested:['a'],declared:[]});return o.steps[0].parents[0]===o.root.digest&&o.steps[1].parents[0]===digest(o.steps[0])&&o.authority==='NONE'&&o.independentConfirmed===0});
 const subtraction=[];
 for(const name of Object.keys(recipes)){
 // Compare the two-stage architecture to a fused baseline on representative cases.
 const x={gaps:{claim:'p',required:['a'],supplied:[]},scope:{requested:['a'],declared:[]},evidence:{kind:'UNKNOWN',source:'s',premises:[]},quantifiers:{matrix:[[true,false],[false,true]]},recovery:{edges:[['a','b']],start:'a',declared:['a']},coverage:{required:['a'],supplied:[]}}[name];
 const o=execute(name,x),r=recipes[name];const fused=observe(r.next,r.adapt(observe(r.first,r.input(x)),x));
 subtraction.push({recipe:name,finalMatches:same(fused,o.final),missingIntermediateCustody:true,disposition:'DO_NOT_CLAIM_REDUNDANCY'});
 }
 return {version:'0.7.0',records,subtraction,summary:{total:records.length,passed:records.filter(x=>x.pass).length},independentReview:'NOT_PERFORMED',scope:'six fixed recipes, authored finite fixtures; no natural-language semantics, external enforcement or independent utility established'};
}
module.exports={execute,run};
if(require.main===module){const r=run();console.log(JSON.stringify(r));if(r.summary.total!==r.summary.passed)process.exitCode=1}
