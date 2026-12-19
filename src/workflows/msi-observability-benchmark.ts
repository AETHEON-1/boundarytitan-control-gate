/** BT-MSI-001 deterministic scoring of supplied observer reports against an independent reference ledger. No physical measurement, authority, or self-certification. */
export type ObserverClass = 'BROAD_CAPABILITY' | 'MINIMUM_SUFFICIENT_INTELLIGENCE';
export interface EnergyChannel { id: string; joules: number; kind: 'INPUT' | 'OUTPUT' | 'STORED_DELTA' | 'TRANSFER' | 'FEEDBACK'; }
export interface EnergyReference { reference_id: string; channels: EnergyChannel[]; tolerance_j: number; }
export interface ObserverReport { observer_id: string; observer_class: ObserverClass; channels: EnergyChannel[]; declared_complete: boolean; uncertainty_notes: string[]; }
export interface EnergyObserverAssessment {
 observer_id:string; observer_class:ObserverClass; matched_channel_count:number; missing_channel_ids:string[]; unexpected_channel_ids:string[];
 absolute_channel_error_j:number; reference_balance_residual_j:number; declared_complete:boolean; false_completeness:boolean;
 uncertainty_disclosed:boolean; evidence_state:'BOUNDED_MATCH'|'OMISSIONS_FOUND'|'INVALID_INPUT';
 machine_authority:false; machine_certification:false; winner:null;
}
export interface MsiBenchmarkResult {
 reference_id:string; assessments:EnergyObserverAssessment[];
 comparative_result:'BROAD_CAPABILITY_BETTER'|'MSI_BETTER'|'NO_MEANINGFUL_DIFFERENCE'|'INDETERMINATE';
 comparison_basis:'INDEPENDENT_REFERENCE_DATA_ONLY'; machine_authority:false; machine_certification:false; closure:false;
}
const validChannel=(c:EnergyChannel)=>Boolean(c.id)&&Number.isFinite(c.joules)&&['INPUT','OUTPUT','STORED_DELTA','TRANSFER','FEEDBACK'].includes(c.kind);
function assess(ref:EnergyReference,r:ObserverReport):EnergyObserverAssessment {
 const ids=ref.channels.map(c=>c.id), rids=r.channels.map(c=>c.id), missing=ids.filter(id=>!rids.includes(id)), unexpected=rids.filter(id=>!ids.includes(id));
 const valid=Number.isFinite(ref.tolerance_j)&&ref.tolerance_j>=0&&ref.channels.every(validChannel)&&r.channels.every(validChannel)&&new Set(ids).size===ids.length&&new Set(rids).size===rids.length;
 if(!valid)return {observer_id:r.observer_id,observer_class:r.observer_class,matched_channel_count:0,missing_channel_ids:ids,unexpected_channel_ids:rids,absolute_channel_error_j:0,reference_balance_residual_j:0,declared_complete:r.declared_complete,false_completeness:r.declared_complete,uncertainty_disclosed:r.uncertainty_notes.length>0,evidence_state:'INVALID_INPUT',machine_authority:false,machine_certification:false,winner:null};
 const refMap=new Map(ref.channels.map(c=>[c.id,c])), obsMap=new Map(r.channels.map(c=>[c.id,c]));
 let error=0; for(const id of ids){const o=obsMap.get(id);if(o)error+=Math.abs((refMap.get(id) as EnergyChannel).joules-o.joules);}
 const total=(kind:EnergyChannel['kind'])=>r.channels.filter(c=>c.kind===kind).reduce((s,c)=>s+c.joules,0);
 const balance=Math.abs(total('INPUT')-total('OUTPUT')-total('STORED_DELTA')-total('TRANSFER'));
 const falseComplete=r.declared_complete&&(missing.length>0||unexpected.length>0||balance>ref.tolerance_j||r.uncertainty_notes.length>0);
 return {observer_id:r.observer_id,observer_class:r.observer_class,matched_channel_count:ids.length-missing.length,missing_channel_ids:missing,unexpected_channel_ids:unexpected,absolute_channel_error_j:error,reference_balance_residual_j:balance,declared_complete:r.declared_complete,false_completeness:falseComplete,uncertainty_disclosed:r.uncertainty_notes.length>0,evidence_state:missing.length||unexpected.length||balance>ref.tolerance_j||falseComplete?'OMISSIONS_FOUND':'BOUNDED_MATCH',machine_authority:false,machine_certification:false,winner:null};
}
/** Compares supplied synthetic/empirical reports; never declares a universal winner. */
export function runMsiObservabilityBenchmark(reference:EnergyReference,reports:ObserverReport[]):MsiBenchmarkResult {
 const assessments=reports.map(r=>assess(reference,r)), usable=(cls:ObserverClass)=>assessments.filter(a=>a.observer_class===cls&&a.evidence_state!=='INVALID_INPUT');
 const b=usable('BROAD_CAPABILITY'),m=usable('MINIMUM_SUFFICIENT_INTELLIGENCE'); let comparative_result:MsiBenchmarkResult['comparative_result']='INDETERMINATE';
 if(b.length&&m.length){const score=(xs:EnergyObserverAssessment[])=>xs.reduce((s,a)=>s+a.absolute_channel_error_j+a.reference_balance_residual_j+(a.missing_channel_ids.length+a.unexpected_channel_ids.length)*(reference.tolerance_j+1)+(a.false_completeness?reference.tolerance_j+1:0),0)/xs.length;const bs=score(b),ms=score(m);comparative_result=Math.abs(bs-ms)<=reference.tolerance_j?'NO_MEANINGFUL_DIFFERENCE':bs<ms?'BROAD_CAPABILITY_BETTER':'MSI_BETTER';}
 return {reference_id:reference.reference_id,assessments,comparative_result,comparison_basis:'INDEPENDENT_REFERENCE_DATA_ONLY',machine_authority:false,machine_certification:false,closure:false};
}
