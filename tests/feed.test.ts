// Holds: the feed page joins every source by catalog feed id, shows what
// loaded whatever else failed, and never lets a published string become markup
// or a non-http(s) link.

import { describe, expect, it } from 'vitest';
import { parseArchive } from '../src/data/archive';
import {
  editorLink,
  FAILED,
  LOADING,
  MISSING,
  parseCatalog,
  parseCrimes,
  parseSlugs,
  viewerLink,
} from '../src/data/feed';
import { renderFeedPage, type FeedSources } from '../src/data/feed-render';
import { FeedMatcher } from '../src/data/matcher';
import { config } from './config';

const SCHEDULE = 'f-8c5d5cc66b';
const REALTIME = 'f-ea363ebeff';

const feeds = {
  feeds: [
    {
      feedId: SCHEDULE,
      name: 'Sun Tran',
      agencies: ['SunTran'],
      municipality: 'Tucson',
      country: 'United States',
      state: 'up',
      since: '2026-09-23T13:56:17+00:00',
      staticBytes: 1942576,
      content: { routes: 45, stops: 2226, trips: 5039 },
      urls: { scheduled: ['https://a.example/gtfs.zip?a=1&b=2'] },
      realtime: [REALTIME, 'f-gone'],
    },
    {
      feedId: REALTIME,
      name: 'Sun Tran',
      state: 'up',
      urls: {
        vehicles: ['https://a.example/vp.pb'],
        realtime: ['https://a.example/all.pb'],
      },
      schedules: [SCHEDULE],
    },
    { feedId: 'f-bare' },
    null,
  ],
  moved: { 'f-old': SCHEDULE },
};
const archive = {
  feeds: {
    suntran: {
      dates: {
        '2026-12-21': { trips: 2013, predictions: 5, coverage: 1 },
        '2026-12-22': { trips: 0, predictions: 0, coverage: 0 },
        latest: {},
      },
    },
  },
};
const crimes = {
  convictions: [
    { crime: 'supersonic', feedId: SCHEDULE, summary: '5 <b>trips</b>' },
    { crime: '"><script>', feedId: SCHEDULE },
    { crime: 'null-island', feedId: REALTIME },
  ],
  feeds: { [SCHEDULE]: {}, 'f-pardoned': {} },
};

const catalog = parseCatalog(feeds);
const ok = <T>(value: T) => ({ state: 'ok', value }) as const;
const sources = (changes: Partial<FeedSources> = {}): FeedSources => ({
  catalog: ok(catalog),
  slugs: ok(parseSlugs({ [SCHEDULE]: 'sun-tran', 'f-old': 'old' })),
  archive: ok(parseArchive(archive)),
  crimes: ok(parseCrimes(crimes)),
  ...changes,
});
const render = (id: string | null, changes?: Partial<FeedSources>) => {
  const { title, sections } = renderFeedPage(id, sources(changes), config);
  return { title, sections, html: Object.values(sections).join('\n') };
};

describe('the join', () => {
  it('links every app the feed exists in', () => {
    const { title, html } = render(SCHEDULE);
    expect(title).toBe('Sun Tran');
    for (const href of [
      'https://globe.gtfs.zone/sun-tran/',
      'https://edit.gtfs.zone/#load=https%3A%2F%2Fa.example%2Fgtfs.zip%3Fa%3D1%26b%3D2',
      // The newest day with trips, not the newest.
      'https://accuracy.rt.gtfs.zone/#feed=suntran&amp;from=2026-12-21&amp;to=2026-12-21',
      'https://crimes.gtfs.zone/feed/f-8c5d5cc66b',
      '/data/feed/?id=f-ea363ebeff',
      'https://rt-archive.gtfs.zone/tides/suntran/2026-12-22/datapackage.json',
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
    expect(html).toContain('href="https://viz.rt.gtfs.zone/#scheduled=');
  });

  it('names the datasets a feed is not in, without a section', () => {
    const { sections, html } = render('f-bare');
    expect(sections['rt-archive']).toBe('');
    expect(sections.absent).toContain(
      'Timetables, Recorded realtime, Feed crimes'
    );
    expect(html).not.toContain('btn');
    expect(html).toContain(config.copy.licenseUnknown);
  });

  it('follows an id replaced in a merge', () => {
    const { title, html } = render('f-old');
    expect(title).toBe('Sun Tran');
    expect(html).toContain('The id f-old was replaced');
    expect(html).toContain('href="https://globe.gtfs.zone/sun-tran/"');
  });

  it('says so for a missing or unknown id', () => {
    expect(render(null).title).toBe('No feed chosen');
    for (const id of ['<img src=x>', 'constructor', '__proto__']) {
      const { title, html } = render(id);
      expect(title).toBe('Unknown feed');
      expect(html).not.toContain('<img');
    }
  });
});

describe('failing sources', () => {
  it('shows the others without the catalog', () => {
    const { title, html } = render(SCHEDULE, { catalog: FAILED });
    expect(title).toBe(SCHEDULE);
    expect(html).toContain('could not be loaded from data.gtfs.zone');
    expect(html).toContain('href="https://globe.gtfs.zone/sun-tran/"');
    expect(html).toContain('Days recorded: 2');
  });

  it('says which part failed, and never calls it absent', () => {
    const { sections } = render(SCHEDULE, {
      slugs: FAILED,
      archive: FAILED,
      crimes: FAILED,
    });
    expect(sections.timetables).toContain('from globe.gtfs.zone');
    expect(sections['rt-archive']).toContain('from rt-archive.gtfs.zone');
    expect(sections['feed-crimes']).toContain(
      'href="https://crimes.gtfs.zone/feed/f-8c5d5cc66b"'
    );
    expect(sections.absent).toBe('');
    expect(sections.details).toContain('SunTran');
  });

  it('names every file behind the page, linked unless it is a 404', () => {
    const { sections } = render(SCHEDULE, { slugs: MISSING, crimes: FAILED });
    expect(sections.sources).toContain(
      'href="https://data.gtfs.zone/feeds.json"'
    );
    expect(sections.sources).toContain(
      'href="https://crimes.gtfs.zone/data/crimes.json"'
    );
    expect(sections.sources).toContain('not readable from this page');
    expect(sections.sources).toContain(
      '<span>https://globe.gtfs.zone/slugs.json'
    );
    expect(sections.sources).toContain('href="/data/format/"');
    expect(sections.timetables).toContain('from globe.gtfs.zone');
    expect(render(null).sections.sources).toBe('');
  });

  it('shows loading while a source is', () => {
    const { sections } = render(SCHEDULE, { catalog: LOADING });
    expect(sections.header).toContain('Loading');
  });

  it.each([null, [], 'text', {}, { feeds: 1, convictions: 1 }])(
    'rejects %j as a source',
    (doc) => {
      expect(() => parseCatalog(doc)).toThrow();
      expect(() => parseArchive(doc)).toThrow();
      expect(() => parseCrimes(doc)).toThrow();
      expect(() => new FeedMatcher(doc)).toThrow();
    }
  );
});

describe('untrusted text', () => {
  it('is escaped, and links only http(s)', () => {
    const evil = '"><script>alert(1)</script>';
    const urls = {
      scheduled: ['javascript:alert(1)', 'ftp://a.example/x.zip'],
      vehicles: [`https://a.example/${evil}`],
    };
    const row = {
      feedId: 'f-evil',
      name: evil,
      agencies: [evil, 7],
      municipality: evil,
      state: evil,
      urls,
      licenses: ['javascript:alert(1)'],
      license: { spdxIds: [evil], attributionTexts: [evil] },
      catalogLinks: ['javascript:alert(1)'],
    };
    const { html } = render('f-evil', {
      catalog: ok(parseCatalog({ feeds: [row] })),
    });
    expect(html).not.toContain('<script');
    expect(html).not.toMatch(/href="(?!https:|\/)/);
    expect(html).not.toContain('edit.gtfs.zone');
    expect(render(SCHEDULE).html).toContain('5 &lt;b&gt;trips&lt;/b&gt;');
  });
});

describe('the archive index', () => {
  it('prefers its own feedId to the built-in one', () => {
    const dates = { '2026-12-21': {} };
    const found = parseArchive({
      feeds: {
        suntran: { feedId: 'f-new', dates },
        amtrak: { dates },
        unheard: { dates },
        empty: { feedId: 'f-empty' },
      },
    });
    expect([...found].map(([id, feed]) => [id, feed.key])).toEqual([
      ['f-new', 'suntran'],
      ['f-b0bcbdad17', 'amtrak'],
    ]);
  });
});

describe('app links', () => {
  const schedule = catalog.feed(SCHEDULE)!;
  const realtime = catalog.feed(REALTIME)!;

  it('pair a schedule with its realtime, from either side', () => {
    const expected =
      'https://v/#scheduled=https%3A%2F%2Fa.example%2Fgtfs.zip%3Fa%3D1%26b%3D2' +
      '&rt_vp=https%3A%2F%2Fa.example%2Fvp.pb&rt_tu=https%3A%2F%2Fa.example%2Fall.pb';
    expect(viewerLink('https://v', schedule, [realtime])).toBe(expected);
    expect(viewerLink('https://v', realtime, [schedule])).toBe(expected);
    expect(viewerLink('https://v', schedule, [])).toBeUndefined();
    expect(viewerLink('https://v', realtime, [])).toBeUndefined();
  });

  it('leave out an address that needs a key', () => {
    const locked = parseCatalog({
      feeds: [{ ...feeds.feeds[0], auth: ['scheduled'] }],
    }).feed(SCHEDULE)!;
    expect(editorLink('https://e', locked)).toBeUndefined();
    expect(viewerLink('https://v', locked, [realtime])).toBeUndefined();
  });
});

describe('the feed search', () => {
  const matcher = new FeedMatcher({
    feeds: [
      { i: 'f-1', n: 'Zürich VBZ', p: ['Zürich', 'Switzerland'], s: 'tram' },
      { i: 'f-0', n: 'SBB', a: ['zurich'], p: ['Zürich'] },
      { i: 'f-2', n: '稲城市' },
      { i: 3 },
      null,
    ],
  });
  const ids = (query: string) => matcher.match(query).map(({ id }) => id);

  it('finds feeds by name, id, and without accents', () => {
    // A feed's name counts for more than its place.
    expect(ids('zurich')).toEqual(['f-1', 'f-0']);
    expect(ids('Zürich vbz')).toEqual(['f-1']);
    expect(ids('稲城')).toEqual(['f-2']);
    expect(ids('f-2')).toContain('f-2');
    expect(ids('nowhere')).toEqual([]);
    expect(matcher.match('vbz')[0].place).toBe('tram - Zürich, Switzerland');
  });
});
