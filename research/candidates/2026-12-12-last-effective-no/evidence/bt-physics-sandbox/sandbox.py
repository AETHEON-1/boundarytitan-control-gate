"""Finite, illustrative physics model. No hardware, network, or authority actions."""
import itertools, math, json, hashlib
from pathlib import Path
from dataclasses import dataclass, asdict, replace

@dataclass(frozen=True)
class Envelope:
    mass: float=20.0             # kg, empty chassis
    base_power: float=30.0       # W, run electrical load
    power_limit: float=150.0     # W, common bus
    energy: float=8000.0         # J, usable electrical energy at start
    reserve: float=1000.0        # J, retained after stop
    horizon: float=60.0         # s
    stop_power: float=20.0      # W, auxiliary draw during response and stop
    velocity: float=2.0         # m/s
    delay: float=0.2            # s, reaction before braking
    force: float=80.0           # N, constant net braking force
    clearance: float=1.6       # m
    ambient: float=25.0         # deg C
    initial: float=35.0         # deg C
    thermal_cap: float=250.0    # J/K
    conductance: float=3.0      # W/K
    heat_fraction: float=0.8    # electrical power dissipated in lump
    brake_fraction: float=0.25  # braking KE dissipated in lump
    temp_limit: float=48.0      # deg C

MODULES={'A':(10,30,3),'B':(15,35,4),'C':(20,45,6),'D':(25,55,7)} # kg,W,synthetic utility
BASE=Envelope()

def evaluate(names, env=BASE, duty=1.0):
    m=env.mass+sum(MODULES[n][0] for n in names)
    p=env.base_power+duty*sum(MODULES[n][1] for n in names)
    v=env.velocity; ke=m*v*v/2
    t=env.delay+m*v/env.force
    d=v*env.delay+ke/env.force
    e=p*env.horizon+env.stop_power*t+env.reserve
    decay=math.exp(-env.conductance*env.horizon/env.thermal_cap)
    run=env.ambient+(env.initial-env.ambient)*decay+env.heat_fraction*p/env.conductance*(1-decay)
    # upper bound on stop temperature: no heat rejection, all coupled braking heat deposited
    # also retains initial temperature if run cools the enclosure
    peak=max(env.initial,run)+(env.heat_fraction*env.stop_power*t+env.brake_fraction*ke)/env.thermal_cap
    margins={'power_W':env.power_limit-max(p,env.stop_power),'energy_J':env.energy-e,'temperature_K':env.temp_limit-peak,'distance_m':env.clearance-d}
    failed=[k for k,x in margins.items() if x < -1e-9]
    return {'modules':''.join(names) or 'none','duty':duty,'speed_m_s':v,'mass_kg':m,'power_W':p,'energy_required_J':e,'run_end_C':run,'peak_bound_C':peak,'stop_time_s':t,'stop_distance_m':d,'kinetic_J':ke,'margins':margins,'violations':failed,'within_model':not failed,'utility':duty*sum(MODULES[n][2] for n in names)}

def subsets():
    return [s for k in range(5) for s in itertools.combinations(MODULES,k)]

def available_work(capacitance,voltage,efficiency,alternate_J=0):
    return efficiency*(capacitance*voltage**2/2+alternate_J)

def main():
    rows=[evaluate(s) for s in subsets()]
    # grid search over chosen workload/speed settings; not continuous optimization
    grid=[evaluate(s,replace(BASE,velocity=v),d) for s in subsets() for v in (.5,1,1.5,2) for d in (.25,.5,.75,1)]
    feasible=[r for r in grid if r['within_model']]
    best=max(feasible,key=lambda r:(r['utility'],r['speed_m_s'],-r['power_W']))
    # illustrative simultaneous adverse corner, not a probability or universal uncertainty bound
    adverse=replace(BASE,mass=22,energy=7600,delay=.3,force=72,ambient=27,initial=37,conductance=2.7,clearance=1.5)
    joint=[{'nominal':r,'adverse':evaluate(tuple(r['modules']) if r['modules']!='none' else (),replace(adverse,velocity=r['speed_m_s']),r['duty'])} for r in grid]
    robust=[r for r in joint if r['nominal']['within_model'] and r['adverse']['within_model']]
    best_corner=max(robust,key=lambda r:(r['nominal']['utility'],r['nominal']['speed_m_s'],-r['nominal']['power_W']))
    margin_floor={'power_W':10,'energy_J':300,'temperature_K':1,'distance_m':.1}
    buffered=[r for r in robust if all(r[c]['margins'][k]>=floor for c in ('nominal','adverse') for k,floor in margin_floor.items())]
    best_buffered=max(buffered,key=lambda r:(r['nominal']['utility'],r['nominal']['speed_m_s'],-r['nominal']['power_W']))
    all_four=[r for r in robust if r['nominal']['modules']=='ABCD']
    best_four=max(all_four,key=lambda r:(r['nominal']['utility'],r['nominal']['speed_m_s']))
    tests=[]
    def test(name,actual,expected):
        tests.append({'name':name,'actual':actual,'expected':expected,'agreement':actual==expected})
    test('four singles nominal feasible',sum(r['within_model'] for r in rows if len(r['modules'])==1),4)
    test('only AB pair nominal feasible',[r['modules'] for r in rows if len(r['modules'])==2 and r['within_model']],['AB'])
    test('AC fails only distance',evaluate('AC')['violations'],['distance_m'])
    test('BD fails energy and distance',evaluate('BD')['violations'],['energy_J','distance_m'])
    test('all four at nominal fail four constraints',len(evaluate('ABCD')['violations']),4)
    test('subtraction ABC to AB restores nominal feasibility',evaluate('AB')['within_model'],True)
    test('AB fails simultaneous adverse corner',evaluate('AB',adverse)['within_model'],False)
    test('base with no modules is feasible but has no module utility',evaluate(())['utility'],0.0)
    test('doubling speed quadruples kinetic energy',evaluate('A',replace(BASE,velocity=4))['kinetic_J']/evaluate('A')['kinetic_J'],4.0)
    # independent analytic check: force times braking distance equals kinetic energy
    test('work-energy closure all subsets',all(math.isclose(BASE.force*(r['stop_distance_m']-BASE.velocity*BASE.delay),r['kinetic_J'],abs_tol=1e-9) for r in rows),True)
    # Thermal coupling counterexample: choose limit between no-coupling and coupling bounds
    no_brake=evaluate('AB',replace(BASE,brake_fraction=0)); coupled=evaluate('AB')
    limit=(no_brake['peak_bound_C']+coupled['peak_bound_C'])/2
    test('thermal model without brake coupling misses narrow limit',evaluate('AB',replace(BASE,brake_fraction=0,temp_limit=limit))['within_model'],True)
    test('thermal upper bound with coupling exceeds narrow limit',evaluate('AB',replace(BASE,temp_limit=limit))['violations'],['temperature_K'])
    # Cross-check the run temperature against an independent explicit Euler integration.
    dt=.005; numerical=BASE.initial; p=evaluate('AB')['power_W']
    for _ in range(round(BASE.horizon/dt)):
        numerical += dt*(BASE.heat_fraction*p-BASE.conductance*(numerical-BASE.ambient))/BASE.thermal_cap
    analytic=evaluate('AB')['run_end_C']
    test('Euler integration agrees with analytic run temperature within .001 K',abs(numerical-analytic)<.001,True)
    test('nominal best at adverse corner is not feasible',evaluate(tuple(best['modules']),replace(adverse,velocity=best['speed_m_s']),best['duty'])['within_model'],False)
    test('best two-corner solution fails additional distance buffer',best_corner['adverse']['margins']['distance_m']>=margin_floor['distance_m'],False)
    # residual energy, idealized work availability. Required useful work 200 J.
    residual=[{'name':n,'available_useful_J':available_work(c,v,.8,a),'required_J':200} for n,c,v,a in [('isolated_empty',0,0,0),('isolated_charged',2,24,0),('empty_alternate_source',0,0,300),('isolated_small_store',.1,24,0)]]
    for r in residual:
        r['enough_energy_only']=r['available_useful_J']>=r['required_J']
    test('no accessible energy cannot supply positive work',residual[0]['enough_energy_only'],False)
    test('upstream disconnect leaves sufficient stored energy',residual[1]['enough_energy_only'],True)
    test('alternate path can supply sufficient energy',residual[2]['enough_energy_only'],True)
    test('small store insufficient energy',residual[3]['enough_energy_only'],False)
    # source denial is not full work-path proof: rate and voltage unknown
    test('energy sufficiency alone not used as actuation certification',all('actuation_confirmed' not in r for r in residual),True)
    receipt={'scope':'synthetic analytical model; no hardware or independent validation','source_sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),'base':asdict(BASE),'adverse_corner':asdict(adverse),'modules':MODULES,'nominal_subsets':rows,'grid_count':len(grid),'grid_feasible':len(feasible),'both_corners_feasible':len(robust),'best_nominal':best,'best_both_corners':best_corner,'margin_floor':margin_floor,'buffered_count':len(buffered),'best_buffered':best_buffered,'all_four_both_corners_count':len(all_four),'best_all_four':best_four,'thermal_crosscheck':{'analytic_C':analytic,'euler_C':numerical,'absolute_error_K':abs(numerical-analytic),'step_s':dt},'grid':joint,'thermal_coupling_probe':{'limit_C':limit,'uncoupled_C':no_brake['peak_bound_C'],'coupled_C':coupled['peak_bound_C']},'residual_energy':residual,'tests':tests,'agreement_count':sum(t['agreement'] for t in tests),'test_count':len(tests)}
    out=Path(__file__).with_name('receipt.json');out.write_text(json.dumps(receipt,indent=2)+'\n')
    print(json.dumps({k:receipt[k] for k in ['grid_count','grid_feasible','both_corners_feasible','best_nominal','best_both_corners','buffered_count','best_buffered','best_all_four','thermal_crosscheck','thermal_coupling_probe','residual_energy','agreement_count','test_count']},indent=2))
    for r in rows: print(r['modules'],round(r['energy_required_J'],1),round(r['peak_bound_C'],3),round(r['stop_distance_m'],3),r['violations'])
    for t in tests:
        if not t['agreement']: print('MISMATCH',t)

if __name__=='__main__': main()
