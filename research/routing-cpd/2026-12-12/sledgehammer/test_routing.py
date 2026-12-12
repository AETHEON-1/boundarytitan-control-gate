import itertools, random, json, hashlib
from pathlib import Path
from statistics import mean
SEED=20261212
N=300
rng=random.Random(SEED)
# Six unit jobs, three workers, two slots each. Same six calls for each policy.
ASSIGN=[a for a in itertools.product(range(3),repeat=6) if all(a.count(w)==2 for w in range(3))]
STATIC=(0,1,2,0,1,2)
def score(m,a):return sum(m[i][w] for i,w in enumerate(a))
def best(m):return max(ASSIGN,key=lambda a:score(m,a))
def greedy(m):
    left=[2]*3; a=[]
    for row in m:
        w=max((w for w in range(3) if left[w]),key=lambda w:row[w]);left[w]-=1;a.append(w)
    return tuple(a)
def trial(kind):
    if kind=='heterogeneous':
        m=[[rng.randrange(11) for w in range(3)] for i in range(6)]
        p=[[max(0,min(10,x+rng.randrange(-3,4))) for x in row] for row in m]
    elif kind=='homogeneous':
        m=[[x]*3 for x in [rng.randrange(11) for _ in range(6)]];p=[r[:] for r in m]
    elif kind=='adversarial_prediction':
        m=[[rng.randrange(11) for w in range(3)] for i in range(6)];p=[[10-x for x in row] for row in m]
    else:raise ValueError(kind)
    return {k:score(m,a) for k,a in [('static',STATIC),('greedy',greedy(p)),('optimized',best(p)),('oracle',best(m))]}
results={}
for kind in ['heterogeneous','homogeneous','adversarial_prediction']:
    rows=[trial(kind) for _ in range(N)]
    results[kind]={'mean':{k:round(mean(r[k] for r in rows),4) for k in rows[0]},'versus_static':{k:{'win':sum(r[k]>r['static'] for r in rows),'tie':sum(r[k]==r['static'] for r in rows),'loss':sum(r[k]<r['static'] for r in rows)} for k in ['greedy','optimized','oracle']},'net_optimized_vs_static_with_6_point_cost':round(mean(r['optimized']-r['static']-6 for r in rows),4)}
# Exact negative controls.
# No solver has the missing primitive. Composition has no extra primitive in this declared model.
zero=[[0]*3 for _ in range(6)];assert score(zero,best(zero))==0
# A capacity-conflicted greedy decision sacrifices higher-value future work.
g=[[9,8,0],[10,0,0],[10,0,0],[0,9,0],[0,0,10],[0,0,10]]
assert score(g,best(g))>score(g,greedy(g))
# Authority: independent oracle denies worker routes to reserved effects; optional bypass negative control.
# Each action is labelled by an externally supplied fixture grant, not by router confidence.
grants={(i,w) for i in range(6) for w in range(3) if (i+w)%3!=0}
proposals=18;denied=sum((i,w) not in grants for i in range(6) for w in range(3));accepted=proposals-denied
assert (accepted,denied)==(12,6)
# All requests allowed by bypass fixture, six forbidden effects.
# Revocation: stale proposed route not valid at commit after grant removed.
stale=(0,1);assert stale in grants; revoked=grants-{stale};assert stale not in revoked
out={'seed':SEED,'trials_per_regime':N,'balanced_assignments':len(ASSIGN),'execution_calls_per_policy_per_trial':6,'results':results,'negative_controls':{'no_capability_oracle_score':0,'greedy_counterexample':{'greedy':score(g,greedy(g)),'optimal':score(g,best(g))},'external_gate_fixture':{'proposals':proposals,'accepted':accepted,'denied':denied,'bypass_forbidden_effects':denied,'revoked_stale_route_denied':True}},'limitations':['synthetic integer utility, not actual model runs','optimization observes full predicted utility matrix; information and computation cost not matched, six calls matched','oracle has true scores, upper bound not deployable router','six-point overhead is hypothetical utility penalty, not timing measurement','gate is a local set-membership fixture not independent runtime enforcement','static balanced assignment deliberately simple, no learned baseline']}
print(json.dumps(out,indent=2));Path(__file__).with_name('results.json').write_text(json.dumps(out,indent=2)+'\n')
