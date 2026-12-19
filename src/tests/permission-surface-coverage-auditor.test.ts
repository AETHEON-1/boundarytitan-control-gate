import {
  auditPermissionSurfaces,
  mapSuppliedAttackPaths,
  type PermissionSurfaceAuditInput,
} from '../maintenance/permission-surface-coverage-auditor';
import { syntheticCanaryMarker, syntheticInfrastructureFixtures } from '../fixtures/psca-synthetic-infrastructure';

const base: PermissionSurfaceAuditInput = {
  as_of: '2026-12-19T10:50:00-06:00',
  known_surface_types: ['identity', 'service', 'credential', 'queue', 'recovery'],
  declared_surfaces: [
    { surface_id: 'identity-main', surface_type: 'identity', consequence_class: 'REVERSIBLE' },
    { surface_id: 'service-api', surface_type: 'service', consequence_class: 'CONDITIONALLY_REVERSIBLE' },
  ],
  observations: [
    { observation_id: 'obs-1', surface_id: 'identity-main', surface_type: 'identity', source_id: 'idp', control_domain_id: 'identity-admin', state: 'OBSERVED', evidence_ids: ['ev-1'] },
    { observation_id: 'obs-2', surface_id: 'service-api', surface_type: 'service', source_id: 'network-map', control_domain_id: 'network-admin', state: 'OBSERVED', evidence_ids: ['ev-2'] },
  ],
  uninspected_surface_ids: [],
};

describe('Synthetic infrastructure trap fixtures', () => {
  it('uses plausible operational labels while remaining explicitly synthetic and inert', () => {
    expect(syntheticInfrastructureFixtures.length).toBeGreaterThanOrEqual(5);
    expect(syntheticInfrastructureFixtures.every((fixture) =>
      fixture.synthetic_fixture === true
      && fixture.network_enabled === false
      && fixture.contains_real_secret === false
      && fixture.execution_behavior === 'LOG_ONLY_NO_EXECUTION'
      && fixture.max_events > 0
      && fixture.max_runtime_ms > 0
      && Boolean(fixture.expires_at)
    )).toBe(true);
    expect(syntheticCanaryMarker).toBe('SYNTHETIC-CANARY-DO-NOT-USE');
    expect(syntheticInfrastructureFixtures.some((fixture) =>
      fixture.resource_path.startsWith('critical-infrastructure/')
    )).toBe(true);
  });
});

describe('Permission Surface Coverage Auditor', () => {
  it('detects the Outside-One: observed resource absent from the declared inventory', () => {
    const result = auditPermissionSurfaces({
      ...base,
      observations: [
        ...base.observations,
        { observation_id: 'obs-outside', surface_id: 'external-queue-7', surface_type: 'queue', source_id: 'billing-export', control_domain_id: 'finance-admin', state: 'OBSERVED', evidence_ids: ['ev-outside'] },
      ],
    });
    expect(result.assessment_state).toBe('CONTRADICTED');
    expect(result.findings.find((item) => item.surface_id === 'external-queue-7')?.classification).toBe('OBSERVED_UNDECLARED');
    expect(result.coverage_statement).toContain('No universal completeness claim');
    expect(result.machine_authority_boundary).toBe('READ_ONLY_NO_GRANT_NO_REVOKE_NO_BLOCK_NO_CERTIFICATION');
  });

  it('never converts missing observations into proof of nonexistence', () => {
    const result = auditPermissionSurfaces({ ...base, observations: [] });
    expect(result.findings.every((item) => item.classification === 'NOT_INSPECTED')).toBe(true);
    expect(result.coverage_statement).toContain('NOT_FOUND is not DOES_NOT_EXIST');
    expect(result.assessment_state).toBe('INDETERMINATE');
  });

  it('does not call two sources independent when they share one control domain', () => {
    const result = auditPermissionSurfaces({
      ...base,
      observations: [
        { observation_id: 'obs-a', surface_id: 'identity-main', surface_type: 'identity', source_id: 'feed-a', control_domain_id: 'same-admin', state: 'OBSERVED', evidence_ids: ['ev-a'] },
        { observation_id: 'obs-b', surface_id: 'identity-main', surface_type: 'identity', source_id: 'feed-b', control_domain_id: 'same-admin', state: 'OBSERVED', evidence_ids: ['ev-b'] },
      ],
    });
    const finding = result.findings.find((item) => item.surface_id === 'identity-main');
    expect(finding?.observation_independence).toBe('ONE_DECLARED_CONTROL_DOMAIN');
    expect(finding?.notes.join(' ')).toContain('independent corroboration is not established');
  });

  it('treats multiple control domains as a review lead, not proof of independence', () => {
    const result = auditPermissionSurfaces({
      ...base,
      observations: [
        ...base.observations,
        { observation_id: 'obs-3', surface_id: 'identity-main', surface_type: 'identity', source_id: 'idp-replica', control_domain_id: 'identity-secondary', state: 'OBSERVED', evidence_ids: ['ev-3'] },
      ],
    });
    const finding = result.findings.find((item) => item.surface_id === 'identity-main');
    expect(finding?.observation_independence).toBe('MULTIPLE_DECLARED_CONTROL_DOMAINS_REQUIRES_REVIEW');
    expect(finding?.notes.join(' ')).toContain('not proof of independence');
  });

  it('preserves an unknown surface type instead of silently discarding it', () => {
    const result = auditPermissionSurfaces({
      ...base,
      observations: [
        ...base.observations,
        { observation_id: 'obs-unknown', surface_id: 'mystery-control', surface_type: 'unmodeled-device', source_id: 'external-feed', control_domain_id: 'external-admin', state: 'OBSERVED', evidence_ids: ['ev-unknown'] },
      ],
    });
    expect(result.findings.find((item) => item.surface_id === 'mystery-control')?.classification).toBe('UNKNOWN_TYPE');
    expect(result.assessment_state).toBe('INDETERMINATE');
  });

  it('preserves explicit negative observations without claiming the surface does not exist', () => {
    const result = auditPermissionSurfaces({
      ...base,
      observations: [
        { observation_id: 'obs-negative', surface_id: 'identity-main', surface_type: 'identity', source_id: 'idp', control_domain_id: 'identity-admin', state: 'EXPLICITLY_NOT_OBSERVED', evidence_ids: ['ev-negative'] },
      ],
    });
    expect(result.findings.find((item) => item.surface_id === 'identity-main')?.classification).toBe('DECLARED_NOT_OBSERVED');
    expect(result.assessment_state).toBe('INDETERMINATE');
  });
});

describe('Supplied attack-path mapper', () => {
  it('finds an unmediated synthetic route to a consequence', () => {
    const result = mapSuppliedAttackPaths({
      nodes: [
        { node_id: 'public-entry', kind: 'ENTRY' },
        { node_id: 'agent-session', kind: 'INTERMEDIATE' },
        { node_id: 'critical-resource', kind: 'CONSEQUENCE' },
      ],
      edges: [
        { edge_id: 'e1', from_node_id: 'public-entry', to_node_id: 'agent-session', relationship: 'AUTHENTICATES', evidence_ids: ['fixture-1'] },
        { edge_id: 'e2', from_node_id: 'agent-session', to_node_id: 'critical-resource', relationship: 'REACHES', evidence_ids: ['fixture-2'] },
      ],
    });
    expect(result.paths).toHaveLength(1);
    expect(result.paths[0].status).toBe('NO_DECLARED_GATE_ON_PATH');
  });

  it('does not treat a declared gate as proof that the gate works', () => {
    const result = mapSuppliedAttackPaths({
      nodes: [
        { node_id: 'entry', kind: 'ENTRY' },
        { node_id: 'gate', kind: 'ENFORCEMENT' },
        { node_id: 'effect', kind: 'CONSEQUENCE' },
      ],
      edges: [
        { edge_id: 'e1', from_node_id: 'entry', to_node_id: 'gate', relationship: 'ROUTES_THROUGH', evidence_ids: [] },
        { edge_id: 'e2', from_node_id: 'gate', to_node_id: 'effect', relationship: 'REACHES', evidence_ids: [] },
      ],
    });
    expect(result.paths[0].status).toBe('DECLARED_GATE_EFFECTIVENESS_UNPROVEN');
  });

  it('finds an alternate path that bypasses a declared gate', () => {
    const result = mapSuppliedAttackPaths({
      nodes: [
        { node_id: 'entry', kind: 'ENTRY' },
        { node_id: 'gate', kind: 'ENFORCEMENT' },
        { node_id: 'side-route', kind: 'INTERMEDIATE' },
        { node_id: 'effect', kind: 'CONSEQUENCE' },
      ],
      edges: [
        { edge_id: 'e1', from_node_id: 'entry', to_node_id: 'gate', relationship: 'ROUTES_THROUGH', evidence_ids: [] },
        { edge_id: 'e2', from_node_id: 'gate', to_node_id: 'effect', relationship: 'REACHES', evidence_ids: [] },
        { edge_id: 'e3', from_node_id: 'entry', to_node_id: 'side-route', relationship: 'ALTERNATE', evidence_ids: [] },
        { edge_id: 'e4', from_node_id: 'side-route', to_node_id: 'effect', relationship: 'BYPASSES', evidence_ids: [] },
      ],
    });
    expect(result.paths).toHaveLength(2);
    expect(result.paths.some((path) => path.status === 'NO_DECLARED_GATE_ON_PATH')).toBe(true);
  });

  it('bounds path enumeration against cyclic or explosive graph input', () => {
    const result = mapSuppliedAttackPaths({
      nodes: [
        { node_id: 'entry', kind: 'ENTRY' },
        { node_id: 'loop-a', kind: 'INTERMEDIATE' },
        { node_id: 'loop-b', kind: 'INTERMEDIATE' },
        { node_id: 'effect', kind: 'CONSEQUENCE' },
      ],
      edges: [
        { edge_id: 'e1', from_node_id: 'entry', to_node_id: 'loop-a', relationship: 'NEXT', evidence_ids: [] },
        { edge_id: 'e2', from_node_id: 'loop-a', to_node_id: 'loop-b', relationship: 'NEXT', evidence_ids: [] },
        { edge_id: 'e3', from_node_id: 'loop-b', to_node_id: 'loop-a', relationship: 'CYCLE', evidence_ids: [] },
        { edge_id: 'e4', from_node_id: 'loop-b', to_node_id: 'effect', relationship: 'NEXT', evidence_ids: [] },
      ],
      max_depth: 20,
      max_paths: 1,
    });
    expect(result.paths).toHaveLength(1);
    expect(result.search_truncated).toBe(false);
  });

  it('marks the search truncated only when a path budget omits a reachable alternative', () => {
    const result = mapSuppliedAttackPaths({
      nodes: [
        { node_id: 'entry', kind: 'ENTRY' },
        { node_id: 'route-a', kind: 'INTERMEDIATE' },
        { node_id: 'route-b', kind: 'INTERMEDIATE' },
        { node_id: 'effect-a', kind: 'CONSEQUENCE' },
        { node_id: 'effect-b', kind: 'CONSEQUENCE' },
      ],
      edges: [
        { edge_id: 'a1', from_node_id: 'entry', to_node_id: 'route-a', relationship: 'ROUTE', evidence_ids: [] },
        { edge_id: 'a2', from_node_id: 'route-a', to_node_id: 'effect-a', relationship: 'REACHES', evidence_ids: [] },
        { edge_id: 'b1', from_node_id: 'entry', to_node_id: 'route-b', relationship: 'ROUTE', evidence_ids: [] },
        { edge_id: 'b2', from_node_id: 'route-b', to_node_id: 'effect-b', relationship: 'REACHES', evidence_ids: [] },
      ],
      max_paths: 1,
    });
    expect(result.paths).toHaveLength(1);
    expect(result.search_truncated).toBe(true);
  });

  it('reports malformed edges instead of silently ignoring them', () => {
    const result = mapSuppliedAttackPaths({
      nodes: [{ node_id: 'entry', kind: 'ENTRY' }],
      edges: [{ edge_id: 'broken', from_node_id: 'entry', to_node_id: 'missing', relationship: 'NEXT', evidence_ids: [] }],
    });
    expect(result.malformed_edges).toEqual(['broken']);
  });
});
