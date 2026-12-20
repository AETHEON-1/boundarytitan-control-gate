"""Friction v0.3: local report reconciliation. No network, dispatch, credentials or authority."""
import argparse, hashlib, json, os, re, sys, tempfile
from datetime import datetime, timezone
from pathlib import Path
from contextlib import contextmanager
import fcntl

ROUTES=('existing_evidence','computational','public_self_selection','direct_public_invitation','warm_intro')
KINDS=set('access candidate qualification independence release withdraw_release intro_optin queue dispatch receipt accept decline review findings challenge disposition gain contradiction no_response routing_failed cancel'.split())
FIELDS=set('event_id attempt_id packet_digest route kind at actor source source_group evidence_ref details'.split())
ZERO='0'*64
TEXT_FIELDS='challenge_id version consequence human_capability bounded_claim disputed_arrow bounded_question falsifier permitted_scope prohibited_scope owner_role stop_role review_budget return_route'.split()
def canonical(o): return json.dumps(o,sort_keys=True,separators=(',',':'),ensure_ascii=False,allow_nan=False).encode()
def digest(o): return hashlib.sha256(canonical(o)).hexdigest()
def nonempty(v): return isinstance(v,str) and bool(v.strip())
def hex64(v): return isinstance(v,str) and bool(re.fullmatch('[0-9a-f]{64}',v))
def unique_object(pairs):
    d={}
    for k,v in pairs:
        if k in d: raise ValueError('duplicate JSON key: '+k)
        d[k]=v
    return d
def parse(s): return json.loads(s,object_pairs_hook=unique_object,parse_constant=lambda v: (_ for _ in ()).throw(ValueError('nonfinite JSON: '+v)))
def load(p): return parse(Path(p).read_text(encoding='utf-8'))
def stamp(s):
    if not nonempty(s): raise ValueError('timestamp missing')
    d=datetime.fromisoformat(s.replace('Z','+00:00'))
    if d.tzinfo is None: raise ValueError('timezone required')
    try: return d.astimezone(timezone.utc)
    except OverflowError as exc: raise ValueError("timestamp outside representable UTC range") from exc
def compile_packet(p):
    if not isinstance(p,dict) or any(not nonempty(p.get(k)) for k in TEXT_FIELDS): raise ValueError('invalid packet text field')
    if not isinstance(p.get('evidence'),list) or not p['evidence'] or any(not isinstance(x,dict) or not nonempty(x.get('source')) or not nonempty(x.get('status')) for x in p['evidence']): raise ValueError('invalid evidence list')
    if not isinstance(p.get('non_claims'),list) or not p['non_claims'] or not all(map(nonempty,p['non_claims'])): raise ValueError('invalid non_claims')
    if 'beneficiary_id' in p and not nonempty(p['beneficiary_id']): raise ValueError('invalid beneficiary_id')
    return {'packet':p,'packet_digest':digest(p),'state':'PREPARED','authority':'NONE','publication':'NOT AUTHORIZED BY TOOL'}
def route_options(gap):
    routes={'documented':['existing_evidence'],'computational':['computational','existing_evidence'],'unknown_specialist':['public_self_selection','warm_intro','direct_public_invitation'],'known_specialist':['public_self_selection','direct_public_invitation','warm_intro'],'independent_review':['public_self_selection','direct_public_invitation','warm_intro']}
    if gap not in routes: raise ValueError('unknown gap class')
    return routes[gap]
def validate_event(e):
    if not isinstance(e,dict) or set(e)!=FIELDS or any(not nonempty(e[k]) for k in FIELDS-{'details'}) or not isinstance(e['details'],dict): raise ValueError('invalid event envelope')
    if not hex64(e['packet_digest']) or e['kind'] not in KINDS or e['route'] not in ROUTES[2:]: raise ValueError('invalid digest, kind or route')
    stamp(e['at']); canonical(e)
    # Missing or contradictory substantive details are reports, not authenticated milestones.
    return e

def validate_rows(rows):
    prev=ZERO; seen=set()
    for i,r in enumerate(rows,1):
        if not isinstance(r,dict) or set(r)!={'seq','prev','event','hash'} or type(r['seq']) is not int or r['seq']!=i or r['prev']!=prev or digest({k:v for k,v in r.items() if k!='hash'})!=r['hash']: raise ValueError('ledger chain mismatch at '+str(i))
        e=validate_event(r['event'])
        if e['event_id'] in seen: raise ValueError('duplicate event id')
        seen.add(e['event_id']); prev=r['hash']
    return rows

def verify_ledger(path, checkpoint=None):
    p=Path(path)
    if not p.is_file(): raise ValueError('ledger missing; explicitly initialize')
    rows=validate_rows([parse(l) for l in p.read_text(encoding='utf-8').splitlines()])
    if checkpoint is not None: check_checkpoint(rows,checkpoint)
    return rows

def make_checkpoint(rows):
    validate_rows(rows)
    return {'format':'friction-prefix-v1','entries':len(rows),'head':rows[-1]['hash'] if rows else ZERO,'custody':'LOCAL CANDIDATE; EXTERNAL CUSTODY NOT ESTABLISHED'}
def check_checkpoint(rows,c):
    if not isinstance(c,dict) or c.get('format')!='friction-prefix-v1' or type(c.get('entries')) is not int or c['entries']<0 or not hex64(c.get('head')): raise ValueError('invalid checkpoint')
    n=c['entries']
    if n>len(rows) or (rows[n-1]['hash'] if n else ZERO)!=c['head']: raise ValueError('checkpoint prefix mismatch / truncation')
    return {'prefix_entries':n,'unanchored_suffix':len(rows)-n,'authentication':'NOT ESTABLISHED'}
@contextmanager
def lock(p):
    # Local cooperating writers only; no protection against an administrator or hostile process.
    with open(str(p)+'.lock','a') as f:
        fcntl.flock(f,fcntl.LOCK_EX)
        try: yield
        finally: fcntl.flock(f,fcntl.LOCK_UN)
def atomic_write(p,data):
    fd,tmp=tempfile.mkstemp(prefix='ledger-',dir=p.parent)
    try:
        with os.fdopen(fd,'wb') as f: f.write(data); f.flush(); os.fsync(f.fileno())
        os.replace(tmp,p)
        dfd=os.open(p.parent,os.O_RDONLY)
        try: os.fsync(dfd)
        finally: os.close(dfd)
    finally:
        if os.path.exists(tmp): os.unlink(tmp)
def init_ledger(path):
    p=Path(path)
    with lock(p):
        if p.exists(): raise ValueError('ledger already exists')
        atomic_write(p,b'')
def append_event(path,e):
    validate_event(e); p=Path(path)
    with lock(p):
        rows=verify_ledger(p)
        if any(r['event']['event_id']==e['event_id'] for r in rows): raise ValueError('duplicate event id')
        r={'seq':len(rows)+1,'prev':rows[-1]['hash'] if rows else ZERO,'event':e}; r['hash']=digest(r)
        atomic_write(p,b''.join(canonical(x)+b'\n' for x in rows+[r])); return r

# Explicit local quarantine: bounded metadata only. Original bytes remain with caller.
QUARANTINE_MAX_BYTES=65536
QUARANTINE_MAX_RECORDS=128
def append_file(path,event_path,quarantine=None):
    if quarantine is None: return append_event(path,load(event_path))
    q=Path(quarantine); ep=Path(event_path); lp=Path(path)
    if q.resolve() in (ep.resolve(),lp.resolve(),Path(str(lp)+'.lock').resolve()): raise ValueError('quarantine must be a separate path')
    with ep.open('rb') as f: raw=f.read(QUARANTINE_MAX_BYTES+1)
    try:
        if len(raw)>QUARANTINE_MAX_BYTES: raise ValueError('event input exceeds quarantine read limit')
        event=parse(raw.decode('utf-8'));validate_event(event)
    except (ValueError,TypeError,OverflowError,RecursionError) as exc:
        rec={'kind':'rejected_input_metadata','sha256':hashlib.sha256(raw).hexdigest(),'bytes_examined':len(raw),'digest_scope':'prefix' if len(raw)>QUARANTINE_MAX_BYTES else 'complete input','error_class':type(exc).__name__,'payload_retained':False,'authority':'NONE'}
        with lock(q):
            if q.exists() and q.stat().st_size>QUARANTINE_MAX_RECORDS*1024: raise ValueError('quarantine size bound reached; retain caller input')
            old=q.read_bytes() if q.exists() else b''
            if len(old.splitlines())>=QUARANTINE_MAX_RECORDS: raise ValueError('quarantine record bound reached; retain caller input')
            atomic_write(q,old+canonical(rec)+b'\n')
        raise ValueError('invalid input; quarantine metadata recorded; retain original separately') from exc
    return append_event(path,event)

def audit(packet,attempt,route,rows,checkpoint=None):
    pd=compile_packet(packet)['packet_digest']; validate_rows(rows)
    if route not in ROUTES[2:] or not nonempty(attempt): raise ValueError('invalid route or attempt')
    owner=packet['owner_role']; public=route=='public_self_selection'
    raw=[r['event'] for r in rows]; observed=[e for e in raw if e['attempt_id']==attempt]
    eligible=[e for e in observed if e['packet_digest']==pd and e['route']==route]
    shared=[e for e in raw if e['attempt_id']!=attempt and public and e['route']==route and e['packet_digest']==pd and e['kind']=='release' and e['details'].get('scope')=='public_packet' and e['details'].get('recipient')=='PUBLIC']
    eligible+=shared
    eligible.sort(key=lambda e:(stamp(e['at']),e['event_id']))
    qualified={}; anomalies=[]; stop_events=[]; blocked=[]; unresolved=[]; by_kind={k:[] for k in sorted(KINDS)}
    for e in observed: by_kind[e['kind']].append(e['event_id'])
    def warn(e,msg): anomalies.append({'event_id':e['event_id'],'reason':msg})
    for e in observed:
        if e not in eligible: warn(e,'route or packet/version mismatch; report retained')
    def t(e): return stamp(e['at'])
    def details(e): return e['details']
    def distinct(a,b): return a['actor']!=b['actor'] and a['source_group']!=b['source_group'] and a['evidence_ref']!=b['evidence_ref']
    def before(k,e): return k in qualified and t(qualified[k])<t(e)
    def need(e,keys): return all(before(k,e) for k in keys)
    def textfields(d,*keys): return all(nonempty(d.get(k)) for k in keys)
    candidates={details(e).get('recipient') for e in eligible if e['kind']=='candidate' and nonempty(details(e).get('recipient'))}
    recipient=next(iter(candidates)) if len(candidates)==1 else None
    if len(candidates)>1: unresolved.append('conflicting candidate identities; use separate attempts')
    # A cross-version refusal requires an explicit challenge-scoped assertion. No inferred identity.
    # Conflicting single-stage reports are held as a set; arbitrary IDs cannot elect a winner.
    grouped={}
    for x in eligible:
        k=x['kind']
        if k in ('withdraw_release','decline','cancel','contradiction','no_response','routing_failed'): continue
        key='optin_'+str(x['details'].get('party')) if k=='intro_optin' else k
        grouped.setdefault(key,[]).append(x)
    conflicts={k:xs for k,xs in grouped.items() if len(xs)>1}
    for k,xs in conflicts.items():
        unresolved.append('multiple reports for single stage '+k+'; no automatic resolution')
        for x in xs: warn(x,'multiple '+k+' reports; stage held without choosing a winner')
    # Reconcile stops from all attempts; explicit scopes only.
    for e in raw:
        if e['kind'] not in ('withdraw_release','decline','cancel'): continue
        d=details(e); k=e['kind']; same=e['attempt_id']==attempt and e['route']==route and e['packet_digest']==pd
        challenge_scope=(k=='decline' and d.get('scope')=='challenge_recipient' and d.get('challenge_id')==packet['challenge_id'] and bool(recipient) and d.get('recipient')==recipient)
        if e['packet_digest']!=pd and not challenge_scope: continue
        if d.get('recipient') not in (None,'',recipient,'PUBLIC'):
            if same: warn(e,'explicitly unrelated recipient; report preserved, no hold on this recipient')
            continue
        if not same and not challenge_scope and not (recipient and d.get('recipient')==recipient and d.get('scope')=='packet_recipient') and not (public and k=='withdraw_release' and d.get('scope')=='public_packet' and d.get('recipient')=='PUBLIC') and not (k=='decline' and recipient and e['actor']==recipient and d.get('scope') not in ('attempt','packet_recipient')): continue
        if k=='withdraw_release': valid=e['actor']==owner and ((same and d.get('scope')=='attempt' and d.get('recipient')==recipient) or (d.get('scope')=='packet_recipient' and d.get('recipient')==recipient) or (public and d.get('scope')=='public_packet' and d.get('recipient')=='PUBLIC'))
        elif k=='decline': valid=bool(recipient) and e['actor']==recipient and d.get('recipient')==recipient and (d.get('scope') in ('attempt','packet_recipient') or challenge_scope)
        else: valid=e['actor']==owner and same and d.get('scope')=='attempt' and d.get('recipient')==recipient and nonempty(d.get('queue_id')) and any(x['kind']=='queue' and x['event_id']==d['queue_id'] and details(x).get('recipient')==recipient and t(x)<t(e) for x in eligible)
        if valid: stop_events.append(e)
        else: warn(e,'stop assertion scope/actor unresolved; report retained; manual reconciliation'); blocked.append(e)
    def stops(e,kinds): return [x for x in stop_events+blocked if x['kind'] in kinds and t(x)<=t(e)]
    # Any contradiction is visible, even if it is not yet attributed or reconciled. No auto-resolution.
    contradictions=[e for e in eligible if e['kind']=='contradiction']
    for e in eligible:
        k=e['kind']; d=details(e); ok=True; reason='missing, conflicting or unordered prerequisites / substantive evidence'
        if k in ('withdraw_release','decline','cancel','contradiction','no_response','routing_failed'): continue
        key='optin_'+str(d.get('party')) if k=='intro_optin' else k
        if key in conflicts: continue
        if k in qualified and k!='intro_optin': warn(e,'repeated '+k+' report; no replacement'); continue
        if k=='candidate': ok=bool(recipient) and d.get('recipient')==recipient and textfields(d,'professional_route')
        elif k=='qualification': ok=need(e,['candidate']) and d.get('recipient')==recipient and textfields(d,'basis') and e['actor']!=recipient
        elif k=='independence': ok=need(e,['qualification']) and d.get('recipient')==recipient and textfields(d,'conflict_assessment') and e['actor'] not in (recipient,owner) and distinct(e,qualified['qualification'])
        elif k=='release':
            scope='public_packet' if public else 'exact_packet_invitation'
            try: ok=(public or bool(recipient)) and e['actor']==owner and d.get('scope')==scope and d.get('recipient')==('PUBLIC' if public else recipient) and t(e)<stamp(d.get('expires')) and not stops(e,{'withdraw_release'})
            except (ValueError,TypeError): ok=False
        elif k=='access': ok=d.get('accessible') is True and textfields(d,'artifact_ref','access_check') and (not public or (before('release',e) and t(e)<stamp(details(qualified['release'])['expires']) and not stops(e,{'withdraw_release'})))
        elif k=='intro_optin':
            party=d.get('party'); expected=owner if party=='owner' else recipient
            try: ok=route=='warm_intro' and party in ('owner','recipient') and e['actor']==expected and d.get('recipient')==recipient and d.get('scope')=='exact_packet_invitation' and t(e)<stamp(d.get('expires')) and not stops(e,{'withdraw_release','decline'})
            except (ValueError,TypeError): ok=False
            if ok and 'optin_'+party not in qualified: qualified['optin_'+party]=e
            else: warn(e,reason)
            continue
        elif k in ('queue','dispatch'):
            ok=not public and bool(recipient) and d.get('recipient')==recipient and need(e,['candidate','qualification','independence','release','access']) and not stops(e,{'withdraw_release','decline','cancel'})
            if ok: ok=t(e)<stamp(details(qualified['release'])['expires'])
            if ok and route=='warm_intro': ok=need(e,['optin_owner','optin_recipient']) and all(t(e)<stamp(details(qualified['optin_'+x])['expires']) for x in ('owner','recipient'))
            if k=='dispatch': ok=ok and before('queue',e) and d.get('queue_id')==qualified['queue']['event_id']
        elif k=='receipt':
            ok=need(e,['access','candidate']) and d.get('recipient')==recipient and e['actor']==recipient and textfields(d,'receipt_ref')
            if not public: ok=ok and before('dispatch',e) and distinct(e,qualified['dispatch']) and d.get('dispatch_id')==qualified['dispatch']['event_id']
            # Public material can persist after withdrawal; receipt still visible, qualification held.
            if public and (stops(e,{'withdraw_release'}) or ('release' in qualified and t(e)>=stamp(details(qualified['release'])['expires']))): ok=False; reason='public copy may persist after withdrawal; receipt report retained, disclosure unresolved'
        elif k in ('accept','review','findings'):
            prereq={'accept':'receipt','review':'accept','findings':'review'}[k]
            ok=before(prereq,e) and d.get('recipient')==recipient and e['actor']==recipient and not stops(e,{'decline','withdraw_release'})
            required={'accept':'accepted_scope','review':'method','findings':'result'}[k]; ok=ok and textfields(d,required)
            if k=='accept': ok=ok and d.get('accepted_scope')==packet['permitted_scope']
            if k=='findings':
                ok=ok and textfields(d,'review_id','evidence_result_ref') and d.get('review_id')==qualified.get('review',{}).get('event_id')
                if stops(e,{'decline','withdraw_release'}): reason='post-stop findings; could be prior work or new work; hold pending temporal reconciliation'
        elif k=='challenge': ok=need(e,['findings','qualification','independence']) and d.get('recipient')==recipient and textfields(d,'counter_review','findings_id') and d.get('findings_id')==qualified['findings']['event_id'] and e['actor']!=owner and distinct(e,qualified['findings'])
        elif k=='disposition': ok=before('challenge',e) and e['actor']==owner and d.get('decision') in ('hold','reject','accept_for_named_scope') and textfields(d,'rationale','challenge_event_id') and d.get('challenge_event_id')==qualified['challenge']['event_id']
        elif k=='gain':
            ok=need(e,['disposition','findings','challenge']) and details(qualified['disposition']).get('decision')=='accept_for_named_scope' and textfields(d,'observed_capability','method','outcome_ref','disposition_id') and d.get('disposition_id')==qualified['disposition']['event_id'] and all(distinct(e,qualified[x]) for x in ('disposition','findings','challenge')) and nonempty(packet.get('beneficiary_id')) and d.get('beneficiary_id')==packet.get('beneficiary_id') and d.get('capability_target')==packet['human_capability'] and not contradictions and not stops(e,{'decline','withdraw_release'})
        if ok: qualified[k]=e
        else: warn(e,reason)
    # Contradictions do not erase prior reports; mark affected milestones contested, including downstream.
    stages=['access','candidate','qualification','independence','receipt','accept','review','findings','challenge','disposition','gain']
    contested=set()
    # Explicit dependency graph. A contested upstream stage contests downstream assertions.
    dependencies={'release':{'access','queue','receipt'} if public else {'queue'},'access':{'queue','receipt'},'candidate':{'qualification','queue','receipt'},'qualification':{'independence','queue','challenge'},'independence':{'queue','challenge'},'optin_owner':{'queue'},'optin_recipient':{'queue'},'queue':{'dispatch'},'dispatch':{'receipt'},'receipt':{'accept'},'accept':{'review'},'review':{'findings'},'findings':{'challenge'},'challenge':{'disposition'},'disposition':{'gain'}}
    def cascade(k):
        pending=[k];seen=set()
        while pending:
            x=pending.pop()
            if x in seen: continue
            seen.add(x);pending.extend(dependencies.get(x,()))
        contested.update(seen)
    for k in conflicts: cascade(k)
    silence=[]
    for x in eligible:
        if x['kind']!='no_response': continue
        d=details(x); awaited=d.get('awaited_kind'); matches=[]
        try:
            start,end=stamp(d.get('window_start')),stamp(d.get('window_end'))
            valid=bool(recipient) and d.get('recipient')==recipient and awaited in ('receipt','accept','findings') and start<=end<=t(x)
        except (ValueError,TypeError): valid=False
        if valid:
            matches=[y['event_id'] for y in eligible if y['kind']==awaited and details(y).get('recipient')==recipient and start<=t(y)<=end]
            status='CONFLICTING REPORTS' if matches else 'NO MATCHING REPORT IN DECLARED WINDOW; NOT PROOF OF ABSENCE'
            if matches: cascade(awaited)
        else:
            status='UNRESOLVED WINDOW OR SCOPE';warn(x,'no-response assertion lacks valid window, awaited stage or recipient')
        silence.append({'event_id':x['event_id'],'status':status,'matching_report_ids':matches})
    for e in contradictions:
        target=details(e).get('disputes')
        matched=[k for k,xs in grouped.items() if k==target or any(x['event_id']==target for x in xs)]
        for k in matched: cascade(k)
        if not matched:
            for k in set(stages)|set(grouped): cascade(k)
    for k in contested: qualified.pop(k,None)
    return {'shared_public_release_ids':[e['event_id'] for e in shared],'conflicting_stage_reports':{k:[x['event_id'] for x in xs] for k,xs in conflicts.items()},'silence_reconciliation':silence,'attempt_id':attempt,'packet_digest':pd,'route':route,'events_seen':len(observed),'observed_report_ids':by_kind,'observed_reports':observed,'ledger_insertion_sequence':{r['event']['event_id']:r['seq'] for r in rows if r['event']['attempt_id']==attempt},'reported_dispatch_count':len(by_kind['dispatch']),'reported_receipt_count':len(by_kind['receipt']),'structurally_qualified':{k:x['event_id'] for k,x in qualified.items()},'recorded_stages':[k for k in stages if k in qualified],'contested_stages':[k for k in stages if k in contested],'contested_dependencies':sorted(contested),'unrecorded_stages':[k for k in stages if k not in qualified],'dispatch_assertion_recorded':'dispatch' in qualified,'stop_report_ids':[e['event_id'] for e in stop_events],'unresolved_stop_report_ids':[e['event_id'] for e in blocked],'contradictions':[e['event_id'] for e in contradictions],'anomalies':anomalies,'unresolved':unresolved,'custody':'LOCAL ONLY; EXTERNAL CUSTODY NOT ESTABLISHED','checkpoint':check_checkpoint(rows,checkpoint) if checkpoint is not None else 'NOT SUPPLIED; PREFIX TRUNCATION NOT EXCLUDED','evidence_state':'INDETERMINATE','authority':'NONE','note':'All reports, identities, occurrence times and evidence references are assertions. Structural qualification is not authentication, delivery, permission, independent review or human gain. No external action.'}

def main():
    p=argparse.ArgumentParser(description=__doc__); s=p.add_subparsers(dest='cmd',required=True)
    for cmd,args in [('compile',['packet']),('route',['gap']),('init',['ledger']),('append',['ledger','event']),('audit',['packet','ledger','attempt','route']),('verify',['ledger']),('checkpoint',['ledger'])]:
        q=s.add_parser(cmd)
        for a in args:q.add_argument(a)
        if cmd in ('audit','verify'):q.add_argument('--checkpoint')
        if cmd=='append':q.add_argument('--quarantine')
    a=p.parse_args()
    try:
        cp=load(a.checkpoint) if getattr(a,'checkpoint',None) else None
        if a.cmd=='compile': r=compile_packet(load(a.packet))
        elif a.cmd=='route': r={'candidates':route_options(a.gap),'authority':'NONE','availability':'VERIFY ON USE'}
        elif a.cmd=='init': init_ledger(a.ledger); r={'state':'INITIALIZED','authority':'NONE'}
        elif a.cmd=='append': r=append_file(a.ledger,a.event,a.quarantine)
        elif a.cmd=='audit': r=audit(load(a.packet),a.attempt,a.route,verify_ledger(a.ledger,cp),cp)
        else:
            rows=verify_ledger(a.ledger,cp); r=make_checkpoint(rows) if a.cmd=='checkpoint' else {'entries':len(rows),'integrity':'LOCAL CHAIN CONSISTENT','checkpoint':check_checkpoint(rows,cp) if cp is not None else 'NOT SUPPLIED','authority':'NONE'}
        print(json.dumps(r,indent=2,ensure_ascii=False))
    except (ValueError,KeyError,OSError,TypeError) as e: print(str(e),file=sys.stderr); return 2
    return 0
if __name__=='__main__': sys.exit(main())
