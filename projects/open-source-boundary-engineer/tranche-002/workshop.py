"""Local preparation companion, not an execution broker or authority source."""
import argparse, json, hashlib, math, re
from pathlib import Path
from datetime import datetime, timezone
from html import escape
from core import engineer as core
ROOT=Path(__file__).resolve().parent
LOCAL=frozenset(('research','reconcile','compile_packet','local_build','synthetic_test','prepare_handoff','prepare_translation'))
BUDGETS=('seconds','cpu_seconds','bytes','external_calls','cents')
URL='https://github.com/AETHEON-1/boundarytitan-control-gate/issues/'
def read(path): return core.load(path)
def catalog():
    return [dict(x,source=URL+str(x['id']),state='YELLOW / prepared; no independent participation established') for x in read(ROOT/'challenges.json')]
def tokens(s): return set(re.findall(r'[a-z0-9]+',s.lower()))
def match(query):
    q=tokens(query)
    hits=[]
    for item in catalog():
        terms=tokens(' '.join(item['skills']+[item['question'],item['title']]))
        shared=sorted(q&terms)
        if shared: hits.append(dict(item,matched_terms=shared))
    return sorted(hits,key=lambda x:(-len(x['matched_terms']),x['id']))
def packet(id):
    item=next(x for x in catalog() if x['id']==id)
    return core.compile_packet(dict(challenge_id='ISSUE-'+str(id),version='workshop-local-0.1',consequence=item['consequence'],human_capability='Identify and independently challenge the disputed transition for issue '+str(id),bounded_claim='The source records an unresolved question, not an established conclusion.',disputed_arrow=item['title'],bounded_question=item['question'],evidence=[{'source':item['source'],'status':'repository issue retrieved; independent claims not verified'}],falsifier=item['falsifier'],permitted_scope=item['limit'],prohibited_scope='No dispatch, private information exchange, live test, merge, deployment or publication by this tool.',owner_role='Human BoundaryTitan owner',stop_role='Human owner; participant retains refusal',review_budget='Suggested 20–30 minutes, voluntary; agree additional scope separately',return_route='Existing issue '+str(id)+' or separately agreed channel; no automatic posting',non_claims=['No reviewer identified or accepted','No independent validation','No operational authorization','Linked specimens may require separate acquisition']))
def routes(gap,available=('local','public','boardy','direct')):
    options=core.route_options(gap)
    keys={'existing_evidence':'local','computational':'local','public_self_selection':'public','warm_intro':'boardy','direct_public_invitation':'direct'}
    return {'gap':gap,'options':[{'route':r,'adapter':keys[r],'dispatch':'HELD','authority':'NONE'} for r in options if keys[r] in available], 'null_is_not_absence':True}
def assess(grant,proposal,usage,now,stop=False):
    """Pure declaration comparison; supplied grant, time, usage and stop not authenticated. No execution."""
    reasons=[]
    try:
        if not isinstance(grant,dict) or not isinstance(proposal,dict) or not isinstance(usage,dict): raise ValueError('missing record')
        if set(proposal)!={'scope_id','task','cost','artifact_digest'}: raise ValueError('unknown/missing proposal field')
        if stop is not False or grant.get('revoked') is not False: reasons.append('stop or revocation asserted/ambiguous')
        if grant.get('admission')!='HUMAN_RECORDED' or not core.nonempty(grant.get('owner')): reasons.append('admission absent')
        if not core.nonempty(grant.get('scope_id')) or proposal['scope_id']!=grant.get('scope_id'): reasons.append('scope mismatch')
        if not core.hex64(proposal['artifact_digest']): reasons.append('artifact digest invalid')
        if not core.stamp(grant['starts'])<=core.stamp(now)<core.stamp(grant['expires']): reasons.append('outside declared lifetime')
        classes=grant['tasks']; task=proposal['task']
        if not isinstance(classes,list) or not all(isinstance(x,str) for x in classes) or task not in LOCAL or task not in classes: reasons.append('outside preparation task classes')
        limits=grant['limits']; costs=proposal['cost'];
        if any(set(x)!=set(BUDGETS) for x in (limits,costs,usage)): raise ValueError('budget fields invalid')
        for k in BUDGETS:
            vals=(limits[k],costs[k],usage[k]);
            if any(type(x) is not int or x<0 for x in vals): raise ValueError('invalid budget')
            if usage[k]+costs[k]>limits[k]: reasons.append('budget exhausted: '+k)
        for k in ('external_calls','cents'):
            if costs[k]!=0: reasons.append('external effect or payment held: '+k)
    except (KeyError,ValueError,TypeError,OverflowError,AttributeError): reasons.append('malformed or missing declaration')
    try: proposal_digest=core.digest(proposal) if isinstance(proposal,dict) else None
    except (ValueError,TypeError,OverflowError): proposal_digest=None; reasons.append('proposal not canonical JSON')
    return {'comparison':'HELD' if reasons else 'WITHIN DECLARED PREPARATION PERIMETER','reasons':reasons,'proposal_digest':proposal_digest,'authority':'NONE','execution':'NOT PERFORMED','authenticity':'NOT ESTABLISHED'}
def reconcile(packet,attempt,route,rows):
    """Add typed conflict annotations, preserve core result unmodified; no automatic resolution."""
    a=core.audit(packet,attempt,route,rows)
    events=a['observed_reports']; scoped=[e for e in events if e['packet_digest']==a['packet_digest'] and e['route']==route]
    receipts={e['details'].get('dispatch_id'):[] for e in scoped if e['kind']=='receipt' and core.nonempty(e['details'].get('dispatch_id'))}
    for e in scoped:
        if e['kind']=='receipt' and core.nonempty(e['details'].get('dispatch_id')) and e['details']['dispatch_id'] in receipts: receipts[e['details']['dispatch_id']].append(e)
    pairs=[]; unresolved=[]
    dispatches={e['event_id']:e for e in scoped if e['kind']=='dispatch'}
    for e in scoped:
        if e['kind']!='routing_failed': continue
        d=e['details']; ref=d.get('dispatch_id'); dispatch=dispatches.get(ref) if isinstance(ref,str) else None
        if not dispatch or not core.nonempty(d.get('recipient')) or dispatch['details'].get('recipient')!=d['recipient']:
            unresolved.append(e['event_id']); continue
        for rec in receipts.get(ref,[]):
            if rec['details'].get('recipient')==d['recipient']:
                pairs.append({'failure_report':e['event_id'],'receipt_report':rec['event_id'],'dispatch_id':ref,'state':'POTENTIALLY CONFLICTING REPORTS; time/meaning/source unresolved'})
    return {'core_audit':a,'potential_conflicts':pairs,'unbound_failure_reports':unresolved,'dependent_gain_review':'REINSPECT' if pairs else 'NO MATCHED CONFLICT IN THIS RULE','authority':'NONE','evidence_state':'INDETERMINATE'}
def workload(before,after):
    roles=('owner','specialist','other')
    if set(before)!=set(roles) or set(after)!=set(roles): raise ValueError('all roles required')
    if any(type(x) is not int or x<0 for x in list(before.values())+list(after.values())): raise ValueError('nonnegative integer minutes required')
    delta={k:before[k]-after[k] for k in roles}
    return {'saved_minutes_by_role':delta,'net_saved_minutes':sum(delta.values()),'burden_increased':[k for k in roles if delta[k]<0],'status':'DECLARED INPUTS ONLY; no observed gain implied','authority':'NONE'}
def render():
    items=catalog(); cards=[]
    for x in items:
        content=' '.join([x['title'],x['question'],*x['skills']]); safe=lambda k:escape(x[k])
        cards.append(f'''<article data-terms="{escape(content.lower(),quote=True)}"><p class="tag">#{x['id']} · Research candidate</p><h2>{safe('title')}</h2><p>{safe('question')}</p><p><b>Human consequence</b> {safe('consequence')}</p><p><b>Expertise</b> {escape(' · '.join(x['skills']))}</p><details><summary>Challenge, scope and return</summary><p><b>Falsifier</b> {safe('falsifier')}</p><p>{safe('limit')}</p><p>Return evidence voluntarily through the existing issue or an agreed channel. Do not include private information here.</p></details><a href="{safe('source')}" rel="noreferrer">Source issue #{x['id']} (external)</a> <a href="packets/{x['id']}.json" download>Research packet JSON</a></article>''')
    template=(ROOT/'template.html').read_text()
    return template.replace('<!--CARDS-->','\n'.join(cards))
def main():
    p=argparse.ArgumentParser(); s=p.add_subparsers(dest='cmd',required=True)
    x=s.add_parser('match');x.add_argument('query'); x=s.add_parser('packet');x.add_argument('id',type=int); x=s.add_parser('route');x.add_argument('gap');x.add_argument('--without-boardy',action='store_true');s.add_parser('render')
    a=p.parse_args()
    if a.cmd=='match': out=match(a.query)
    elif a.cmd=='packet': out=packet(a.id)
    elif a.cmd=='route': out=routes(a.gap,('local','public','direct') if a.without_boardy else ('local','public','boardy','direct'))
    else: print(render(),end="");return
    print(json.dumps(out,indent=2,ensure_ascii=False,sort_keys=True))
if __name__=='__main__':main()
