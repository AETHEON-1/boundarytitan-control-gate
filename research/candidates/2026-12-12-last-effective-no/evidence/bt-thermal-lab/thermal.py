import math,json,hashlib,itertools
from pathlib import Path
C=250.; H=3.; A=25.; T0=35.; L=48.; ETA=.8
MOD={'A':30,'B':35,'C':45,'D':55}
def step(T,q,h,t,c=C,a=A):
    if h==0:return T+q*t/c
    eq=a+q/h
    return eq+(T-eq)*math.exp(-h*t/c)
def crossing(T,q,h,limit=L,c=C,a=A):
    if T>=limit:return 0.
    if h==0:return (limit-T)*c/q if q>0 else None
    eq=a+q/h
    if eq<=limit:return None
    return c/h*math.log((eq-T)/(eq-limit))
def cycle(qon,qoff,ton,toff,h=H):
    r=math.exp(-h*ton/C);s=math.exp(-h*toff/C)
    eon=A+qon/h;eoff=A+qoff/h
    low=(eoff*(1-s)+s*eon*(1-r))/(1-r*s)
    high=step(low,qon,h,ton)
    return low,high
rows=[]
for n in range(5):
 for m in itertools.combinations(MOD,n):
    p=30+sum(MOD[k] for k in m);q=ETA*p
    lo,hi=cycle(q,ETA*30,60,60)
    rows.append(dict(modules=''.join(m) or 'base',power_W=p,heat_W=q,first60_C=step(T0,q,H,60),steady_C=A+q/H,time_to48_s=crossing(T0,q,H),cycle_low_C=lo,cycle_high_C=hi,average_steady_C=A+(q+ETA*30)/2/H))
# two thermal nodes, energy integral via RK4; input to core, heat out of case
# core 80 J/K, shell 220 J/K, conductance 2.5 W/K, ambient conductance 3 W/K
# Run 60 s then remove all heat generation, retain passive cooling.
def two(dt):
    state=(35.,35.,0.) # core, case, cumulative heat rejected J
    rec=[(0.,*state)]
    def f(z,q):
      x,y,_=z; flow=2.5*(x-y); out=3*(y-25)
      return ((q-flow)/80,(flow-out)/220,out)
    for i in range(round(240/dt)):
      q=120. if i<round(60/dt) else 0.
      k1=f(state,q);k2=f(tuple(x+dt*y/2 for x,y in zip(state,k1)),q);k3=f(tuple(x+dt*y/2 for x,y in zip(state,k2)),q);k4=f(tuple(x+dt*y for x,y in zip(state,k3)),q)
      state=tuple(x+dt*(a+2*b+2*c+d)/6 for x,a,b,c,d in zip(state,k1,k2,k3,k4));rec.append(((i+1)*dt,*state))
    stop=rec[round(60/dt)];peak=max(rec[round(60/dt):],key=lambda x:x[2]);end=rec[-1];balance=80*(end[1]-35)+220*(end[2]-35)+end[3]-120*60
    return dict(stop=stop,case_peak=peak,final=end,balance_error_J=balance,trace=[list(rec[i]) for i in range(0,len(rec),round(1/dt))])
coarse=two(.1);fine=two(.05)
# cooling loss at A+B 60 s state; power 95 W, heat 76 W, illustrative residual passive h=.5
start=step(T0,76,3,60); loss=[]
for h in (3,1.5,.5,0):
 loss.append(dict(h_W_K=h,at_loss_C=start,time_to48_s=crossing(start,76,h),after30_C=step(start,76,h,30)))
# control reserve: 20 W safe-stop auxiliaries for 3s + 15W cooling/monitoring for 60s + 200J independent reserve
reserve={'stop_J':20*3,'afterrun_J':15*60,'retained_J':200,'total_J':20*3+15*60+200,'available_J':1000}
# tests include deliberately broken claims, classify observed false as expected false
checks=[]
def test(name,actual,expected):checks.append(dict(name=name,actual=actual,expected=expected,agreement=actual==expected))
r={x['modules']:x for x in rows}
test('all four individual first-minute below limit',all(r[k]['first60_C']<L for k in MOD),True)
test('AB first minute implies indefinite feasibility',r['AB']['steady_C']<=L,False)
# 30% duty: identical mean load, variable burst duration
pulses=[]
for period in (10,30,60,120,300):
 lo,hi=cycle(156,24,.3*period,.7*period)
 pulses.append(dict(period_s=period,duty=.3,low_C=lo,peak_C=hi,average_steady_C=A+(.3*156+.7*24)/3))
test('average power model at 30% under threshold',pulses[0]['average_steady_C']<L,True)
test('same average implies all pulsed peaks under threshold',all(x['peak_C']<L for x in pulses),False)
test('short pulsing meets modeled thermal limit',pulses[0]['peak_C']<L,True)
test('cooling loss shortens remaining time',loss[-1]['time_to48_s']<loss[0]['time_to48_s'],True)
test('zero cooling linear energy balance',abs(step(35,76,0,10)-38.04)<1e-10,True)
test('case must cool immediately after power cut',fine['case_peak'][2]<=fine['stop'][2],False)
test('core hotter than case at cutoff',fine['stop'][1]>fine['stop'][2],True)
test('energy balance within microjoule',abs(fine['balance_error_J'])<1e-6,True)
test('step refinement case peak within .001 K',abs(fine['case_peak'][2]-coarse['case_peak'][2])<.001,True)
test('1000 J covers assumed shutdown plus afterrun plus retained reserve',reserve['available_J']>=reserve['total_J'],False)
test('thermal periodic fixed point closes',all(abs(step(x['peak_C'],24,3,(1-x['duty'])*x['period_s'])-x['low_C'])<1e-10 for x in pulses),True)
test('AB indefinite thermal bound matches nominal formula',abs(r['AB']['steady_C']-(25+76/3))<1e-10,True)
lo_p,hi_p=1.,300.
for _ in range(60):
    mid=(lo_p+hi_p)/2
    if cycle(156,24,.3*mid,.7*mid)[1]<=L:lo_p=mid
    else:hi_p=mid
test('period threshold bracket closes',abs(cycle(156,24,.3*lo_p,.7*lo_p)[1]-L)<1e-9,True)
receipt=dict(max_period_at_30pct_s=lo_p,scope='synthetic thermal models only; no hardware, independent review or authority',source_sha256=hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),parameters=dict(C_J_K=C,H_W_K=H,ambient_C=A,initial_C=T0,limit_C=L,heat_fraction=ETA),module_subsets=rows,pulse_comparison=pulses,cooling_loss=loss,two_node=fine,two_node_coarse={k:v for k,v in coarse.items() if k!='trace'},reserve=reserve,checks=checks,matched=sum(x['agreement'] for x in checks),count=len(checks),landauer_300K_J=1.380649e-23*300*math.log(2))
Path(__file__).with_name('receipt.json').write_text(json.dumps(receipt,indent=2)+'\n')
print(json.dumps({k:v for k,v in receipt.items() if k not in ('two_node','module_subsets')},indent=2));print('two_node', {k:v for k,v in fine.items() if k!='trace'});print('subsets',rows)
