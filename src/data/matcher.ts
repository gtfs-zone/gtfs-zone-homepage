// The feeds of search.json (short keys: feed-catalog's search document) behind
// web-common's matcher.

import type { CatalogFeed } from '../../node_modules/gtfs-zone-web-common/src/gtfs/feed-catalog';
import { FeedMatcher as SharedMatcher } from '../../node_modules/gtfs-zone-web-common/src/gtfs/feed-search';
import { isObject, object, text, texts } from './json';

export interface SearchFeed {
  id: string;
  name: string;
  /** Subtitle and place, to tell feeds of one name apart. */
  place: string;
}

/** Without accents, so `zurich` finds `Zürich`. */
const fold = (value: string): string =>
  value.normalize('NFD').replace(/\p{M}/gu, '');

export class FeedMatcher {
  private readonly feeds: SearchFeed[] = [];
  private readonly names: string[] = [];
  private readonly shared: SharedMatcher;

  /** Throws when `doc` is not a feed list. */
  constructor(doc: unknown) {
    if (!isObject(doc) || !Array.isArray(doc.feeds)) {
      throw new Error('search.json: no feeds');
    }
    const entries: CatalogFeed[] = [];
    for (const raw of doc.feeds as unknown[]) {
      const row = object(raw);
      const id = text(row.i);
      const name = text(row.n);
      if (!id || !name) {
        continue;
      }
      const subtitle = text(row.s);
      const place = texts(row.p);
      const altNames = texts(row.a);
      const urls = Object.fromEntries(
        Object.entries(object(row.u)).map(([role, list]) => [role, texts(list)])
      );
      this.feeds.push({
        id,
        name,
        place: [subtitle, place.join(', ')].filter(Boolean).join(' - '),
      });
      this.names.push([name, ...altNames, ...place].join(' ').toLowerCase());
      entries.push({
        feedId: id,
        name: fold(name),
        subtitle: subtitle && fold(subtitle),
        altNames: [...altNames.map(fold), id],
        place: place.map(fold),
        placeTags: texts(row.pt).map(fold),
        countryCode: text(row.cc),
        state: 'unknown',
        roleState: {},
        urls,
        agencyCount: 0,
        overlaps: [],
      });
    }
    this.shared = new SharedMatcher(entries);
  }

  match(query: string): SearchFeed[] {
    const folded = fold(query);
    // The shared matcher reads Latin letters and digits only.
    if (!/[a-z\d]/i.test(folded)) {
      const needle = query.toLowerCase();
      return this.feeds.filter((_, i) => this.names[i].includes(needle));
    }
    // A feed named by the query comes before one only near the place.
    const named = (feed: SearchFeed): boolean =>
      fold(feed.name).toLowerCase().includes(folded.trim().toLowerCase());
    const found = (this.shared.match(folded) ?? []).map((i) => this.feeds[i]);
    return [...found.filter(named), ...found.filter((feed) => !named(feed))];
  }
}
