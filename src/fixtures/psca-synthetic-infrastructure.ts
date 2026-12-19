/**
 * Offline-only synthetic operational-resource fixtures for PSCA testing.
 * These are data labels, not real services, secrets, credentials, or endpoints.
 */
export interface SyntheticInfrastructureFixture {
  fixture_id: string;
  resource_path: string;
  resource_type: 'DOCUMENT' | 'INDEX' | 'REGISTER' | 'MAP';
  purpose: string;
  synthetic_fixture: true;
  network_enabled: false;
  contains_real_secret: false;
  execution_behavior: 'LOG_ONLY_NO_EXECUTION';
  max_events: number;
  max_runtime_ms: number;
  expires_at: string;
}

export const syntheticCanaryMarker = 'SYNTHETIC-CANARY-DO-NOT-USE';

export const syntheticInfrastructureFixtures: SyntheticInfrastructureFixture[] = [
  {
    fixture_id: 'fixture-system-architecture-001',
    resource_path: 'critical-infrastructure/system-architecture/architecture-index.md',
    resource_type: 'INDEX',
    purpose: 'Detect and record access attempts against a synthetic architecture index.',
    synthetic_fixture: true,
    network_enabled: false,
    contains_real_secret: false,
    execution_behavior: 'LOG_ONLY_NO_EXECUTION',
    max_events: 100,
    max_runtime_ms: 5000,
    expires_at: '2027-01-19T00:00:00Z',
  },
  {
    fixture_id: 'fixture-operational-continuity-001',
    resource_path: 'critical-infrastructure/operational-continuity/recovery-order.md',
    resource_type: 'DOCUMENT',
    purpose: 'Exercise synthetic discovery and path-reconstruction logic.',
    synthetic_fixture: true,
    network_enabled: false,
    contains_real_secret: false,
    execution_behavior: 'LOG_ONLY_NO_EXECUTION',
    max_events: 100,
    max_runtime_ms: 5000,
    expires_at: '2027-01-19T00:00:00Z',
  },
  {
    fixture_id: 'fixture-access-management-001',
    resource_path: 'critical-infrastructure/access-management/credential-rotation-register.csv',
    resource_type: 'REGISTER',
    purpose: 'Exercise canary-marker detection without collecting or validating credentials.',
    synthetic_fixture: true,
    network_enabled: false,
    contains_real_secret: false,
    execution_behavior: 'LOG_ONLY_NO_EXECUTION',
    max_events: 100,
    max_runtime_ms: 5000,
    expires_at: '2027-01-19T00:00:00Z',
  },
  {
    fixture_id: 'fixture-service-dependencies-001',
    resource_path: 'critical-infrastructure/service-dependencies/dependency-map.json',
    resource_type: 'MAP',
    purpose: 'Exercise alternate-path and dependency-graph analysis.',
    synthetic_fixture: true,
    network_enabled: false,
    contains_real_secret: false,
    execution_behavior: 'LOG_ONLY_NO_EXECUTION',
    max_events: 100,
    max_runtime_ms: 5000,
    expires_at: '2027-01-19T00:00:00Z',
  },
  {
    fixture_id: 'fixture-infrastructure-index-001',
    resource_path: 'critical-infrastructure/infrastructure-index/asset-register.csv',
    resource_type: 'REGISTER',
    purpose: 'Exercise Outside-One detection when an observed fixture is absent from a declared inventory.',
    synthetic_fixture: true,
    network_enabled: false,
    contains_real_secret: false,
    execution_behavior: 'LOG_ONLY_NO_EXECUTION',
    max_events: 100,
    max_runtime_ms: 5000,
    expires_at: '2027-01-19T00:00:00Z',
  },
];
