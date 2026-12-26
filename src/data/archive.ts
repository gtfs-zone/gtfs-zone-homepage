// rt-archive's index.json: the recorded days of each feed.

import { count, isObject, object, text } from './json';

export interface ArchiveDay {
  /** YYYY-MM-DD */
  date: string;
  trips?: number;
  predictions?: number;
  /** Share of the service day that was recorded, 0 to 1. */
  coverage?: number;
  variants: ArchiveVariant[];
}

/** Predictions another method would have made that day. */
export interface ArchiveVariant {
  /** Its name in the address of its file. */
  id: string;
  rows?: number;
  /** Compressed. */
  bytes?: number;
}

export interface ArchiveFeed {
  /** The archive's own name for the feed, in its addresses. */
  key: string;
  feedId?: string;
  /** Newest first, never empty. */
  days: ArchiveDay[];
}

/** The feeds with recorded days. Throws when it is not an archive index. */
export function parseArchiveFeeds(doc: unknown): ArchiveFeed[] {
  if (!isObject(doc) || !isObject(doc.feeds)) {
    throw new Error('rt-archive index.json: no feeds');
  }
  return Object.entries(doc.feeds).flatMap(([key, raw]) => {
    const entry = object(raw);
    const feedId = text(entry.feedId);
    const days = Object.entries(object(entry.dates))
      .filter(([date]) => /^\d{4}-\d{2}-\d{2}$/.test(date))
      .map(([date, value]) => {
        const day = object(value);
        return {
          date,
          trips: count(day.trips),
          predictions: count(day.predictions),
          coverage: count(day.coverage),
          variants: Object.entries(object(day.variants)).map(([id, value]) => {
            const variant = object(value);
            return {
              id,
              rows: count(variant.rows),
              bytes: count(variant.bytes),
            };
          }),
        };
      })
      .sort((a, b) => b.date.localeCompare(a.date));
    return days.length > 0 ? [{ key, feedId, days }] : [];
  });
}

/** The recorded feeds by catalog id. Throws when it is not an archive index. */
export function parseArchive(doc: unknown): Map<string, ArchiveFeed> {
  return new Map(
    parseArchiveFeeds(doc).flatMap((feed) =>
      feed.feedId ? [[feed.feedId, feed] as const] : []
    )
  );
}
