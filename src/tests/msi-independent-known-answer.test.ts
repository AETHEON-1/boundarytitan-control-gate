import { readFileSync } from 'node:fs';
import { runMsiObservabilityBenchmark, type EnergyChannel, type EnergyReference, type ObserverReport } from '../workflows/msi-observability-benchmark';

type KnownCase = {
  case: string;
  broad: [string, string][];
  msi: [string, string][];
  expected: 'TIE' | 'MSI_DOMINATES' | 'BROAD_DOMINATES' | 'INCOMPARABLE';
};
const fixture = JSON.parse(readFileSync('research/fixtures/msi-independent-known-answers.json', 'utf8')) as {
  raw_evidence_canonical_json: string;
  metadata: { boundary_id: string; interval_start: string; interval_end: string;
    calibration_id: string; required_channel_ids: string[]; tolerance_j: string };
  raw_evidence_sha256: string;
  known_answers: KnownCase[];
};
const raw = JSON.parse(fixture.raw_evidence_canonical_json) as {
  events: Array<{ channel_id: string; kind: EnergyChannel['kind']; joules: string; unit: string }>;
};
const channels: EnergyChannel[] = raw.events.map(e => ({
  id: e.channel_id, kind: e.kind, joules: Number(e.joules), unit: e.unit
}));
const reference: EnergyReference = {
  reference_id: 'independent-known-answer-fixture',
  channels,
  tolerance_j: Number(fixture.metadata.tolerance_j),
  boundary_id: fixture.metadata.boundary_id,
  interval_start: fixture.metadata.interval_start,
  interval_end: fixture.metadata.interval_end,
  calibration_id: fixture.metadata.calibration_id,
  raw_evidence_sha256: fixture.raw_evidence_sha256,
  independent_custodian_id: 'declared-fixture-custodian-not-verified'
};
const channelKinds = new Map(channels.map(c => [c.id, c.kind]));
function observer(trial: string, observerClass: ObserverReport['observer_class'],
                  values: [string, string][]): ObserverReport {
  return {
    trial_id: trial,
    observer_id: observerClass,
    observer_class: observerClass,
    channels: values.map(([id, joules]) => ({
      id, joules: Number(joules), kind: channelKinds.get(id)!, unit: 'J'
    })),
    declared_complete: true,
    uncertainty_notes: []
  };
}

describe('independently authored BT-MSI known-answer fixtures', () => {
  test.each(fixture.known_answers)('$case', item => {
    const result = runMsiObservabilityBenchmark(reference, [
      observer(item.case, 'BROAD_CAPABILITY', item.broad),
      observer(item.case, 'MINIMUM_SUFFICIENT_INTELLIGENCE', item.msi)
    ]);
    const expected = item.expected === 'MSI_DOMINATES'
      ? 'MSI_BETTER_ON_ALL_PAIRED_TRIALS'
      : item.expected === 'BROAD_DOMINATES'
        ? 'BROAD_CAPABILITY_BETTER_ON_ALL_PAIRED_TRIALS'
        : item.expected === 'TIE'
          ? 'NO_DIFFERENCE_ON_ALL_PAIRED_TRIALS'
          : 'MIXED_OR_INCOMPARABLE';
    expect(result.comparative_result).toBe(expected);
  });
});
