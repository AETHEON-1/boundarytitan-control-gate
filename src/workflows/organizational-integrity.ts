import type {
  AuthoritySourceRecord,
  DimensionAssessment,
  DimensionResult,
  EnforcementMechanism,
  EnforcementAssessmentResult,
  IntegrityDimension,
  OrganizationalEvidenceRecord,
  OrganizationalIntegrityCase,
  OrganizationalIntegrityResult,
  OrganizationalRelationship,
  RelationshipAssessmentResult,
  StructuralIssue,
} from '../types/organizational-integrity-contracts';

function validDate(value: string): boolean {
  return Number.isFinite(Date.parse(value));
}

function addDateIssue(
  issues: StructuralIssue[],
  subjectId: string,
  field: string,
  value: string,
): void {
  if (!validDate(value)) {
    issues.push({
      code: 'INVALID_DATE',
      severity: 'ERROR',
      subject_id: subjectId,
      message: `${field} is not a valid date: ${value}`,
    });
  }
}

function addDateRangeIssue(
  issues: StructuralIssue[],
  subjectId: string,
  start: string,
  end?: string | null,
): void {
  if (!end || !validDate(start) || !validDate(end)) return;

  if (Date.parse(end) < Date.parse(start)) {
    issues.push({
      code: 'INVALID_DATE_RANGE',
      severity: 'ERROR',
      subject_id: subjectId,
      message: 'Effective end date precedes effective start date.',
    });
  }
}

function indexIds<T>(
  records: T[],
  getId: (record: T) => string,
  collectionName: string,
  issues: StructuralIssue[],
): Set<string> {
  const ids = new Set<string>();

  for (const record of records) {
    const id = getId(record);

    if (ids.has(id)) {
      issues.push({
        code: 'DUPLICATE_ID',
        severity: 'ERROR',
        subject_id: id,
        message: `Duplicate identifier in ${collectionName}.`,
      });
    }

    ids.add(id);
  }

  return ids;
}

function checkReference(
  exists: boolean,
  code: 'UNKNOWN_ENTITY' | 'UNKNOWN_AUTHORITY_SOURCE' | 'UNKNOWN_EVIDENCE',
  subjectId: string,
  referenceId: string,
  referenceType: string,
  issues: StructuralIssue[],
): void {
  if (!exists) {
    issues.push({
      code,
      severity: 'ERROR',
      subject_id: subjectId,
      message: `Unknown ${referenceType} reference: ${referenceId}`,
    });
  }
}

function assessDimensions(
  subjectId: string,
  required: IntegrityDimension[],
  assessments: DimensionAssessment[],
  evidenceIds: Set<string>,
  authoritySourceIds: Set<string>,
  issues: StructuralIssue[],
): DimensionResult[] {
  const requiredSet = new Set<IntegrityDimension>();

  for (const dimension of required) {
    if (requiredSet.has(dimension)) {
      issues.push({
        code: 'DUPLICATE_REQUIRED_DIMENSION',
        severity: 'ERROR',
        subject_id: subjectId,
        message: `Required dimension appears more than once: ${dimension}`,
      });
    }

    requiredSet.add(dimension);
  }

  if (!required.length) {
    issues.push({
      code: 'EMPTY_REQUIRED_DIMENSIONS',
      severity: 'ERROR',
      subject_id: subjectId,
      message: 'No required dimensions were declared for examination.',
    });
  }

  const assessmentMap = new Map<IntegrityDimension, DimensionAssessment>();

  for (const assessment of assessments) {
    if (!requiredSet.has(assessment.dimension)) {
      issues.push({
        code: 'UNDECLARED_DIMENSION_ASSESSMENT',
        severity: 'WARNING',
        subject_id: subjectId,
        message: `Assessment supplied for undeclared dimension: ${assessment.dimension}`,
      });
    }

    if (assessmentMap.has(assessment.dimension)) {
      issues.push({
        code: 'DUPLICATE_DIMENSION_ASSESSMENT',
        severity: 'ERROR',
        subject_id: subjectId,
        message: `Dimension assessed more than once: ${assessment.dimension}`,
      });
      continue;
    }

    assessmentMap.set(assessment.dimension, assessment);

    addDateIssue(
      issues,
      subjectId,
      'assessed_at',
      assessment.assessed_at,
    );

    if (!assessment.assessed_by.trim() || !assessment.rationale.trim()) {
      issues.push({
        code: 'ASSESSMENT_MISSING_ATTRIBUTION',
        severity: 'ERROR',
        subject_id: subjectId,
        message: `Assessment ${assessment.dimension} lacks an assessor or rationale.`,
      });
    }

    for (const evidenceId of assessment.evidence_ids) {
      checkReference(
        evidenceIds.has(evidenceId),
        'UNKNOWN_EVIDENCE',
        subjectId,
        evidenceId,
        'evidence',
        issues,
      );
    }

    for (const sourceId of assessment.authority_source_ids) {
      checkReference(
        authoritySourceIds.has(sourceId),
        'UNKNOWN_AUTHORITY_SOURCE',
        subjectId,
        sourceId,
        'authority source',
        issues,
      );
    }

    if (
      assessment.disposition !== 'NOT_TESTED' &&
      assessment.evidence_ids.length === 0 &&
      assessment.authority_source_ids.length === 0
    ) {
      issues.push({
        code: 'ASSESSMENT_WITHOUT_REFERENCE',
        severity: 'ERROR',
        subject_id: subjectId,
        message:
          `${assessment.dimension} has a disposition but no evidence or authority reference.`,
      });
    }
  }

  return required.map((dimension): DimensionResult => {
    const assessment = assessmentMap.get(dimension);

    if (!assessment) {
      return {
        dimension,
        disposition: 'NOT_TESTED',
        assessment_state: 'NOT_RECORDED',
        evidence_ids: [],
        authority_source_ids: [],
        rationale: 'No assessment was supplied for this required dimension.',
      };
    }

    return {
      dimension,
      disposition: assessment.disposition,
      assessment_state: 'RECORDED',
      evidence_ids: [...assessment.evidence_ids],
      authority_source_ids: [...assessment.authority_source_ids],
      rationale: assessment.rationale,
    };
  });
}

function validateEntities(
  records: OrganizationalIntegrityCase['entities'],
  evidenceIds: Set<string>,
  issues: StructuralIssue[],
): Set<string> {
  const entityIds = indexIds(
    records,
    (record) => record.entity_id,
    'entities',
    issues,
  );

  for (const entity of records) {
    addDateIssue(issues, entity.entity_id, 'valid_from', entity.valid_from);
    addDateRangeIssue(
      issues,
      entity.entity_id,
      entity.valid_from,
      entity.valid_to,
    );

    for (const evidenceId of entity.identity_evidence_ids) {
      checkReference(
        evidenceIds.has(evidenceId),
        'UNKNOWN_EVIDENCE',
        entity.entity_id,
        evidenceId,
        'identity evidence',
        issues,
      );
    }
  }

  return entityIds;
}

function validateAuthoritySources(
  records: AuthoritySourceRecord[],
  evidenceIds: Set<string>,
  issues: StructuralIssue[],
): Set<string> {
  const sourceIds = indexIds(
    records,
    (record) => record.source_id,
    'authority sources',
    issues,
  );

  for (const source of records) {
    addDateIssue(
      issues,
      source.source_id,
      'effective_from',
      source.effective_from,
    );

    addDateRangeIssue(
      issues,
      source.source_id,
      source.effective_from,
      source.effective_to,
    );

    for (const evidenceId of source.provenance_evidence_ids) {
      checkReference(
        evidenceIds.has(evidenceId),
        'UNKNOWN_EVIDENCE',
        source.source_id,
        evidenceId,
        'source provenance evidence',
        issues,
      );
    }
  }

  return sourceIds;
}

function validateEvidence(
  records: OrganizationalEvidenceRecord[],
  entityIds: Set<string>,
  issues: StructuralIssue[],
): Set<string> {
  const evidenceIds = indexIds(
    records,
    (record) => record.evidence_id,
    'evidence',
    issues,
  );

  for (const record of records) {
    addDateIssue(
      issues,
      record.evidence_id,
      'collected_at',
      record.collected_at,
    );

    if (record.custodian_entity_id) {
      checkReference(
        entityIds.has(record.custodian_entity_id),
        'UNKNOWN_ENTITY',
        record.evidence_id,
        record.custodian_entity_id,
        'evidence custodian',
        issues,
      );
    }
  }

  return evidenceIds;
}

function assessRelationship(
  relationship: OrganizationalRelationship,
  entityIds: Set<string>,
  evidenceIds: Set<string>,
  authoritySourceIds: Set<string>,
  issues: StructuralIssue[],
): RelationshipAssessmentResult {
  checkReference(
    entityIds.has(relationship.from_entity_id),
    'UNKNOWN_ENTITY',
    relationship.relationship_id,
    relationship.from_entity_id,
    'relationship origin entity',
    issues,
  );

  checkReference(
    entityIds.has(relationship.to_entity_id),
    'UNKNOWN_ENTITY',
    relationship.relationship_id,
    relationship.to_entity_id,
    'relationship destination entity',
    issues,
  );

  addDateIssue(
    issues,
    relationship.relationship_id,
    'effective_from',
    relationship.effective_from,
  );

  addDateRangeIssue(
    issues,
    relationship.relationship_id,
    relationship.effective_from,
    relationship.effective_to,
  );

  return {
    relationship_id: relationship.relationship_id,
    dimensions: assessDimensions(
      relationship.relationship_id,
      relationship.required_dimensions,
      relationship.assessments,
      evidenceIds,
      authoritySourceIds,
      issues,
    ),
  };
}

function assessEnforcementMechanism(
  mechanism: EnforcementMechanism,
  entityIds: Set<string>,
  evidenceIds: Set<string>,
  authoritySourceIds: Set<string>,
  issues: StructuralIssue[],
): EnforcementAssessmentResult {
  checkReference(
    entityIds.has(mechanism.institution_entity_id),
    'UNKNOWN_ENTITY',
    mechanism.mechanism_id,
    mechanism.institution_entity_id,
    'institution entity',
    issues,
  );

  for (const sourceId of mechanism.mandate_source_ids) {
    checkReference(
      authoritySourceIds.has(sourceId),
      'UNKNOWN_AUTHORITY_SOURCE',
      mechanism.mechanism_id,
      sourceId,
      'mandate source',
      issues,
    );
  }

  if (!mechanism.mandate_source_ids.length) {
    issues.push({
      code: 'NO_MANDATE_SOURCE_RECORDED',
      severity: 'WARNING',
      subject_id: mechanism.mechanism_id,
      message:
        'No mandate source was supplied. The mechanism’s authority remains unestablished.',
    });
  }

  return {
    mechanism_id: mechanism.mechanism_id,
    institution_entity_id: mechanism.institution_entity_id,
    claimed_functions: [...mechanism.claimed_functions],
    dimensions: assessDimensions(
      mechanism.mechanism_id,
      mechanism.required_dimensions,
      mechanism.assessments,
      evidenceIds,
      authoritySourceIds,
      issues,
    ),
  };
}

/**
 * Performs read-only structural examination of an organizational
 * responsibility case.
 *
 * It preserves dimension-specific findings and reports missing references.
 * It does not determine liability, certify institutions, or authorize action.
 */
export function assessOrganizationalIntegrity(
  input: OrganizationalIntegrityCase,
): OrganizationalIntegrityResult {
  const issues: StructuralIssue[] = [];

  addDateIssue(
    issues,
    input.case_id,
    'evaluated_at',
    input.evaluated_at,
  );

  const preliminaryEvidenceIds = new Set(
    input.evidence.map((record) => record.evidence_id),
  );

  const entityIds = validateEntities(
    input.entities,
    preliminaryEvidenceIds,
    issues,
  );

  const evidenceIds = validateEvidence(
    input.evidence,
    entityIds,
    issues,
  );

  const authoritySourceIds = validateAuthoritySources(
    input.authority_sources,
    evidenceIds,
    issues,
  );

  const relationshipIds = indexIds(
    input.relationships,
    (record) => record.relationship_id,
    'relationships',
    issues,
  );

  const relationshipResults = input.relationships.map((relationship) =>
    assessRelationship(
      relationship,
      entityIds,
      evidenceIds,
      authoritySourceIds,
      issues,
    ),
  );

  const mechanismIds = indexIds(
    input.enforcement_mechanisms,
    (record) => record.mechanism_id,
    'enforcement mechanisms',
    issues,
  );

  const enforcementResults = input.enforcement_mechanisms.map((mechanism) =>
    assessEnforcementMechanism(
      mechanism,
      entityIds,
      evidenceIds,
      authoritySourceIds,
      issues,
    ),
  );

  // Keep the indexes visible to the compiler and make the duplicate check
  // explicit without inferring anything about legal relationships.
  void relationshipIds;
  void mechanismIds;

  if (
    input.enforcement_review_required &&
    input.enforcement_mechanisms.length === 0
  ) {
    issues.push({
      code: 'NO_ENFORCEMENT_MECHANISM_RECORDED',
      severity: 'WARNING',
      subject_id: input.case_id,
      message:
        'No enforcement mechanism was supplied for the declared scope. This is a record gap, not proof that no mechanism exists.',
    });
  }

  const hasErrors = issues.some((issue) => issue.severity === 'ERROR');

  return {
    case_id: input.case_id,
    evaluated_at: input.evaluated_at,
    structural_status: hasErrors
      ? 'STRUCTURAL_DEFECTS_FOUND'
      : 'STRUCTURALLY_WELL_FORMED',
    structural_issues: issues,
    relationship_results: relationshipResults,
    enforcement_results: enforcementResults,
    human_review_required: true,
    machine_authority: false,
    machine_liability_determination: false,
    machine_institution_certification: false,
    machine_closure: false,
  };
}
