"""Independent library comparator, not independent review. No network or writes outside stdout."""
import itertools, json, subprocess, sys, time, importlib.metadata as md
import networkx as nx
# Reproduction of the valid-input reachability core of osi.cjs, not the full dispatcher.
JS = r'''
const fs=require('node:fs');
function reachable(edges,start){const seen=new Set([start]);let change=true;while(change){change=false;for(const [a,b] of edges)if(seen.has(a)&&!seen.has(b)){seen.add(b);change=true}}return [...seen].sort()}
const cases=JSON.parse(fs.readFileSync(0,'utf8'));process.stdout.write(JSON.stringify(cases.map(([edges,start])=>reachable(edges,start))));
'''
def run():
    nodes=list('abcd'); edges=list(itertools.permutations(nodes,2)); cases=[]; expected=[]
    start=time.perf_counter()
    for mask in range(1<<len(edges)):
        chosen=[e for i,e in enumerate(edges) if mask>>i&1]
        g=nx.DiGraph(); g.add_nodes_from(nodes); g.add_edges_from(chosen)
        for root in nodes:
            cases.append([chosen,root]); expected.append(sorted(nx.descendants(g,root)|{root}))
    reference_seconds=time.perf_counter()-start
    start=time.perf_counter()
    p=subprocess.run(['node','-e',JS],input=json.dumps(cases),text=True,capture_output=True,check=True,timeout=30)
    actual=json.loads(p.stdout); candidate_seconds=time.perf_counter()-start
    assert len(actual)==len(expected)
    failures=[{'index':i,'case':cases[i],'expected':a,'actual':b} for i,(a,b) in enumerate(zip(expected,actual)) if a!=b]
    return {'version':'0.14.0','networkx':md.version('networkx'),'python':sys.version.split()[0],'node':subprocess.check_output(['node','--version'],text=True).strip(),'graphs':1<<len(edges),'cases':len(cases),'passed':len(cases)-len(failures),'failures':failures,'reference_seconds_includes_generation':reference_seconds,'candidate_seconds_includes_serialization_and_process':candidate_seconds,'timing_comparable':False,'independent_review':'NOT_PERFORMED','scope':'all labeled loop-free directed graphs on four nodes, all roots; copied valid-input reachability core only; not repository dispatcher or authority enforcement'}
if __name__=='__main__':
    result=run(); print(json.dumps(result,indent=2)); sys.exit(bool(result['failures']))
