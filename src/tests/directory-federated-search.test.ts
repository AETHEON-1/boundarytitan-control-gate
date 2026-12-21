import { federatedDirectorySearch } from '../directory';
import type { DirectoryRecord, DirectorySource } from '../directory';

const record = (overrides: Partial<DirectoryRecord> = {}): DirectoryRecord => ({
  record_id: 'record-1',
  source_id: 'source-a',
  source_name: 'Source A',
  title: 'A useful resource',
  original_url: 'https://example.org/resource/1',
  categories: ['research'],
  evidence_state: 'UNASSESSED',
  retrieved_at: '2026-12-21T00:00:00.000Z',
  ...overrides,
});

describe('federated directory search', () => {
  test('returns source-attributed references without claiming verification', async () => {
    const source: DirectorySource = {
      source_id: 'source-a',
      source_name: 'Source A',
      search: async () => [record()],
    };

    const result = await federatedDirectorySearch({ text: 'resource' }, [source]);

    expect(result.status).toBe('COMPLETE');
    expect(result.results).toEqual([record()]);
    expect(result.results[0].evidence_state).toBe('UNASSESSED');
    expect(result.searched_source_ids).toEqual(['source-a']);
  });

  test('preserves a provider failure and returns partial results', async () => {
    const working: DirectorySource = {
      source_id: 'source-a',
      source_name: 'Source A',
      search: async () => [record()],
    };
    const failing: DirectorySource = {
      source_id: 'source-b',
      source_name: 'Source B',
      search: async () => { throw new Error('source unavailable'); },
    };

    const result = await federatedDirectorySearch({ text: 'resource' }, [working, failing]);

    expect(result.status).toBe('PARTIAL');
    expect(result.results).toHaveLength(1);
    expect(result.source_errors).toEqual([
      { source_id: 'source-b', message: 'source unavailable' },
    ]);
  });

  test('rejects source misattribution and malformed URLs', async () => {
    const source: DirectorySource = {
      source_id: 'source-a',
      source_name: 'Source A',
      search: async () => [
        record({ source_id: 'source-b' }),
        record({ record_id: 'record-2', original_url: 'javascript:alert(1)' }),
      ],
    };

    const result = await federatedDirectorySearch({ text: 'resource' }, [source]);

    expect(result.status).toBe('PARTIAL');
    expect(result.results).toHaveLength(0);
    expect(result.source_errors[0].message).toContain('2 record(s) rejected');
  });

  test('deduplicates only within the same source identity', async () => {
    const sourceA: DirectorySource = {
      source_id: 'source-a',
      source_name: 'Source A',
      search: async () => [record(), record()],
    };
    const sourceB: DirectorySource = {
      source_id: 'source-b',
      source_name: 'Source B',
      search: async () => [record({ source_id: 'source-b', source_name: 'Source B' })],
    };

    const result = await federatedDirectorySearch({ text: 'resource' }, [sourceA, sourceB]);

    expect(result.results).toHaveLength(2);
    expect(result.results.map((item) => item.source_id)).toEqual(['source-a', 'source-b']);
  });

  test('returns a valid empty result when no providers are configured', async () => {
    await expect(federatedDirectorySearch({ text: 'resource' }, [])).resolves.toEqual({
      status: 'NO_SOURCES',
      results: [],
      searched_source_ids: [],
      source_errors: [],
    });
  });

  test('rejects empty queries and duplicate source identifiers', async () => {
    const source: DirectorySource = {
      source_id: 'source-a',
      source_name: 'Source A',
      search: async () => [],
    };

    await expect(federatedDirectorySearch({ text: '  ' }, [source])).rejects.toThrow('must not be empty');
    await expect(federatedDirectorySearch({ text: 'resource' }, [source, source])).rejects.toThrow('unique');
  });
});
