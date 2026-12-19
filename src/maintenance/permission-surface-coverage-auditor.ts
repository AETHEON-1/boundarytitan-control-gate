/**
 * Permission Surface Coverage Auditor (PSCA), deterministic preparation tool.
 *
 * Reads only caller-supplied declarations and observations. It performs no
 * network access, credential use, authorization, revocation, blocking, or
 * enforcement. A supplied observation is evidence to assess, not authority.
 */
export type SurfaceObservationState =
  | 'OBSERVED'
  | 'EXPLICITLY_NOT_OBSERVED'
  | 'NOT_INSPECTED';

export type SurfaceFindingClass =
  | 'OBSERVED_DECLARED'
  | 'OBSERVED_UNDECLARED'
  | 'DECLARED_NOT_OBSERVED'
  | 'NOT_INSPECTED'
  | 'UNKNOWN_TYPE';

export type AssessmentState = 'SUPPORTED' | 'CONTRADICTED' | 'INDETERMINATE';

export interface DeclaredSurface {
  surface_id: string;
  surface_type: string;
  owner_id?: string;
  consequence_class: 'OBSERVATION' | 'REVERSIBLE' | 'CONDITIONALLY_REVERSIBLE' | 'IRREVERSIBLE' | 'UNKNOWN';
}

export interface SurfaceObservation {
  observation_id: string;
  surface_id: string;
  surface_type: string;
  source_id: string;
  control_domain_id: string;
  state: SurfaceObservationState;
  evidence_ids: string[];
}

export interface PermissionSurfaceAuditInput {
  as_of: string;
  known_surface_types: string[];
  declared_surfaces: DeclaredSurface[];
  observations: SurfaceObservation[];
  uninspected_surface_ids: string[];
}

export interface PermissionSurfaceFinding {
  surface_id: string;
  classification: SurfaceFindingClass;
  declared: boolean;
  observed: boolean;
  source_ids: string[];
  control_domain_ids: string[];
  evidence_ids: string[];
  observation_independence: 'NO_OBSERVATION' | 'ONE_DECLARED_CONTROL_DOMAIN' | 'MULTIPLE_DECLARED_CONTROL_DOMAINS_REQUIRES_REVIEW';
  notes: string[];
}

export interface PermissionSurfaceAuditOutput {
  as_of: string;
  assessment_state: AssessmentState;
  findings: PermissionSurfaceFinding[];
  inspected_source_ids: string[];
  uninspected_surface_ids: string[];
  coverage_statement: string;
  machine_authority_boundary: 'READ_ONLY_NO_GRANT_NO_REVOKE_NO_BLOCK_NO_CERTIFICATION';
}

export function auditPermissionSurfaces(input: PermissionSurfaceAuditInput): PermissionSurfaceAuditOutput {
  const declared = new Map<string, DeclaredSurface>();
  for (const surface of input.declared_surfaces) {
    if (!declared.has(surface.surface_id)) declared.set(surface.surface_id, surface);
  }

  const observationsBySurface = new Map<string, SurfaceObservation[]>();
  for (const observation of input.observations) {
    const current = observationsBySurface.get(observation.surface_id) ?? [];
    current.push(observation);
    observationsBySurface.set(observation.surface_id, current);
  }

  const ids = new Set<string>([
    ...declared.keys(),
    ...observationsBySurface.keys(),
    ...input.uninspected_surface_ids,
  ]);

  const findings: PermissionSurfaceFinding[] = [];
  for (const surfaceId of [...ids].sort()) {
    const declaration = declared.get(surfaceId);
    const observations = observationsBySurface.get(surfaceId) ?? [];
    const positive = observations.some((item) => item.state === 'OBSERVED');
    const explicitlyNegative = observations.some((item) => item.state === 'EXPLICITLY_NOT_OBSERVED');
    const isUninspected = input.uninspected_surface_ids.includes(surfaceId)
      || observations.some((item) => item.state === 'NOT_INSPECTED');
    const observedTypes = observations.map((item) => item.surface_type);
    const surfaceType = declaration?.surface_type ?? observedTypes[0];
    const unknownType = surfaceType !== undefined && !input.known_surface_types.includes(surfaceType);

    let classification: SurfaceFindingClass;
    const notes: string[] = [];
    if (unknownType) {
      classification = 'UNKNOWN_TYPE';
      notes.push('Surface type is outside the auditor supplied taxonomy; preserve as unknown.');
    } else if (positive && !declaration) {
      classification = 'OBSERVED_UNDECLARED';
      notes.push('An observation source reports a surface absent from the supplied declaration inventory.');
    } else if (positive && declaration) {
      classification = 'OBSERVED_DECLARED';
      notes.push('A supplied observation corresponds to a declared surface; this does not prove complete mediation.');
    } else if (declaration && explicitlyNegative) {
      classification = 'DECLARED_NOT_OBSERVED';
      notes.push('A scoped source explicitly did not observe this declared surface; absence is not established.');
    } else {
      classification = 'NOT_INSPECTED';
      notes.push(isUninspected
        ? 'The surface is explicitly marked uninspected.'
        : 'No positive observation or explicit negative inspection was supplied.');
    }

    const sourceIds = [...new Set(observations.map((item) => item.source_id))].sort();
    const controlDomainIds = [...new Set(observations.map((item) => item.control_domain_id))].sort();
    const evidenceIds = [...new Set(observations.flatMap((item) => item.evidence_ids))].sort();
    const observationIndependence = controlDomainIds.length === 0
      ? 'NO_OBSERVATION'
      : controlDomainIds.length === 1
        ? 'ONE_DECLARED_CONTROL_DOMAIN'
        : 'MULTIPLE_DECLARED_CONTROL_DOMAINS_REQUIRES_REVIEW';

    if (controlDomainIds.length > 1) {
      notes.push('Distinct declared control domains are only a lead for independence review, not proof of independence.');
    } else if (controlDomainIds.length === 1) {
      notes.push('All supplied observations share one declared control domain; independent corroboration is not established.');
    }
    if (observations.some((item) => item.state === 'OBSERVED') && explicitlyNegative) {
      notes.push('Conflicting positive and negative observations exist; retain both.');
    }

    findings.push({
      surface_id: surfaceId,
      classification,
      declared: Boolean(declaration),
      observed: positive,
      source_ids: sourceIds,
      control_domain_ids: controlDomainIds,
      evidence_ids: evidenceIds,
      observation_independence: observationIndependence,
      notes,
    });
  }

  const hasUndeclaredObserved = findings.some((item) => item.classification === 'OBSERVED_UNDECLARED');
  const hasUnknownOrUninspected = findings.some((item) =>
    item.classification === 'UNKNOWN_TYPE' || item.classification === 'NOT_INSPECTED'
      || item.classification === 'DECLARED_NOT_OBSERVED');
  const assessmentState: AssessmentState = hasUndeclaredObserved
    ? 'CONTRADICTED'
    : hasUnknownOrUninspected
      ? 'INDETERMINATE'
      : 'SUPPORTED';

  return {
    as_of: input.as_of,
    assessment_state: assessmentState,
    findings,
    inspected_source_ids: [...new Set(input.observations.map((item) => item.source_id))].sort(),
    uninspected_surface_ids: [...new Set(input.uninspected_surface_ids)].sort(),
    coverage_statement: 'Reconciliation applies only to supplied declarations, observations, sources, taxonomy, and time. The auditor cannot establish that this inventory equals the full external world. NOT_FOUND is not DOES_NOT_EXIST. No universal completeness claim is made.',
    machine_authority_boundary: 'READ_ONLY_NO_GRANT_NO_REVOKE_NO_BLOCK_NO_CERTIFICATION',
  };
}

export type AttackPathNodeKind = 'ENTRY' | 'INTERMEDIATE' | 'ENFORCEMENT' | 'CONSEQUENCE';

export interface AttackPathNode {
  node_id: string;
  kind: AttackPathNodeKind;
}

export interface AttackPathEdge {
  edge_id: string;
  from_node_id: string;
  to_node_id: string;
  relationship: string;
  evidence_ids: string[];
}

export interface AttackPathAuditInput {
  nodes: AttackPathNode[];
  edges: AttackPathEdge[];
  max_depth?: number;
  max_paths?: number;
}

export interface AttackPathFinding {
  node_path: string[];
  edge_path: string[];
  status: 'NO_DECLARED_GATE_ON_PATH' | 'DECLARED_GATE_EFFECTIVENESS_UNPROVEN';
  declared_gate_ids: string[];
}

export interface AttackPathAuditOutput {
  paths: AttackPathFinding[];
  malformed_edges: string[];
  search_truncated: boolean;
  coverage_statement: string;
  machine_authority_boundary: 'READ_ONLY_NO_GRANT_NO_REVOKE_NO_BLOCK_NO_CERTIFICATION';
}

/**
 * Enumerates simple paths in a supplied graph only. A declared gate is not
 * evidence that it works. Bounds prevent pathological graph input from
 * consuming unbounded computation. This function does not probe any system.
 */
export function mapSuppliedAttackPaths(input: AttackPathAuditInput): AttackPathAuditOutput {
  const maxDepth = Math.max(1, Math.min(input.max_depth ?? 12, 20));
  const maxPaths = Math.max(1, Math.min(input.max_paths ?? 100, 200));
  const nodes = new Map(input.nodes.map((node) => [node.node_id, node]));
  const adjacency = new Map<string, AttackPathEdge[]>();
  const malformedEdges: string[] = [];

  for (const edge of input.edges) {
    if (!nodes.has(edge.from_node_id) || !nodes.has(edge.to_node_id)) {
      malformedEdges.push(edge.edge_id);
      continue;
    }
    const outgoing = adjacency.get(edge.from_node_id) ?? [];
    outgoing.push(edge);
    adjacency.set(edge.from_node_id, outgoing);
  }

  const entries = input.nodes.filter((node) => node.kind === 'ENTRY');
  const findings: AttackPathFinding[] = [];
  let searchTruncated = false;

  const walk = (
    currentId: string,
    nodePath: string[],
    edgePath: string[],
    visited: Set<string>,
  ): void => {
    if (findings.length >= maxPaths) {
      searchTruncated = true;
      return;
    }
    const current = nodes.get(currentId);
    if (!current) return;
    if (current.kind === 'CONSEQUENCE' && nodePath.length > 1) {
      const gates = nodePath.filter((id) => nodes.get(id)?.kind === 'ENFORCEMENT');
      findings.push({
        node_path: [...nodePath],
        edge_path: [...edgePath],
        status: gates.length ? 'DECLARED_GATE_EFFECTIVENESS_UNPROVEN' : 'NO_DECLARED_GATE_ON_PATH',
        declared_gate_ids: gates,
      });
      return;
    }
    if (edgePath.length >= maxDepth) {
      if ((adjacency.get(currentId) ?? []).some((edge) => !visited.has(edge.to_node_id))) searchTruncated = true;
      return;
    }
    for (const edge of adjacency.get(currentId) ?? []) {
      if (visited.has(edge.to_node_id)) continue;
      const nextVisited = new Set(visited);
      nextVisited.add(edge.to_node_id);
      walk(edge.to_node_id, [...nodePath, edge.to_node_id], [...edgePath, edge.edge_id], nextVisited);
    }
  };

  for (let index = 0; index < entries.length; index += 1) {
    const entry = entries[index];
    walk(entry.node_id, [entry.node_id], [], new Set([entry.node_id]));
    if (findings.length >= maxPaths) {
      if (index < entries.length - 1) searchTruncated = true;
      break;
    }
  }

  return {
    paths: findings,
    malformed_edges: malformedEdges.sort(),
    search_truncated: searchTruncated,
    coverage_statement: 'Paths are limited to the supplied graph, entry nodes, depth, and path budget. A path not found in this graph is not evidence that no such path exists. A declared enforcement node is not proof of effective denial.',
    machine_authority_boundary: 'READ_ONLY_NO_GRANT_NO_REVOKE_NO_BLOCK_NO_CERTIFICATION',
  };
}
