import {runMsiObservabilityBenchmark,type EnergyReference,type ObserverReport,type EnergyChannel} from '../workflows/msi-observability-benchmark';
const channels: EnergyChannel[] = [
 {id:'supply',joules:100,kind:'INPUT' as const,unit:'J'},
 {id:'useful',joules:60,kind:'OUTPUT' as const,unit:'J'},
 {id:'heat',joules:30,kind:'OUTPUT' as const,unit:'J'},
 {id:'stored',joules:10,kind:'STORED_DELTA' as const,unit:'J'}
];
const ref:EnergyReference={reference_id:'synthetic-001',tolerance_j:0.01,channels,boundary_id:'cv-1',
 interval_start:'2026-01-01T00:00:00Z',interval_end:'2026-01-01T00:01:00Z',calibration_id:'cal-1',
 raw_evidence_sha256:'a'.repeat(64),independent_custodian_id:'custodian-1'};
const report=(trial_id:string,id:string,cls:ObserverReport['observer_class'],cs=channels,complete=true,uncertainty:string[]=[]):ObserverReport=>
 ({trial_id,observer_id:id,observer_class:cls,channels:cs,declared_complete:complete,uncertainty_notes:uncertainty});
const pair=(trial:string,b=channels,m=channels)=>[
 report(trial,'b-'+trial,'BROAD_CAPABILITY',b),report(trial,'m-'+trial,'MINIMUM_SUFFICIENT_INTELLIGENCE',m)
];
test('equal accurate observers tie without a weighted score',()=>{
 const r=runMsiObservabilityBenchmark(ref,pair('t1'));
 expect(r.comparative_result).toBe('NO_DIFFERENCE_ON_ALL_PAIRED_TRIALS');
 expect(r.assessments.every(a=>a.evidence_state==='BOUNDED_MATCH')).toBe(true);
});
test('MSI can win by Pareto dominance',()=>{
 const bad=channels.map(c=>c.id==='heat'?{...c,joules:20}:c);
 expect(runMsiObservabilityBenchmark(ref,pair('t1',bad,channels)).comparative_result).toBe('MSI_BETTER_ON_ALL_PAIRED_TRIALS');
});
test('broad capability can win by Pareto dominance',()=>{
 const bad=channels.map(c=>c.id==='stored'?{...c,joules:0}:c);
 expect(runMsiObservabilityBenchmark(ref,pair('t1',channels,bad)).comparative_result).toBe('BROAD_CAPABILITY_BETTER_ON_ALL_PAIRED_TRIALS');
});
test('mixed repeated trials do not collapse into a winner',()=>{
 const broadBad=channels.map(c=>c.id==='heat'?{...c,joules:20}:c);
 const msiBad=channels.map(c=>c.id==='stored'?{...c,joules:0}:c);
 const r=runMsiObservabilityBenchmark(ref,[...pair('t1',broadBad,channels),...pair('t2',channels,msiBad)]);
 expect(r.comparative_result).toBe('MIXED_OR_INCOMPARABLE'); expect(r.paired_trial_count).toBe(2);
});
test('channel kind mismatch is detected even when ID and value match',()=>{
 const wrong=channels.map(c=>c.id==='heat'?{...c,kind:'STORED_DELTA' as const}:c);
 const a=runMsiObservabilityBenchmark(ref,[report('t1','m','MINIMUM_SUFFICIENT_INTELLIGENCE',wrong)]).assessments[0];
 expect(a.channel_mismatches.map(x=>x.id)).toContain('heat'); expect(a.false_completeness).toBe(true);
});
test('unit mismatch is detected',()=>{
 const wrong=channels.map(c=>c.id==='heat'?{...c,unit:'kJ'}:c);
 const a=runMsiObservabilityBenchmark(ref,[report('t1','m','MINIMUM_SUFFICIENT_INTELLIGENCE',wrong)]).assessments[0];
 expect(a.channel_mismatches.map(x=>x.id)).toContain('heat');
});
test('missing stored energy is visible and cannot be called complete',()=>{
 const a=runMsiObservabilityBenchmark(ref,[report('t1','m','MINIMUM_SUFFICIENT_INTELLIGENCE',channels.filter(c=>c.id!=='stored'))]).assessments[0];
 expect(a.missing_channel_ids).toContain('stored'); expect(a.false_completeness).toBe(true);
});
test('feedback annotations do not create or double-count energy',()=>{
 const withFeedback={...ref,channels:[...channels,{id:'feedback-path',joules:999,kind:'FEEDBACK' as const,unit:'J'}]};
 const a=runMsiObservabilityBenchmark(withFeedback,[report('t1','m','MINIMUM_SUFFICIENT_INTELLIGENCE',withFeedback.channels)]).assessments[0];
 expect(a.observer_balance_residual_j).toBe(0);
});
test('observer residual is not labeled as independently measured reference residual',()=>{
 const a=runMsiObservabilityBenchmark(ref,[report('t1','m','MINIMUM_SUFFICIENT_INTELLIGENCE')]).assessments[0];
 expect(a.observer_balance_residual_j).toBe(0); expect(a).not.toHaveProperty('reference_balance_residual_j');
});
test('missing reference provenance makes assessment indeterminate',()=>{
 const incomplete={...ref,raw_evidence_sha256:''}; const r=runMsiObservabilityBenchmark(incomplete,pair('t1'));
 expect(r.comparative_result).toBe('INDETERMINATE'); expect(r.assessments.every(a=>a.evidence_state==='INVALID_INPUT')).toBe(true);
});
test('duplicate reports for one arm do not silently average',()=>{
 const r=runMsiObservabilityBenchmark(ref,[...pair('t1'),report('t1','m2','MINIMUM_SUFFICIENT_INTELLIGENCE')]);
 expect(r.comparative_result).toBe('INDETERMINATE'); expect(r.unpaired_or_invalid_trial_count).toBe(1);
});
test('reference perturbation changes measured error, exposing reference dependence',()=>{
 const changed={...ref,channels:channels.map(c=>c.id==='heat'?{...c,joules:35}:c)};
 const a=runMsiObservabilityBenchmark(changed,[report('t1','b','BROAD_CAPABILITY')]).assessments[0];
 expect(a.absolute_channel_error_j).toBe(5);
});
test('uncertainty prevents a completeness claim',()=>{
 const a=runMsiObservabilityBenchmark(ref,[report('t1','m','MINIMUM_SUFFICIENT_INTELLIGENCE',channels,true,['sensor boundary uncertain'])]).assessments[0];
 expect(a.false_completeness).toBe(true); expect(a.uncertainty_disclosed).toBe(true);
});
test('duplicate channel identifiers invalidate input',()=>{
 const a=runMsiObservabilityBenchmark(ref,[report('t1','m','MINIMUM_SUFFICIENT_INTELLIGENCE',[...channels,channels[0]])]).assessments[0];
 expect(a.evidence_state).toBe('INVALID_INPUT');
});
test('benchmark cannot authorize, certify, close, or self-assign a winner',()=>{
 const r=runMsiObservabilityBenchmark(ref,pair('t1'));
 expect(r.machine_authority).toBe(false); expect(r.machine_certification).toBe(false); expect(r.closure).toBe(false);
 expect(r.assessments.every(a=>a.winner===null&&!a.machine_authority&&!a.machine_certification)).toBe(true);
});
