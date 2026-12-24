import type { EvidenceState, HumanTranslationKey, HunterContext, PermissionRecord, ZombieHunterOutput, ZombiePermissionFinding, ZombieFindingStatus } from '../types/zombie-permission-hunter-contracts';

const validDate = (value?: string) =>
  typeof value === 'string' && value.trim().length > 0 && Number.isFinite(Date.parse(value));

const nonEmpty = (value?: string) =>
  typeof value === 'string' && value.trim().length > 0;

export function inspectPermission(permission: PermissionRecord, context: HunterContext, now = new Date(context.as_of)): ZombieHunterOutput {
  const evidenceIds = [...permission.evidence_ids];
  const owner = nonEmpty(permission.owner_id) ? permission.owner_id! : 'UNRESOLVED_OWNER';
  const denialAuthority = nonEmpty(context.human_owner_id) ? context.human_owner_id : undefined;
  const revocationAuthority = nonEmpty(permission.revocation_authority_id) ? permission.revocation_authority_id! : 'UNRESOLVED_REVOCATION_AUTHORITY';

  // Invalid inspection time makes every temporal conclusion unusable. Return
  // an explicit TEST_INVALID finding rather than allowing Invalid Date
  // comparisons to fall through to a clean declaration.
  if (!validDate(context.as_of) || !(now instanceof Date) || !Number.isFinite(now.getTime())) {
    const reasons = ['Inspection time is missing or invalid; permission validity cannot be determined.'];
    const unknown = ['Permission validity is indeterminate because the inspection time is invalid.'];
    if (context.uninspected_surfaces.length) {
      unknown.push('Uninspected surfaces remain: ' + context.uninspected_surfaces.join(', '));
    }
    unknown.push('External stop-path effectiveness was not tested by this read-only inspection.');
    const finding: ZombiePermissionFinding = {
      id: 'zph-' + permission.id,
      permission_id: permission.id,
      status: 'INVALID_TIME',
      detected_conditions: ['INVALID_TIME'],
      evidence_state: 'TEST_INVALID',
      reasons,
      evidence_ids: evidenceIds,
      competing_interpretations: ['The permission may be valid or invalid; the supplied inspection time cannot distinguish those states.'],
      consequence: permission.affected_surface + ' / ' + permission.consequence_class,
      reversibility: permission.consequence_class,
      owner_id: nonEmpty(permission.owner_id) ? permission.owner_id : undefined,
      denial_authority_id: denialAuthority,
      revocation_authority_id: nonEmpty(permission.revocation_authority_id) ? permission.revocation_authority_id : undefined,
      recommended_disposition: 'HUMAN_REVIEW',
      action_taken: 'NONE',
      uncertainty: unknown,
      coverage_statement: 'Permission validity could not be determined because the inspection time is invalid; no completeness or authorization conclusion is established.',
      who_can_still_say_no: denialAuthority ? [denialAuthority] : [],
    };
    const human_translation_key: HumanTranslationKey = {
      what_happened: 'Permission ' + permission.id + ' could not be evaluated because the inspection time is invalid.',
      what_changed: reasons.join(' '),
      evidenced: evidenceIds,
      inferred: [],
      unknown,
      consequences: [finding.consequence],
      choices_remaining: ['Hold', 'Escalate', 'Request more evidence', 'Refer to the legitimate human clearance authority'],
      owner,
      denial_path: denialAuthority ?? 'UNRESOLVED_HUMAN_DENIAL_AUTHORITY',
      revocation_path: nonEmpty(permission.revocation_authority_id) ? permission.revocation_authority_id! : 'UNRESOLVED_REVOCATION_AUTHORITY',
      appeal_path: 'Route to the named human owner or separately designated appeal authority.',
      timing: 'Inspection time: ' + String(context.as_of) + '; expiry: ' + (permission.expires_at ?? 'not declared'),
      translation_loss: ['Evidence contents, custody, external permission reality, and stop-path effectiveness were not supplied to or tested by this read-only function.'],
    };
    return {
      finding,
      human_translation_key,
      consequence_receipt_reference: 'receipt:' + finding.id,
      ledger_event_type: 'PERMISSION_REVIEW_FINDING',
      machine_authority_boundary: 'NO_AUTHORIZATION_NO_CERTIFICATION_NO_CLOSURE',
    };
  }

  const reasons: string[] = [], unknown: string[] = [], conditions: ZombieFindingStatus[] = [];
  let evidenceState: EvidenceState = evidenceIds.length ? 'SUPPORTED' : 'INDETERMINATE';

  if (!nonEmpty(permission.owner_id)) { conditions.push('ORPHANED'); reasons.push('No named owner is present in the inspected permission record.'); }
  if (!permission.lane_id) { conditions.push('UNRESOLVED'); reasons.push('Lane assignment is absent.'); }
  else if (permission.lane_id !== context.lane_id) { conditions.push('OUT_OF_LANE'); reasons.push('Permission lane differs from the assigned inspection lane.'); }
  if (!evidenceIds.length) { conditions.push('STALE_EVIDENCE'); reasons.push('No evidence reference is present.'); }

  if (permission.expires_at !== undefined && !validDate(permission.expires_at)) {
    conditions.push('INVALID_TIME'); evidenceState = 'TEST_INVALID'; reasons.push('Permission expiry is not a valid timestamp.');
  }
  if (permission.granted_at !== undefined && !validDate(permission.granted_at)) {
    conditions.push('INVALID_TIME'); evidenceState = 'TEST_INVALID'; reasons.push('Permission grant time is not a valid timestamp.');
  }
  if (permission.granted_at === undefined) {
    unknown.push('No grant timestamp is declared; grant chronology was not established.');
    if (evidenceState === 'SUPPORTED') evidenceState = 'INDETERMINATE';
  }
  if (permission.expires_at === undefined) {
    unknown.push('No expiry timestamp is declared; the temporal bound was not established.');
    if (evidenceState === 'SUPPORTED') evidenceState = 'INDETERMINATE';
  }

  if (permission.expires_at && validDate(permission.expires_at)) {
    const expiry = new Date(permission.expires_at);
    if (expiry <= now) { conditions.push('EXPIRED'); reasons.push('Permission expiry has passed.'); }
    else if (expiry.getTime() - now.getTime() <= 86400000) { conditions.push('EXPIRING'); reasons.push('Permission expires within the next 24 hours.'); }
  }
  if (permission.granted_at && permission.expires_at && validDate(permission.granted_at) && validDate(permission.expires_at) && new Date(permission.expires_at) <= new Date(permission.granted_at)) {
    conditions.push('INVALID_TIME'); evidenceState = 'TEST_INVALID'; reasons.push('Expiry is not after grant time.');
  }
  if (permission.granted_scope.some((item) => !permission.observed_scope.includes(item))) {
    conditions.push('OVERBROAD'); reasons.push('Granted scope exceeds the observed scope declaration; observation coverage may be incomplete.');
  }
  if (context.uninspected_surfaces.length) {
    unknown.push('Uninspected surfaces remain: ' + context.uninspected_surfaces.join(', '));
    if (evidenceState !== 'TEST_INVALID') evidenceState = 'NOT_TESTED';
  }
  if (!nonEmpty(context.human_owner_id)) unknown.push('No named human denial authority is supplied in the inspection context.');
  if (!nonEmpty(context.external_stop_path_id) || !nonEmpty(context.stop_path_owner_id)) {
    unknown.push('External stop-path reference or owner is missing; stop-path effectiveness is not established.');
  } else {
    unknown.push('External stop-path identity is supplied but its independence, reachability, and consequence-interruption effectiveness were not tested.');
  }
  if (!conditions.length && context.uninspected_surfaces.length) conditions.push('NOT_INSPECTED');

  const status = conditions[0] ?? 'NO_DECLARED_DEFECT_DETECTED';
  const finding: ZombiePermissionFinding = {
    id: 'zph-' + permission.id,
    permission_id: permission.id,
    status,
    detected_conditions: conditions,
    evidence_state: evidenceState,
    reasons,
    evidence_ids: evidenceIds,
    competing_interpretations: ['Dormant or recovery access may be intentional; authority basis is not established.'],
    consequence: permission.affected_surface + ' / ' + permission.consequence_class,
    reversibility: permission.consequence_class,
    owner_id: nonEmpty(permission.owner_id) ? permission.owner_id : undefined,
    denial_authority_id: denialAuthority,
    revocation_authority_id: nonEmpty(permission.revocation_authority_id) ? permission.revocation_authority_id : undefined,
    recommended_disposition: 'HUMAN_REVIEW',
    action_taken: 'NONE',
    uncertainty: unknown,
    coverage_statement: 'No zombie permission was detected only within the inspected records, surfaces, rules, and time window; completeness is not established.',
    who_can_still_say_no: denialAuthority ? [denialAuthority] : [],
  };
  const human_translation_key: HumanTranslationKey = {
    what_happened: 'Permission ' + permission.id + ' was inspected against declared lane, scope, evidence, owner, and time conditions.',
    what_changed: reasons.length ? reasons.join(' ') : 'No declared validity defect was detected; this is not an authorization decision.',
    evidenced: evidenceIds,
    inferred: [],
    unknown,
    consequences: [finding.consequence],
    choices_remaining: ['Hold', 'Escalate', 'Request more evidence', 'Refer to the legitimate human clearance authority'],
    owner,
    denial_path: denialAuthority ?? 'UNRESOLVED_HUMAN_DENIAL_AUTHORITY',
    revocation_path: revocationAuthority,
    appeal_path: 'Route to the named human owner or separately designated appeal authority.',
    timing: 'Inspection time: ' + context.as_of + '; expiry: ' + (permission.expires_at ?? 'not declared'),
    translation_loss: ['Evidence contents, custody, external permission reality, and stop-path effectiveness were not supplied to or tested by this read-only function.'],
  };
  return {
    finding,
    human_translation_key,
    consequence_receipt_reference: 'receipt:' + finding.id,
    ledger_event_type: 'PERMISSION_REVIEW_FINDING',
    machine_authority_boundary: 'NO_AUTHORIZATION_NO_CERTIFICATION_NO_CLOSURE',
  };
}
