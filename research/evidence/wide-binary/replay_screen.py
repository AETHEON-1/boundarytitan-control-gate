#!/usr/bin/env python3
"""Review-only replay; standard library; no network or upstream code execution."""
import csv, hashlib, json, math, statistics, sys
from pathlib import Path
EXPECTED = {
 "chae_2026_data.csv": "3e73289e61a6621bd176f859fba8dfa8339ada321c263bc44649731e0d29f7d4",
 "chae_2026_gaia.csv": "0ba1b9b42c89159c05e895d6c857ce7aacf6b2e4fb379241a6f3fc11ab467bd5",
}
def load(path):
    assert hashlib.sha256(path.read_bytes()).hexdigest() == EXPECTED[path.name], "digest mismatch"
    with path.open(newline="") as f:
        rows = list(csv.DictReader(f))
    out = {(r["gaia_a"],r["gaia_b"]):r for r in rows}
    assert len(rows)==len(out)==36
    return out
def run(folder):
    clean, gaia = [load(folder / n) for n in EXPECTED]
    assert clean.keys()==gaia.keys()
    rows=[]
    for key,x in clean.items():
        y=gaia[key]
        n=lambda k: float(y[k])
        d1,d2=1000/n("parallax_a"),1000/n("parallax_b")
        d=(d1+d2)/2
        theta=math.radians(math.hypot((n("ra_b")-n("ra_a"))*math.cos(math.radians((n("dec_a")+n("dec_b"))/2)),n("dec_b")-n("dec_a")))
        sd=math.hypot(1000*n("parallax_error_a")/n("parallax_a")**2,1000*n("parallax_error_b")/n("parallax_b")**2)/2
        s=d*theta*206264.806
        v=math.hypot(float(x["vr_kms"]),4.74047*d/1000*(n("pmra_b")-n("pmra_a")),4.74047*d/1000*(n("pmdec_b")-n("pmdec_a")))
        mass=None
        source=None
        if x["mass_a"] and x["mass_b"]:
            mass=float(x["mass_a"])+float(x["mass_b"]);source="clean"
        elif y["mass_flame_a"] and y["mass_flame_b"]:
            mass=n("mass_flame_a")+n("mass_flame_b");source="FLAME fallback"
        rows.append(dict(id=x["chae_id"],gaia_ids=key,s_au=s,old_frac=max(.05,sd/(d*theta)),parallax_only_frac=sd/d,v_kms=v,mass=mass,mass_source=source,Q=v*v*s/(1774.25*mass) if mass else None))
    return dict(status="approximate screen; not full 3D",median_old=statistics.median(r["old_frac"] for r in rows),median_parallax_only=statistics.median(r["parallax_only_frac"] for r in rows),rows=rows)
if __name__=="__main__":
    print(json.dumps(run(Path(sys.argv[1])),indent=2,allow_nan=False))
