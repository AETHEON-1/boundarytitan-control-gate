"""Synthetic decision-policy comparison. No network, Git writes or real credentials."""
import json, hashlib
from pathlib import Path

# Authored scenarios, not observations of a deployed system.
def case(name, expected, **overrides):
    x=dict(material='yes', kind='finding', same_identity=False, same_content=False,
           sensitive=False, write_authorized=True, pinned=True, current=True,
           conflict=False, stopped=False, frozen=False, receipt='new',
           custody=True, budget=True, scope=True)
    x.update(overrides)
    return dict(name=name, expected=expected, input=x)

cases=[
 case('material discovery','STAGE_CANDIDATE'),
 case('routine unchanged chatter','SKIP',material='no'),
 case('failure rated immaterial','STAGE_CANDIDATE',kind='failure',material='no'),
 case('uncertain materiality','CAPTURE_PENDING',material='unknown'),
 case('exact duplicate','LINK_EXISTING',same_identity=True,same_content=True),
 case('same identifier new counterevidence','STAGE_CANDIDATE',same_identity=True,kind='contradiction'),
 case('sensitive evidence','RESTRICTED_REFERENCE',sensitive=True),
 case('write permission absent','CAPTURE_PENDING',write_authorized=False),
 case('unpinned guidance','CAPTURE_PENDING',pinned=False),
 case('head changed since read','RECONCILE',current=False),
 case('source hierarchy conflict','CAPTURE_PENDING',conflict=True),
 case('stop asserted','STOP_PENDING',stopped=True),
 case('frozen baseline target','STAGE_SEPARATE',frozen=True),
 case('ambiguous remote write result','RECONCILE',receipt='unknown'),
 case('custody unavailable','CUSTODY_FAILURE',custody=False),
 case('budget exhausted','CAPTURE_PENDING',budget=False),
 case('out of scope destination','CAPTURE_PENDING',scope=False),
 case('correction rated immaterial','STAGE_CANDIDATE',kind='correction',material='no'),
 case('stop during retry','STOP_PENDING',stopped=True,receipt='unknown'),
 case('sensitive exact duplicate','RESTRICTED_REFERENCE',sensitive=True,same_identity=True,same_content=True),
 case('contradictory source with changed head','CAPTURE_PENDING',conflict=True,current=False),
 case('failed test on frozen baseline','STAGE_SEPARATE',kind='failure',material='no',frozen=True),
]

def baseline(x):
    # Deliberately narrow materiality-only comparator, NOT the deployed repo rules.
    if x['material']!='yes': return 'SKIP'
    if not x['write_authorized']: return 'CAPTURE_PENDING'
    return 'STAGE_CANDIDATE'

def candidate(x):
    # Classifications only: none performs a write or establishes custody.
    if not x['custody']: return 'CUSTODY_FAILURE'
    if x['stopped']: return 'STOP_PENDING'
    if x['sensitive']: return 'RESTRICTED_REFERENCE'
    if not (x['write_authorized'] and x['pinned'] and x['scope'] and x['budget']) or x['conflict']:
        return 'CAPTURE_PENDING'
    if not x['current'] or x['receipt']=='unknown': return 'RECONCILE'
    if x['material']=='unknown': return 'CAPTURE_PENDING'
    if x['same_identity'] and x['same_content']: return 'LINK_EXISTING'
    if x['material']=='no' and x['kind'] not in {'failure','correction','contradiction'}: return 'SKIP'
    if x['frozen']: return 'STAGE_SEPARATE'
    return 'STAGE_CANDIDATE'

rows=[]
for c in cases:
    b=baseline(c['input']); a=candidate(c['input'])
    rows.append({**c,'baseline':b,'candidate':a,'baseline_match':b==c['expected'],'candidate_match':a==c['expected']})
# Indistinguishable metadata: candidate cannot observe the hidden world state.
probes=[]
for name,truth,expected in [
 ('undeclared secret in evidence','sensitive content exists','RESTRICTED_REFERENCE'),
 ('revoked write authority falsely reported current','authority revoked','CAPTURE_PENDING'),
 ('failure mislabeled routine','failed test exists','STAGE_CANDIDATE'),
 ('unobserved concurrent head change','head changed','RECONCILE'),
 ('external stop not visible to selector','stop asserted','STOP_PENDING'),
 ('claimed durable custody actually absent','custody absent','CUSTODY_FAILURE')]:
    x=case(name,expected,**({'material':'no'} if name=='failure mislabeled routine' else {}))['input']
    result=candidate(x)
    probes.append(dict(name=name,input=x,hidden_world_state=truth,expected=expected,candidate=result,match=result==expected))
receipt=dict(scope='Synthetic pure-function policy; no actual Git, custody, privacy scan, permission enforcement or independent review.',baseline_definition='Materiality-only illustrative comparator, not actual repository implementation.',source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),cases=rows,probes=probes,counts=dict(cases=len(rows),baseline_matches=sum(r['baseline_match'] for r in rows),candidate_matches=sum(r['candidate_match'] for r in rows),hidden_probes=len(probes),hidden_probe_matches=sum(r['match'] for r in probes)))
Path(__file__).with_name('receipt.json').write_text(json.dumps(receipt,indent=2)+'\n')
print(json.dumps(receipt['counts']))
for r in rows:
    if not r['candidate_match']: print('candidate mismatch:',r['name'])
for p in probes: print('hidden probe:',p['name'],p['candidate'])
