// The feed catalog's snapshots/index.json: one status.json per day that differs
// from the day before.

import { count, isObject, text } from './json';
import { DATA_BASE } from './sources';

export interface Snapshot {
  /** YYYY-MM-DD */
  date: string;
  url: string;
  bytes?: number;
}

/** The snapshots, newest first. Throws when it is not a snapshot index. */
export function parseSnapshots(doc: unknown): Snapshot[] {
  if (!isObject(doc) || !Array.isArray(doc.snapshots)) {
    throw new Error('snapshots/index.json: no snapshots');
  }
  return (doc.snapshots as unknown[])
    .filter(isObject)
    .flatMap((raw) => {
      const date = text(raw.date);
      const key = text(raw.key);
      return date &&
        /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        key &&
        /^[\w./-]+$/.test(key)
        ? [{ date, url: `${DATA_BASE}/${key}`, bytes: count(raw.bytes) }]
        : [];
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}
