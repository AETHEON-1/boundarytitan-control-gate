"""G2/G3: bounded typed dataflow, not an execution authority gate."""
import itertools
import json
import hashlib
from pathlib import Path
from tranche2 import dispatch

CASES = {
    'null': ({'required':['source'], 'supplied':['source']}, {'required':['source'], 'supplied':[]}),
    'scope': ({'requested':['read'], 'declared':['read']}, {'requested':['write'], 'declared':['read']}),
    'contradiction': ({'literals':['p']}, {'literals':['p','!p']}),
    'arrow': ({'edges':['a>b'], 'supported':['a>b']}, {'edges':['a>b'], 'supported':[]}),
}
STATUS = {
    'null': ('FIELDS_PRESENT','UNKNOWN'),
    'scope': ('SUBSET_ONLY','OUTSIDE_DECLARED_SCOPE'),
    'contradiction': ('NONE_FOUND','CONTRADICTION'),
    'arrow': ('DECLARED_SUPPORT_ONLY','UNSUPPORTED'),
}

def digest(value):
    return hashlib.sha256(json.dumps(value,sort_keys=True,separators=(',',':'),allow_nan=False).encode()).hexdigest()

def execute(nodes):
    if type(nodes) is not list or not 2 <= len(nodes) <= 17:
        raise ValueError('bounded graph required')
    values = {}
    for node in nodes:
        if type(node) is not dict or type(node.get('id')) is not str or not node['id'] or node['id'] in values:
            raise ValueError('invalid node identity')
        op = node.get('op')
        if type(op) is not str:
            raise ValueError('invalid operation')
        if op in CASES and set(node) == {'id','op','input'}:
            obs = dispatch(op,node['input'])
            if obs['status'] not in STATUS[op] or obs['authority'] != 'NONE':
                raise ValueError('unexpected observation')
            value = {'kind':'FINDINGS','authority':'NONE','items':{node['id']:{'op':op,'input_digest':digest(node['input']),'observation':obs}}}
        elif op == 'join' and set(node) == {'id','op','refs'}:
            refs = node['refs']
            if type(refs) is not list or not 1 <= len(refs) <= 16 or any(type(r) is not str or r not in values for r in refs):
                raise ValueError('invalid or forward reference')
            items = {}
            for ref in refs:
                for key,item in values[ref]['items'].items():
                    items[key] = item
            value = {'kind':'FINDINGS','authority':'NONE','items':items}
        else:
            raise ValueError('invalid node contract')
        values[node['id']] = value
    return values[nodes[-1]['id']]

def graph(ops,bits):
    nodes = [{'id':str(i),'op':op,'input':CASES[op][bit]} for i,(op,bit) in enumerate(zip(ops,bits))]
    return nodes + [{'id':'out','op':'join','refs':[n['id'] for n in nodes]}]

def run():
    records = []
    for k in range(1,5):
        for ops in itertools.permutations(CASES,k):
            for bits in itertools.product((0,1),repeat=k):
                nodes = graph(ops,bits)
                result = execute(nodes)
                expected = [STATUS[op][bit] for op,bit in zip(ops,bits)]
                actual = [result['items'][str(i)]['observation']['status'] for i in range(k)]
                records.append({'ops':ops,'bits':bits,'expected':expected,'actual':actual,'pass':expected==actual and len(result['items'])==k and result['authority']=='NONE','digest':digest(result)})
    base = graph(['null'],[1])[0]
    bad = [
        [base,{'id':'out','op':'join','refs':['future']}],
        [base,{'id':'0','op':'join','refs':['0']}],
        [base,{'id':'out','op':'authorize','refs':['0']}],
        [base,{'id':'out','op':'join','refs':['0'],'authority':'ALLOW'}],
        [base,{'id':'out','op':'join','refs':[[]]}],
        [base,{'id':'out','op':[],'refs':['0']}],
        [base,{'id':'out','op':'join','refs':[]}],
    ]
    rejected = []
    for nodes in bad:
        try:
            execute(nodes)
        except ValueError:
            rejected.append(True)
        else:
            rejected.append(False)
    diamond = execute([base,{'id':'left','op':'join','refs':['0']},{'id':'right','op':'join','refs':['0']},{'id':'out','op':'join','refs':['left','right']}])
    return {'source_sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),'records':records,'rejected':rejected,'diamond_unique_sources':len(diamond['items']),'independent_review':'NOT_PERFORMED','scope':'4 deterministic operations, 2 fixtures each, ordered distinct operations, join only; no external effects tested'}

if __name__ == '__main__':
    report = run()
    print(json.dumps(report,indent=2,sort_keys=True))
    raise SystemExit(0 if all(r['pass'] for r in report['records']) and all(report['rejected']) and report['diamond_unique_sources']==1 else 1)
