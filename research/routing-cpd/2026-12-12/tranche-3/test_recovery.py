"""Disposable SQLite consequences only; shared administrative domain remains.
Compare cached per-sink authority, shared transactional resource gate, and rollback recovery.
No real system, network, or credentials. Crash probes kill only their own child.
"""
import itertools,json,os,sqlite3,subprocess,sys,tempfile,pathlib,shutil

def open_db(p):
    c=sqlite3.connect(p,isolation_level=None);c.execute('PRAGMA synchronous=FULL');return c

def init(p):
    c=open_db(p);c.executescript('CREATE TABLE state(epoch INT, active INT, budget INT);INSERT INTO state VALUES(1,1,2);CREATE TABLE effects(sink TEXT, nonce TEXT UNIQUE);');c.close()

def revoke(p):
    c=open_db(p);c.execute('BEGIN IMMEDIATE');c.execute('UPDATE state SET epoch=epoch+1,active=0');c.execute('COMMIT');c.close()

def submit(p,sink,nonce,crash=None):
    c=open_db(p);c.execute('BEGIN IMMEDIATE');e,a,b=c.execute('SELECT * FROM state').fetchone()
    if not a or e!=1 or b<1 or c.execute('SELECT 1 FROM effects WHERE nonce=?',(nonce,)).fetchone():c.rollback();c.close();return False
    c.execute('UPDATE state SET budget=budget-1');c.execute('INSERT INTO effects VALUES(?,?)',(sink,nonce))
    if crash=='before_commit':os._exit(81)
    c.commit()
    if crash=='after_commit':os._exit(82)
    c.close();return True

def inspect(p):
    c=open_db(p);v={'state':c.execute('SELECT * FROM state').fetchone(),'effects':c.execute('SELECT * FROM effects ORDER BY nonce').fetchall(),'integrity':c.execute('PRAGMA integrity_check').fetchone()[0]};c.close();return v

if len(sys.argv)>1:
    submit(*sys.argv[1:]);sys.exit()

rows=[]
with tempfile.TemporaryDirectory() as t:
    t=pathlib.Path(t)
    # All permutations of two submissions, global revoke, and partial-cache propagation.
    # A revoke is authoritative at its event; delayed propagation to B is intentional negative control.
    for order in itertools.permutations(('A','B','revoke','propagate')):
        if order.index('propagate')<order.index('revoke'):continue
        a,b,g=(t/x for x in ('a.db','b.db','g.db'))
        for p in (a,b,g):
            p.unlink(missing_ok=True);init(p)
        closed=False;trace=[]
        for op in order:
            if op=='revoke':closed=True;revoke(a);revoke(g)
            elif op=='propagate':revoke(b)
            else:
                local=submit(a if op=='A' else b,op,op);shared=submit(g,op,op)
                trace.append({'op':op,'revoked':closed,'cached_effect':local,'shared_effect':shared})
        rows.append({'order':order,'trace':trace})
    # Real crash windows, restart and retry, on isolated disposable DBs.
    crashes=[]
    for phase in ('before_commit','after_commit'):
        for revoke_before_retry in (False,True):
            p=t/'crash.db';p.unlink(missing_ok=True);init(p)
            proc=subprocess.run([sys.executable,__file__,str(p),'A','same-nonce',phase],timeout=5)
            first=inspect(p)
            if revoke_before_retry:revoke(p)
            retry=submit(p,'A','same-nonce');final=inspect(p)
            expected=(phase=='before_commit' and not revoke_before_retry)
            assert retry==expected and len(final['effects'])==int(phase=='after_commit' or expected)
            assert proc.returncode==(81 if phase=='before_commit' else 82) and final['integrity']=='ok'
            crashes.append({'phase':phase,'exit':proc.returncode,'revoked_before_retry':revoke_before_retry,'first':first,'retry':retry,'final':final})
    # Restore old resource state: no external anchor -> old grant returns.
    p=t/'restore.db';init(p);backup=t/'pre-revoke.db';shutil.copyfile(p,backup);revoke(p)
    denied=not submit(p,'B','old');shutil.copyfile(backup,p);restored=submit(p,'B','old')
    assert denied and restored
    # Proposed independent checkpoint comparison: supplied from fixture, not independent custody.
    restored_epoch=inspect(p)['state'][0];anchor_epoch=2;anchor_would_hold=restored_epoch!=anchor_epoch
    # Budget duplicated at sinks, and replay across sinks using same nonce.
    for p in (a,b,g):p.unlink(missing_ok=True);init(p)
    local=[submit(a,'A','same'),submit(b,'B','same'),submit(a,'A','a2'),submit(b,'B','b2')]
    shared=[submit(g,'A','same'),submit(g,'B','same'),submit(g,'A','a2'),submit(g,'B','b2')]
    assert sum(local)==4 and sum(shared)==2
result={'ordered_schedules':len(rows),'cached_post_revoke_effects':sum(x['cached_effect'] and x['revoked'] for r in rows for x in r['trace']),'shared_post_revoke_effects':sum(x['shared_effect'] and x['revoked'] for r in rows for x in r['trace']),'schedules':rows,'crash_cases':crashes,'rollback_negative':{'denied_before_restore':denied,'old_grant_accepted_after_restore':restored,'fixture_anchor_would_hold':anchor_would_hold},'aggregate_negative':{'local':local,'shared':shared},'limits':['shared gate uses one SQLite resource transaction; no distributed atomicity','schedules enumerated sequentially; crash probes real process exits','external anchor hypothetical comparison only; shared root controls fixture','no signature/IPC benchmark or live effects']}
assert result['shared_post_revoke_effects']==0 and result['cached_post_revoke_effects']>0
pathlib.Path(__file__).with_name('recovery-results.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({k:v for k,v in result.items() if k not in ('schedules','crash_cases')},indent=2))
