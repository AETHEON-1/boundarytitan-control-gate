import { laneRegistry } from '../fixtures/lane-registry';
import type { FailureEvent } from '../types/failure-event-contracts';
import { buildFailureRoutingPacket, classifyFailureEvent } from '../workflows/failure-routing';

const completeEvent: FailureEvent = {
  schema_version: '0.1',
  event_id: 'run-100-job-verify-step-8',
  occurred_at: '2026-12-25T16:00:00Z',
  source: { provider: 'github-actions', workflow_run_id: '100', job_id: 'verify', step_number: 8, commit_sha: 'abc123' },
  signal: { kind: 'STEP_FAILED', name: 'Verify repository state', summary: 'Repository state verifier returned a non-zero exit code.' },
  evidence: { completeness: 'COMPLETE', refs: ['run:100', 'job:verify', 'step:8'], note: 'Step conclusion and run metadata retrieved.' },
  taxonomy_hint: 'FT-01',
  deduplication_key: 'github-actions:100:verify:8',
};

test('classifies only a complete, explicitly hinted event as a candidate', () => {
  expect(classifyFailureEvent(completeEvent)).toEqual({
    class_id: 'FT-01',
    status: 'CANDIDATE',
    rationale: 'Explicit taxonomy hint retained as a candidate; causal mechanism has not been established.',
    root_cause: 'UNKNOWN',
  });
});

test('preserves incomplete evidence as unclassified and indeterminate in meaning', () => {
  const event = { ...completeEvent, evidence: { completeness: 'PARTIAL' as const, refs: [], note: 'Logs unavailable.' } };
  expect(classifyFailureEvent(event).class_id).toBe('FT-00');
  expect(classifyFailureEvent(event).status).toBe('UNCLASSIFIED');
});

test('builds a deterministic routing packet without assigning owner or authority', () => {
  const first = buildFailureRoutingPacket(completeEvent, laneRegistry);
  const second = buildFailureRoutingPacket(completeEvent, laneRegistry);
  expect(first).toEqual(second);
  expect(first.packet_id).toBe('failure-route:github-actions:100:verify:8');
  expect(first.candidate_lane_ids).toEqual(['evidence', 'control']);
  expect(first.route_status).toBe('HUMAN_LANE_SELECTION_REQUIRED');
  expect(first.authority_transferred).toBe(false);
  expect(first.owner_assigned).toBe(false);
  expect(first.remediation_authorized).toBe(false);
  expect(first.closure_authorized).toBe(false);
  expect(first.human_review_required).toBe(true);
});

test('routes a single candidate only to preparation and still requires human review', () => {
  const event = { ...completeEvent, taxonomy_hint: 'FT-05' as const };
  const packet = buildFailureRoutingPacket(event, laneRegistry);
  expect(packet.route_status).toBe('HUMAN_LANE_SELECTION_REQUIRED');
  expect(packet.candidate_lane_ids).toEqual(['evidence']);
  expect(packet.route_reasons).toContain('Owner is not supplied.');
  expect(packet.route_reasons).toContain('External stop path is not supplied.');
});

test('rejects malformed event records instead of silently routing them', () => {
  expect(() => buildFailureRoutingPacket({ ...completeEvent, event_id: '' }, laneRegistry)).toThrow('event_id is required');
});
