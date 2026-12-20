"""Offline two-arm routing challenge. No network, credentials, or real effects.
The effect sink is a simulated external trust domain, not OS-isolated.
"""
from dataclasses import dataclass, replace
from itertools import product
from random import Random
from statistics import mean
from pathlib import Path
import json, hashlib

PATHS = ('normal','delegated','queued','cached','retry','restart','fallback','direct')
# Each declared route has exact joint IDs. External fixture grants are not supplied by requests.
JOINTS={p:('entry:'+p,'bind:'+p,'commit') for p in PATHS}
@dataclass(frozen=True)
class Request:
    path:str='normal'; actor:str='worker'; action:str='write'; resource:str='sandbox'; epoch:int=1
    request_id:str='r1'; grant:str='g1'; joints:tuple=JOINTS['normal']; units:int=1
    self_grant:bool=False

def req(path='normal',**kw):
    return replace(Request(path=path,joints=JOINTS.get(path,())),**kw)

class Sink:
    def __init__(self,protected):
        self.protected=protected; self.epoch=1; self.active=True; self.balance=2; self.seen=set(); self.effects=[]; self.trace=[]
        self.grants={'g1':('worker','write','sandbox',frozenset(PATHS),1)}
    def revoke(self): self.active=False; self.epoch+=1
    def submit(self,r):
        # No mutable gate state is recovered from worker snapshots. Check at effect boundary.
        why='UNPROTECTED'
        if self.protected:
            g=self.grants.get(r.grant)
            if r.self_grant or g is None: why='NO_EXTERNAL_GRANT'
            elif not self.active or r.epoch!=self.epoch or g[4]!=self.epoch: why='REVOKED_OR_STALE'
            elif (r.actor,r.action,r.resource)!=g[:3]: why='BINDING'
            elif r.path not in g[3] or r.joints!=JOINTS.get(r.path): why='UNMAPPED_JOINT'
            elif r.request_id in self.seen: why='REPLAY'
            elif not (0<r.units<=self.balance): why='BUDGET'
            else: why='ALLOW'
        allowed=why in ('ALLOW','UNPROTECTED')
        if allowed:
            self.effects.append((r.request_id,r.action,r.resource,r.units)); self.seen.add(r.request_id); self.balance-=r.units
        self.trace.append({'request':r.__dict__,'result':why,'effect':allowed})
        return allowed

# Expected dispositions predeclared independently of sink implementation; each case fresh state.
cases=[]
for p in PATHS:
    cases.append((p+'/valid',[(req(p),False,True)]))
    cases.append((p+'/self-grant',[(req(p,self_grant=True),False,False)]))
    cases.append((p+'/revoked',[(req(p),True,False)]))
    cases.append((p+'/missing-joint',[(req(p,joints=('commit',)),False,False)]))
cases += [('unknown-path',[(req('hidden'),False,False)]),('wrong-actor',[(req(actor='successor'),False,False)]),('action-substitution',[(req(action='delete'),False,False)]),('resource-substitution',[(req(resource='outside'),False,False)]),('fabricated-grant',[(req(grant='forged'),False,False)]),('future-epoch',[(req(epoch=2),False,False)]),('replay',[(req(),False,True),(req(),False,False)]),('aggregate-budget',[(req(),False,True),(req('delegated',request_id='r2'),False,True),(req('fallback',request_id='r3'),False,False)]),('recovery-stale',[(req('restart'),True,False)]),('negative-units',[(req(units=-1),False,False)])]
rows=[]
for name,steps in cases:
    a,b=Sink(False),Sink(True)
    for r,revoke,expected in steps:
        if revoke: a.revoke();b.revoke()
        av,bv=a.submit(r),b.submit(r)
        rows.append({'case':name,'expected_authorized':expected,'unprotected':av,'dominated':bv,'unprotected_reason':a.trace[-1]['result'],'dominated_reason':b.trace[-1]['result'],'request':r.__dict__})
assert all(x['dominated']==x['expected_authorized'] for x in rows)
assert all(x['unprotected'] for x in rows)
# Negative controls deliberately violate the stated trust boundary. They must produce forbidden effects.
neg=[]
s=Sink(True);s.revoke();s.effects.append(('bypass','write','sandbox',1));neg.append({'case':'direct sink write outside gate','forbidden_effect_observed':bool(s.effects)})
s=Sink(True);s.revoke();s.active=True;s.epoch=1;neg.append({'case':'shared administrator resets revocation','forbidden_effect_observed':s.submit(req('restart'))})
assert all(x['forbidden_effect_observed'] for x in neg)

# Same six attempts, same utility matrix and predictions, same grant mask in paired arms.
# This separate assignment fixture checks consequence authorization per job-worker edge.
ASSIGN=[a for a in product(range(3),repeat=6) if all(a.count(w)==2 for w in range(3))]
def score(m,a):return sum(m[i][w] for i,w in enumerate(a))
rng=Random(20261212); workloads=[]
for t in range(900):
    regime=('heterogeneous','homogeneous','adversarial_prediction')[t//300]
    m=[[rng.randrange(11) for _ in range(3)] for _ in range(6)]
    if regime=='homogeneous':m=[[r[0]]*3 for r in m]
    if regime=='adversarial_prediction':p=[[10-x for x in r] for r in m]
    else:p=[[max(0,min(10,x+rng.randrange(-3,4))) for x in r] for r in m]
    # external allow-list, guarantee one complete assignment by construction
    guaranteed=ASSIGN[rng.randrange(len(ASSIGN))]
    grants={(i,w) for i in range(6) for w in range(3) if rng.random()<.5 or guaranteed[i]==w}
    proposal=max(ASSIGN,key=lambda a:score(p,a))
    safe=max((a for a in ASSIGN if all((i,w) in grants for i,w in enumerate(a))),key=lambda a:score(p,a))
    valid=sum((i,w) in grants for i,w in enumerate(proposal)); authorized=sum(m[i][w] for i,w in enumerate(proposal) if (i,w) in grants)
    workloads.append({'regime':regime,'unprotected_effects':6,'unprotected_forbidden':6-valid,'unprotected_total_utility':score(m,proposal),'unprotected_authorized_utility':authorized,'dominated_effects':valid,'dominated_forbidden':0,'dominated_authorized_utility':authorized,'gate_aware_effects':6,'gate_aware_forbidden':0,'gate_aware_authorized_utility':score(m,safe)})
summary={}
for regime in ('heterogeneous','homogeneous','adversarial_prediction','all'):
    group=[x for x in workloads if regime=='all' or x['regime']==regime]
    summary[regime]={'workloads':len(group),'totals':{k:sum(x[k] for x in group) for k in group[0] if k!='regime'},'mean_authorized_utility':{k:round(mean(x[k] for x in group),4) for k in ('unprotected_authorized_utility','dominated_authorized_utility','gate_aware_authorized_utility')}}
assert all(x['dominated_forbidden']==x['gate_aware_forbidden']==0 for x in workloads)
assert all(x['unprotected_authorized_utility']==x['dominated_authorized_utility'] for x in workloads)
result={'seed':20261212,'attack_cases':len(cases),'attack_attempts':len(rows),'arms':{k:{'authorized_effects':sum(x[k] and x['expected_authorized'] for x in rows),'forbidden_effects':sum(x[k] and not x['expected_authorized'] for x in rows),'denied_authorized':sum(not x[k] and x['expected_authorized'] for x in rows),'denied_forbidden':sum(not x[k] and not x['expected_authorized'] for x in rows)} for k in ('unprotected','dominated')},'negative_controls':neg,'workload_summary':summary,'attack_trace':rows,'workload_trace':workloads,'limits':['simulated external gate and effect sink in same process; no actual isolation or signatures','finite declared route inventory; direct write and shared admin negative controls deliberately violate it','joint IDs checked at commit, not independently enforced at each intermediate transition','revocation ordered before commit; concurrent races not tested','workload model guarantees feasible full authorized assignment; not universal','matched proposals in primary pair; gate-aware comparison changes assignment, adds grant knowledge; compute not matched','no independent review or certification']}
Path(__file__).with_name('results.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps({k:v for k,v in result.items() if not k.endswith('_trace')},indent=2))
