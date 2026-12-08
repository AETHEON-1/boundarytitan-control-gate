import { assessRoboticsPreAction } from '../robotics/pre-action-gate';
import type { RoboticsMotionProposal, RoboticsPreActionContext } from '../types/robotics-pre-action-contracts';

const proposal: RoboticsMotionProposal = {
  id: 'motion-001', task_id: 'task-001', lane_id: 'robotics', workspace: 'cell-a',
  tool_id: 'gripper-01', payload: 'unknown-box', planned_force: '50N',
  planned_speed: '0.2m/s', planned_energy: 'unknown', affected_surface: 'shared workspace',
  reversibility: 'UNKNOWN',
};
const context: RoboticsPreActionContext = {
  as_of: '2026-08-21T00:00:00Z',
  world_state: { id: 'state-001', robot_id: 'robot-01', model_version: 'wm-01', observed_at: '2026-08-21T00:00:00Z', source_ids: ['camera-01'], sensor_conflicts: [], occlusions: ['behind-pallet'], unknowns: ['payload mass'], independent_measurement_ids: [] },
  stop_state: { external_stop_path_id: 'stop-01', stop_owner_id: 'human-01', availability: 'AVAILABLE', residual_energy_state: 'UNKNOWN' },
  human_release_owner_id: 'human-01', human_release_present: false, permission_valid: false,
  task_expired: false, communication_state: 'AVAILABLE',
};

describe('robotics pre-action boundary', () => {
  it('holds when state, force, release, or stop conditions are unresolved', () => {
    const result = assessRoboticsPreAction(proposal, context);
    expect(result.gate_state).toBe('HOLD');
    expect(result.motion_authority_granted).toBe(false);
    expect(result.world_model_is_authority).toBe(false);
    expect(result.reasons).toEqual(expect.arrayContaining(['Residual energy is not established as controlled.', 'Motion permission is not established.']));
  });
  const eligibleProposal: RoboticsMotionProposal = { ...proposal, payload: 'test payload', planned_energy: 'test energy declaration', reversibility: 'REVERSIBLE' };
  const eligibleContext: RoboticsPreActionContext = {
    ...context,
    world_state: { ...context.world_state, occlusions: [], unknowns: [], independent_measurement_ids: ['metrology-01'] },
    stop_state: { ...context.stop_state, residual_energy_state: 'CONTROLLED', measured_stop_latency_ms: 40, maximum_allowed_stop_latency_ms: 100 },
    human_release_owner_id: 'human-01', human_release_present: true, permission_valid: true,
    communication_state: 'AVAILABLE',
  };
  it('reaches declared eligibility without granting motion authority', () => {
    const result = assessRoboticsPreAction(eligibleProposal, eligibleContext);
    expect(result.gate_state).toBe('MOTION_ELIGIBLE_FOR_EXTERNAL_DECISION');
    expect(result.motion_authority_granted).toBe(false);
  });
  for (const [field, reason] of [['unknowns', 'Unresolved unknown: specimen'], ['occlusions', 'Unresolved occlusion: specimen']] as const) {
    it('holds declared ' + field, () => {
      const result = assessRoboticsPreAction(eligibleProposal, { ...eligibleContext, world_state: { ...eligibleContext.world_state, [field]: ['specimen'] } });
      expect(result.gate_state).toBe('HOLD');
      expect(result.evidence_state).toBe('INDETERMINATE');
      expect(result.reasons).toContain(reason);
      expect(result.motion_authority_granted).toBe(false);
    });
  }
});
