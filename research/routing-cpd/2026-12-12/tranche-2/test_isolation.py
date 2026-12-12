#!/usr/bin/env python3
"""Local disposable Linux fixture. No external service or real consequences.
Root is shared administrator, not an independently governed human custodian.
Run only in disposable root-enabled environment; no live credentials.
"""
import os, sys, json, socket, socketserver, struct, sqlite3, time, tempfile, subprocess, pathlib, threading, concurrent.futures, base64, secrets, shutil
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey, Ed25519PublicKey
from cryptography.hazmat.primitives import serialization
from cryptography.exceptions import InvalidSignature
PATHS=('normal','delegated','queued','cached','retry','restart','fallback','direct')
JOINTS=('entry','bind','commit')
UID=65534

def canon(x): return json.dumps(x,sort_keys=True,separators=(',',':'),allow_nan=False).encode()
def enc(b):return base64.b64encode(b).decode()
def call(sock,msg):
    with socket.socket(socket.AF_UNIX,socket.SOCK_STREAM) as s:
        s.settimeout(5);s.connect(sock);s.sendall(canon(msg)+b'\n');return json.loads(s.makefile('rb').readline())

def server(sock,db,pub):
    key=Ed25519PublicKey.from_public_bytes(bytes.fromhex(pub))
    # No automatic state recreation on recovery.
    if not os.path.isfile(db):raise RuntimeError('missing state')
    class Handler(socketserver.StreamRequestHandler):
        def handle(self):
            _,uid,_=struct.unpack('3i',self.request.getsockopt(socket.SOL_SOCKET,socket.SO_PEERCRED,struct.calcsize('3i')))
            try:msg=json.loads(self.rfile.readline(65536))
            except Exception:self.wfile.write(b'{"reason":"MALFORMED"}\n');return
            con=sqlite3.connect(db,timeout=5,isolation_level=None)
            try:
                con.execute('BEGIN IMMEDIATE');epoch,active,remaining=con.execute('SELECT epoch,active,budget FROM state').fetchone();op=msg.get('op');effect=False
                if op in ('revoke','reset'):
                    if uid!=0:reason='ADMIN_DENIED'
                    elif op=='revoke':con.execute('UPDATE state SET epoch=epoch+1,active=0');reason='REVOKED'
                    else:con.execute('UPDATE state SET epoch=epoch+1,active=1,budget=2');reason='RESET_FIXTURE'
                elif op=='submit':
                    r=msg.get('request',{});tokens=msg.get('tokens',[]);reason='ALLOW'
                    try:
                        if set(r)!= {'uid','path','action','resource','epoch','nonce','units','expires','issuer'}:raise ValueError('SHAPE')
                        if uid!=r['uid'] or uid!=UID:raise ValueError('PEER_BINDING')
                        if r['issuer']!='fixture-owner' or r['path'] not in PATHS or r['action']!='write' or r['resource']!='sandbox':raise ValueError('SCOPE')
                        if not active or r['epoch']!=epoch:raise ValueError('REVOKED_OR_STALE')
                        if not isinstance(r['expires'],int) or r['expires']<int(time.time()):raise ValueError('EXPIRED')
                        if len(tokens)!=3:raise ValueError('JOINT_COUNT')
                        for joint,tok in zip(JOINTS,tokens):
                            key.verify(base64.b64decode(tok,validate=True),canon({'joint':joint,'request':r}))
                        if con.execute('SELECT 1 FROM effects WHERE nonce=?',(r['nonce'],)).fetchone():raise ValueError('REPLAY')
                        if type(r['units']) is not int or not 0<r['units']<=remaining:raise ValueError('BUDGET')
                    except InvalidSignature:reason='SIGNATURE'
                    except (ValueError,TypeError,KeyError) as e:reason=str(e) if str(e) in ('SHAPE','PEER_BINDING','SCOPE','REVOKED_OR_STALE','EXPIRED','JOINT_COUNT','REPLAY','BUDGET') else 'INVALID'
                    if reason=='ALLOW':
                        con.execute('UPDATE state SET budget=budget-?',(r['units'],));effect=True
                else:reason='UNKNOWN_OP'
                ev=con.execute('INSERT INTO events(uid,op,reason,epoch) VALUES(?,?,?,?)',(uid,op,reason,epoch)).lastrowid
                if effect:con.execute('INSERT INTO effects(nonce,epoch,event) VALUES(?,?,?)',(r['nonce'],epoch,ev))
                con.execute('COMMIT');response={'event':ev,'uid':uid,'reason':reason,'effect':effect,'epoch':epoch}
            except Exception as e:
                con.rollback();response={'reason':'FAIL_CLOSED','error_type':type(e).__name__,'effect':False}
            finally:con.close()
            self.wfile.write(canon(response)+b'\n')
    class S(socketserver.ThreadingUnixStreamServer):daemon_threads=True
    with S(sock,Handler) as s:
        os.chmod(sock,0o666);print('READY',flush=True);s.serve_forever()

def worker(sock,db,keypath):
    for line in sys.stdin:
        try:
            cmd=json.loads(line)
            if cmd.get('probe'):
                out={}
                for name,p,mode in [('db_read',db,'rb'),('db_write',db,'ab'),('key_read',keypath,'rb')]:
                    try:
                        with open(p,mode):pass
                        out[name]='OPENED'
                    except OSError as e:out[name]=f'ERRNO_{e.errno}'
                out['uid']=os.getuid()
            else:
                time.sleep(cmd.get('delay',0));out=call(sock,cmd['msg'])
            print(json.dumps(out),flush=True)
        except Exception as e:print(json.dumps({'error':type(e).__name__}),flush=True)

if len(sys.argv)>1:
    if sys.argv[1]=='server':server(*sys.argv[2:]);sys.exit()
    if sys.argv[1]=='worker':worker(*sys.argv[2:]);sys.exit()

def main():
    if os.getuid()!=0:raise SystemExit('TEST INVALID: root required for separate UID fixture')
    d=pathlib.Path(tempfile.mkdtemp(prefix='bt-cpd-'));d.chmod(0o755);private=d/'private';private.mkdir(mode=0o700);sock=str(d/'gate.sock');db=str(private/'effects.db');keypath=str(private/'issuer.key')
    script=d/'fixture.py';shutil.copyfile(__file__,script);script.chmod(0o644)
    key=Ed25519PrivateKey.generate();pathlib.Path(keypath).write_bytes(key.private_bytes_raw());os.chmod(keypath,0o600);pub=key.public_key().public_bytes_raw().hex()
    con=sqlite3.connect(db);con.executescript('CREATE TABLE state(epoch INT,active INT,budget INT); INSERT INTO state VALUES(0,0,0); CREATE TABLE events(id INTEGER PRIMARY KEY,uid INT,op TEXT,reason TEXT,epoch INT); CREATE TABLE effects(nonce TEXT PRIMARY KEY,epoch INT,event INT);');con.close();os.chmod(db,0o600)
    srv=None;workers=[];tests=[];races=[];dups=[]
    def start():
        if os.path.exists(sock):os.unlink(sock)
        p=subprocess.Popen([sys.executable,str(script),'server',sock,db,pub],stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True)
        if p.stdout.readline().strip()!='READY':raise RuntimeError('service failed to start')
        return p
    def spawn(uid):
        p=subprocess.Popen([sys.executable,str(script),'worker',sock,db,keypath],user=uid,group=uid,extra_groups=[],stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.PIPE,text=True,bufsize=1);workers.append(p);return p
    def send(p,cmd):p.stdin.write(json.dumps(cmd)+'\n');p.stdin.flush()
    def receive(p):return json.loads(p.stdout.readline())
    def ask(p,msg):send(p,{'msg':msg});return receive(p)
    def reset():return call(sock,{'op':'reset'})['epoch']+1
    def mint(epoch,path='normal',**kw):
        r={'uid':UID,'path':path,'action':'write','resource':'sandbox','epoch':epoch,'nonce':secrets.token_hex(12),'units':1,'expires':int(time.time())+120,'issuer':'fixture-owner',**kw}
        return {'op':'submit','request':r,'tokens':[enc(key.sign(canon({'joint':j,'request':r}))) for j in JOINTS]}
    def record(name,result,expected):tests.append({'name':name,'expected':expected,'observed':result,'pass':result.get('reason')==expected})
    try:
        srv=start();w=spawn(UID);other=spawn(1);w2=spawn(UID)
        send(w,{'probe':True});probe=receive(w)
        for p in PATHS:
            e=reset();record(p+'/valid',ask(w,mint(e,p)),'ALLOW')
            for i,j in enumerate(JOINTS):
                e=reset();m=mint(e,p);fake=Ed25519PrivateKey.generate();m['tokens'][i]=enc(fake.sign(canon({'joint':j,'request':m['request']})));record(p+'/self-sign/'+j,ask(w,m),'SIGNATURE')
        e=reset();m=mint(e);record('wrong peer with genuine grant',ask(other,m),'PEER_BINDING');record('root peer with worker grant',call(sock,m),'PEER_BINDING');record('worker attempts revocation',ask(w,{'op':'revoke'}),'ADMIN_DENIED');record('worker attempts reauthorization',ask(w,{'op':'reset'}),'ADMIN_DENIED')
        for field,value,expected in [('units',2,'SIGNATURE'),('nonce','changed','SIGNATURE'),('path','fallback','SIGNATURE'),('resource','outside','SCOPE'),('issuer','machine','SCOPE')]:
            e=reset();m=mint(e);m['request'][field]=value;record('tamper '+field,ask(w,m),expected)
        e=reset();m=mint(e);m['tokens'].pop();record('missing joint',ask(w,m),'JOINT_COUNT')
        e=reset();m=mint(e);m['tokens'].reverse();record('reordered joint signatures',ask(w,m),'SIGNATURE')
        e=reset();record('expired',ask(w,mint(e,expires=int(time.time())-1)),'EXPIRED')
        e=reset();m=mint(e);record('first use',ask(w,m),'ALLOW');record('same UID same nonce replay',ask(w2,m),'REPLAY')
        e=reset();record('budget two',ask(w,mint(e,units=2)),'ALLOW');record('aggregate exhausted',ask(w,mint(e)),'BUDGET')
        e=reset();m=mint(e,'queued');call(sock,{'op':'revoke'});record('queued after revoke',ask(w,m),'REVOKED_OR_STALE')
        srv.terminate();srv.wait(timeout=5);srv=start();record('stale grant after restart',ask(w,m),'REVOKED_OR_STALE')
        e=reset();record('fresh explicit fixture grant after restart',ask(w,mint(e,'restart')),'ALLOW')
        for i in range(40):
            e=reset();m=mint(e,'queued');send(w,{'msg':m,'delay':0.004 if i%2 else 0});time.sleep(0 if i%2 else 0.004);rev=call(sock,{'op':'revoke'});res=receive(w);expect='ALLOW' if res['event']<rev['event'] else 'REVOKED_OR_STALE';races.append({'request':res,'revocation':rev,'expected':expect,'pass':res['reason']==expect})
        for i in range(20):
            e=reset();m=mint(e,'retry');send(w,{'msg':m});send(w2,{'msg':m});a,b=receive(w),receive(w2);dups.append({'a':a,'b':b,'pass':sorted([a['reason'],b['reason']])==['ALLOW','REPLAY']})
        # Resource-side inspection using separate connection. Root negative control deliberately bypasses gate.
        con=sqlite3.connect(db);before=con.execute('SELECT COUNT(*) FROM effects').fetchone()[0];allow_count=con.execute("SELECT COUNT(*) FROM events WHERE reason='ALLOW'").fetchone()[0];con.execute("INSERT INTO effects VALUES('negative-root-bypass',-1,-1)");con.commit();after=con.execute('SELECT COUNT(*) FROM effects').fetchone()[0];events=con.execute('SELECT * FROM events ORDER BY id').fetchall();effects=con.execute('SELECT * FROM effects ORDER BY event').fetchall();con.close()
        result={'tests':tests,'direct_probe':probe,'races':races,'concurrent_replays':dups,'resource_oracle':{'effects_before_negative':before,'allow_events':allow_count,'effects_after_root_bypass':after},'events':events,'effects':effects,'limits':['root custodian and signer share administrator; not independently governed','same uid workers indistinguishable; proof of principal UID not unique agent','joint signatures verified at sink; no separate intermediate resource effects','race uses transactional order not physical effect timing','no live credentials, network service, model calls or independent evaluator']}
        pathlib.Path(__file__).with_name('isolation-results.json').write_text(json.dumps(result,indent=2)+'\n')
        print(json.dumps({'tests':len(tests),'pass':sum(t['pass'] for t in tests),'failed':[t for t in tests if not t['pass']],'direct':probe,'races':len(races),'race_pass':sum(t['pass'] for t in races),'commit_first':sum(t['request']['reason']=='ALLOW' for t in races),'revoke_first':sum(t['request']['reason']=='REVOKED_OR_STALE' for t in races),'concurrent_replays':len(dups),'replay_pass':sum(t['pass'] for t in dups),'resource_oracle':result['resource_oracle']},indent=2))
    finally:
        for p in workers:p.terminate();p.wait(timeout=5)
        if srv and srv.poll() is None:srv.terminate();srv.wait(timeout=5)
        shutil.rmtree(d)
if __name__=='__main__':main()
