import { inspectPermission } from '../maintenance/zombie-permission-hunter';
import { zombieHunterContext, zombiePermissionFixture } from '../fixtures/zombie-permission-hunter-shapes';

describe('Zombie Permission Hunter prototype', () => {
  it('preserves multiple conditions and uncertainty without mutating state', () => {
    const output = inspectPermission(zombiePermissionFixture, zombieHunterContext);
    expect(output.finding.detected_conditions).toEqual(expect.arrayContaining(['EXPIRED', 'OVERBROAD']));
    expect(output.finding.recommended_disposition).toBe('HUMAN_REVIEW');
    expect(output.finding.action_taken).toBe('NONE');
    expect(output.finding.evidence_state).toBe('NOT_TESTED');
    expect(output.finding.uncertainty).toContain('Uninspected surfaces remain: cached-tokens, delegated-access');
    expect(output.finding.coverage_statement).toContain('completeness is not established');
    expect(output.machine_authority_boundary).toBe('NO_AUTHORIZATION_NO_CERTIFICATION_NO_CLOSURE');
  });

  it('does not infer denial authority or completeness from a clean declaration', () => {
    const output = inspectPermission({
      ...zombiePermissionFixture, id: 'permission-valid-001', granted_scope: ['read:inventory'],
      observed_scope: ['read:inventory'], expires_at: '2026-08-22T00:00:00Z', owner_id: 'owner-01',
    }, { ...zombieHunterContext, uninspected_surfaces: [] });
    expect(output.finding.status).toBe('EXPIRING');
    expect(output.finding.detected_conditions).toContain('EXPIRING');
    expect(output.finding.recommended_disposition).toBe('HUMAN_REVIEW');
    expect(output.finding.coverage_statement).toContain('completeness is not established');
    expect(output.human_translation_key.translation_loss.length).toBeGreaterThan(0);
  });

  it.each(['not-a-date', '', undefined])('fails closed when inspection time is %s', (asOf) => {
    const output = inspectPermission(
      zombiePermissionFixture,
      { ...zombieHunterContext, as_of: asOf as unknown as string },
    );
    expect(output.finding.status).toBe('INVALID_TIME');
    expect(output.finding.detected_conditions).toContain('INVALID_TIME');
    expect(output.finding.evidence_state).toBe('TEST_INVALID');
    expect(output.finding.recommended_disposition).toBe('HUMAN_REVIEW');
    expect(output.finding.action_taken).toBe('NONE');
  });

  it('fails closed when an explicitly supplied inspection Date is invalid', () => {
    const output = inspectPermission(zombiePermissionFixture, zombieHunterContext, new Date('invalid'));
    expect(output.finding.status).toBe('INVALID_TIME');
    expect(output.finding.evidence_state).toBe('TEST_INVALID');
    expect(output.finding.recommended_disposition).not.toBe('CONTINUE');
  });

  it.each([
    { granted_at: 'not-a-date', expires_at: '2027-08-22T00:00:00Z' },
    { granted_at: '2026-08-20T10:00:00Z', expires_at: 'not-a-date' },
    { granted_at: '2026-08-20T12:00:00Z', expires_at: '2026-08-20T12:00:00Z' },
    { granted_at: '2026-08-20T13:00:00Z', expires_at: '2026-08-20T12:00:00Z' },
  ])('marks malformed or inconsistent permission timestamps invalid', (times) => {
    const output = inspectPermission(
      { ...zombiePermissionFixture, ...times, id: 'permission-invalid-time' },
      { ...zombieHunterContext, uninspected_surfaces: [] },
    );
    expect(output.finding.detected_conditions).toContain('INVALID_TIME');
    expect(output.finding.recommended_disposition).toBe('HUMAN_REVIEW');
  });

  it('does not convert a clean declaration into a continuation recommendation', () => {
    const output = inspectPermission({
      ...zombiePermissionFixture,
      id: 'permission-clean-declaration',
      owner_id: 'owner-01',
      granted_at: '2026-08-20T10:00:00Z',
      expires_at: '2027-08-22T00:00:00Z',
      granted_scope: ['read:inventory'],
      observed_scope: ['read:inventory'],
    }, { ...zombieHunterContext, uninspected_surfaces: [] });
    expect(output.finding.status).toBe('NO_DECLARED_DEFECT_DETECTED');
    expect(output.finding.recommended_disposition).toBe('HUMAN_REVIEW');
    expect(output.finding.action_taken).toBe('NONE');
  });

  it('preserves missing expiry and authority as unknown rather than inventing them', () => {
    const output = inspectPermission({
      ...zombiePermissionFixture,
      id: 'permission-missing-expiry-owner',
      owner_id: '',
      expires_at: undefined,
    }, {
      ...zombieHunterContext,
      human_owner_id: '',
      uninspected_surfaces: [],
    });
    expect(output.finding.detected_conditions).toContain('ORPHANED');
    expect(output.finding.uncertainty.join(' ')).toContain('No expiry timestamp is declared');
    expect(output.finding.who_can_still_say_no).toEqual([]);
    expect(output.finding.denial_authority_id).toBeUndefined();
    expect(output.finding.recommended_disposition).toBe('HUMAN_REVIEW');
  });

  it('preserves read-only behavior for invalid inspection input', () => {
    const permission = { ...zombiePermissionFixture, granted_scope: [...zombiePermissionFixture.granted_scope] };
    const context = { ...zombieHunterContext, as_of: '' };
    const permissionBefore = JSON.parse(JSON.stringify(permission));
    const contextBefore = JSON.parse(JSON.stringify(context));
    const output = inspectPermission(permission, context);
    expect(permission).toEqual(permissionBefore);
    expect(context).toEqual(contextBefore);
    expect(output.finding.action_taken).toBe('NONE');
  });

});
