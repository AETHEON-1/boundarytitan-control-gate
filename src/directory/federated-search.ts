import type {
  DirectoryQuery,
  DirectoryRecord,
  DirectorySource,
  FederatedDirectoryResult,
} from './contracts';

function validateRecord(record: DirectoryRecord, expectedSourceId: string): boolean {
  if (!record || typeof record !== 'object') return false;
  if (record.source_id !== expectedSourceId) return false;
  if (!record.record_id?.trim() || !record.source_name?.trim() || !record.title?.trim()) return false;
  if (!Array.isArray(record.categories)) return false;
  if (!record.retrieved_at || Number.isNaN(Date.parse(record.retrieved_at))) return false;

  try {
    const url = new URL(record.original_url);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Searches independent providers and returns source-attributed references.
 * It does not crawl, copy, merge identities across sources, persist records,
 * or grant authority. Provider failures remain visible in the result.
 */
export async function federatedDirectorySearch(
  query: DirectoryQuery,
  sources: DirectorySource[],
): Promise<FederatedDirectoryResult> {
  if (!query.text?.trim()) {
    throw new Error('Directory query text must not be empty.');
  }
  if (query.limit !== undefined && (!Number.isInteger(query.limit) || query.limit < 1)) {
    throw new Error('Directory query limit must be a positive integer.');
  }

  const sourceIds = sources.map((source) => source.source_id);
  if (sourceIds.some((id) => !id?.trim()) || new Set(sourceIds).size !== sourceIds.length) {
    throw new Error('Directory source identifiers must be non-empty and unique.');
  }

  if (sources.length === 0) {
    return { status: 'NO_SOURCES', results: [], searched_source_ids: [], source_errors: [] };
  }

  const settled = await Promise.all(sources.map(async (source) => {
    try {
      const records = await source.search(query);
      if (!Array.isArray(records)) {
        throw new Error('Provider returned a non-array result.');
      }
      const valid = records.filter((record) => validateRecord(record, source.source_id));
      const rejectedCount = records.length - valid.length;
      return {
        sourceId: source.source_id,
        records: valid,
        error: rejectedCount > 0
          ? { source_id: source.source_id, message: `${rejectedCount} record(s) rejected: invalid fields or source attribution.` }
          : undefined,
      };
    } catch (error) {
      return {
        sourceId: source.source_id,
        records: [] as DirectoryRecord[],
        error: {
          source_id: source.source_id,
          message: error instanceof Error ? error.message : 'Unknown provider failure.',
        },
      };
    }
  }));

  const seen = new Set<string>();
  const results: DirectoryRecord[] = [];
  const sourceErrors = settled.flatMap((item) => item.error ? [item.error] : []);

  for (const item of settled) {
    for (const record of item.records) {
      const key = `${record.source_id}\u0000${record.record_id}`;
      if (seen.has(key)) continue;
      seen.add(key);
      results.push(record);
    }
  }

  const limit = query.limit ?? 100;
  const status = sourceErrors.length > 0 ? 'PARTIAL' : 'COMPLETE';

  return {
    status,
    results: results.slice(0, limit),
    searched_source_ids: settled.map((item) => item.sourceId),
    source_errors: sourceErrors,
  };
}
