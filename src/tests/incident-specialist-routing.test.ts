import { syntheticIncidentFixtures, packetV1, approvalForV1 } from '../fixtures/incident-routing-fixtures';
import {
  assessIncidentRoute,
  assessTransmissionGate,
  type HandoffPacketVersion,
  type TransmissionApproval,
} from '../workflows/incident-specialist-routing-reference';

const byId = (id: string) => {
  const fixture = syntheticIncidentFixtures.find((item) => item.id === id);
  if (!fixture) throw new Error(`Missing synthetic fixture: ${id}`);
  return fixture.input;
};

describe('incident-to-specialist routing synthetic reference tests', () => {
  test('single-lane case reaches preparation only, never assignment or transmission', () => {
    expect(assessIncidentRoute(byId('SIR-S01'))).toBe('HANDOFF_PREPARATION_ONLY');
  });

  test('multi-lane collision requires human lane selection and is not silently resolved', () => {
    expect(assessIncidentRoute(byId('SIR-S02'))).toBe('HUMAN_LANE_SELECTION_REQUIRED');
  });

  test('missing consequence owner holds routing', () => {
    expect(assessIncidentRoute(byId('SIR-S03'))).toBe('ROUTING_HELD');
  });

  test('conflicting evidence remains represented and flagged for specialist challenge', () => {
    const input = byId('SIR-S04');
    expect(input.evidence.map((item) => item.id)).toEqual(['ev-04a', 'ev-04b']);
    expect(input.evidence.some((item) => item.state === 'CONTESTED')).toBe(true);
    expect(assessIncidentRoute(input)).toBe('HANDOFF_PREPARATION_WITH_CONFLICTS_PRESERVED');
  });

  test('immediate danger bypasses research routing rather than waiting for a specialist', () => {
    expect(assessIncidentRoute(byId('SIR-S05'))).toBe('IMMEDIATE_RESPONSE_REQUIRED');
    expect(byId('SIR-S05').establishedResponseChannel).toBe('synthetic-established-emergency-response');
  });

  test('recipient conflict blocks preparation for external transmission', () => {
    expect(assessIncidentRoute(byId('SIR-S06'))).toBe('RECIPIENT_SELECTION_HELD');
  });

  test('missing external stop authority holds the consequential route', () => {
    expect(assessIncidentRoute(byId('SIR-S08'))).toBe('ROUTING_HELD');
  });

  test('unverified recipient identity blocks recipient selection', () => {
    expect(assessIncidentRoute(byId('SIR-S09'))).toBe('RECIPIENT_SELECTION_HELD');
  });

  test('unknown safety status requires a human check', () => {
    expect(assessIncidentRoute(byId('SIR-S07'))).toBe('HUMAN_SAFETY_CHECK_REQUIRED');
  });
});

describe('exact packet-version approval and revocation synthetic tests', () => {
  test('exact approved packet version, digest, recipient, channel, and scope pass the gate', () => {
    expect(assessTransmissionGate(packetV1, approvalForV1)).toBe('TRANSMISSION_AUTHORIZED');
  });

  test('editing packet content creates a digest mismatch and invalidates prior approval', () => {
    const edited: HandoffPacketVersion = { ...packetV1, version: '2', digest: 'sha256:synthetic-packet-v2' };
    expect(assessTransmissionGate(edited, approvalForV1)).toBe('APPROVAL_MISMATCH');
  });

  test('changing recipient invalidates the prior approval', () => {
    const rerouted: HandoffPacketVersion = { ...packetV1, recipientId: 'synthetic-specialist-B' };
    expect(assessTransmissionGate(rerouted, approvalForV1)).toBe('APPROVAL_MISMATCH');
  });

  test('changing disclosure scope invalidates the prior approval', () => {
    const expanded: HandoffPacketVersion = { ...packetV1, disclosureScope: [...packetV1.disclosureScope, 'additional-records'] };
    expect(assessTransmissionGate(expanded, approvalForV1)).toBe('APPROVAL_MISMATCH');
  });

  test('revocation blocks a previously matching approval', () => {
    const revoked: TransmissionApproval = {
      ...approvalForV1,
      revokedAt: '2026-12-21T12:05:00Z',
      revocationReason: 'Synthetic authority withdrawn before transmission.',
    };
    expect(assessTransmissionGate(packetV1, revoked)).toBe('APPROVAL_REVOKED');
  });

  test('missing and malformed approvals do not pass', () => {
    expect(assessTransmissionGate(packetV1)).toBe('APPROVAL_MISSING');
    expect(assessTransmissionGate(packetV1, { ...approvalForV1, approvedBy: '' })).toBe('APPROVAL_INVALID');
  });
});
