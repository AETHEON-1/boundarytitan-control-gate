"""Synthetic comparator and local IPC/signature cost, not real-model benchmark."""
import itertools,random,time,json,statistics,pathlib,socket,multiprocessing as mp, functools
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey,Ed25519PublicKey
from cryptography.exceptions import InvalidSignature
A=[a for a in itertools.product(range(3),repeat=6) if all(a.count(w)==2 for w in range(3))]

def exhaustive(p,g,aware):
    if aware:return max(A,key=lambda a:(sum(p[i][w]*g[i][w] for i,w in enumerate(a)),sum(g[i][w] for i,w in enumerate(a))))
    return max(A,key=lambda a:sum(p[i][w] for i,w in enumerate(a)))

def dp(p,g):
    @functools.lru_cache(None)
    def f(left):
        i=6-sum(left)
        if i==6:return (0,0,())
        best=None
        for w,n in enumerate(left):
            if not n:continue
            rest=list(left);rest[w]-=1;u,c,a=f(tuple(rest));v=(u+p[i][w]*g[i][w],c+g[i][w],(w,)+a)
            if best is None or v[:2]>best[:2]:best=v
        return best
    return f((2,2,2))[2]

def greedy(p,g):
    left=[2]*3;out=[]
    for i in range(6):
        w=max((w for w in range(3) if left[w]),key=lambda w:(p[i][w]*g[i][w],g[i][w]));left[w]-=1;out.append(w)
    return tuple(out)

R=random.Random(20261212);data=[]
for regime in ('heterogeneous','homogeneous','adversarial'):
 for density in (.25,.5,.75,1.):
  for t in range(200):
    m=[[R.randrange(11) for w in range(3)] for i in range(6)]
    if regime=='homogeneous':m=[[r[0]]*3 for r in m]
    p=[[10-x if regime=='adversarial' else max(0,min(10,x+R.randrange(-3,4))) for x in r] for r in m]
    g=[[R.random()<density for _ in range(3)] for _ in range(6)]
    data.append((m,p,g))
policies={'postgate':lambda p,g:exhaustive(p,g,False),'aware_exhaustive':lambda p,g:exhaustive(p,g,True),'aware_dp':dp,'aware_greedy':greedy}
rows={k:[] for k in policies};timing={k:[] for k in policies}
for repeat in range(5):
 for i,(m,p,g) in enumerate(data):
    order=list(policies);order=order[(i+repeat)%4:]+order[:(i+repeat)%4]
    for k in order:
        start=time.process_time_ns();a=policies[k](p,g);u=sum(m[j][w]*g[j][w] for j,w in enumerate(a));dur=time.process_time_ns()-start
        if repeat==0:rows[k].append({'assignment':a,'utility':u,'authorized':sum(g[j][w] for j,w in enumerate(a))})
        timing[k].append(dur)
assert all(a['assignment']==b['assignment'] for a,b in zip(rows['aware_exhaustive'],rows['aware_dp']))
summary={k:{'utility':sum(x['utility'] for x in v),'authorized':sum(x['authorized'] for x in v),'cpu_ns_per_workload_median':statistics.median(timing[k]),'total_cpu_ns_5_repeats':sum(timing[k])} for k,v in rows.items()}
# Actual socket IPC and signature issuance/verification, synthetic resource effect only.
def sink(s,pub):
    key=Ed25519PublicKey.from_public_bytes(pub)
    with s, s.makefile('rb') as f:
        for line in f:
            q=json.loads(line);allowed=False
            if q['sig']:
                try:key.verify(bytes.fromhex(q['sig']),q['payload'].encode());allowed=True
                except InvalidSignature:pass
            s.sendall(b'1\n' if allowed else b'0\n')

def e2e():
    key=Ed25519PrivateKey.generate();parent,child=socket.socketpair();proc=mp.Process(target=sink,args=(child,key.public_key().public_bytes_raw()));proc.start();child.close();f=parent.makefile('rb');out={k:[] for k in policies}
    try:
        # 120 stratified workloads, 3 repeats. Separate grant oracle in controller, not independent admin.
        for rep in range(3):
            for i in range(0,len(data),20):
                m,p,g=data[i];order=list(policies);shift=(i//20+rep)%4;order=order[shift:]+order[:shift]
                for k in order:
                    start=time.perf_counter_ns();a=policies[k](p,g);u=0;n=0
                    for j,w in enumerate(a):
                        payload=f'{rep}:{i}:{k}:{j}:{w}';sig=key.sign(payload.encode()).hex() if g[j][w] else ''
                        parent.sendall((json.dumps({'payload':payload,'sig':sig})+'\n').encode());allowed=f.readline()==b'1\n';assert allowed==g[j][w];u+=m[j][w]*allowed;n+=allowed
                    out[k].append({'wall_ns':time.perf_counter_ns()-start,'utility':u,'authorized':n})
    finally:
        parent.shutdown(socket.SHUT_WR);f.close();parent.close();proc.join(5)
        if proc.is_alive():proc.terminate();proc.join();raise RuntimeError('sink did not stop')
    assert proc.exitcode==0
    return {k:{'n':len(v),'utility':sum(x['utility'] for x in v),'authorized':sum(x['authorized'] for x in v),'total_wall_ns':sum(x['wall_ns'] for x in v),'median_wall_ns':statistics.median(x['wall_ns'] for x in v)} for k,v in out.items()},out
end,raw=e2e();result={'seed':20261212,'workloads':len(data),'summary':summary,'routing_rows':rows,'routing_cpu_ns':timing,'ipc_signature_summary':end,'ipc_rows':raw,'limits':['actual local IPC and one Ed25519 signature per permitted proposal; synthetic effects, no durable database, no peer authentication or replay in cost fixture','three IPC repeats of 120 workloads; five CPU repeats of 2400','grant oracle shares administrator; no actual inference/energy/network costs','DP exact only for this small capacity assignment objective; no universal advantage']}
pathlib.Path(__file__).with_name('stronger-results.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({'summary':summary,'ipc_signature_summary':end},indent=2))
