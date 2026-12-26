// Holds: a producer's datapackage.json is read as a Data Package with our
// gtfs_zone fields (https://gtfs.zone/data/format/), a malformed one costs only
// what it describes, and no published string becomes markup or a link that is
// not http(s).

import { describe, expect, it } from 'vitest';
import example from '../src/content/package-example.json';
import { cardHtml, descriptorHtml } from '../src/data/dataset';
import { parseDescriptor } from '../src/data/descriptor';
import { FAILED, MISSING } from '../src/data/feed';
import { config } from './config';

const URL_ = 'https://rt-archive.gtfs.zone/datapackage.json';
const read = (extra: object = {}) =>
  parseDescriptor({ ...example, ...extra }, URL_, 'rt-archive');

describe('parseDescriptor', () => {
  it('reads the example, its paths relative to the descriptor', () => {
    const info = read();
    expect(info.created?.toISOString()).toBe('2026-12-24T16:06:41.000Z');
    expect(info.files).toEqual([
      {
        path: 'index.json',
        url: 'https://rt-archive.gtfs.zone/index.json',
        type: 'application/json',
        bytes: 15633,
        description: undefined,
      },
    ]);
    expect(info.documentation).toContain('#published-files');
    expect(info.generators).toEqual([
      {
        name: 'gtfs-zone-rt-archive',
        version: '0.7.0',
        url: 'https://github.com/gtfs-zone/gtfs-zone-rt-archive',
      },
    ]);
    expect(info.licenses).toEqual([]);
    expect(info.sources).toEqual([]);
  });

  it.each([null, [], 'text', {}, { ...example, resources: {} }])(
    'rejects %j',
    (doc) => {
      expect(() => parseDescriptor(doc, URL_, 'rt-archive')).toThrow(URL_);
    }
  );

  it('rejects the package of another dataset', () => {
    expect(() => parseDescriptor(example, URL_, 'timetables')).toThrow(URL_);
  });

  it('keeps the rest without a date or our fields', () => {
    const info = read({ created: 'yesterday', gtfs_zone: null });
    expect(info.created).toBeUndefined();
    expect(info.files).toHaveLength(1);
    expect(info.generators).toEqual([]);
  });

  it('accepts full URLs, and leaves out paths the standard forbids', () => {
    const paths = [
      'a.json',
      'b/c.json',
      'https://globe.gtfs.zone/slugs.json',
      '../up.json',
      '/root.json',
      '~/home.json',
      '//example.com/x.json',
      'javascript:alert(1)',
      7,
    ];
    const resources = [null, {}, ...paths.map((path) => ({ path }))];
    expect(read({ resources }).files.map(({ url }) => url)).toEqual([
      'https://rt-archive.gtfs.zone/a.json',
      'https://rt-archive.gtfs.zone/b/c.json',
      'https://globe.gtfs.zone/slugs.json',
    ]);
  });

  it('reads licenses by name or path, and sources with a link', () => {
    const info = read({
      licenses: [
        { name: 'CC0-1.0' },
        { path: 'https://a.example/terms' },
        { path: 'javascript:alert(1)' },
      ],
      sources: [
        { title: 'A', path: 'https://a.example' },
        { title: 'B', path: 'javascript:alert(1)' },
        { path: 'https://nameless.example' },
      ],
    });
    expect(info.licenses).toEqual([
      { label: 'CC0-1.0', url: undefined },
      { label: 'https://a.example/terms', url: 'https://a.example/terms' },
    ]);
    expect(info.sources).toEqual([{ name: 'A', url: 'https://a.example' }]);
  });
});

describe('the description on the pages', () => {
  const ok = (doc: object) => ({
    state: 'ok' as const,
    value: { doc, info: parseDescriptor(doc, URL_, 'rt-archive') },
  });

  it('says so when it is not published yet, without a dead link', () => {
    for (const html of [
      descriptorHtml(MISSING, URL_, config),
      cardHtml(MISSING, URL_, config),
    ]) {
      expect(html).toContain('not available yet');
      expect(html).not.toContain('href');
    }
  });

  it('keeps the link when this page could not read it', () => {
    for (const html of [
      descriptorHtml(FAILED, URL_, config),
      cardHtml(FAILED, URL_, config),
      cardHtml({ state: 'ok', value: { doc: {} } }, URL_, config),
    ]) {
      expect(html).toContain(`href="${URL_}"`);
    }
  });

  it('links the descriptor and documentation, and lists the generators', () => {
    const html = cardHtml(ok(example), URL_, config);
    expect(html).toContain(`href="${URL_}"`);
    expect(html).toContain('#published-files');
    expect(html).toContain('gtfs-zone-rt-archive</a> 0.7.0');
  });

  it('escapes published strings', () => {
    const evil = '<img src=x onerror=alert(1)>';
    const doc = {
      ...example,
      title: evil,
      gtfs_zone: {
        documentation: 'javascript:alert(1)',
        generators: [{ name: evil, version: evil, url: 'data:text/html,x' }],
      },
    };
    const html =
      cardHtml(ok(doc), URL_, config) + descriptorHtml(ok(doc), URL_, config);
    expect(html).not.toContain('<img');
    expect(html).not.toMatch(/href="(?!https:)/);
  });
});
