/** Minimal federated directory contracts. Records remain owned by their source. */

export type DirectoryEvidenceState =
  | 'UNASSESSED'
  | 'SOURCE_REPORTED'
  | 'CORROBORATED'
  | 'DISPUTED'
  | 'STALE';

export interface DirectoryRecord {
  /** Stable identifier assigned by the originating source. */
  record_id: string;
  /** Must match the DirectorySource that returned this record. */
  source_id: string;
  source_name: string;
  title: string;
  original_url: string;
  summary?: string;
  categories: string[];
  evidence_state: DirectoryEvidenceState;
  retrieved_at: string;
}

export interface DirectoryQuery {
  text: string;
  categories?: string[];
  limit?: number;
}

export interface DirectorySource {
  /** Stable identifier for this independent source adapter. */
  source_id: string;
  source_name: string;
  search(query: DirectoryQuery): Promise<DirectoryRecord[]>;
}

export interface DirectorySourceError {
  source_id: string;
  message: string;
}

export interface FederatedDirectoryResult {
  status: 'COMPLETE' | 'PARTIAL' | 'NO_SOURCES';
  results: DirectoryRecord[];
  searched_source_ids: string[];
  source_errors: DirectorySourceError[];
}
