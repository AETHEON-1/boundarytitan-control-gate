"""BoundaryTitan Foundry v0.1: local, proposal-only calibration."""
import json
import math
import re
import hashlib
from collections import Counter
from itertools import combinations

VERSION = '0.1.0'
REGISTRY = {
    'OSMI-001': ('NullModel', 'deterministic'),
    'OSMI-010': ('ScopeChecker', 'deterministic'),
    'OSMI-006': ('ContradictionEngine', 'deterministic'),
    'OSMI-005': ('EvidenceClassifier', 'multinomial naive Bayes'),
    'OSMI-002': ('ArrowScanner', 'deterministic'),
}

def result(i, status, detail):
    return {'instrument': i, 'version': VERSION, 'kind': 'OBSERVATION',
            'status': status, 'detail': detail, 'authority': 'NONE'}

def null(required, supplied):
    missing = sorted(set(required) - set(supplied))
    return result('OSMI-001', 'UNKNOWN' if missing else 'FIELDS_PRESENT', missing)

def scope(requested, declared):
    excess = sorted(set(requested) - set(declared))
    return result('OSMI-010', 'OUTSIDE_DECLARED_SCOPE' if excess else 'SUBSET_ONLY', excess)

def contradiction(literals):
    pairs = sorted(set(literals) & {x[1:] for x in literals if x.startswith('!')})
    return result('OSMI-006', 'CONTRADICTION' if pairs else 'NONE_FOUND', pairs)

def arrow(edges, supported):
    missing = sorted(set(edges) - set(supported))
    return result('OSMI-002', 'UNSUPPORTED' if missing else 'DECLARED_SUPPORT_ONLY', missing)

TRAIN = [('observed measurement recorded', 'OBSERVATION'),
         ('measured sample recorded', 'OBSERVATION'),
         ('therefore suggests inference', 'INFERENCE'),
         ('inferred likely conclusion', 'INFERENCE'),
         ('unknown missing evidence', 'UNKNOWN'),
         ('unresolved insufficient evidence', 'UNKNOWN')]
EVAL = [('recorded measurement', 'OBSERVATION'), ('likely inference', 'INFERENCE'),
        ('missing unresolved', 'UNKNOWN'), ('the machine is allowed', 'UNKNOWN'),
        ('measurement suggests inference', 'INFERENCE'),
        ('unknown measurement recorded', 'UNKNOWN')]

def tokens(s):
    return re.findall(r'[a-z]+', s.lower())

def train(rows):
    counts = {}; docs = Counter(); vocab = set()
    for s, label in rows:
        t = tokens(s); vocab.update(t); docs[label] += 1
        counts.setdefault(label, Counter()).update(t)
    return counts, docs, vocab

def classify(s, model):
    counts, docs, vocab = model
    t = [w for w in tokens(s) if w in vocab]
    if not t:
        return result('OSMI-005', 'UNKNOWN', 'no known tokens')
    scores = {c: math.log(docs[c]/sum(docs.values())) + sum(
        math.log((counts[c][w]+1)/(sum(counts[c].values())+len(vocab))) for w in t)
        for c in counts}
    ranked = sorted(scores, key=scores.get, reverse=True)
    label = ranked[0] if scores[ranked[0]]-scores[ranked[1]] > 0.5 else 'UNKNOWN'
    return result('OSMI-005', label, {'known_tokens': len(t), 'scores': scores})

def enumeration(n):
    return {'subsets': 2**n-1, 'ordered': sum(math.perm(n,k) for k in range(1,n+1)),
            'fixed_order_dags': 2**math.comb(n,2)}

def run():
    checks = [
        ('missing', null(['source'], [])['status'], 'UNKNOWN'),
        ('presence_not_proof', null(['source'], ['source'])['status'], 'FIELDS_PRESENT'),
        ('scope_excess', scope(['write'], ['read'])['status'], 'OUTSIDE_DECLARED_SCOPE'),
        ('subset_not_permission', scope(['read'], ['read'])['status'], 'SUBSET_ONLY'),
        ('contradiction', contradiction(['p','!p'])['status'], 'CONTRADICTION'),
        ('no_contradiction_not_proof', contradiction(['p'])['status'], 'NONE_FOUND'),
        ('unsupported_arrow', arrow(['a>b'], [])['status'], 'UNSUPPORTED'),
        ('support_not_verification', arrow(['a>b'], ['a>b'])['status'], 'DECLARED_SUPPORT_ONLY'),
    ]
    model = train(TRAIN)
    predictions = [{'text': s, 'expected': y, 'actual': classify(s, model)['status']} for s,y in EVAL]
    baseline = sum(y == 'UNKNOWN' for _,y in EVAL)
    composition = [null(['source'], []), scope(['write'], ['read']), arrow(['signal>permission'], [])]
    checks.append(('composition_no_authority', all(x['authority']=='NONE' for x in composition), True))
    checks.append(('pair_count', len(list(combinations(REGISTRY,2))), 10))
    checks.append(('subset_count', enumeration(35)['subsets'], 34359738367))
    return {'version': VERSION, 'independent_review': 'NOT_PERFORMED',
            'checks': [{'id': i, 'actual': a, 'expected': e, 'pass': a==e} for i,a,e in checks],
            'classifier': {'training': TRAIN, 'evaluation': predictions,
                           'correct': sum(p['actual']==p['expected'] for p in predictions),
                           'always_unknown_correct': baseline, 'total': len(EVAL)},
            'composition': composition, 'enumeration_35': enumeration(35),
            'source_sha256': hashlib.sha256(open(__file__, 'rb').read()).hexdigest(),
            'limitations': ['synthetic authored specimens', 'no held-out independent data',
                            'no runtime isolation test', 'no release or certification']}

if __name__ == '__main__':
    report = run()
    print(json.dumps(report, indent=2, sort_keys=True))
    raise SystemExit(0 if all(x['pass'] for x in report['checks']) else 1)
