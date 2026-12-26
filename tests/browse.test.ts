// Holds: the lists of published versions link every file of a day or a
// snapshot, newest first, and never let a published string become markup or a
// non-http(s) link. README.md, "Data pages"

import { describe, expect, it } from 'vitest';
import { DATASET_IDS, DATASETS } from '../src/content/datasets';
import { copy as en } from '../src/content/copy';
import { parseArchiveFeeds } from '../src/data/archive';
import {
  renderDayFiles,
  renderDays,
  renderSnapshots,
} from '../src/data/browse-render';
import { FAILED, LOADING } from '../src/data/feed';
import { parseSnapshots } from '../src/data/snapshots';
import { config } from './config';

const EVIL = '"><script>alert(1)</script>';
const feeds = parseArchiveFeeds({
  feeds: {
    suntran: {
      dates: {
        '2026-12-22': { trips: 2013, predictions: 1230755, coverage: 1 },
        '2026-12-24': {
          variants: { blend: { rows: 30010, bytes: 294267 }, [EVIL]: {} },
        },
        latest: {},
      },
    },
    [EVIL]: { dates: { '2026-12-23': {} } },
    empty: { dates: {} },
  },
});
const day = feeds[0].days[0];
const hrefs = (html: string) =>
  [...html.matchAll(/href="([^"]*)"/g)].map(([, href]) => href);
const files = (pkg: Parameters<typeof renderDayFiles>[2]) =>
  renderDayFiles('suntran', day, pkg, config);

describe('recorded days', () => {
  it('lists every day of every feed, newest first', () => {
    const html = renderDays(feeds, config);
    expect([...html.matchAll(/data-day="([^"]+)"/g)].map(([, d]) => d)).toEqual(
      ['2026-12-24', '2026-12-23', '2026-12-22']
    );
    expect(html).toContain('1,230,755');
    expect(html).not.toContain('<script');
  });

  it('links the package before datapackage.json is read, and without it', () => {
    const base = 'https://rt-archive.gtfs.zone/tides/suntran/2026-12-24';
    const expected = [
      `${base}/trips_performed.csv`,
      `${base}/stop_visits.csv`,
      `${base}/vehicle_locations.csv`,
      `${base}/stop_time_predictions.csv`,
      `${base}/datapackage.json`,
      `${base}/predictions/blend.csv`,
      `${base}/predictions/${encodeURIComponent(EVIL)}.csv`,
    ];
    expect(hrefs(files(LOADING))).toEqual(expected);
    expect(hrefs(files(FAILED))).toEqual(expected);
    expect(files(FAILED)).toContain(`${base}/datapackage.json could not`);
    expect(files(LOADING)).not.toContain('<script');
  });

  it('names a download after its feed and day', () => {
    expect(files(LOADING)).toContain(
      'data-save="suntran-2026-12-24-stop_visits.csv"'
    );
    expect(files(LOADING)).toContain(
      'data-save="suntran-2026-12-24-blend.csv"'
    );
  });

  it('takes the schedule and the row counts from datapackage.json', () => {
    const pkg = (gtfs: unknown) => ({
      state: 'ok' as const,
      value: { gtfs_zone: { gtfs, counts: { stop_visits: 1234 } } },
    });
    const zip = 'https://rt-archive.gtfs.zone/gtfs/suntran/ee038d00.zip';
    expect(hrefs(files(pkg(zip)))).toContain(zip);
    expect(files(pkg(zip))).toContain('data-save="suntran-gtfs-ee038d00.zip"');
    expect(files(pkg(zip))).toContain('Rows: 1,234');
    expect(files(pkg('javascript:alert(1)'))).not.toContain('javascript:');
    expect(files({ state: 'ok', value: null })).toContain(
      'names no GTFS schedule'
    );
  });
});

describe('snapshots', () => {
  it('lists them newest first and leaves out malformed ones', () => {
    const found = parseSnapshots({
      snapshots: [
        { date: '2026-12-25', key: 'snapshots/2026-12-25.json.gz', bytes: 5e5 },
        { date: '2026-12-26', key: 'snapshots/2026-12-26.json.gz' },
        { date: '2026-12-27', key: EVIL },
        { date: 'today', key: 'snapshots/today.json.gz' },
        null,
      ],
    });
    expect(hrefs(renderSnapshots(found, config))).toEqual([
      'https://data.gtfs.zone/snapshots/2026-12-26.json.gz',
      'https://data.gtfs.zone/snapshots/2026-12-25.json.gz',
    ]);
  });

  it.each([null, [], {}, { snapshots: {} }])('rejects %j', (doc) => {
    expect(() => parseSnapshots(doc)).toThrow();
  });
});

it('every dataset with versions has the text of its list', () => {
  expect(DATASET_IDS.filter((id) => DATASETS[id].versions).sort()).toEqual(
    Object.keys(en.dataPages.browse).sort()
  );
});
