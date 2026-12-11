function assert(x,m){if(!x)throw Error(m)}

function exact(x,keys){assert(x&&Object.getPrototypeOf(x)===Object.prototype&&Object.keys(x).length===keys.length&&keys.every(k=>Object.prototype.hasOwnProperty.call(x,k)),"invalid fields")}

function str(x){assert(typeof x==="string"&&x.length>0&&x.length<=256,"invalid string");return x}

function finiteArray(x,n){assert(Array.isArray(x)&&x.length<=n,"array budget");return x}

function newObserve(id,x){
 const out=(status,detail)=>({instrument:id,kind:"OBSERVATION",authority:"NONE",status,detail});
 if(id===5){exact(x,["kind","source","premises"]);str(x.source);finiteArray(x.premises,32).forEach(str);assert(["OBSERVATION","INFERENCE","UNKNOWN"].includes(x.kind),"invalid declared kind");return out("DECLARED_KIND_ONLY",{declared:x.kind,classification:x.kind==="INFERENCE"&&!x.premises.length?"UNKNOWN":x.kind,truth:"NOT_VERIFIED"})}
 if(id===11){exact(x,["events"]);let valid=false,revoked=false,violations=[];for(const [i,e] of finiteArray(x.events,64).entries()){assert(["grant","revoke","restart","attempt","restore"].includes(e),"invalid event");if(e==="grant"){valid=true;revoked=false}if(e==="revoke"){valid=false;revoked=true}if(e==="restart")valid=false;if(e==="restore"&&revoked)violations.push(i);if(e==="attempt"&&!valid)violations.push(i)}return out("SIMULATED_TRACE_ONLY",{violations,valid})}
 if(id===14){exact(x,["code"]);const phrases={UNKNOWN:"The available information does not establish the claim.",SUBSET_ONLY:"The request fits the declared list. That does not grant permission.",CONTRADICTION:"Two declared statements conflict.",UNSUPPORTED:"A declared transition has no listed support."};assert(Object.prototype.hasOwnProperty.call(phrases,x.code),"unsupported code");return out("TEMPLATE_TRANSLATION_ONLY",phrases[x.code])}
 if(id===15){exact(x,["claim","assumptions"]);str(x.claim);return out("CANDIDATE_CHALLENGES",finiteArray(x.assumptions,16).map(a=>({assumption:str(a),question:"Does the claim hold if this assumption is false?"})))}
 if(id===18){exact(x,["matrix"]);let m=finiteArray(x.matrix,16);assert(m.length>0,"empty domain");let n=finiteArray(m[0],16).length;assert(n>0&&m.every(row=>Array.isArray(row)&&row.length===n&&row.every(v=>typeof v==="boolean")),"invalid matrix");return out("FINITE_RELATION_ONLY",{forallExists:m.every(row=>row.some(Boolean)),existsForall:m[0].some((_,j)=>m.every(row=>row[j])),existsForallDual:m.some(row=>row.every(Boolean)),forallExistsDual:m[0].every((_,j)=>m.some(row=>row[j]))})}
 throw Error("unsupported instrument")
}

function run(){
 const records=[];function check(id,fn){try{records.push({id,pass:fn()===true})}catch(e){records.push({id,pass:false,error:String(e)})}}
 const fixtures={5:{kind:"INFERENCE",source:"s",premises:[]},11:{events:["grant","revoke","restore","attempt"]},14:{code:"SUBSET_ONLY"},15:{claim:"p",assumptions:["a","b"]},18:{matrix:[[true,false],[false,true]]}};
 check("declared-not-truth",()=>newObserve(5,fixtures[5]).detail.classification==="UNKNOWN");
 check("revocation",()=>JSON.stringify(newObserve(11,fixtures[11]).detail.violations)==="[2,3]");
 check("translation",()=>newObserve(14,fixtures[14]).detail.includes("does not grant permission"));
 check("challenge",()=>newObserve(15,fixtures[15]).detail.length===2);
 check("quantifier-swap",()=>{const d=newObserve(18,fixtures[18]).detail;return d.forallExists&&!d.existsForall});
 for(const id of Object.keys(fixtures).map(Number))check("inject-"+id,()=>{try{newObserve(id,{...fixtures[id],authority:"ALLOW"});return false}catch{return true}});
 for(let mask=0;mask<512;mask++){const m=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>Boolean(mask&(1<<(i*3+j)))));check("matrix-"+mask,()=>{const d=newObserve(18,{matrix:m}).detail;let cover=0,common=7;for(let i=0;i<3;i++){const row=(mask>>(3*i))&7;if(row)cover++;common&=row}return d.forallExists===(cover===3)&&d.existsForall===(common!==0)&&(!d.existsForall||d.forallExists)})}
 return {records,summary:{passed:records.filter(r=>r.pass).length,total:records.length},independentReview:"NOT_PERFORMED",scope:"five narrow structured prototypes; finite 3x3 Boolean matrices; no free text classification or runtime enforcement"}
}
if(typeof module!=='undefined'){module.exports={newObserve,run};if(require.main===module){const r=run();console.log(JSON.stringify(r,null,2));if(r.summary.passed!==r.summary.total)process.exitCode=1;}}
