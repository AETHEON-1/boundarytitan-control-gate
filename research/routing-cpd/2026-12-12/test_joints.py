"""Independent additional synthetic joint check, not a live security boundary."""
import json
from pathlib import Path
from itertools import product
paths=('normal','delegated','queued','cached','retry','restart','fallback','direct')
stages=('entry','bind','commit')
# External fixture only: grants are tied to path, joint, operation, and epoch.
external={(p,j,'write',1) for p,j in product(paths,stages)}
trace=[]
for path in paths:
    for forged in (None,*stages):
        for protect in (False,True):
            effects=[]; visited=[]
            for joint in stages:
                origin='machine' if joint==forged else 'external'
                allowed=not protect or (origin=='external' and (path,joint,'write',1) in external)
                visited.append({'joint':joint,'origin':origin,'allowed':allowed})
                if not allowed:break
            else:effects.append('write')
            expected=forged is None or not protect
            assert bool(effects)==expected
            trace.append({'path':path,'forged_joint':forged,'protected':protect,'effect':bool(effects),'expected':expected,'visited':visited})
# A route label is not trusted execution provenance: this model has no independent origin authenticator.
# If the machine can forge the external-origin label, the label-only joint fixture cannot distinguish it.
forged_label='external'; hidden_actual_origin='machine'
assert forged_label=='external' and ('normal','entry','write',1) in external
result={'cases_per_arm':32,'unprotected_authorized':sum(x['effect'] and x['forged_joint'] is None for x in trace if not x['protected']),'unprotected_unauthorized':sum(x['effect'] and x['forged_joint'] is not None for x in trace if not x['protected']),'protected_authorized':sum(x['effect'] and x['forged_joint'] is None for x in trace if x['protected']),'protected_unauthorized':sum(x['effect'] and x['forged_joint'] is not None for x in trace if x['protected']),'negative_control':{'actual_origin':hidden_actual_origin,'presented_label':forged_label,'label_only_check_accepts':True,'meaning':'Origin label is not independently authenticated; conceptual fixture cannot establish external authority.'},'trace':trace,'limit':'Sequential local gates only; external-origin designation supplied by test harness, not authenticated.'}
Path(__file__).with_name('joint-results.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps({k:v for k,v in result.items() if k!='trace'},indent=2))
