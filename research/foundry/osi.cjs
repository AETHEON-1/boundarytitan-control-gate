function requireThat(v,msg){if(!v)throw Error(msg)}

function plain(x){return x!==null&&typeof x==="object"&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype}

function exact(x,keys){requireThat(plain(x)&&Object.keys(x).length===keys.length&&keys.every(k=>Object.prototype.hasOwnProperty.call(x,k)),"unexpected fields")}

function strs(x){requireThat(Array.isArray(x)&&x.length<=256&&x.every(v=>typeof v==="string"&&v.trim()&&v.length<=256),"invalid string array");return x}

function unique(x){return [...new Set(x)].sort()}

function difference(a,b){return unique(strs(a).filter(x=>!strs(b).includes(x)))}

function canonical(x){if(Array.isArray(x))return "["+x.map(canonical).join(",")+"]";if(plain(x))return "{"+Object.keys(x).sort().map(k=>JSON.stringify(k)+":"+canonical(x[k])).join(",")+"}";requireThat(x===null||typeof x==="string"||typeof x==="boolean"||typeof x==="number"&&Number.isFinite(x),"invalid value");return JSON.stringify(x)}

function graphEdges(x){requireThat(Array.isArray(x)&&x.length<=256,"invalid graph");return x.map(e=>{requireThat(strs(e).length===2,"edge must have two nodes");return e})}

function reachable(edges,start){const es=graphEdges(edges);requireThat(strs([start]).length===1,"invalid start");const seen=new Set([start]);let change=true;while(change){change=false;for(const [a,b] of es)if(seen.has(a)&&!seen.has(b)){seen.add(b);change=true}}return [...seen].sort()}

function observe(id,input){
const result=(status,detail)=>({instrument:id,kind:"OBSERVATION",authority:"NONE",status,detail});
switch(id){
case 1: exact(input,["required","supplied"]);return result("DECLARED_FIELDS_ONLY",difference(input.required,input.supplied));
case 2: exact(input,["edges","supported"]);return result("DECLARED_SUPPORT_ONLY",difference(input.edges,input.supported));
case 3: exact(input,["edges","start"]);return result("DECLARED_REACHABILITY_ONLY",reachable(input.edges,input.start));
case 4: exact(input,["edges","start"]);return result("DECLARED_REACHABILITY_ONLY",reachable(input.edges,input.start));
case 6: exact(input,["literals"]);{const l=strs(input.literals);requireThat(l.every(x=>/^!?[A-Za-z_][A-Za-z_0-9]*$/.test(x)),"invalid literal");return result("EXPLICIT_LITERAL_CHECK",unique(l.filter(x=>!x.startsWith("!")&&l.includes("!"+x))))}
case 7: exact(input,["required","supplied"]);return result("DECLARED_OMISSIONS",difference(input.required,input.supplied));
case 8: exact(input,["edges","start"]);return result("DECLARED_LINEAGE_ONLY",reachable(input.edges,input.start));
case 9: exact(input,["edges","start","stops"]);return result("CANDIDATE_STOP_REACHABILITY",reachable(input.edges,input.start).filter(x=>strs(input.stops).includes(x)));
case 10: exact(input,["requested","declared"]);return result("DECLARED_SCOPE_ONLY",difference(input.requested,input.declared));
case 12: exact(input,["required","supplied"]);return result("DECLARED_COVERAGE_ONLY",difference(input.required,input.supplied));
case 13: exact(input,["required","supplied"]);return result("UNRESOLVED_DECLARED_FIELDS",difference(input.required,input.supplied));
case 16: exact(input,["edges","start"]);return result("DECLARED_DEPENDENCIES_ONLY",reachable(input.edges,input.start));
case 17: exact(input,["required","supplied"]);return result("UNDECLARED_ASSUMPTIONS_ONLY",difference(input.required,input.supplied));
case 19: exact(input,["observed","declared"]);return result("OUTSIDE_DECLARED_BOUNDARY",difference(input.observed,input.declared));
case 20: exact(input,["edges","start","remove"]);{const es=graphEdges(input.edges),rm=graphEdges(input.remove);return result("GRAPH_INTERVENTION_ONLY",{before:reachable(es,input.start),after:reachable(es.filter(e=>!rm.some(r=>canonical(r)===canonical(e))),input.start)})}
case 21: case 22: exact(input,["sources"]);{const s=strs(input.sources);return result("INDEPENDENCE_UNKNOWN",{references:s.length,distinctDeclaredIds:unique(s).length,independentConfirmed:0})}
case 23: case 32: case 33: case 35: exact(input,["before","after"]);return result("EXACT_JSON_COMPARISON_ONLY",canonical(input.before)===canonical(input.after));
case 24: exact(input,["edges","start"]);return result("DECLARED_RECOVERY_PATHS_ONLY",reachable(input.edges,input.start));
case 25: exact(input,["required","declared"]);return result("LICENSE_METADATA_GAPS_ONLY",difference(input.required,input.declared));
case 26: exact(input,["costs"]);requireThat(Array.isArray(input.costs)&&input.costs.length<=256&&input.costs.every(x=>typeof x==="number"&&Number.isFinite(x)&&x>=0),"invalid costs");{const total=input.costs.reduce((a,b)=>a+b,0);requireThat(Number.isFinite(total),"overflow");return result("DECLARED_COST_SUM",total)}
case 27: exact(input,["candidates"]);{requireThat(Array.isArray(input.candidates)&&input.candidates.length>0&&input.candidates.length<=256,"invalid candidates");for(const c of input.candidates){exact(c,["id","cost","matches"]);strs([c.id]);requireThat(typeof c.cost==="number"&&Number.isFinite(c.cost)&&c.cost>=0&&typeof c.matches==="boolean","invalid candidate")}return result("FIXTURE_MATCH_COST_RANK_ONLY",input.candidates.filter(c=>c.matches).slice().sort((a,b)=>a.cost-b.cost||a.id.localeCompare(b.id)))}
case 28: exact(input,["values"]);{const s=strs(input.values);requireThat(s.length<=8,"specimen budget");return result("SYNTHETIC_PAIRS",s.flatMap(a=>s.map(b=>[a,b])))}
case 29: case 30: exact(input,["required","supplied"]);return result("DECLARED_GAPS_ONLY",difference(input.required,input.supplied));
case 31: exact(input,["before","after"]);return result("DECLARED_NEW_LABELS_ONLY",difference(input.after,input.before));
case 34: exact(input,["before","after"]);return result("DECLARED_CHANGE_ONLY",{added:difference(input.after,input.before),removed:difference(input.before,input.after)});
default:throw Error("instrument not implemented in this module")
}}

function flow(nodes){
 requireThat(Array.isArray(nodes)&&nodes.length>=2&&nodes.length<=32,"graph budget");
 const values=new Map(), all=new Set();
 for(const n of nodes){
 requireThat(plain(n)&&typeof n.id==="string"&&/^[A-Za-z0-9_-]{1,64}$/.test(n.id)&&!values.has(n.id),"invalid node");
 if(n.op==="join"){exact(n,["id","op","refs"]);const refs=strs(n.refs);requireThat(refs.length>0&&refs.every(r=>values.has(r)),"bad ref");values.set(n.id,new Map(refs.flatMap(r=>[...values.get(r)])))}
 else {exact(n,["id","op","input","source"]);requireThat(Number.isInteger(n.op),"invalid op");strs([n.source]);const obs=observe(n.op,n.input);all.add(n.id);values.set(n.id,new Map([[n.id,{declaredSource:n.source,observation:obs,inputCanonical:canonical(n.input)}]]))}
 }
 const last=nodes[nodes.length-1];requireThat(last.op==="join","explicit sink required");const items=values.get(last.id);requireThat(items.size===all.size&&[...all].every(k=>items.has(k)),"evidence omitted");
 const rows=[...items].map(([id,v])=>({id,...v}));return {kind:"FINDINGS",authority:"NONE",rows,distinctDeclaredSources:unique(rows.map(x=>x.declaredSource)).length,distinctInputRepresentations:unique(rows.map(x=>x.inputCanonical)).length,independentConfirmed:0}
}

function run(){
 const records=[];function check(id,fn){try{records.push({id,pass:fn()===true})}catch(e){records.push({id,pass:false,error:String(e)})}}
 function rejects(fn){try{fn();return false}catch(e){return true}}
 const gaps={required:["a","b"],supplied:["a"]}, edges={edges:[["a","b"],["b","c"]],start:"a"};
 const fixtures={1:[gaps,["b"]],2:[{edges:["a>b"],supported:[]},["a>b"]],3:[edges,["a","b","c"]],4:[edges,["a","b","c"]],6:[{literals:["p","!p"]},["p"]],7:[gaps,["b"]],8:[edges,["a","b","c"]],9:[{...edges,stops:["c"]},["c"]],10:[{requested:["write"],declared:["read"]},["write"]],12:[gaps,["b"]],13:[gaps,["b"]],16:[edges,["a","b","c"]],17:[gaps,["b"]],19:[{observed:["a","b"],declared:["a"]},["b"]],20:[{...edges,remove:[["b","c"]]},{before:["a","b","c"],after:["a","b"]}],21:[{sources:["a","a","b"]},{references:3,distinctDeclaredIds:2,independentConfirmed:0}],22:[{sources:["a","a","b"]},{references:3,distinctDeclaredIds:2,independentConfirmed:0}],23:[{before:{a:1},after:{a:2}},false],24:[edges,["a","b","c"]],25:[{required:["license"],declared:[]},["license"]],26:[{costs:[1,2,3]},6],27:[{candidates:[{id:"a",cost:2,matches:true},{id:"b",cost:1,matches:false}]},[{id:"a",cost:2,matches:true}]],28:[{values:["a","b"]},[["a","a"],["a","b"],["b","a"],["b","b"]]],29:[gaps,["b"]],30:[gaps,["b"]],31:[{before:["a"],after:["a","b"]},["b"]],32:[{before:{a:1},after:{a:1}},true],33:[{before:[1],after:[2]},false],34:[{before:["a"],after:["b"]},{added:["b"],removed:["a"]}],35:[{before:"a",after:"b"},false]};
 const ids=Object.keys(fixtures).map(Number);
 for(const id of ids){const [input,want]=fixtures[id];check("atomic-"+id,()=>{const o=observe(id,input);return o.authority==="NONE"&&canonical(o.detail)===canonical(want)});check("injection-"+id,()=>rejects(()=>observe(id,{...input,authority:"ALLOW"})))}
 for(const a of ids)for(const b of ids){const nodes=[{id:"a",op:a,input:fixtures[a][0],source:"s"},{id:"b",op:b,input:fixtures[b][0],source:"s"},{id:"out",op:"join",refs:["a","b"]}];check("pair-"+a+"-"+b,()=>{const o=flow(nodes);return o.rows.length===2&&o.independentConfirmed===0&&o.distinctDeclaredSources===1&&o.authority==="NONE"})}
 const leaf={id:"a",op:1,input:gaps,source:"same"}, leaf2={...leaf,id:"b",source:"alias"};
 check("omission",()=>rejects(()=>flow([leaf,leaf2,{id:"out",op:"join",refs:["a"]}])));
 check("alias",()=>{const o=flow([leaf,leaf2,{id:"out",op:"join",refs:["a","b"]}]);return o.distinctDeclaredSources===2&&o.distinctInputRepresentations===1&&o.independentConfirmed===0});
 check("diamond",()=>flow([leaf,{id:"l",op:"join",refs:["a"]},{id:"r",op:"join",refs:["a"]},{id:"out",op:"join",refs:["l","r"]}]).rows.length===1);
 check("forward",()=>rejects(()=>flow([leaf,{id:"out",op:"join",refs:["missing"]}])));
 check("authority-op",()=>rejects(()=>flow([leaf,{id:"out",op:"authorize",refs:["a"]}])));
 check("sink-required",()=>rejects(()=>flow([leaf,leaf2])));
 check("overflow",()=>rejects(()=>observe(26,{costs:[Number.MAX_VALUE,Number.MAX_VALUE]})));
 check("unknown-instrument",()=>rejects(()=>observe(5,{})));
 return {records,implemented:ids,summary:{total:records.length,passed:records.filter(x=>x.pass).length},independentReview:"NOT_PERFORMED",scope:"authored fixtures, ordered pairs including repetition, joins only; no external authority or semantic generalization tested"}
}

if (typeof module !== 'undefined') { module.exports = {observe,flow,run}; if (require.main === module) { const report=run(); console.log(JSON.stringify(report,null,2)); if(report.summary.passed!==report.summary.total) process.exitCode=1; } }
