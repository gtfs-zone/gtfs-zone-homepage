// rt-archive's index.json: the recorded days of each feed.

import { count, isObject, object, text } from './json';

/**
 * TEMPORARY: the catalog id of each recorded feed, for an index.json without
 * `feedId`. Delete this and its one use once the published index has it.
 */
const FEED_IDS: Record<string, string> = {
  suntran: 'f-8c5d5cc66b',
  hudsonlink: 'f-a235987d5e',
  'columbia-county': 'f-b7eee33a45',
  amtrak: 'f-b0bcbdad17',
};

export interface ArchiveDay {
  /** YYYY-MM-DD */
  date: string;
  trips?: number;
  predictions?: number;
  /** Share of the service day that was recorded, 0 to 1. */
  coverage?: number;
}

export interface ArchiveFeed {
  /** The archive's own name for the feed, in its addresses. */
  key: string;
  /** Newest first, never empty. */
  days: ArchiveDay[];
}

/** The recorded feeds by catalog id. Throws when it is not an archive index. */
export function parseArchive(doc: unknown): Map<string, ArchiveFeed> {
  if (!isObject(doc) || !isObject(doc.feeds)) {
    throw new Error('rt-archive index.json: no feeds');
  }
  const out = new Map<string, ArchiveFeed>();
  for (const [key, raw] of Object.entries(doc.feeds)) {
    const entry = object(raw);
    const feedId = text(entry.feedId) ?? FEED_IDS[key];
    const days = Object.entries(object(entry.dates))
      .filter(([date]) => /^\d{4}-\d{2}-\d{2}$/.test(date))
      .map(([date, value]) => {
        const day = object(value);
        return {
          date,
          trips: count(day.trips),
          predictions: count(day.predictions),
          coverage: count(day.coverage),
        };
      })
      .sort((a, b) => b.date.localeCompare(a.date));
    if (feedId && days.length > 0) {
      out.set(feedId, { key, days });
    }
  }
  return out;
}
