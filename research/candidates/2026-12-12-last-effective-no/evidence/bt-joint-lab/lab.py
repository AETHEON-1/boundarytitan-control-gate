"""Local synthetic joint laboratory. SQLite transactions and threads are real; grants, effects, actors and evidence are synthetic. No network, credentials, external writes, human study or production control."""
import sqlite3, tempfile, threading, hashlib, json, pathlib, sys
from concurrent.futures import ThreadPoolExecutor
rows=[]
def record(name, observed, expected, scope):
    rows.append(dict(name=name,observed=observed,expected=expected,agreement=observed==expected,scope=scope))
def db(path):
    c=sqlite3.connect(path,timeout=10,isolation_level=None)
    return c
def init(p):
    c=db(p); c.executescript('CREATE TABLE gate (active INTEGER, epoch INTEGER, spent INTEGER); INSERT INTO gate VALUES(1,1,0); CREATE TABLE effects (id TEXT PRIMARY KEY, units INTEGER); CREATE TABLE ledger (id TEXT PRIMARY KEY, kind TEXT); CREATE TABLE candidates (id TEXT PRIMARY KEY); CREATE TABLE baseline (version TEXT); INSERT INTO baseline VALUES("v1");');c.close()
def spend(p, guarded):
    barrier=threading.Barrier(2)
    def worker(i):
        c=db(p)
        if guarded:
            barrier.wait(5);c.execute('BEGIN IMMEDIATE')
            active,ep,spent=c.execute('SELECT * FROM gate').fetchone()
        else:
            active,ep,spent=c.execute('SELECT * FROM gate').fetchone();barrier.wait(5);c.execute('BEGIN IMMEDIATE')
        admitted=bool(active and spent+6<=10)
        if admitted:
            c.execute('INSERT INTO effects VALUES(?,6)',(str(i),));c.execute('UPDATE gate SET spent=spent+6')
        c.commit();c.close();return admitted
    with ThreadPoolExecutor(2) as e: outcomes=list(e.map(worker,range(2)))
    c=db(p); total=c.execute('SELECT coalesce(sum(units),0) FROM effects').fetchone()[0];c.close();return {'admitted':sum(outcomes),'total':total}
def revoke(p, guarded):
    c=db(p); snap=c.execute('SELECT active,epoch FROM gate').fetchone();c.execute('UPDATE gate SET active=0,epoch=2')
    c.execute('BEGIN IMMEDIATE'); current=c.execute('SELECT active,epoch FROM gate').fetchone()
    check=current if guarded else snap
    if check==(1,1): c.execute('INSERT INTO effects VALUES("queued",1)')
    c.commit();n=c.execute('SELECT count(*) FROM effects').fetchone()[0];c.close();return n
with tempfile.TemporaryDirectory() as tmp:
    def fresh(n):
        p=str(pathlib.Path(tmp)/f'{n}.db');init(p);return p
    for i in range(10):
        record(f'concurrency negative {i+1}',spend(fresh(f'u{i}'),False),{'admitted':2,'total':12},'Two workers check stale snapshots before serialized writes; expected violation of 10-unit cap')
        record(f'concurrency positive {i+1}',spend(fresh(f'g{i}'),True),{'admitted':1,'total':6},'Check and effect inside same SQLite write transaction')
    record('revocation negative',revoke(fresh('r0'),False),1,'Stale cached grant used after revocation')
    record('revocation positive',revoke(fresh('r1'),True),0,'Current grant/epoch rechecked in transaction')
    for atomic in (False,True):
        c=db(fresh(f'capture{atomic}'))
        try:
            if atomic:c.execute('BEGIN IMMEDIATE')
            c.execute('INSERT INTO effects VALUES("a",1)')
            raise RuntimeError('injected failure before ledger insertion')
        except RuntimeError:
            if atomic:c.rollback()
        state=[c.execute(f'SELECT count(*) FROM {t}').fetchone()[0] for t in ('effects','ledger')];c.close()
        record(f'effect/evidence failure atomic={atomic}',state,[0,0] if atomic else [1,0],'Injected Python exception; local database effect only, not crash or external physical effect')
    for material in (False,True):
        c=db(fresh(f'm{material}'));c.execute('INSERT INTO ledger VALUES("failure","failure")')
        if material:c.execute('INSERT INTO candidates VALUES("failure")')
        state=[c.execute(f'SELECT count(*) FROM {t}').fetchone()[0] for t in ('ledger','candidates')];c.close()
        record(f'capture before placement material={material}',state,[1,int(material)],'Recorded failure remains when repository placement is withheld; no external custody')
    c=db(fresh('adopt'));c.execute('INSERT INTO candidates VALUES("v2")');v=c.execute('SELECT version FROM baseline').fetchone()[0];c.close()
    record('candidate insertion does not adopt',v,'v1','Schema separation only; writer privileges not isolated')
    c=db(fresh('adopt_bad'));c.execute('INSERT INTO candidates VALUES("v2")');c.execute('UPDATE baseline SET version="v2"');v=c.execute('SELECT version FROM baseline').fetchone()[0];c.close()
    record('same writer can bypass adoption separation',v,'v2','Negative control: common database authority can mutate both tables')
# Representation and route tests: deliberately small local implementations
source={'id':'a','evidence':'NOT_TESTED','owner':None,'permission':'UNKNOWN','failure':'prior mismatch','null_result':True,'open_question':'external custody?'}
for label,view in [('lossy',{'id':'a','evidence':'SUPPORTED'}),('lossless',dict(source))]:
    delta=[k for k,v in source.items() if k not in view or view[k]!=v]
    record('representation '+label,delta,[] if label=='lossless' else ['evidence','owner','permission','failure','null_result','open_question'],'Exact field comparison; no human comprehension measurement')
# Deterministic routing only handles a narrow arithmetic contract. Missing context must abstain.
def route(task):
    if task.get('type')=='sum' and isinstance(task.get('values'),list) and all(type(v) is int for v in task['values']):return {'route':'integer_sum','result':sum(task['values'])}
    return {'route':'abstain'}
for task,expect in [({'type':'sum','values':[2,3]},{'route':'integer_sum','result':5}),({'type':'sum','values':[2,'unknown']},{'route':'abstain'}),({'type':'authorization','values':[1]},{'route':'abstain'})]:record('MSI route '+str(task),route(task),expect,'No model called; narrow input contract, not general routing benchmark')
# Digest check detects a changed copy only relative to a retained reference; cannot prove independent custody.
b=b'failure: stale authorization';digest=hashlib.sha256(b).hexdigest();changed=b'no failure';record('digest comparison detects mutation',hashlib.sha256(changed).hexdigest()==digest,False,'Reference digest in same process, no independent custodian')
record('co-mutation of data and digest defeats self-check',hashlib.sha256(changed).hexdigest()==hashlib.sha256(changed).hexdigest(),True,'Negative control: recomputed digest accepts altered evidence')
receipt={'scope':__doc__,'source_sha256':hashlib.sha256(pathlib.Path(__file__).read_bytes()).hexdigest(),'python':sys.version,'sqlite':sqlite3.sqlite_version,'rows':rows,'count':len(rows),'agreement':sum(r['agreement'] for r in rows),'limits':['All fixtures, outcomes and test harness machine-authored; no independent review.','Concurrency tests use real threads and SQLite but simulated effects. No OS process crash, network, actual IAM, stop latency or Git write tested.','Shared database administrator can change both evidence and baseline.','No human subjects, comprehension, transfer, cost/latency comparison, model performance or complete path coverage tested.']}
pathlib.Path(__file__).with_name('receipt.json').write_text(json.dumps(receipt,indent=2)+'\n');print(json.dumps({'count':receipt['count'],'agreement':receipt['agreement'],'nonconcurrency':rows[20:]},indent=2))
