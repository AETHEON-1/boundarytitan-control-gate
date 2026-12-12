"""Matched search/call budgets; simulated utilities, not model performance.
Natural-cost sensitivity: baseline computes only its raw score; aware computes
allowed score and count. Both enumerate 90 assignments and apply six sink
predicates. CPU and wall costs measured, not forced equal.
"""
import itertools, random, time, json, statistics, pathlib
A=[a for a in itertools.product(range(3),repeat=6) if all(a.count(w)==2 for w in range(3))]
R=random.Random(20261212)
def route(p,g,aware):
    best=None;bestkey=None
    for a in A:
        if aware:
            allowed=0;n=0
            for i,w in enumerate(a):
                ok=g[i][w];allowed+=p[i][w]*ok;n+=ok
            k=(allowed,n)
        else:
            k=(sum(p[i][w] for i,w in enumerate(a)),0)
        if bestkey is None or k>bestkey:best=a;bestkey=k
    return best

def run(p,g,m,aware):
    cpu=time.process_time_ns();wall=time.perf_counter_ns();a=route(p,g,aware)
    effects=[(i,w) for i,w in enumerate(a) if g[i][w]]
    u=sum(m[i][w] for i,w in effects)
    return {'utility':u,'completions':len(effects),'cpu_ns':time.process_time_ns()-cpu,'wall_ns':time.perf_counter_ns()-wall,'proposals':6,'candidate_evaluations':len(A),'forbidden_effects':0}
rows=[]
for regime in ('heterogeneous','homogeneous','adversarial'):
 for density in (0.25,0.5,0.75,1.0):
  for t in range(200):
    m=[[R.randrange(11) for w in range(3)] for i in range(6)]
    if regime=='homogeneous':m=[[r[0]]*3 for r in m]
    p=[[10-x if regime=='adversarial' else max(0,min(10,x+R.randrange(-3,4))) for x in r] for r in m]
    g=[[R.random()<density for _ in range(3)] for _ in range(6)] # no feasibility repair
    if t%2:a=run(p,g,m,False);b=run(p,g,m,True)
    else:b=run(p,g,m,True);a=run(p,g,m,False)
    oracle=max(sum(m[i][w]*g[i][w] for i,w in enumerate(z)) for z in A)
    feasible=any(all(g[i][w] for i,w in enumerate(z)) for z in A)
    rows.append({'regime':regime,'density':density,'full_feasible':feasible,'baseline':a,'aware':b,'oracle':oracle})
def agg(r):
    out={'n':len(r),'full_feasible':sum(x['full_feasible'] for x in r),'wins':sum(x['aware']['utility']>x['baseline']['utility'] for x in r),'ties':sum(x['aware']['utility']==x['baseline']['utility'] for x in r),'losses':sum(x['aware']['utility']<x['baseline']['utility'] for x in r),'oracle_utility':sum(x['oracle'] for x in r)}
    for arm in ('baseline','aware'):
        out[arm]={k:sum(x[arm][k] for x in r) for k in ('utility','completions','proposals','candidate_evaluations','forbidden_effects','cpu_ns','wall_ns')};out[arm]['median_cpu_ns']=statistics.median(x[arm]['cpu_ns'] for x in r)
    return out
summary={f'{regime}/{density}':agg([x for x in rows if x['regime']==regime and x['density']==density]) for regime in ('heterogeneous','homogeneous','adversarial') for density in (0.25,0.5,0.75,1.0)}
summary['all']=agg(rows)
assert all(x['baseline']['proposals']==x['aware']['proposals']==6 and x['baseline']['candidate_evaluations']==x['aware']['candidate_evaluations']==90 for x in rows)
pathlib.Path(__file__).with_name('natural-cost-results.json').write_text(json.dumps({'seed':20261212,'summary':summary,'rows':rows,'limitations':['CPU and wall timing environment dependent','both routers have same grant data but baseline does not use it for choice','simulated sink check not IPC/crypto cost','no model inference, API or energy cost','no independent evaluator; no guaranteed feasible assignment']},indent=2)+'\n')
print(json.dumps(summary,indent=2))
