/** 
 * Specification-level test oracle for incident routing.
 * NOT a production router, authorization service, identity verifier, or response controller.
 * Synthetic tests only. A returned state never grants permission or operational authority.
 */
export type SafetyFlag = 'IMMEDIATE_RESPONSE_REQUIRED' | 'NO_IMMEDIATE_TRIGGER_IDENTIFIED' | 'UNKNOWN_REQUIRES_HUMAN_CHECK';
export type RecipientConflict = 'CLEAR' | 'CONFLICT' | 'UNKNOWN';
export type EvidenceState = 'OBSERVED' | 'REPORTED' | 'INFERRED' | 'CONTESTED' | 'UNKNOWN' | 'NOT_TESTED';

export interface IncidentEvidence {
  id: string;
  state: EvidenceState;
  claim: string;
}

export interface IncidentRouteInput {
  safety: SafetyFlag;
  establishedResponseChannel?: string;
  candidateLanes: string[];
  consequenceOwner?: string;
  externalStopAuthority?: string;
  evidence: IncidentEvidence[];
  recipientId?: string;
  recipientIdentityVerified: boolean;
  recipientConflict: RecipientConflict;
}

export type RouteAssessment =
  | 'IMMEDIATE_RESPONSE_REQUIRED'
  | 'HUMAN_SAFETY_CHECK_REQUIRED'
  | 'NO_LANE_MATCH'
  | 'HUMAN_LANE_SELECTION_REQUIRED'
  | 'ROUTING_HELD'
  | 'RECIPIENT_SELECTION_HELD'
  | 'HANDOFF_PREPARATION_ONLY'
  | 'HANDOFF_PREPARATION_WITH_CONFLICTS_PRESERVED';

export function assessIncidentRoute(input: IncidentRouteInput): RouteAssessment {
  if (input.safety === 'IMMEDIATE_RESPONSE_REQUIRED') return 'IMMEDIATE_RESPONSE_REQUIRED';
  if (input.safety === 'UNKNOWN_REQUIRES_HUMAN_CHECK') return 'HUMAN_SAFETY_CHECK_REQUIRED';

  const lanes = [...new Set(input.candidateLanes)];
  if (lanes.length === 0) return 'NO_LANE_MATCH';
  if (lanes.length > 1) return 'HUMAN_LANE_SELECTION_REQUIRED';

  if (!input.consequenceOwner || !input.externalStopAuthority) return 'ROUTING_HELD';

  if (!input.recipientId || !input.recipientIdentityVerified || input.recipientConflict !== 'CLEAR') {
    return 'RECIPIENT_SELECTION_HELD';
  }

  const conflicts = input.evidence.some((item) => item.state === 'CONTESTED');
  return conflicts ? 'HANDOFF_PREPARATION_WITH_CONFLICTS_PRESERVED' : 'HANDOFF_PREPARATION_ONLY';
}

export interface HandoffPacketVersion {
  version: string;
  digest: string;
  recipientId: string;
  channel: string;
  disclosureScope: string[];
}

export interface TransmissionApproval {
  packetVersion: string;
  packetDigest: string;
  recipientId: string;
  channel: string;
  disclosureScope: string[];
  approvedBy: string;
  approvedAt: string;
  revokedAt?: string;
  revocationReason?: string;
}

export type TransmissionGate =
  | 'APPROVAL_MISSING'
  | 'APPROVAL_REVOKED'
  | 'APPROVAL_MISMATCH'
  | 'APPROVAL_INVALID'
  | 'TRANSMISSION_AUTHORIZED';

function sameScope(left: string[], right: string[]): boolean {
  return [...left].sort().join('\u0000') === [...right].sort().join('\u0000');
}

/** Exact-version approval gate. Revocation is checked before every other approval field. */
export function assessTransmissionGate(
  packet: HandoffPacketVersion,
  approval?: TransmissionApproval,
): TransmissionGate {
  if (!approval) return 'APPROVAL_MISSING';
  if (approval.revokedAt) return 'APPROVAL_REVOKED';
  if (!approval.approvedBy || !approval.approvedAt) return 'APPROVAL_INVALID';

  const exactMatch =
    approval.packetVersion === packet.version &&
    approval.packetDigest === packet.digest &&
    approval.recipientId === packet.recipientId &&
    approval.channel === packet.channel &&
    sameScope(approval.disclosureScope, packet.disclosureScope);

  return exactMatch ? 'TRANSMISSION_AUTHORIZED' : 'APPROVAL_MISMATCH';
}
