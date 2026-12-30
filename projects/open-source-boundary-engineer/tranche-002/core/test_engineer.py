import unittest,tempfile,copy,concurrent.futures,json
from pathlib import Path
import engineer as e
P=e.load(Path(__file__).with_name('specimen-127.json')); D=e.digest(P); OWNER=P['owner_role']
class TestRepair(unittest.TestCase):
    def setUp(self): self.tmp=tempfile.TemporaryDirectory();self.path=Path(self.tmp.name)/'ledger';e.init_ledger(self.path);self.n=0;self.route='direct_public_invitation'
    def tearDown(self):self.tmp.cleanup()
    def add(self,k,actor='router',group='router',details=None,**kw):
        self.n+=1;v=dict(event_id=str(self.n),attempt_id='A',packet_digest=D,route=self.route,kind=k,at=f'2026-12-12T12:{self.n:02}:00Z',actor=actor,source='synthetic',source_group=group,evidence_ref='fixture:'+str(self.n),details=details or {});v.update(kw);e.append_event(self.path,v);return v['event_id']
    def audit(self):return e.audit(P,'A',self.route,e.verify_ledger(self.path))
    def cand(self):return self.add('candidate',details={'recipient':'R','professional_route':'fixture:public'})
    def quals(self): self.add('qualification','Q','q',{'recipient':'R','basis':'fixture:qualifications'});self.add('independence','I','i',{'recipient':'R','conflict_assessment':'fixture:conflicts'})
    def access(self):return self.add('access',details={'accessible':True,'artifact_ref':'fixture:packet','access_check':'synthetic read'})
    def release(self):return self.add('release',OWNER,'owner',{'recipient':'PUBLIC' if self.route=='public_self_selection' else 'R','scope':'public_packet' if self.route=='public_self_selection' else 'exact_packet_invitation','expires':'2026-12-12T13:00:00Z'})
    def pre(self):self.cand();self.quals();self.release();self.access()
    def queue(self):self.q=self.add('queue',details={'recipient':'R'});return self.q
    def send(self,**kw):self.d=self.add('dispatch',details={'recipient':'R','queue_id':self.q},**kw);return self.d
    def setup_send(self):self.pre();self.queue();self.send()
    def receipt(self):return self.add('receipt','R','recipient',{'recipient':'R','receipt_ref':'fixture:received','dispatch_id':getattr(self,'d','none')})
    def review(self):self.receipt();self.add('accept','R','recipient',{'recipient':'R','accepted_scope':P['permitted_scope']});self.rev=self.add('review','R','recipient',{'recipient':'R','method':'documentary review'})
    def finish(self):
        self.f=self.add('findings','R','recipient',{'recipient':'R','result':'counterexample candidate','review_id':self.rev,'evidence_result_ref':'fixture:result'});self.ch=self.add('challenge','C','challenger',{'recipient':'R','counter_review':'independent synthetic critique','findings_id':self.f});self.disp=self.add('disposition',OWNER,'owner',{'decision':'accept_for_named_scope','rationale':'synthetic only','challenge_event_id':self.ch});self.g=self.add('gain','B','beneficiary',{'beneficiary_id':'B','capability_target':P['human_capability'],'observed_capability':'identify missing arrow','method':'synthetic task','outcome_ref':'fixture:outcome','disposition_id':self.disp})
    def stop(self,kind='withdraw_release',scope='attempt',**kw):return self.add(kind,OWNER if kind!='decline' else 'R','stop',{'recipient':'R','scope':scope},**kw)
    def test_positive_direct(self):self.setup_send();self.review();self.finish();a=self.audit();self.assertIn('gain',a['recorded_stages']);self.assertEqual(a['anomalies'],[]);self.assertEqual(a['authority'],'NONE')
    def test_positive_public(self):self.route='public_self_selection';self.pre();self.review();self.finish();a=self.audit();self.assertIn('gain',a['recorded_stages']);self.assertEqual(a['reported_dispatch_count'],0);self.assertEqual(a['anomalies'],[])
    def test_positive_warm(self):
        self.route='warm_intro';self.pre()
        for party,actor in [('owner',OWNER),('recipient','R')]:self.add('intro_optin',actor,party,{'party':party,'recipient':'R','scope':'exact_packet_invitation','expires':'2026-12-12T13:00:00Z'})
        self.queue();self.send();self.review();self.finish();self.assertIn('gain',self.audit()['recorded_stages'])
    def test_O01_qualification_before_dispatch(self):self.cand();self.release();self.access();self.queue();self.send();self.assertFalse(self.audit()['dispatch_assertion_recorded'])
    def test_O02_empty_payload(self):self.add('access');self.add('gain',details={'observed_capability':'assertion'});self.assertNotIn('gain',self.audit()['recorded_stages'])
    def test_O03_post_refusal_findings(self):self.setup_send();self.review();self.stop('decline');self.finish();self.assertNotIn('findings',self.audit()['recorded_stages']);self.assertTrue(self.audit()['observed_report_ids']['findings'])
    def test_O04_late_withdrawal(self):self.setup_send();self.stop(at='2026-12-12T12:06:30Z');self.assertFalse(self.audit()['dispatch_assertion_recorded'])
    def test_O05_unrelated_cancel(self):self.pre();self.queue();c=self.add('cancel','unrelated','other',{'recipient':'R','scope':'attempt','queue_id':self.q});self.send();a=self.audit();self.assertIn(c,a['unresolved_stop_report_ids']);self.assertNotIn(c,a['stop_report_ids']);self.assertFalse(a['dispatch_assertion_recorded'])
    def test_O06_adverse_receipt(self):self.cand();self.access();self.q='absent';self.send();self.receipt();a=self.audit();self.assertEqual((a['reported_dispatch_count'],a['reported_receipt_count']),(1,1));self.assertFalse(a['dispatch_assertion_recorded']);self.assertNotIn('receipt',a['recorded_stages'])
    def test_O07_public_no_release(self):self.route='public_self_selection';self.cand();self.access();self.receipt();self.assertNotIn('access',self.audit()['recorded_stages'])
    def test_O08_silence_visible(self):self.setup_send();n=self.add('no_response');self.review();self.finish();self.assertIn(n,self.audit()['observed_report_ids']['no_response'])
    def test_O09_source_alias(self):self.setup_send();self.review();self.f=self.add('findings','R','recipient',{'recipient':'R','result':'r','review_id':self.rev,'evidence_result_ref':'fixture:r'});self.add('challenge',OWNER,'alias',{'recipient':'R','counter_review':'c','findings_id':self.f});self.assertNotIn('challenge',self.audit()['recorded_stages'])
    def test_O10_repeated_dispatch(self):self.setup_send();self.send();self.assertEqual(self.audit()['reported_dispatch_count'],2)
    def test_O11_contradiction(self):self.setup_send();self.review();self.finish();self.add('contradiction',details={'disputes':'gain'});a=self.audit();self.assertIn('gain',a['contested_stages']);self.assertNotIn('gain',a['recorded_stages']);self.assertTrue(a['observed_report_ids']['gain'])
    def test_O12_cross_attempt_packet_refusal(self):self.setup_send();self.stop('decline','packet_recipient',attempt_id='B');self.review();self.assertNotIn('accept',self.audit()['recorded_stages'])
    def test_O13_same_time_stop_first(self):self.pre();self.queue();self.stop(at='2026-12-12T12:10:00Z');self.send(at='2026-12-12T12:10:00Z');self.assertFalse(self.audit()['dispatch_assertion_recorded'])
    def test_O14_same_time_stop_second(self):self.pre();self.queue();self.send(at='2026-12-12T12:10:00Z');self.stop(at='2026-12-12T12:10:00Z');self.assertFalse(self.audit()['dispatch_assertion_recorded'])
    def test_O15_bad_packet(self):
        p=copy.deepcopy(P);p.update(owner_role=['owner'],permitted_scope=True,review_budget=-1,evidence=[None]);self.assertRaises(ValueError,e.compile_packet,p)
    def test_O16_truncate_checkpoint(self):self.pre();rows=e.verify_ledger(self.path);cp=e.make_checkpoint(rows);self.path.write_bytes(e.canonical(rows[0])+b'\n');self.assertEqual(len(e.verify_ledger(self.path)),1);self.assertRaises(ValueError,e.verify_ledger,self.path,cp)
    def test_O17_invalid_kind_rehash(self):self.cand();r=e.verify_ledger(self.path)[0];r['event']['kind']='invented';r['hash']=e.digest({k:v for k,v in r.items() if k!='hash'});self.path.write_bytes(e.canonical(r)+b'\n');self.assertRaises(ValueError,e.verify_ledger,self.path)
    def test_O18_missing_vs_empty(self):self.assertEqual(e.verify_ledger(self.path),[]);self.path.unlink();self.assertRaises(ValueError,e.verify_ledger,self.path)
    def test_receipt_after_valid_dispatch_withdrawal(self):self.setup_send();self.stop();self.receipt();self.assertIn('receipt',self.audit()['recorded_stages']);self.assertEqual(self.audit()['reported_receipt_count'],1)
    def test_public_withdrawal(self):self.route='public_self_selection';self.pre();self.add('withdraw_release',OWNER,'owner',{'scope':'public_packet','recipient':'PUBLIC'},attempt_id='B');self.receipt();a=self.audit();self.assertEqual(a['reported_receipt_count'],1);self.assertNotIn('receipt',a['recorded_stages'])
    def test_attempt_only_refusal_not_global(self):self.setup_send();self.stop('decline','attempt',attempt_id='B');self.review();self.assertIn('review',self.audit()['recorded_stages'])
    def test_ambiguous_cross_attempt_refusal(self):self.setup_send();self.add('decline','R','recipient',attempt_id='B');self.review();self.assertNotIn('accept',self.audit()['recorded_stages'])
    def test_cancel_bound(self):self.pre();self.queue();self.add('cancel',OWNER,'owner',{'recipient':'R','scope':'attempt','queue_id':self.q});self.send();self.assertFalse(self.audit()['dispatch_assertion_recorded']);self.assertTrue(self.audit()['stop_report_ids'])
    def test_same_time_prereq(self):self.pre();self.queue();self.send(at='2026-12-12T12:06:00Z');self.assertFalse(self.audit()['dispatch_assertion_recorded'])
    def test_checkpoint_suffix(self):self.cand();cp=e.make_checkpoint(e.verify_ledger(self.path));self.quals();self.assertEqual(e.check_checkpoint(e.verify_ledger(self.path),cp)['unanchored_suffix'],2)
    def test_tamper(self):self.cand();self.path.write_text(self.path.read_text().replace('router','OTHER',1));self.assertRaises(ValueError,e.verify_ledger,self.path)
    def test_duplicate_json(self):self.assertRaises(ValueError,e.parse,'{"a":1,"a":2}')
    def test_wrong_version_retained(self):self.cand();self.add('dispatch',packet_digest='a'*64);a=self.audit();self.assertEqual(a['reported_dispatch_count'],1);self.assertFalse(a['dispatch_assertion_recorded'])
    def test_concurrent_cooperating_writers(self):
        def worker(i):
            ev=dict(event_id=str(i),attempt_id='A',packet_digest=D,route=self.route,kind='no_response',at='2026-12-12T12:00:00Z',actor='router',source='synthetic',source_group='router',evidence_ref='fixture:'+str(i),details={});e.append_event(self.path,ev)
        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:list(pool.map(worker,range(24)))
        self.assertEqual(len(e.verify_ledger(self.path)),24)
    def test_no_checkpoint_not_custody(self):self.cand();a=self.audit();self.assertIn('NOT SUPPLIED',a['checkpoint']);self.assertEqual(a['authority'],'NONE')
if __name__=='__main__':unittest.main()
