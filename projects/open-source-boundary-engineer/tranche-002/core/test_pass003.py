import unittest,copy,json
from pathlib import Path
import engineer as e
import test_engineer as fixtures
from test_engineer import P,D,OWNER
# Reuse fixture helpers without inheriting the old test methods.
class TestPass003(unittest.TestCase):
    def setUp(self): self.t=fixtures.TestRepair();self.t.setUp();self.addCleanup(self.t.tearDown)
    def test_P01_shared_public_release(self):
        t=self.t;t.route='public_self_selection';t.cand();t.quals();r=t.add('release',OWNER,'owner',{'recipient':'PUBLIC','scope':'public_packet','expires':'2026-12-12T13:00:00Z'},attempt_id='B');t.access();t.receipt();a=t.audit();self.assertIn('receipt',a['recorded_stages']);self.assertEqual(a['shared_public_release_ids'],[r]);self.assertEqual(a['reported_dispatch_count'],0)
    def test_P01_shared_release_withdrawal(self):
        t=self.t;t.route='public_self_selection';t.cand();t.quals();t.add('release',OWNER,'owner',{'recipient':'PUBLIC','scope':'public_packet','expires':'2026-12-12T13:00:00Z'},attempt_id='B');t.access();t.add('withdraw_release',OWNER,'owner',{'recipient':'PUBLIC','scope':'public_packet'},attempt_id='B');t.receipt();a=t.audit();self.assertNotIn('receipt',a['recorded_stages']);self.assertEqual(a['reported_receipt_count'],1)
    def test_P02_release_id_permutation(self):
        t=self.t;t.cand();t.quals();t.add('release',OWNER,'owner',{'recipient':'R','scope':'exact_packet_invitation','expires':'2026-12-12T12:06:30Z'},event_id='a',at='2026-12-12T12:04:00Z');t.add('release',OWNER,'owner',{'recipient':'R','scope':'exact_packet_invitation','expires':'2026-12-12T13:00:00Z'},event_id='b',at='2026-12-12T12:04:00Z');t.access();t.queue();t.send();raw=[copy.deepcopy(r['event']) for r in e.verify_ledger(t.path)];a=t.audit();raw[3]['event_id']='z';raw[4]['event_id']='a';rows=[]
        for x in raw:
            r={'seq':len(rows)+1,'prev':rows[-1]['hash'] if rows else e.ZERO,'event':x};r['hash']=e.digest(r);rows.append(r)
        b=e.audit(P,'A',t.route,rows);self.assertFalse(a['dispatch_assertion_recorded']);self.assertFalse(b['dispatch_assertion_recorded']);self.assertEqual(a['contested_dependencies'],b['contested_dependencies']);self.assertEqual(a['reported_dispatch_count'],1)
    def test_P03_conflicting_receipt(self):
        t=self.t;t.setup_send();t.review();t.finish();t.add('receipt','R','recipient',{'recipient':'R','receipt_ref':'fixture:second','dispatch_id':'wrong'});a=t.audit();self.assertIn('gain',a['contested_stages']);self.assertNotIn('gain',a['structurally_qualified']);self.assertEqual(a['reported_receipt_count'],2)
    def test_P04_packet_scope_does_not_expand(self):
        t=self.t;t.setup_send();t.stop('decline','packet_recipient',attempt_id='B',packet_digest='a'*64);t.review();self.assertIn('review',t.audit()['recorded_stages'])
    def test_P04_explicit_challenge_scope(self):
        t=self.t;t.setup_send();t.add('decline','R','recipient',{'recipient':'R','scope':'challenge_recipient','challenge_id':P['challenge_id']},attempt_id='B',packet_digest='a'*64);t.review();a=t.audit();self.assertNotIn('accept',a['recorded_stages']);self.assertTrue(a['stop_report_ids'])
    def test_P05_shared_source(self):
        t=self.t;t.cand();t.add('qualification','Q','shared',{'recipient':'R','basis':'fixture:q'});t.add('independence','Q','shared',{'recipient':'R','conflict_assessment':'fixture:i'});t.release();t.access();t.queue();t.send();self.assertFalse(t.audit()['dispatch_assertion_recorded'])
    def test_P06_explicit_unrelated_stop(self):
        t=self.t;t.pre();t.queue();x=t.add('decline','unrelated','other',{'recipient':'other','scope':'attempt'});t.send();a=t.audit();self.assertTrue(a['dispatch_assertion_recorded']);self.assertNotIn(x,a['stop_report_ids']);self.assertTrue(any(y['event_id']==x for y in a['anomalies']))
    def test_P07_unscoped_silence(self):
        t=self.t;t.setup_send();t.review();t.finish();t.add('no_response','router','router',{'recipient':'R'});a=t.audit();self.assertEqual(a['silence_reconciliation'][0]['status'],'UNRESOLVED WINDOW OR SCOPE');self.assertIn('gain',a['recorded_stages'])
    def test_P07_conflicting_window(self):
        t=self.t;t.setup_send();t.review();t.finish();t.add('no_response','router','router',{'recipient':'R','awaited_kind':'receipt','window_start':'2026-12-12T12:07:00Z','window_end':'2026-12-12T12:09:00Z'});a=t.audit();self.assertEqual(a['silence_reconciliation'][0]['status'],'CONFLICTING REPORTS');self.assertIn('gain',a['contested_stages']);self.assertNotIn('gain',a['recorded_stages'])
    def test_P07_no_match_not_absence(self):
        t=self.t;t.setup_send();t.add('no_response','router','router',{'recipient':'R','awaited_kind':'receipt','window_start':'2026-12-12T12:07:00Z','window_end':'2026-12-12T12:08:00Z'});a=t.audit();self.assertIn('NOT PROOF OF ABSENCE',a['silence_reconciliation'][0]['status'])
    def test_P08_wrong_beneficiary(self):
        t=self.t;t.setup_send();t.review();t.finish();rows=e.verify_ledger(t.path);rows[-1]['event']['details']['beneficiary_id']='other';rows[-1]['hash']=e.digest({k:v for k,v in rows[-1].items() if k!='hash'});a=e.audit(P,'A',t.route,rows);self.assertNotIn('gain',a['recorded_stages']);self.assertTrue(a['observed_report_ids']['gain'])
    def test_P08_unbound_legacy(self):
        t=self.t;t.setup_send();t.review();t.finish();rows=e.verify_ledger(t.path);del rows[-1]['event']['details']['beneficiary_id'];rows[-1]['hash']=e.digest({k:v for k,v in rows[-1].items() if k!='hash'});self.assertNotIn('gain',e.audit(P,'A',t.route,rows)['recorded_stages'])
    def test_P09_quarantine_invalid(self):
        t=self.t;inp=t.path.with_name('event.json');q=t.path.with_name('quarantine.jsonl');inp.write_bytes(b'{"secret":"synthetic-private", "kind":"new"}');self.assertRaises(ValueError,e.append_file,t.path,inp,q);rec=e.parse(q.read_text());self.assertEqual(rec['sha256'],e.hashlib.sha256(inp.read_bytes()).hexdigest());self.assertFalse(rec['payload_retained']);self.assertNotIn('synthetic-private',q.read_text());self.assertEqual(e.verify_ledger(t.path),[])
    def test_P09_quarantine_size(self):
        t=self.t;inp=t.path.with_name('event.json');q=t.path.with_name('quarantine');inp.write_bytes(b'x'*(e.QUARANTINE_MAX_BYTES+20));self.assertRaises(ValueError,e.append_file,t.path,inp,q);self.assertEqual(e.parse(q.read_text())['digest_scope'],'prefix')
    def test_P09_full_quarantine(self):
        t=self.t;inp=t.path.with_name('event.json');q=t.path.with_name('quarantine');inp.write_bytes(b'bad');q.write_text('{}\n'*e.QUARANTINE_MAX_RECORDS);before=q.read_bytes();self.assertRaises(ValueError,e.append_file,t.path,inp,q);self.assertEqual(before,q.read_bytes())
    def test_P10_packet_refusal_control(self):
        t=self.t;t.setup_send();t.stop('decline','packet_recipient',attempt_id='B');t.review();self.assertNotIn('accept',t.audit()['recorded_stages'])
    def test_P11_timestamp_overflow(self):
        t=self.t;self.assertRaises(ValueError,t.add,'no_response',at='0001-01-01T00:00:00+14:00');self.assertEqual(e.verify_ledger(t.path),[])
if __name__=='__main__':unittest.main()
