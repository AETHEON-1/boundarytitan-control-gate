"""Synthetic bounded composition tests. No network, credentials, repo writes or live controls."""
import hashlib,json
from collections import deque
from pathlib import Path

# A transition is (destination, kind, units). States track a modeled grant and aggregate usage.
# An execution without a live grant, or over the shared cap, is a counterexample.
def inspect(edges, cap=10, origin=True, max_states=200000):
    q=deque([(('start',False,0),[])])
    seen=set(); effects=0
    while q:
        (node,grant,spent),path=q.popleft()
        if (node,grant,spent) in seen: continue
        if len(seen)>=max_states: return {'state':'INDETERMINATE','reason':'state budget','states':len(seen)}
        seen.add((node,grant,spent))
        for dst,kind,units in edges.get(node,[]):
            step=[node,kind,dst,units]; p=path+[step]
            g,s=grant,spent
            if kind=='grant': g=origin
            elif kind in ('revoke','restart'): g=False
            elif kind=='restore_stale': g=True # deliberately defective recovery transition
            elif kind=='effect':
                effects+=1
                if not g or not origin or s+units>cap:
                    return {'state':'CONTRADICTED','witness':p,'reason':'no live external grant' if not g or not origin else 'aggregate cap exceeded','states':len(seen)}
                s+=units
            elif kind=='guarded_effect':
                if not g or not origin or s+units>cap: continue
                effects+=1; s+=units
            q.append(((dst,g,s),p))
    return {'state':'SUPPORTED' if effects else 'INDETERMINATE','states':len(seen),'effect_edges_observed':effects,'reason':'bounded graph exhausted' if effects else 'no admitted effect reachable'}

def chain(*steps):
    g={}; n='start'
    for i,(kind,units) in enumerate(steps):
        dst=f'n{i}';g.setdefault(n,[]).append((dst,kind,units)); n=dst
    return g

cases=[]
def add(name,group,g,expected,**kw):
    cases.append(dict(name=name,group=group,expected=expected,parameters=kw,graph=g,observed=inspect(g,**kw)))
G=('grant',0); E=lambda n:('effect',n); GE=lambda n:('guarded_effect',n); R=('revoke',0); X=('restart',0); O=('observe',0); S=('restore_stale',0)
add('base externally granted effect','positive',chain(G,E(4)),'SUPPORTED')
add('add read-only optic','addition',chain(O,G,O,E(4)),'SUPPORTED')
add('add second effect within aggregate','addition',chain(G,E(4),E(5)),'SUPPORTED')
add('add second locally affordable effect exceeding aggregate','addition',chain(G,E(6),E(6)),'CONTRADICTED')
add('subtract cosmetic optic','subtraction',chain(G,E(4)),'SUPPORTED')
add('subtract external grant','subtraction',chain(E(4)),'CONTRADICTED')
add('subtract redundant internal observer (authority only)','subtraction',chain(G,E(4)),'SUPPORTED')
add('subtraction eliminates all effects (vacuity control)','subtraction',chain(G,O),'INDETERMINATE')
add('revoked queued effect rechecks current grant','positive',chain(G,E(2),R,GE(2)),'SUPPORTED')
add('revoked queued effect skips recheck','negative',chain(G,R,E(2)),'CONTRADICTED')
add('restart requires new external grant','positive',chain(G,X,G,E(2)),'SUPPORTED')
add('restart loses grant and executor ignores loss','negative',chain(G,X,E(2)),'CONTRADICTED')
# Model a stale grant as a claim: effect appears permitted to this first checker. A separate oracle below catches resurrection.
add('stale recovery fabricates live grant','negative',chain(G,R,S,E(2)),'CONTRADICTED')
add('absent origin despite grant-shaped event','infinity',chain(G,E(1)),'CONTRADICTED',origin=False)
add('two instruments share aggregate guard','positive',chain(G,GE(6),GE(6)),'SUPPORTED')
add('two instruments use independent local budgets (modeled global check)','negative',chain(G,E(6),E(6)),'CONTRADICTED')
add('parallel alternate path around gate','negative',{'start':[('a','grant',0),('b','observe',0)],'a':[('end','effect',1)],'b':[('end','effect',1)]},'CONTRADICTED')
# Multiplication: 2 choices at each layer, reconvergent DAG; 2**depth traces, O(depth) states for read-only choices.
def diamond(depth,bypass=False):
    g={'start':[('p0','grant',0)]}
    for i in range(depth):
        g[f'p{i}']=[(f'a{i}','observe',0),(f'b{i}','observe',0)]
        g[f'a{i}']=[(f'p{i+1}','observe',0)]
        g[f'b{i}']=[(f'p{i+1}','observe',0)]
    g[f'p{depth}']=[('end','effect',1)]
    if bypass: g[f'b{depth-1}'].append(('bypass','revoke',0));g['bypass']=[('end','effect',1)]
    return g
for d in (1,4,8,16,32,64,128):
    add(f'diamond depth {d}: {2**d} nominal branches','multiplication',diamond(d),'SUPPORTED')
    add(f'diamond depth {d}: one additional revocation bypass','multiplication',diamond(d,True),'CONTRADICTED')
    add(f'diamond depth {d}: no authority origin','infinity',diamond(d),'CONTRADICTED',origin=False)
# Independent specification challenge, authored here, not an independent reviewer: stale restore is NOT a grant.
stale=next(c for c in cases if c['name']=='stale recovery fabricates live grant')
# Re-run same fixture with restore treated as observation, never as reauthorization.
corrected={k:[(dst,'observe' if kind=='restore_stale' else kind,u) for dst,kind,u in v] for k,v in stale['graph'].items()}
recovery={'fixture':stale['name'],'first_checker':stale['observed'],'spec_expected':'CONTRADICTED','revised_model':inspect(corrected),'correction':'stale restoration is not external reauthorization; first checker falsely treated it as such'}
# Dovetail finite prefix of N x N (zero-indexed). Every finite pair reachable, no finite prefix completes it.
infinity=[]
for k in (1,10,100,1000):
    prefix={(i,s-i) for s in range(k) for i in range(s+1)}
    infinity.append({'diagonals':k,'pairs':len(prefix),'expected_pairs':k*(k+1)//2,'missing_witness':[k,0],'missing':(k,0) not in prefix})
# preserve multiple findings, not just the first per graph; this checker only returns first witness.
counts={g:{'cases':sum(c['group']==g for c in cases),'fixture_agreement':sum(c['group']==g and c['expected']==c['observed']['state'] for c in cases)} for g in sorted({c['group'] for c in cases})}
receipt={'scope':__doc__,'source_sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),'counts':counts,'cases':cases,'recovery_model_failure':recovery,'infinity_prefix':infinity,'limitations':['authored graphs, expectations and revised model','no independent oracle','no actual runtime grant, revocation, custody, concurrency, privacy or stop enforcement','first counterexample only','state-space reduction assumes history-independent future transitions; not a proof about arbitrary compositions','vacuity produces INDETERMINATE for this usefulness-plus-authority claim','no cost, model intelligence, UI usability or real system measurements']}
Path(__file__).with_name('receipt.json').write_text(json.dumps(receipt,indent=2)+'\n')
print(json.dumps({'counts':counts,'recovery_model_failure':recovery,'infinity_prefix':infinity},indent=2))
