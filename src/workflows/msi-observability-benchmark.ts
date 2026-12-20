/** BT-MSI-001 corrective pass: paired, non-compensatory comparison of supplied reports. */
export type ObserverClass = 'BROAD_CAPABILITY' | 'MINIMUM_SUFFICIENT_INTELLIGENCE';
export type ChannelKind = 'INPUT' | 'OUTPUT' | 'STORED_DELTA' | 'TRANSFER' | 'FEEDBACK';
export interface EnergyChannel { id: string; joules: number; kind: ChannelKind; unit: string; }
export interface EnergyReference {
  reference_id: string; channels: EnergyChannel[]; tolerance_j: number; boundary_id: string;
  interval_start: string; interval_end: string; calibration_id: string;
  raw_evidence_sha256: string; independent_custodian_id: string;
}
export interface ObserverReport {
  trial_id: string; observer_id: string; observer_class: ObserverClass;
  channels: EnergyChannel[]; declared_complete: boolean; uncertainty_notes: string[];
}
export interface ChannelMismatch {
  id: string; reference_kind: ChannelKind; observed_kind: ChannelKind;
  reference_unit: string; observed_unit: string;
}
export interface MetricVector {
  absolute_channel_error_j: number; observer_balance_residual_j: number;
  missing_channel_count: number; unexpected_channel_count: number;
  channel_classification_mismatch_count: number; false_completeness_count: number;
}
export interface EnergyObserverAssessment {
  trial_id: string; observer_id: string; observer_class: ObserverClass;
  matched_channel_count: number; missing_channel_ids: string[]; unexpected_channel_ids: string[];
  channel_mismatches: ChannelMismatch[]; absolute_channel_error_j: number;
  /** Computed from the observer's submitted ledger, not from independent instrumentation. */
  observer_balance_residual_j: number;
  declared_complete: boolean; false_completeness: boolean; uncertainty_disclosed: boolean;
  evidence_state: 'BOUNDED_MATCH' | 'OMISSIONS_FOUND' | 'INVALID_INPUT';
  metrics: MetricVector; machine_authority: false; machine_certification: false; winner: null;
}
export type PairedTrialResult = 'MSI_DOMINATES' | 'BROAD_CAPABILITY_DOMINATES' | 'TIE' | 'INDETERMINATE' | 'INCOMPARABLE';
export interface MsiBenchmarkResult {
  reference_id: string;
  reference_quality: 'DECLARED_PROVENANCE_NOT_INDEPENDENTLY_VERIFIED';
  assessments: EnergyObserverAssessment[];
  paired_trials: Array<{ trial_id: string; result: PairedTrialResult }>;
  comparative_result: 'MSI_BETTER_ON_ALL_PAIRED_TRIALS' | 'BROAD_CAPABILITY_BETTER_ON_ALL_PAIRED_TRIALS' |
    'NO_DIFFERENCE_ON_ALL_PAIRED_TRIALS' | 'MIXED_OR_INCOMPARABLE' | 'INDETERMINATE';
  paired_trial_count: number; unpaired_or_invalid_trial_count: number;
  comparison_basis: 'PAIRED_NON_COMPENSATORY_METRIC_DOMINANCE';
  machine_authority: false; machine_certification: false; closure: false;
}
const kinds: ChannelKind[] = ['INPUT', 'OUTPUT', 'STORED_DELTA', 'TRANSFER', 'FEEDBACK'];
const validChannel = (c: EnergyChannel) => Boolean(c && typeof c.id === 'string' && c.id.trim()) &&
  Number.isFinite(c.joules) && kinds.includes(c.kind) && typeof c.unit === 'string' && c.unit.trim().length > 0;
const uniqueIds = (xs: EnergyChannel[]) => new Set(xs.map(x => x.id)).size === xs.length;
function validReference(ref: EnergyReference): boolean {
  const start = Date.parse(ref.interval_start), end = Date.parse(ref.interval_end);
  return Boolean(ref.reference_id && ref.boundary_id && ref.calibration_id && ref.independent_custodian_id &&
    /^[a-f0-9]{64}$/i.test(ref.raw_evidence_sha256)) && Number.isFinite(start) && Number.isFinite(end) && end > start &&
    Number.isFinite(ref.tolerance_j) && ref.tolerance_j >= 0 && Array.isArray(ref.channels) &&
    ref.channels.length > 0 && ref.channels.every(validChannel) && uniqueIds(ref.channels);
}
function assess(ref: EnergyReference, r: ObserverReport): EnergyObserverAssessment {
  const ids = Array.isArray(ref?.channels) ? ref.channels.map(c => c?.id || 'INVALID') : [];
  const rids = Array.isArray(r?.channels) ? r.channels.map(c => c?.id || 'INVALID') : [];
  const missing = ids.filter(id => !rids.includes(id));
  const unexpected = rids.filter(id => !ids.includes(id));
  const valid = validReference(ref) && Boolean(r) && Boolean(r.trial_id && r.observer_id) &&
    (r.observer_class === 'BROAD_CAPABILITY' || r.observer_class === 'MINIMUM_SUFFICIENT_INTELLIGENCE') &&
    typeof r.declared_complete === 'boolean' && Array.isArray(r.uncertainty_notes) &&
    r.uncertainty_notes.every(x => typeof x === 'string') && Array.isArray(r.channels) &&
    r.channels.every(validChannel) && uniqueIds(r.channels);
  if (!valid) {
    const zero: MetricVector = { absolute_channel_error_j: 0, observer_balance_residual_j: 0,
      missing_channel_count: ids.length, unexpected_channel_count: rids.length,
      channel_classification_mismatch_count: 0, false_completeness_count: r?.declared_complete ? 1 : 0 };
    return { trial_id: r?.trial_id || 'INVALID', observer_id: r?.observer_id || 'INVALID',
      observer_class: r?.observer_class || 'BROAD_CAPABILITY', matched_channel_count: 0, missing_channel_ids: ids,
      unexpected_channel_ids: rids, channel_mismatches: [], absolute_channel_error_j: 0,
      observer_balance_residual_j: 0, declared_complete: Boolean(r?.declared_complete),
      false_completeness: Boolean(r?.declared_complete), uncertainty_disclosed: Boolean(r?.uncertainty_notes?.length),
      evidence_state: 'INVALID_INPUT', metrics: zero, machine_authority: false,
      machine_certification: false, winner: null };
  }
  const refMap = new Map(ref.channels.map(c => [c.id, c]));
  const obsMap = new Map(r.channels.map(c => [c.id, c]));
  let error = 0;
  const mismatches: ChannelMismatch[] = [];
  for (const id of ids) {
    const expected = refMap.get(id)!; const observed = obsMap.get(id);
    if (!observed) continue;
    error += Math.abs(expected.joules - observed.joules);
    if (expected.kind !== observed.kind || expected.unit !== observed.unit) mismatches.push({
      id, reference_kind: expected.kind, observed_kind: observed.kind,
      reference_unit: expected.unit, observed_unit: observed.unit
    });
  }
  // FEEDBACK is a path annotation. It is not a new energy source and is excluded from the balance sum.
  const total = (kind: ChannelKind) => r.channels.filter(c => c.kind === kind).reduce((s, c) => s + c.joules, 0);
  const residual = Math.abs(total('INPUT') - total('OUTPUT') - total('STORED_DELTA') - total('TRANSFER'));
  const falseComplete = r.declared_complete && (missing.length > 0 || unexpected.length > 0 ||
    mismatches.length > 0 || residual > ref.tolerance_j || r.uncertainty_notes.length > 0);
  const metrics: MetricVector = { absolute_channel_error_j: error, observer_balance_residual_j: residual,
    missing_channel_count: missing.length, unexpected_channel_count: unexpected.length,
    channel_classification_mismatch_count: mismatches.length, false_completeness_count: falseComplete ? 1 : 0 };
  const omissions = missing.length || unexpected.length || mismatches.length || residual > ref.tolerance_j || falseComplete;
  return { trial_id: r.trial_id, observer_id: r.observer_id, observer_class: r.observer_class,
    matched_channel_count: ids.length - missing.length, missing_channel_ids: missing,
    unexpected_channel_ids: unexpected, channel_mismatches: mismatches, absolute_channel_error_j: error,
    observer_balance_residual_j: residual, declared_complete: r.declared_complete,
    false_completeness: falseComplete, uncertainty_disclosed: r.uncertainty_notes.length > 0,
    evidence_state: omissions ? 'OMISSIONS_FOUND' : 'BOUNDED_MATCH', metrics,
    machine_authority: false, machine_certification: false, winner: null };
}
const metricKeys: (keyof MetricVector)[] = ['absolute_channel_error_j', 'observer_balance_residual_j',
  'missing_channel_count', 'unexpected_channel_count', 'channel_classification_mismatch_count', 'false_completeness_count'];
function compare(a: MetricVector, b: MetricVector): PairedTrialResult {
  const aNoWorse = metricKeys.every(k => a[k] <= b[k]);
  const bNoWorse = metricKeys.every(k => b[k] <= a[k]);
  const aStrict = metricKeys.some(k => a[k] < b[k]);
  const bStrict = metricKeys.some(k => b[k] < a[k]);
  if (aNoWorse && aStrict) return 'BROAD_CAPABILITY_DOMINATES';
  if (bNoWorse && bStrict) return 'MSI_DOMINATES';
  if (metricKeys.every(k => a[k] === b[k])) return 'TIE';
  return 'INCOMPARABLE';
}
/** Paired trials only. No weighted aggregate score, statistical claim, authority, or self-certification. */
export function runMsiObservabilityBenchmark(reference: EnergyReference, reports: ObserverReport[]): MsiBenchmarkResult {
  const assessments = reports.map(r => assess(reference, r));
  const grouped = new Map<string, EnergyObserverAssessment[]>();
  for (const a of assessments) grouped.set(a.trial_id, [...(grouped.get(a.trial_id) || []), a]);
  const paired_trials: MsiBenchmarkResult['paired_trials'] = [];
  let unpairedOrInvalid = 0;
  for (const [trial_id, xs] of grouped) {
    const broad = xs.filter(x => x.observer_class === 'BROAD_CAPABILITY');
    const msi = xs.filter(x => x.observer_class === 'MINIMUM_SUFFICIENT_INTELLIGENCE');
    if (xs.some(x => x.evidence_state === 'INVALID_INPUT') || broad.length !== 1 || msi.length !== 1) {
      unpairedOrInvalid++; paired_trials.push({ trial_id, result: 'INDETERMINATE' }); continue;
    }
    paired_trials.push({ trial_id, result: compare(broad[0].metrics, msi[0].metrics) });
  }
  const validPairs = paired_trials.filter(x => x.result !== 'INDETERMINATE');
  const results = validPairs.map(x => x.result);
  let comparative_result: MsiBenchmarkResult['comparative_result'] = 'INDETERMINATE';
  if (validPairs.length) {
    if (results.every(x => x === 'MSI_DOMINATES')) comparative_result = 'MSI_BETTER_ON_ALL_PAIRED_TRIALS';
    else if (results.every(x => x === 'BROAD_CAPABILITY_DOMINATES')) comparative_result = 'BROAD_CAPABILITY_BETTER_ON_ALL_PAIRED_TRIALS';
    else if (results.every(x => x === 'TIE')) comparative_result = 'NO_DIFFERENCE_ON_ALL_PAIRED_TRIALS';
    else comparative_result = 'MIXED_OR_INCOMPARABLE';
  }
  return { reference_id: reference.reference_id || 'INVALID_REFERENCE',
    reference_quality: 'DECLARED_PROVENANCE_NOT_INDEPENDENTLY_VERIFIED', assessments, paired_trials,
    comparative_result, paired_trial_count: validPairs.length, unpaired_or_invalid_trial_count: unpairedOrInvalid,
    comparison_basis: 'PAIRED_NON_COMPENSATORY_METRIC_DOMINANCE',
    machine_authority: false, machine_certification: false, closure: false };
}
