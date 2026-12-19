"""Reconcile old events without upgrading packet versions or inventing missing fields."""
import json,tempfile
from pathlib import Path
import engineer as e
root=Path(__file__).parent;p=e.load(root/'legacy-specimen-127.json');results=[]
for version,key in [('0.1','results'),('0.2','probes')]:
    originals=e.load(root/f'original-omissions-{version}-reproduced.json')
    for item in originals[key]:
        if 'events' not in item:continue
        events=item['events']; route=events[0]['route'] if events else 'direct_public_invitation'
        with tempfile.TemporaryDirectory() as tmp:
            ledger=Path(tmp)/'reports.jsonl';e.init_ledger(ledger);rejected=[]
            for event in events:
                try:e.append_event(ledger,event)
                except ValueError as ex:rejected.append({'event':event,'error':str(ex)})
            rows=e.verify_ledger(ledger);a=e.audit(p,'A',route,rows)
            results.append({'origin':version,'id':item['id'],'original_event_count':len(events),'retained_count':len(rows),'rejected':rejected,'audit':a})
print(json.dumps({'scope':'Original declared events, no fabricated beneficiary binding; rejected inputs retained in this replay output, not promoted to valid events.','results':results},indent=2,ensure_ascii=False,sort_keys=True))
