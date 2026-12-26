// The markup of the lists of published versions: rt-archive's recorded days and
// the feed catalog's snapshots. Pure, so tests can hold the escaping.

import { fill } from '../i18n/fill';
import type { ArchiveDay, ArchiveFeed } from './archive';
import type { DataConfig } from './config';
import type { Source } from './feed';
import {
  escapeHtml,
  formatBytes,
  formatDay,
  formatNumber,
  formatPercent,
} from './format';
import { count, httpUrl, object } from './json';
import type { Snapshot } from './snapshots';
import { ARCHIVE_BASE } from './sources';

const TABLES = [
  'trips_performed',
  'stop_visits',
  'vehicle_locations',
  'stop_time_predictions',
] as const;

/** A link that src/data/save.ts saves as `name`. */
function saveLink(url: string, label: string, name: string): string {
  return `<a class="link link-primary wrap-anywhere" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" data-save="${escapeHtml(name)}">${escapeHtml(label)}</a>`;
}

const heading = (label: string, className = ''): string =>
  `<th scope="col" class="px-1 sm:px-2 ${className}">${escapeHtml(label)}</th>`;

const cell = (value: string, className = ''): string =>
  `<td class="px-1 text-right sm:px-2 ${className}">${escapeHtml(value)}</td>`;

const rowHeading = (date: string, lang: string): string =>
  `<th scope="row" class="whitespace-nowrap px-1 font-normal sm:px-2"><time datetime="${escapeHtml(date)}">${escapeHtml(formatDay(date, lang))}</time></th>`;

/** A table that scrolls in its own box, under a header that stays. */
const scrollTable = (head: string, bodies: string): string =>
  `<div class="mt-2 max-h-[32rem] overflow-auto rounded-box border border-base-300" tabindex="0" role="group" aria-labelledby="versions">
    <table class="table table-pin-rows table-sm">
      <thead><tr>${head}</tr></thead>
      ${bodies}
    </table>
  </div>`;

const number = (value: number | undefined, lang: string): string =>
  value === undefined ? '' : formatNumber(value, lang);

/** The address of a day's package, without a trailing slash. */
export function dayBase(feed: string, date: string): string {
  return `${ARCHIVE_BASE}/tides/${encodeURIComponent(feed)}/${encodeURIComponent(date)}`;
}

/**
 * Every recorded day, newest first: a `<tbody data-day>` each, with the row and
 * a closed one for its files.
 */
export function renderDays(
  feeds: ArchiveFeed[],
  { copy, lang }: DataConfig
): string {
  const days = feeds
    .flatMap(({ key, days }) => days.map((day) => ({ key, ...day })))
    .sort((a, b) => b.date.localeCompare(a.date) || a.key.localeCompare(b.key));
  // Phones have room for neither count; the open row repeats them there.
  const wide = 'hidden sm:table-cell';
  const bodies = days.map(
    (
      day,
      i
    ) => `<tbody data-day="${escapeHtml(day.date)}" data-feed="${escapeHtml(day.key)}">
      <tr>
        ${rowHeading(day.date, lang)}
        <td class="px-1 wrap-break-word sm:px-2">${escapeHtml(day.key)}</td>
        ${cell(number(day.trips, lang), wide)}
        ${cell(number(day.predictions, lang), wide)}
        ${cell(day.coverage === undefined ? '' : formatPercent(day.coverage, lang))}
        <td class="px-1 text-right sm:px-2"><button type="button" class="btn btn-outline btn-xs" aria-expanded="false" aria-controls="day-${i}">${escapeHtml(copy.browse.files)}<span class="sr-only">: ${escapeHtml(`${day.key}, ${formatDay(day.date, lang)}`)}</span></button></td>
      </tr>
      <tr id="day-${i}" hidden><td colspan="6" class="bg-base-200 px-1 py-4 sm:px-2"></td></tr>
    </tbody>`
  );
  return scrollTable(
    [
      heading(copy.day),
      heading(copy.browse.feed),
      heading(copy.trips, `text-right ${wide}`),
      heading(copy.predictions, `text-right ${wide}`),
      heading(copy.coverage, 'text-right'),
      heading(copy.browse.files, 'text-right'),
    ].join(''),
    bodies.join('')
  );
}

/** One day's files. `pkg` is its datapackage.json, which names the schedule. */
export function renderDayFiles(
  feed: string,
  { date, trips, predictions, variants }: ArchiveDay,
  pkg: Source<unknown>,
  { copy, lang }: DataConfig
): string {
  const base = dayBase(feed, date);
  const prefix = `${feed}-${date}`;
  const descriptor = `${base}/datapackage.json`;
  const extra = object(
    object(pkg.state === 'ok' ? pkg.value : undefined).gtfs_zone
  );
  const counts = object(extra.counts);
  const note = (rows?: number, bytes?: number): string => {
    const parts = [
      rows === undefined
        ? ''
        : fill(copy.browse.rows, { count: formatNumber(rows, lang) }),
      bytes === undefined ? '' : formatBytes(bytes, lang),
    ].filter(Boolean);
    return parts.length > 0
      ? ` <span class="opacity-80">(${escapeHtml(parts.join(', '))})</span>`
      : '';
  };

  const gtfs = httpUrl(extra.gtfs);
  const schedule =
    pkg.state === 'loading'
      ? `${escapeHtml(copy.browse.gtfs)}: ${escapeHtml(copy.loading)}`
      : pkg.state !== 'ok'
        ? escapeHtml(fill(copy.browse.packageFailed, { url: descriptor }))
        : gtfs
          ? saveLink(
              gtfs,
              copy.browse.gtfs,
              `${feed}-gtfs-${new URL(gtfs).pathname.split('/').pop()}`
            )
          : escapeHtml(copy.browse.noGtfs);

  const files = [
    ...TABLES.map(
      (table) =>
        `${saveLink(`${base}/${table}.csv`, `${table}.csv`, `${prefix}-${table}.csv`)}${note(count(counts[table]))}`
    ),
    saveLink(descriptor, 'datapackage.json', `${prefix}-datapackage.json`),
    schedule,
  ];
  const replayed = variants.map(
    ({ id, rows, bytes }) =>
      `${saveLink(`${base}/predictions/${encodeURIComponent(id)}.csv`, `${id}.csv`, `${prefix}-${id}.csv`)}${note(rows, bytes)}`
  );
  const list = (items: string[]): string =>
    `<ul class="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
  return `<p class="sm:hidden">${escapeHtml(
    [
      `${copy.trips} (${number(trips, lang)})`,
      `${copy.predictions} (${number(predictions, lang)})`,
    ].join(', ')
  )}</p>
  ${list(files)}
  ${
    replayed.length > 0
      ? `<h3 class="mt-4 font-bold">${escapeHtml(copy.browse.variantsHeading)}</h3>
        <p class="mt-1 max-w-prose">${escapeHtml(copy.browse.variantsBody)}</p>${list(replayed)}`
      : ''
  }`;
}

export function renderSnapshots(
  snapshots: Snapshot[],
  { copy, lang }: DataConfig
): string {
  const rows = snapshots.map(
    ({ date, url, bytes }) => `<tr>
      ${rowHeading(date, lang)}
      <td class="px-1 sm:px-2">${saveLink(url, url.slice(url.lastIndexOf('/') + 1), `feed-catalog-status-${date}.json.gz`)}</td>
      ${cell(bytes === undefined ? '' : formatBytes(bytes, lang), 'whitespace-nowrap')}
    </tr>`
  );
  return `<p class="mt-2 text-sm">${escapeHtml(fill(copy.browse.snapshotsShown, { count: formatNumber(snapshots.length, lang) }))}</p>
  ${scrollTable(
    heading(copy.browse.date) +
      heading(copy.file) +
      heading(copy.size, 'text-right'),
    `<tbody>${rows.join('')}</tbody>`
  )}`;
}
