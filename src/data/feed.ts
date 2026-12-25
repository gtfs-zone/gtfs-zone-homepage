// One feed, joined by its catalog id from the published files. Every source
// may still be loading, have failed, or be malformed; the others are shown.

import {
  count,
  httpUrl,
  isObject,
  object,
  own,
  text,
  texts,
  type Json,
} from './json';

export type Source<T> =
  | { state: 'loading' }
  | { state: 'failed' }
  /** The host has no such file. */
  | { state: 'missing' }
  | { state: 'ok'; value: T };

export const LOADING = { state: 'loading' } as const;
export const FAILED = { state: 'failed' } as const;
export const MISSING = { state: 'missing' } as const;

export const ROLES = [
  'scheduled',
  'vehicles',
  'trip_updates',
  'alerts',
  'realtime',
] as const;
export type Role = (typeof ROLES)[number];

export const STATES = ['up', 'partial', 'down', 'unknown'] as const;
export type FeedState = (typeof STATES)[number];

export interface Address {
  role: Role;
  /** As the catalog has it: not always an http(s) URL. */
  urls: string[];
  /** Only a key we do not hold opens it. */
  needsKey: boolean;
}

export interface FeedRef {
  id: string;
  name: string;
}

export interface CatalogFeed extends FeedRef {
  operators: string[];
  place: string[];
  state: FeedState;
  since?: string;
  modified?: string;
  bytes?: number;
  serviceStart?: string;
  serviceEnd?: string;
  routes?: number;
  stops?: number;
  trips?: number;
  spdxIds: string[];
  licenseUrls: string[];
  creditTexts: string[];
  redistributable: boolean;
  catalogLinks: string[];
  addresses: Address[];
  /** Ids of the realtime feeds for this schedule. */
  realtimeIds: string[];
  /** Ids of the schedules for this realtime feed. */
  scheduleIds: string[];
}

export interface Catalog {
  feed(id: string): CatalogFeed | undefined;
  /** The id that replaced `id` when entries were merged. */
  movedTo(id: string): string | undefined;
}

const date = (value: unknown): string | undefined =>
  /^\d{4}-\d{2}-\d{2}/.exec(text(value) ?? '')?.[0];

function parseFeed(raw: Json, id: string): CatalogFeed {
  const content = object(raw.content);
  const license = object(raw.license);
  const urls = object(raw.urls);
  const auth = texts(raw.auth);
  return {
    id,
    name: text(raw.name) ?? id,
    operators: texts(raw.agencies),
    place: [raw.municipality, raw.subdivision, raw.country]
      .map(text)
      .filter((part) => part !== undefined),
    state: STATES.find((state) => state === raw.state) ?? 'unknown',
    since: date(raw.since),
    modified: date(raw.lastModified),
    bytes: count(raw.staticBytes),
    serviceStart: date(content.serviceStart),
    serviceEnd: date(content.serviceEnd),
    routes: count(content.routes),
    stops: count(content.stops),
    trips: count(content.trips),
    spdxIds: texts(license.spdxIds),
    licenseUrls: texts(raw.licenses),
    creditTexts: texts(license.attributionTexts),
    redistributable: license.redistributionAllowed !== 'no',
    catalogLinks: texts(raw.catalogLinks),
    addresses: ROLES.map((role) => ({
      role,
      urls: texts(urls[role]),
      needsKey: auth.includes(role),
    })).filter((address) => address.urls.length > 0),
    realtimeIds: texts(raw.realtime),
    scheduleIds: texts(raw.schedules),
  };
}

/** feeds.json. Throws when it is not a feed list. */
export function parseCatalog(doc: unknown): Catalog {
  if (!isObject(doc) || !Array.isArray(doc.feeds)) {
    throw new Error('feeds.json: no feeds');
  }
  const rows = new Map<string, Json>();
  for (const raw of doc.feeds as unknown[]) {
    const id = isObject(raw) ? text(raw.feedId) : undefined;
    if (id) {
      rows.set(id, raw as Json);
    }
  }
  const moved = object(doc.moved);
  return {
    feed(id) {
      const raw = rows.get(id);
      return raw && parseFeed(raw, id);
    },
    movedTo: (id) => text(own(moved, id)),
  };
}

/** slugs.json: each feed id's folder on globe.gtfs.zone. */
export function parseSlugs(doc: unknown): Json {
  if (!isObject(doc)) {
    throw new Error('slugs.json: not an object');
  }
  return doc;
}

export interface CrimeRecord {
  slug: string;
  summary?: string;
}

/**
 * crimes.json: the checks a feed fails, or undefined for a feed with no record
 * there. Throws when it is not a list of convictions.
 */
export function parseCrimes(
  doc: unknown
): (id: string) => CrimeRecord[] | undefined {
  if (!isObject(doc) || !Array.isArray(doc.convictions)) {
    throw new Error('crimes.json: no convictions');
  }
  const convictions = (doc.convictions as unknown[]).filter(isObject);
  const feeds = object(doc.feeds);
  return (id) => {
    const found = convictions
      .filter((c) => c.feedId === id)
      .flatMap((c) => {
        const slug = text(c.crime);
        return slug && /^[a-z0-9-]+$/.test(slug)
          ? [{ slug, summary: text(c.summary) }]
          : [];
      });
    return found.length > 0 || own(feeds, id) !== undefined ? found : undefined;
  };
}

/** The first http(s) address of a role that opens without a key. */
function openUrl(
  feed: CatalogFeed | undefined,
  role: Role
): string | undefined {
  const address = feed?.addresses.find((entry) => entry.role === role);
  return address && !address.needsKey
    ? address.urls.map(httpUrl).find((url) => url !== undefined)
    : undefined;
}

/** `#load=<url>`, read by the editor's page-state-integration. */
export function editorLink(
  base: string,
  feed: CatalogFeed
): string | undefined {
  const url = openUrl(feed, 'scheduled');
  return url && `${base}/#load=${encodeURIComponent(url)}`;
}

/**
 * The visualizer's hash (its feed-url module): `scheduled` and up to three
 * realtime addresses. An address of undeclared type takes the first empty
 * slot. Without `cors` the visualizer proxies both, the safe choice for hosts
 * we know nothing about. A schedule and its realtime can be separate catalog
 * entries, so `partners` fills in the half `feed` lacks.
 */
export function viewerLink(
  base: string,
  feed: CatalogFeed,
  partners: CatalogFeed[]
): string | undefined {
  const all = [feed, ...partners];
  const scheduled = all
    .map((f) => openUrl(f, 'scheduled'))
    .find((url) => url !== undefined);
  if (!scheduled) {
    return undefined;
  }
  for (const source of all) {
    const params = new URLSearchParams({ scheduled });
    const slots = [
      ['vehicles', 'rt_vp'],
      ['trip_updates', 'rt_tu'],
      ['alerts', 'rt_al'],
    ] as const;
    for (const [role, key] of slots) {
      const url = openUrl(source, role);
      if (url) {
        params.set(key, url);
      }
    }
    const untyped = openUrl(source, 'realtime');
    const empty = slots.find(([, key]) => !params.has(key));
    if (untyped && empty) {
      params.set(empty[1], untyped);
    }
    if (slots.some(([, key]) => params.has(key))) {
      return `${base}/#${params}`;
    }
  }
  return undefined;
}

/** `#feed=&from=&to=`, read by the accuracy app's hash-state. */
export function accuracyLink(base: string, key: string, day: string): string {
  return `${base}/#${new URLSearchParams({ feed: key, from: day, to: day })}`;
}
