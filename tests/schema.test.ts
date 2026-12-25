// Holds: public/data/dataset.schema.json is the format as published. The
// format page's example and fields, index.json and the parser agree with it.

import Ajv from 'ajv/dist/2020';
import addFormats from 'ajv-formats';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import schema from '../public/data/dataset.schema.json';
import { copy as de } from '../src/content/copy.de';
import { copy as en } from '../src/content/copy';
import { copy as fr } from '../src/content/copy.fr';
import { datasetIndex } from '../src/content/data-pages';
import example from '../src/content/dataset-example.json';
import { DATASET_IDS, DATASETS } from '../src/content/datasets';
import { parseDescriptor } from '../src/data/descriptor';

const ajv = addFormats(new Ajv({ allErrors: true }));
const validate = ajv.compile(schema);
const validateIndex = ajv.getSchema(`${schema.$id}#/$defs/index`)!;

/** Every field, optional ones included. */
const full = () => ({
  $schema: schema.$id as string,
  version: 1,
  datasets: [
    {
      id: 'timetables',
      modified: '2026-12-24T19:00:09Z',
      index: 'https://globe.gtfs.zone/slugs.json',
      files: [
        {
          path: '_data/v1/root.json',
          type: 'application/json',
          bytes: 1224124,
          sha256: 'a'.repeat(64),
        },
      ],
      feed_url: 'https://crimes.gtfs.zone/feed/{feedId}',
      license: 'CC0-1.0',
      attribution: [
        { name: 'Transitous', url: 'https://github.com/public-transport' },
      ],
      source: 'https://github.com/gtfs-zone/gtfs-zone-timetable-sites',
    },
  ],
});
type Doc = ReturnType<typeof full>;

/** What the parser makes of a document, or undefined when it rejects it. */
const parse = (doc: unknown) => {
  try {
    return parseDescriptor(doc, 'https://globe.gtfs.zone/dataset.json').get(
      'timetables'
    );
  } catch {
    return undefined;
  }
};

beforeEach(() => {
  vi.spyOn(console, 'warn').mockImplementation(() => undefined);
});

describe('documents', () => {
  it.each([
    ['the example', example],
    ['a full descriptor', full()],
    ['unknown fields', { ...full(), later: { any: 1 } }],
    [
      'no files yet',
      { ...full(), datasets: [{ ...full().datasets[0], files: [] }] },
    ],
  ])('accepts %s', (_, doc) => {
    validate(doc);
    expect(validate.errors).toBeNull();
  });

  it('accepts index.json, with every dataset the pages have', () => {
    const index = datasetIndex('https://gtfs.zone') as {
      datasets: { id: string; page: string; descriptor: string }[];
    };
    validateIndex(index);
    expect(validateIndex.errors).toBeNull();
    expect(index.datasets).toEqual(
      DATASET_IDS.map((id) => ({
        id,
        page: `https://gtfs.zone/data/${id}/`,
        descriptor: DATASETS[id].descriptor,
      }))
    );
  });

  it.each([
    ['null for unknown', (d: Doc) => ({ ...d.datasets[0], license: null })],
    [
      'a local time',
      (d: Doc) => ({ ...d.datasets[0], modified: '2026-12-24T19:00:09+01:00' }),
    ],
    [
      'an absolute path',
      (d: Doc) => ({
        ...d.datasets[0],
        files: [{ ...d.datasets[0].files[0], path: 'https://a.example/x' }],
      }),
    ],
    [
      'a feed_url without {feedId}',
      (d: Doc) => ({ ...d.datasets[0], feed_url: 'https://a.example/' }),
    ],
  ])('rejects %s', (_, change) => {
    expect(validate({ ...full(), datasets: [change(full())] })).toBe(false);
  });
});

describe('required fields', () => {
  const objects = {
    root: { def: schema, pick: (d: Doc): object => d },
    dataset: {
      def: schema.$defs.dataset,
      pick: (d: Doc): object => d.datasets[0],
    },
    file: {
      def: schema.$defs.file,
      pick: (d: Doc): object => d.datasets[0].files[0],
    },
    credit: {
      def: schema.$defs.credit,
      pick: (d: Doc): object => d.datasets[0].attribution[0],
    },
  };
  const cases = Object.entries(objects).flatMap(([level, { def, pick }]) =>
    Object.keys(def.properties).map((field) => ({
      level: level as keyof typeof objects,
      field,
      required: def.required.includes(field),
      pick,
    }))
  );

  it.each(cases)(
    'schema and parser agree on $level.$field',
    ({ level, field, required, pick }) => {
      const doc = full();
      delete (pick(doc) as Record<string, unknown>)[field];
      expect(validate(doc)).toBe(!required);
      const info = parse(doc);
      const kept = {
        root: info,
        dataset: info,
        file: info?.files[0],
        credit: info?.attribution[0],
      }[level];
      // Without attribution there is no credit to keep; readers accept a file
      // without $schema.
      expect(kept !== undefined).toBe(!required || field === '$schema');
    }
  );

  it.each([
    ['en', en],
    ['fr', fr],
    ['de', de],
  ])('the %s format page explains exactly the schema’s fields', (_, copy) => {
    for (const [level, { def }] of Object.entries(objects)) {
      const fields =
        copy.dataPages.format.fields[level as keyof typeof objects];
      expect(Object.keys(fields).sort()).toEqual(
        Object.keys(def.properties).sort()
      );
    }
  });
});
