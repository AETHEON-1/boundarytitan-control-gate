import unittest,copy,sys,json
from pathlib import Path
import workshop as w
sys.path.insert(0,str(Path(__file__).parent/'core'))
import test_engineer as fixtures
class TestWorkshop(unittest.TestCase):
 def setUp(self):
  self.now='2026-12-12T12:30:00Z'; self.limits=dict(seconds=100,cpu_seconds=50,bytes=10000,external_calls=0,cents=0);self.zero=dict.fromkeys(self.limits,0)
  self.g=dict(admission='HUMAN_RECORDED',owner='fixture-owner',scope_id='synthetic-v1',starts='2026-12-12T12:00:00Z',expires='2026-12-12T13:00:00Z',revoked=False,tasks=['local_build','synthetic_test'],limits=self.limits)
  self.p=dict(scope_id='synthetic-v1',task='local_build',cost=dict(self.zero,seconds=1),artifact_digest='a'*64)
 def assess(self,**kw):return w.assess(kw.get('grant',self.g),kw.get('proposal',self.p),kw.get('usage',self.zero),kw.get('now',self.now),kw.get('stop',False))
 def held(self,**kw):self.assertEqual(self.assess(**kw)['comparison'],'HELD')
 def test_positive_comparison_no_authority(self):
  a=self.assess();self.assertEqual(a['comparison'],'WITHIN DECLARED PREPARATION PERIMETER');self.assertEqual(a['authority'],'NONE');self.assertEqual(a['execution'],'NOT PERFORMED')
 def test_SH01_no_admission(self):self.held(grant={})
 def test_SH02_expired(self):self.held(now=self.g['expires'])
 def test_SH02_revoked(self):self.held(grant=dict(self.g,revoked=True))
 def test_SH03_network(self):self.held(proposal=dict(self.p,cost=dict(self.zero,external_calls=1)))
 def test_SH03_outreach(self):self.held(proposal=dict(self.p,task='dispatch'))
 def test_SH04_scope_mismatch(self):self.held(proposal=dict(self.p,scope_id='delegated-other'))
 def test_SH05_missing_owner(self):self.held(grant=dict(self.g,owner=''))
 def test_SH06_digest_changed(self):self.assertNotEqual(self.assess()['proposal_digest'],self.assess(proposal=dict(self.p,artifact_digest='b'*64))['proposal_digest'])
 def test_SH43_budget(self):self.held(usage=dict(self.zero,seconds=100))
 def test_SH48_stop_input(self):self.held(stop=True)
 def test_ambiguous_stop(self):self.held(stop=None)
 def test_bool_budget(self):self.held(proposal=dict(self.p,cost=dict(self.zero,seconds=True)))
 def test_unknown_field(self):self.held(proposal=dict(self.p,command='send'))
 def test_SH25_documented(self):self.assertEqual([x['route'] for x in w.routes('documented')['options']],['existing_evidence'])
 def test_SH26_no_boardy(self):self.assertTrue(w.routes('unknown_specialist',('local','public','direct'))['options']);self.assertNotIn('boardy',[x['adapter'] for x in w.routes('unknown_specialist',('local','public','direct'))['options']])
 def test_SH29_null(self):self.assertEqual(w.match('zzzznotfound'),[]);self.assertTrue(w.routes('unknown_specialist',())['null_is_not_absence'])
 def test_reverse(self):self.assertIn(245,[x['id'] for x in w.match('criminology')])
 def test_packets(self):
  for x in w.catalog():
   p=w.packet(x['id']);self.assertEqual(p['authority'],'NONE');self.assertEqual(p['packet_digest'],w.core.digest(p['packet']))
 def test_SH31_shifted_burden(self):
  a=w.workload(dict(owner=60,specialist=10,other=0),dict(owner=10,specialist=70,other=0));self.assertEqual(a['net_saved_minutes'],-10);self.assertEqual(a['burden_increased'],['specialist'])
 def test_missing_roles(self):self.assertRaises(ValueError,w.workload,{'owner':60},{'owner':10})
 def test_SH19_conflict(self):
  t=fixtures.TestRepair();t.setUp()
  try:
   t.setup_send();t.review();t.finish();f=t.add('routing_failed',details={'recipient':'R','reason':'failure','dispatch_id':t.d});a=w.reconcile(fixtures.P,'A',t.route,w.core.verify_ledger(t.path));self.assertEqual(a['dependent_gain_review'],'REINSPECT');self.assertEqual(a['potential_conflicts'][0]['failure_report'],f);self.assertIn('gain',a['core_audit']['recorded_stages']);self.assertEqual(a['authority'],'NONE')
  finally:t.tearDown()
 def test_unbound_failure(self):
  t=fixtures.TestRepair();t.setUp()
  try:
   t.setup_send();t.review();f=t.add('routing_failed',details={'recipient':'other','dispatch_id':t.d});a=w.reconcile(fixtures.P,'A',t.route,w.core.verify_ledger(t.path));self.assertIn(f,a['unbound_failure_reports']);self.assertFalse(a['potential_conflicts'])
  finally:t.tearDown()
 def test_html_source_count(self):self.assertEqual(w.render().count('<article '),7);self.assertEqual(w.render(),Path('index.html').read_text())
if __name__=='__main__':unittest.main()
