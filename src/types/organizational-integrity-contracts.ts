/**
 * Organizational responsibility and enforcement-integrity contracts.
 *
 * This module records relationships and evidence for examination.
 * It does not determine legal liability, create duties, transfer authority,
 * certify institutions, or authorize enforcement.
 */

export type EvidenceDisposition =
  | 'SUPPORTED'
  | 'CONTRADICTED'
  | 'INDETERMINATE'
  | 'TEST_INVALID'
  | 'NOT_TESTED';

export type AuthoritySourceKind =
  | 'CONSTITUTIONAL_LAW'
  | 'STATUTE'
  | 'REGULATION'
  | 'COURT_ORDER'
  | 'CONTRACT'
  | 'INTERNAL_POLICY'
  | 'PROFESSIONAL_STANDARD'
  | 'ADVISORY_GUIDANCE'
  | 'SOCIAL_NORM'
  | 'PHYSICAL_CONSTRAINT'
  | 'OTHER';

export type BindingStatus =
  | 'BINDING_LEGAL'
  | 'CONTRACTUAL'
  | 'INSTITUTIONAL_POLICY'
  | 'PROFESSIONAL_STANDARD'
  | 'ADVISORY'
  | 'SOCIAL_NORM'
  | 'PHYSICAL_CONSTRAINT'
  | 'UNKNOWN';

export type OrganizationalRelationshipKind =
  | 'OWNERSHIP'
  | 'PARENT_SUBSIDIARY'
  | 'CONTRACT'
  | 'SUBCONTRACT'
  | 'DELEGATION'
  | 'SUBDELEGATION'
  | 'OPERATIONAL_CONTROL'
  | 'OVERSIGHT'
  | 'EVIDENCE_CUSTODY'
  | 'SUCCESSOR_CLAIM'
  | 'OTHER';

export type IntegrityDimension =
  | 'DUTY'
  | 'AUTHORITY'
  | 'CONTROL'
  | 'CAPACITY'
  | 'EVIDENCE_ACCESS'
  | 'OVERSIGHT'
  | 'ENFORCEMENT_JURISDICTION'
  | 'ENFORCEMENT_INDEPENDENCE'
  | 'ENFORCEMENT_CAPACITY'
  | 'INVESTIGATIVE_POWER'
  | 'ENFORCEMENT_POWER'
  | 'REMEDY_ACCESS'
  | 'REVIEW_APPEAL'
  | 'SUCCESSION'
  | 'CONTINUITY';

export type EnforcementFunction =
  | 'RECEIVE_COMPLAINT'
  | 'PRESERVE_EVIDENCE'
  | 'INVESTIGATE'
  | 'DETERMINE'
  | 'REFER'
  | 'ENFORCE'
  | 'REMEDY'
  | 'REVIEW'
  | 'APPEAL';

export interface OrganizationalEntity {
  entity_id: string;
  display_name: string;
  legal_form: string;
  jurisdiction: string;
  valid_from: string;
  valid_to?: string | null;
  identity_evidence_ids: string[];
}

export interface AuthoritySourceRecord {
  source_id: string;
  source_kind: AuthoritySourceKind;
  binding_status: BindingStatus;
  issuing_body: string;
  jurisdiction: string;
  scope: string;
  effective_from: string;
  effective_to?: string | null;
  source_reference: string;
  provenance_evidence_ids: string[];
}

export interface OrganizationalEvidenceRecord {
  evidence_id: string;
  source_reference: string;
  source_kind: string;
  collected_at: string;
  custodian_entity_id?: string;
  content_hash?: string;
  provenance_references: string[];
}

export interface DimensionAssessment {
  dimension: IntegrityDimension;
  disposition: EvidenceDisposition;
  evidence_ids: string[];
  authority_source_ids: string[];
  rationale: string;
  assessed_by: string;
  assessed_at: string;
}

export interface OrganizationalRelationship {
  relationship_id: string;
  from_entity_id: string;
  to_entity_id: string;
  relationship_kind: OrganizationalRelationshipKind;
  scope: string;
  effective_from: string;
  effective_to?: string | null;
  required_dimensions: IntegrityDimension[];
  assessments: DimensionAssessment[];
}

export interface EnforcementMechanism {
  mechanism_id: string;
  institution_entity_id: string;
  jurisdiction: string;
  mandate_source_ids: string[];
  claimed_functions: EnforcementFunction[];
  required_dimensions: IntegrityDimension[];
  assessments: DimensionAssessment[];
}

export interface OrganizationalIntegrityCase {
  case_id: string;
  evaluated_at: string;
  declared_scope: string;
  enforcement_review_required: boolean;
  entities: OrganizationalEntity[];
  authority_sources: AuthoritySourceRecord[];
  evidence: OrganizationalEvidenceRecord[];
  relationships: OrganizationalRelationship[];
  enforcement_mechanisms: EnforcementMechanism[];
}

export type StructuralIssueSeverity = 'ERROR' | 'WARNING';

export type StructuralIssueCode =
  | 'DUPLICATE_ID'
  | 'UNKNOWN_ENTITY'
  | 'UNKNOWN_AUTHORITY_SOURCE'
  | 'UNKNOWN_EVIDENCE'
  | 'INVALID_DATE'
  | 'INVALID_DATE_RANGE'
  | 'EMPTY_REQUIRED_DIMENSIONS'
  | 'DUPLICATE_REQUIRED_DIMENSION'
  | 'DUPLICATE_DIMENSION_ASSESSMENT'
  | 'UNDECLARED_DIMENSION_ASSESSMENT'
  | 'ASSESSMENT_WITHOUT_REFERENCE'
  | 'ASSESSMENT_MISSING_ATTRIBUTION'
  | 'NO_ENFORCEMENT_MECHANISM_RECORDED'
  | 'NO_MANDATE_SOURCE_RECORDED';

export interface StructuralIssue {
  code: StructuralIssueCode;
  severity: StructuralIssueSeverity;
  subject_id: string;
  message: string;
}

export interface DimensionResult {
  dimension: IntegrityDimension;
  disposition: EvidenceDisposition;
  assessment_state: 'RECORDED' | 'NOT_RECORDED';
  evidence_ids: string[];
  authority_source_ids: string[];
  rationale: string;
}

export interface RelationshipAssessmentResult {
  relationship_id: string;
  dimensions: DimensionResult[];
}

export interface EnforcementAssessmentResult {
  mechanism_id: string;
  institution_entity_id: string;
  claimed_functions: EnforcementFunction[];
  dimensions: DimensionResult[];
}

export interface OrganizationalIntegrityResult {
  case_id: string;
  evaluated_at: string;
  structural_status:
    | 'STRUCTURALLY_WELL_FORMED'
    | 'STRUCTURAL_DEFECTS_FOUND';
  structural_issues: StructuralIssue[];
  relationship_results: RelationshipAssessmentResult[];
  enforcement_results: EnforcementAssessmentResult[];
  human_review_required: true;
  machine_authority: false;
  machine_liability_determination: false;
  machine_institution_certification: false;
  machine_closure: false;
}
