import { assessOrganizationalIntegrity } from '../workflows/organizational-integrity';
import type {
  OrganizationalIntegrityCase,
} from '../types/organizational-integrity-contracts';

function fixture(): OrganizationalIntegrityCase {
  return {
    case_id: 'case-01',
    evaluated_at: '2026-12-24T12:00:00Z',
    declared_scope: 'Illustrative two-entity contractual relationship.',
    enforcement_review_required: true,

    entities: [
      {
        entity_id: 'org-a',
        display_name: 'Organization A',
        legal_form: 'UNKNOWN',
        jurisdiction: 'US',
        valid_from: '2020-01-01T00:00:00Z',
        identity_evidence_ids: ['ev-duty'],
      },
      {
        entity_id: 'org-b',
        display_name: 'Organization B',
        legal_form: 'UNKNOWN',
        jurisdiction: 'US',
        valid_from: '2020-01-01T00:00:00Z',
        identity_evidence_ids: ['ev-control'],
      },
    ],

    authority_sources: [
      {
        source_id: 'law-01',
        source_kind: 'CONTRACT',
        binding_status: 'CONTRACTUAL',
        issuing_body: 'Contracting parties',
        jurisdiction: 'US',
        scope: 'Illustrative contractual scope only.',
        effective_from: '2025-01-01T00:00:00Z',
        source_reference: 'contract-reference-01',
        provenance_evidence_ids: ['ev-duty'],
      },
    ],

    evidence: [
      {
        evidence_id: 'ev-duty',
        source_reference: 'record-duty-01',
        source_kind: 'CONTRACT_EXTRACT',
        collected_at: '2026-12-20T12:00:00Z',
        custodian_entity_id: 'org-a',
        provenance_references: [],
      },
      {
        evidence_id: 'ev-control',
        source_reference: 'record-control-01',
        source_kind: 'OPERATIONAL_RECORD',
        collected_at: '2026-12-20T12:00:00Z',
        custodian_entity_id: 'org-b',
        provenance_references: [],
      },
      {
        evidence_id: 'ev-access',
        source_reference: 'record-access-01',
        source_kind: 'ACCESS_REQUEST',
        collected_at: '2026-12-21T12:00:00Z',
        custodian_entity_id: 'org-b',
        provenance_references: [],
      },
    ],

    relationships: [
      {
        relationship_id: 'rel-01',
        from_entity_id: 'org-a',
        to_entity_id: 'org-b',
        relationship_kind: 'CONTRACT',
        scope: 'Illustrative work and evidence relationship.',
        effective_from: '2025-01-01T00:00:00Z',
        required_dimensions: [
          'DUTY',
          'AUTHORITY',
          'CONTROL',
          'CAPACITY',
          'EVIDENCE_ACCESS',
        ],
        assessments: [
          {
            dimension: 'DUTY',
            disposition: 'SUPPORTED',
            evidence_ids: ['ev-duty'],
            authority_source_ids: ['law-01'],
            rationale: 'The supplied contract extract records an assignment.',
            assessed_by: 'reviewer-01',
            assessed_at: '2026-12-24T11:00:00Z',
          },
          {
            dimension: 'CONTROL',
            disposition: 'INDETERMINATE',
            evidence_ids: ['ev-control'],
            authority_source_ids: [],
            rationale: 'Operational control evidence is incomplete.',
            assessed_by: 'reviewer-01',
            assessed_at: '2026-12-24T11:00:00Z',
          },
          {
            dimension: 'EVIDENCE_ACCESS',
            disposition: 'INDETERMINATE',
            evidence_ids: ['ev-access'],
            authority_source_ids: [],
            rationale:
              'Access was refused; the legal basis and available alternatives have not been established.',
            assessed_by: 'reviewer-01',
            assessed_at: '2026-12-24T11:00:00Z',
          },
        ],
      },
    ],

    enforcement_mechanisms: [
      {
        mechanism_id: 'mechanism-01',
        institution_entity_id: 'org-b',
        jurisdiction: 'US',
        mandate_source_ids: ['law-01'],
        claimed_functions: ['INVESTIGATE', 'REFER'],
        required_dimensions: [
          'ENFORCEMENT_JURISDICTION',
          'ENFORCEMENT_INDEPENDENCE',
          'ENFORCEMENT_CAPACITY',
          'EVIDENCE_ACCESS',
          'REMEDY_ACCESS',
        ],
        assessments: [
          {
            dimension: 'ENFORCEMENT_JURISDICTION',
            disposition: 'INDETERMINATE',
            evidence_ids: ['ev-duty'],
            authority_source_ids: ['law-01'],
            rationale: 'The supplied source does not establish jurisdiction for every proposed matter.',
            assessed_by: 'reviewer-01',
            assessed_at: '2026-12-24T11:00:00Z',
          },
        ],
      },
    ],
  };
}

test('preserves separate responsibility dimensions without creating a universal score', () => {
  const result = assessOrganizationalIntegrity(fixture());
  const relationship = result.relationship_results[0];

  expect(relationship.dimensions.find((d) => d.dimension === 'DUTY')?.disposition)
    .toBe('SUPPORTED');

  expect(relationship.dimensions.find((d) => d.dimension === 'CONTROL')?.disposition)
    .toBe('INDETERMINATE');

  expect(relationship.dimensions.find((d) => d.dimension === 'CAPACITY')?.disposition)
    .toBe('NOT_TESTED');

  expect(relationship.dimensions.find((d) => d.dimension === 'EVIDENCE_ACCESS')?.disposition)
    .toBe('INDETERMINATE');

  expect('overall_score' in result).toBe(false);
});

test('does not convert an access refusal into a misconduct finding', () => {
  const result = assessOrganizationalIntegrity(fixture());
  const access = result.relationship_results[0].dimensions.find(
    (dimension) => dimension.dimension === 'EVIDENCE_ACCESS',
  );

  expect(access?.disposition).toBe('INDETERMINATE');
  expect(access?.rationale).toContain('Access was refused');
  expect(result.structural_issues.some(
    (issue) => issue.message.toLowerCase().includes('wrongdoing'),
  )).toBe(false);
});

test('does not infer inherited duty from a successor relationship', () => {
  const input = fixture();

  input.relationships = [
    {
      relationship_id: 'successor-01',
      from_entity_id: 'org-a',
      to_entity_id: 'org-b',
      relationship_kind: 'SUCCESSOR_CLAIM',
      scope: 'Operational continuity is alleged.',
      effective_from: '2026-01-01T00:00:00Z',
      required_dimensions: ['DUTY', 'SUCCESSION'],
      assessments: [],
    },
  ];

  const result = assessOrganizationalIntegrity(input);
  const dimensions = result.relationship_results[0].dimensions;

  expect(dimensions.find((d) => d.dimension === 'DUTY')?.disposition)
    .toBe('NOT_TESTED');

  expect(dimensions.find((d) => d.dimension === 'SUCCESSION')?.disposition)
    .toBe('NOT_TESTED');

  expect(result.machine_liability_determination).toBe(false);
});

test('reports missing enforcement mechanisms without claiming none exist', () => {
  const input = fixture();
  input.enforcement_mechanisms = [];

  const result = assessOrganizationalIntegrity(input);
  const issue = result.structural_issues.find(
    (item) => item.code === 'NO_ENFORCEMENT_MECHANISM_RECORDED',
  );

  expect(issue?.severity).toBe('WARNING');
  expect(issue?.message).toContain('not proof that no mechanism exists');
});

test('rejects unsupported assessments with no evidence or authority reference', () => {
  const input = fixture();

  input.relationships[0].assessments.push({
    dimension: 'CAPACITY',
    disposition: 'SUPPORTED',
    evidence_ids: [],
    authority_source_ids: [],
    rationale: 'Claimed sufficient capacity.',
    assessed_by: 'reviewer-01',
    assessed_at: '2026-12-24T11:00:00Z',
  });

  const result = assessOrganizationalIntegrity(input);

  expect(result.structural_status).toBe('STRUCTURAL_DEFECTS_FOUND');
  expect(result.structural_issues.some(
    (issue) => issue.code === 'ASSESSMENT_WITHOUT_REFERENCE',
  )).toBe(true);
});

test('detects unresolved entity and authority references', () => {
  const input = fixture();

  input.relationships[0].to_entity_id = 'missing-entity';
  input.relationships[0].assessments[0].authority_source_ids = ['missing-source'];

  const result = assessOrganizationalIntegrity(input);

  expect(result.structural_status).toBe('STRUCTURAL_DEFECTS_FOUND');
  expect(result.structural_issues.some(
    (issue) => issue.code === 'UNKNOWN_ENTITY',
  )).toBe(true);
  expect(result.structural_issues.some(
    (issue) => issue.code === 'UNKNOWN_AUTHORITY_SOURCE',
  )).toBe(true);
});

test('keeps enforcement independence and capacity separate', () => {
  const result = assessOrganizationalIntegrity(fixture());
  const dimensions = result.enforcement_results[0].dimensions;

  expect(dimensions.find(
    (d) => d.dimension === 'ENFORCEMENT_INDEPENDENCE',
  )?.disposition).toBe('NOT_TESTED');

  expect(dimensions.find(
    (d) => d.dimension === 'ENFORCEMENT_CAPACITY',
  )?.disposition).toBe('NOT_TESTED');
});

test('never grants authority, determines liability, certifies, or closes', () => {
  const result = assessOrganizationalIntegrity(fixture());

  expect(result.human_review_required).toBe(true);
  expect(result.machine_authority).toBe(false);
  expect(result.machine_liability_determination).toBe(false);
  expect(result.machine_institution_certification).toBe(false);
  expect(result.machine_closure).toBe(false);
});
