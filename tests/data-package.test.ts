// Holds: what this site publishes and shows as a Data Package is one, by the
// official profile (https://datapackage.org/profiles/2.0/datapackage.json,
// vendored in fixtures/), and the list has every dataset.

import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { expect, it } from 'vitest';
import { datasetCatalog } from '../src/content/data-pages';
import { DATASET_IDS, DATASETS } from '../src/content/datasets';
import example from '../src/content/package-example.json';
import profile from './fixtures/datapackage-profile-2.0.json';

// Not strict: the profile carries form hints such as propertyOrder.
const validate = addFormats(new Ajv({ strict: false })).compile(profile);

it('the example on /data/format/ is a Data Package', () => {
  validate(example);
  expect(validate.errors).toBeNull();
});

it('/data/datapackage.json is a Data Catalog of every dataset', () => {
  const catalog = datasetCatalog('https://gtfs.zone') as {
    profile: string;
    resources: Record<string, string>[];
  };
  validate(catalog);
  expect(validate.errors).toBeNull();
  expect(catalog.profile).toBe('data-package-catalog');
  expect(
    catalog.resources.map(({ name, path, profile: kind, format }) => ({
      name,
      path,
      kind,
      format,
    }))
  ).toEqual(
    DATASET_IDS.map((id) => ({
      name: id,
      path: DATASETS[id].descriptor,
      kind: 'data-package',
      format: 'json',
    }))
  );
});

it('the profile is applied', () => {
  expect(validate({ ...example, resources: [] })).toBe(false);
  expect(validate({ ...example, resources: [{ path: 'a.json' }] })).toBe(false);
});
