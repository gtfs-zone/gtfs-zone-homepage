// Holds: a producer's dataset.json is read as ADR 0016 describes it, and a
// malformed one costs only what it describes.
// https://gtfs.zone/data/format/ (public/data/dataset.schema.json)

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { parseDescriptor } from '../src/data/descriptor';

const URL_ = 'https://rt-archive.gtfs.zone/dataset.json';

const dataset = (extra: object = {}): object => ({
  id: 'rt-archive',
  modified: '2026-12-24T16:05:00Z',
  files: [{ path: 'index.json', type: 'application/json', bytes: 123 }],
  source: 'https://github.com/gtfs-zone/gtfs-zone-rt-archive',
  ...extra,
});
const read = (...datasets: unknown[]) =>
  parseDescriptor({ version: 1, datasets }, URL_);

beforeEach(() => {
  vi.spyOn(console, 'warn').mockImplementation(() => undefined);
});

describe('parseDescriptor', () => {
  it('reads a dataset, its paths relative to the descriptor', () => {
    const info = parseDescriptor(
      { version: 1, datasets: [dataset()], later: true },
      'https://crimes.gtfs.zone/data/dataset.json'
    ).get('rt-archive');
    expect(info?.modified.toISOString()).toBe('2026-12-24T16:05:00.000Z');
    expect(info?.files).toEqual([
      {
        path: 'index.json',
        url: 'https://crimes.gtfs.zone/data/index.json',
        type: 'application/json',
        bytes: 123,
      },
    ]);
    expect(info?.license).toBeUndefined();
    expect(info?.attribution).toEqual([]);
  });

  it.each([
    null,
    [],
    'text',
    {},
    { version: 2, datasets: [dataset()] },
    { version: 1, datasets: {} },
  ])('rejects %j', (doc) => {
    expect(() => parseDescriptor(doc, URL_)).toThrow(URL_);
  });

  it('leaves out malformed datasets and keeps the rest', () => {
    const found = read(
      null,
      dataset({ id: 3 }),
      dataset({ id: 'no-date', modified: 'yesterday' }),
      dataset({ id: 'no-files', files: undefined }),
      dataset({ id: 'no-source', source: 'here' }),
      dataset({ id: 'empty', files: [] }),
      dataset()
    );
    expect([...found.keys()]).toEqual(['empty', 'rt-archive']);
  });

  it('leaves out incomplete files, and paths to another host', () => {
    const type = 'application/json';
    const files = [
      null,
      { bytes: 1 },
      { path: 'untyped.json', bytes: 1 },
      { path: 'unsized.json', type, bytes: '12' },
      { path: 'javascript:alert(1)', type, bytes: 1 },
      { path: 'https://example.com/x.json', type, bytes: 1 },
      { path: '//example.com/x.json', type, bytes: 1 },
      { path: 'a.json', type, bytes: 1 },
    ];
    expect(read(dataset({ files })).get('rt-archive')?.files).toEqual([
      {
        path: 'a.json',
        url: 'https://rt-archive.gtfs.zone/a.json',
        type,
        bytes: 1,
      },
    ]);
  });

  it('leaves out a credit without an http(s) link', () => {
    const attribution = [
      { name: 'A', url: 'https://a.example' },
      { name: 'B', url: 'javascript:alert(1)' },
      { url: 'https://nameless.example' },
      7,
    ];
    expect(
      read(dataset({ attribution })).get('rt-archive')?.attribution
    ).toEqual([{ name: 'A', url: 'https://a.example' }]);
  });
});
