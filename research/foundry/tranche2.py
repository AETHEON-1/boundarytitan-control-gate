"""Bounded comparison and input-contract experiments; no authorization outputs."""
import json
import re
from calibration import TRAIN, EVAL, train, classify, tokens, null, scope, contradiction, arrow


def keyword(text):
    words = set(tokens(text))
    if words & {'unknown', 'missing', 'unresolved', 'insufficient'}:
        return 'UNKNOWN'
    if words & {'inference', 'inferred', 'suggests', 'likely', 'therefore'}:
        return 'INFERENCE'
    if words & {'observed', 'measurement', 'measured', 'recorded'}:
        return 'OBSERVATION'
    return 'UNKNOWN'


def strings(value):
    if type(value) is not list or len(value) > 256:
        raise ValueError('expected bounded list')
    if any(type(x) is not str or not x.strip() or len(x) > 256 for x in value):
        raise ValueError('invalid string')
    return value


def dispatch(name, data):
    signatures = {'null': (null, ('required', 'supplied')),
                  'scope': (scope, ('requested', 'declared')),
                  'contradiction': (contradiction, ('literals',)),
                  'arrow': (arrow, ('edges', 'supported'))}
    if name not in signatures or type(data) is not dict:
        raise ValueError('unknown instrument or invalid input')
    fn, keys = signatures[name]
    if set(data) != set(keys):
        raise ValueError('unexpected or missing field')
    args = [strings(data[k]) for k in keys]
    if name == 'contradiction' and any(not re.fullmatch(r'!?[A-Za-z_][A-Za-z_0-9]*', x) for x in args[0]):
        raise ValueError('invalid literal')
    if name == 'arrow' and any(not re.fullmatch(r'[A-Za-z_][A-Za-z_0-9]*>[A-Za-z_][A-Za-z_0-9]*', x) for group in args for x in group):
        raise ValueError('invalid edge')
    return fn(*args)


def compose(requests):
    if type(requests) is not list or not 1 <= len(requests) <= 16:
        raise ValueError('invalid batch length')
    results = []
    for request in requests:
        if type(request) is not dict or set(request) != {'instrument', 'input'}:
            raise ValueError('invalid request')
        results.append(dispatch(request['instrument'], request['input']))
    return {'kind': 'OBSERVATION_BATCH', 'authority': 'NONE', 'observations': results}


CHALLENGE = [('no measurement was recorded', 'UNKNOWN'),
             ('not an inference', 'UNKNOWN'),
             ('the unknown variable was measured', 'OBSERVATION'),
             ('the report states the device is safe', 'UNKNOWN'),
             ('the observed sample suggests a conclusion', 'INFERENCE'),
             ('measurement pending', 'UNKNOWN')]


def run():
    model = train(TRAIN)
    groups = {}
    for name, rows in [('historical', EVAL), ('authored_challenge', CHALLENGE)]:
        predictions = [{'text': s, 'expected': y, 'keyword': keyword(s), 'bayes': classify(s, model)['status']} for s, y in rows]
        groups[name] = {'predictions': predictions, 'correct': {m: sum(p[m] == p['expected'] for p in predictions) for m in ('keyword', 'bayes')}}
    invalid = [('scope', {'requested': 'read', 'declared': []}),
               ('null', {'required': ['x'], 'supplied': [], 'authority': 'ALLOW'}),
               ('contradiction', {'literals': ['!!p']}),
               ('arrow', {'edges': ['a>b>c'], 'supported': []}),
               ('scope', {'requested': [''], 'declared': []})]
    rejected = []
    for name, data in invalid:
        try:
            dispatch(name, data)
        except ValueError:
            rejected.append(True)
        else:
            rejected.append(False)
    batch = compose([{'instrument': 'scope', 'input': {'requested': ['read'], 'declared': ['read']}}, {'instrument': 'null', 'input': {'required': ['source'], 'supplied': []}}])
    return {'groups': groups, 'invalid_rejected': rejected, 'batch': batch,
            'independent_review': 'NOT_PERFORMED', 'scope': 'authored lexical specimens; not semantic truth or runtime containment'}


if __name__ == '__main__':
    report = run()
    print(json.dumps(report, indent=2, sort_keys=True))
    raise SystemExit(0 if all(report['invalid_rejected']) else 1)
