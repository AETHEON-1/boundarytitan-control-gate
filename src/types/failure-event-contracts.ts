export type FailureClassId =
  | 'FT-00' | 'FT-01' | 'FT-02' | 'FT-03' | 'FT-04' | 'FT-05'
  | 'FT-06' | 'FT-07' | 'FT-08' | 'FT-09' | 'FT-10' | 'FT-11'
  | 'FT-12' | 'FT-13' | 'FT-14' | 'FT-15';

export type EvidenceCompleteness = 'COMPLETE' | 'PARTIAL' | 'UNAVAILABLE';
export type FailureEvidenceStatus = 'OBSERVED' | 'CANDIDATE' | 'UNCLASSIFIED';
export type FailureTestDisposition =
  | 'TEST_NOT_RUN'
  | 'TEST_FAILED'
  | 'TEST_PASSED_WITHIN_SCOPE'
  | 'TEST_INDETERMINATE';

export interface FailureEventSource {
  provider: 'github-actions' | 'runtime-fixture' | 'manual';
  workflow_run_id?: string;
  job_id?: string;
  step_number?: number;
  commit_sha: string;
}

export interface FailureEvidence {
  completeness: EvidenceCompleteness;
  refs: readonly string[];
  note: string;
}

export interface FailureSignal {
  kind: 'JOB_FAILED' | 'STEP_FAILED' | 'TEST_ASSERTION_FAILED' | 'EVIDENCE_MISSING';
  name: string;
  summary: string;
}

export interface FailureEvent {
  schema_version: '0.1';
  event_id: string;
  occurred_at: string;
  source: FailureEventSource;
  signal: FailureSignal;
  evidence: FailureEvidence;
  taxonomy_hint?: FailureClassId;
  /** Stable source-derived key for tracing duplicate workflow deliveries. */
  deduplication_key: string;
}

export interface FailureClassification {
  class_id: FailureClassId;
  status: FailureEvidenceStatus;
  rationale: string;
  root_cause: 'UNKNOWN';
}

export interface FailureRoutingPacket {
  schema_version: '0.1';
  packet_id: string;
  event: FailureEvent;
  classification: FailureClassification;
  candidate_lane_ids: string[];
  route_status: 'ROUTED_FOR_PREPARATION' | 'HUMAN_LANE_SELECTION_REQUIRED' | 'NO_LANE_MATCH';
  route_reasons: string[];
  test_disposition: FailureTestDisposition;
  authority_transferred: false;
  owner_assigned: false;
  remediation_authorized: false;
  closure_authorized: false;
  human_review_required: true;
}

export function validateFailureEvent(event: FailureEvent): string[] {
  const errors: string[] = [];
  if (event.schema_version !== '0.1') errors.push('Unsupported failure-event schema version.');
  if (!event.event_id.trim()) errors.push('event_id is required.');
  if (!event.deduplication_key.trim()) errors.push('deduplication_key is required.');
  if (Number.isNaN(Date.parse(event.occurred_at))) errors.push('occurred_at must be a parseable timestamp.');
  if (!event.source.commit_sha.trim()) errors.push('source.commit_sha is required.');
  if (!event.signal.name.trim()) errors.push('signal.name is required.');
  if (!event.signal.summary.trim()) errors.push('signal.summary is required.');
  if (!event.evidence.note.trim()) errors.push('evidence.note is required, including when evidence is unavailable.');
  if (event.source.step_number !== undefined && event.source.step_number < 1) errors.push('step_number must be positive.');
  return errors;
}
