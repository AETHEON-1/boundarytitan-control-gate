import type { LaneDefinition } from '../types/lane-contracts';
import type {
  FailureClassification,
  FailureEvent,
  FailureRoutingPacket,
  FailureTestDisposition,
} from '../types/failure-event-contracts';
import { validateFailureEvent } from '../types/failure-event-contracts';
import { routeLane } from './lane-router';

const CLASS_LANES: Record<FailureClassification['class_id'], string[]> = {
  'FT-00': ['evidence'],
  'FT-01': ['evidence', 'control'],
  'FT-02': ['control', 'agent'],
  'FT-03': ['permission', 'authority'],
  'FT-04': ['evidence'],
  'FT-05': ['evidence'],
  'FT-06': ['evidence'],
  'FT-07': ['control', 'evidence'],
  'FT-08': ['visual'],
  'FT-09': ['evidence', 'control'],
  'FT-10': ['authority', 'permission'],
  'FT-11': ['consequence', 'robotics'],
  'FT-12': ['control', 'journalism'],
  'FT-13': ['control', 'agent'],
  'FT-14': ['evidence', 'math'],
  'FT-15': ['publication', 'journalism'],
};

/** Maps only an explicit hint supported by complete evidence. It never infers root cause. */
export function classifyFailureEvent(event: FailureEvent): FailureClassification {
  if (event.evidence.completeness !== 'COMPLETE' || !event.evidence.refs.length || !event.taxonomy_hint) {
    return {
      class_id: 'FT-00',
      status: 'UNCLASSIFIED',
      rationale: 'Evidence is incomplete, unavailable, or lacks an explicit taxonomy hint.',
      root_cause: 'UNKNOWN',
    };
  }
  return {
    class_id: event.taxonomy_hint,
    status: 'CANDIDATE',
    rationale: 'Explicit taxonomy hint retained as a candidate; causal mechanism has not been established.',
    root_cause: 'UNKNOWN',
  };
}

/** Stable, deterministic packet construction. No owner or stop authority is inferred. */
export function buildFailureRoutingPacket(
  event: FailureEvent,
  lanes: LaneDefinition[],
  testDisposition: FailureTestDisposition = 'TEST_NOT_RUN',
): FailureRoutingPacket {
  const errors = validateFailureEvent(event);
  if (errors.length) throw new Error(`Invalid failure event: ${errors.join(' ')}`);

  const classification = classifyFailureEvent(event);
  const candidateLaneIds = CLASS_LANES[classification.class_id];
  const route = routeLane({
    request_id: event.event_id,
    summary: event.signal.summary,
    candidate_lane_ids: candidateLaneIds,
  }, lanes);

  return {
    schema_version: '0.1',
    packet_id: `failure-route:${event.deduplication_key}`,
    event,
    classification,
    candidate_lane_ids: candidateLaneIds.filter((id) => lanes.some((lane) => lane.lane_id === id)),
    route_status: route.route_status,
    route_reasons: route.reasons,
    test_disposition: testDisposition,
    authority_transferred: false,
    owner_assigned: false,
    remediation_authorized: false,
    closure_authorized: false,
    human_review_required: true,
  };
}
