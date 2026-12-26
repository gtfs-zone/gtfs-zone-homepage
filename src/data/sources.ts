// The published files the pages read. Each loads once, on first use, with a
// time limit, and fails on its own: a rejected load is tried again on the
// next call.

export const DATA_BASE = 'https://data.gtfs.zone';
export const FEEDS_URL = `${DATA_BASE}/feeds.json`;
const SEARCH_URL = `${DATA_BASE}/search.json`;
export const SNAPSHOTS_URL = `${DATA_BASE}/snapshots/index.json`;
export const SLUGS_URL = 'https://globe.gtfs.zone/slugs.json';
export const ARCHIVE_BASE = 'https://rt-archive.gtfs.zone';
export const ARCHIVE_URL = `${ARCHIVE_BASE}/index.json`;
export const CRIMES_URL = 'https://crimes.gtfs.zone/data/crimes.json';
export const GLOBE_BASE = 'https://globe.gtfs.zone';

const SMALL_TIMEOUT_MS = 15_000;
// Megabytes, over a slow phone connection.
const LARGE_TIMEOUT_MS = 60_000;

/** The host answered, without the file. */
export class MissingError extends Error {}

async function fetchJson(url: string, timeoutMs: number): Promise<unknown> {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (res.status === 404) {
    throw new MissingError(`${url}: HTTP 404`);
  }
  if (!res.ok) {
    throw new Error(`${url}: HTTP ${res.status}`);
  }
  return res.json();
}

const loads = new Map<string, Promise<unknown>>();

function loadOnce(url: string, timeoutMs: number): Promise<unknown> {
  let load = loads.get(url);
  if (!load) {
    load = fetchJson(url, timeoutMs).catch((error: unknown) => {
      loads.delete(url);
      throw error;
    });
    loads.set(url, load);
  }
  return load;
}

/** The full catalog: licenses, linked feeds and replaced ids. 2 MB gzipped. */
export const loadFeeds = () => loadOnce(FEEDS_URL, LARGE_TIMEOUT_MS);
/** The catalog cut down for search boxes. 1.3 MB gzipped. */
export const loadSearch = () => loadOnce(SEARCH_URL, LARGE_TIMEOUT_MS);
export const loadSlugs = () => loadOnce(SLUGS_URL, LARGE_TIMEOUT_MS);
export const loadArchive = () => loadOnce(ARCHIVE_URL, SMALL_TIMEOUT_MS);
export const loadSnapshots = () => loadOnce(SNAPSHOTS_URL, SMALL_TIMEOUT_MS);
export const loadCrimes = () => loadOnce(CRIMES_URL, LARGE_TIMEOUT_MS);
export const loadDescriptor = (url: string) => loadOnce(url, SMALL_TIMEOUT_MS);
