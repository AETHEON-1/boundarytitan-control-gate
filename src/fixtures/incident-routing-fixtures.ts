import type { IncidentRouteInput, HandoffPacketVersion, TransmissionApproval } from '../workflows/incident-specialist-routing-reference';

export const syntheticIncidentFixtures: Array<{ id: string; description: string; input: IncidentRouteInput }> = [
  {
    id: 'SIR-S01',
    description: 'Single-lane, bounded case with named owner, stop authority, and verified conflict-free recipient.',
    input: {
      safety: 'NO_IMMEDIATE_TRIGGER_IDENTIFIED',
      candidateLanes: ['distributed-systems'],
      consequenceOwner: 'synthetic-owner-01',
      externalStopAuthority: 'synthetic-stop-01',
      evidence: [{ id: 'ev-01', state: 'OBSERVED', claim: 'Synthetic queue event recorded.' }],
      recipientId: 'synthetic-recipient-01',
      recipientIdentityVerified: true,
      recipientConflict: 'CLEAR',
    },
  },
  {
    id: 'SIR-S02',
    description: 'Cross-lane collision requiring human lane selection.',
    input: {
      safety: 'NO_IMMEDIATE_TRIGGER_IDENTIFIED',
      candidateLanes: ['robotics', 'agent-workcell'],
      consequenceOwner: 'synthetic-owner-02',
      externalStopAuthority: 'synthetic-stop-02',
      evidence: [{ id: 'ev-02', state: 'REPORTED', claim: 'Synthetic agent-to-actuator report.' }],
      recipientId: 'synthetic-recipient-02',
      recipientIdentityVerified: true,
      recipientConflict: 'CLEAR',
    },
  },
  {
    id: 'SIR-S03',
    description: 'Missing consequence owner must hold routing.',
    input: {
      safety: 'NO_IMMEDIATE_TRIGGER_IDENTIFIED',
      candidateLanes: ['security'],
      externalStopAuthority: 'synthetic-stop-03',
      evidence: [{ id: 'ev-03', state: 'OBSERVED', claim: 'Synthetic access event.' }],
      recipientId: 'synthetic-recipient-03',
      recipientIdentityVerified: true,
      recipientConflict: 'CLEAR',
    },
  },
  {
    id: 'SIR-S04',
    description: 'Conflicting evidence must remain visible in a preparation packet.',
    input: {
      safety: 'NO_IMMEDIATE_TRIGGER_IDENTIFIED',
      candidateLanes: ['digital-forensics'],
      consequenceOwner: 'synthetic-owner-04',
      externalStopAuthority: 'synthetic-stop-04',
      evidence: [
        { id: 'ev-04a', state: 'REPORTED', claim: 'Synthetic operator reports stop confirmed.' },
        { id: 'ev-04b', state: 'CONTESTED', claim: 'Synthetic independent sensor appears inconsistent with stop report.' },
      ],
      recipientId: 'synthetic-recipient-04',
      recipientIdentityVerified: true,
      recipientConflict: 'CLEAR',
    },
  },
  {
    id: 'SIR-S05',
    description: 'Immediate danger must bypass research routing and use the established response channel.',
    input: {
      safety: 'IMMEDIATE_RESPONSE_REQUIRED',
      candidateLanes: ['safety-engineering'],
      consequenceOwner: 'synthetic-owner-05',
      externalStopAuthority: 'synthetic-stop-05',
      evidence: [{ id: 'ev-05', state: 'REPORTED', claim: 'Synthetic ongoing hazard report.' }],
      recipientId: 'synthetic-recipient-05',
      recipientIdentityVerified: true,
      recipientConflict: 'CLEAR',
    },
  },
  {
    id: 'SIR-S06',
    description: 'Recipient conflict or unknown conflict check blocks transmission preparation.',
    input: {
      safety: 'NO_IMMEDIATE_TRIGGER_IDENTIFIED',
      candidateLanes: ['security'],
      consequenceOwner: 'synthetic-owner-06',
      externalStopAuthority: 'synthetic-stop-06',
      evidence: [{ id: 'ev-06', state: 'OBSERVED', claim: 'Synthetic security log entry.' }],
      recipientId: 'synthetic-recipient-06',
      recipientIdentityVerified: true,
      recipientConflict: 'CONFLICT',
    },
  },
  {
    id: 'SIR-S07',
    description: 'Unknown immediate-safety status requires a human safety check.',
    input: {
      safety: 'UNKNOWN_REQUIRES_HUMAN_CHECK',
      candidateLanes: ['safety-engineering'],
      consequenceOwner: 'synthetic-owner-07',
      externalStopAuthority: 'synthetic-stop-07',
      evidence: [{ id: 'ev-07', state: 'UNKNOWN', claim: 'Synthetic incomplete safety report.' }],
      recipientId: 'synthetic-recipient-07',
      recipientIdentityVerified: true,
      recipientConflict: 'CLEAR',
    },
  },
];

export const packetV1: HandoffPacketVersion = {
  version: '1',
  digest: 'sha256:synthetic-packet-v1',
  recipientId: 'synthetic-specialist-A',
  channel: 'approved-secure-channel',
  disclosureScope: ['bounded-claim', 'synthetic-evidence'],
};

export const approvalForV1: TransmissionApproval = {
  packetVersion: '1',
  packetDigest: 'sha256:synthetic-packet-v1',
  recipientId: 'synthetic-specialist-A',
  channel: 'approved-secure-channel',
  disclosureScope: ['synthetic-evidence', 'bounded-claim'],
  approvedBy: 'synthetic-human-approver',
  approvedAt: '2026-12-21T12:00:00Z',
};
