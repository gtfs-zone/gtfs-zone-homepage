// The feed page's markup, one HTML string per section, from whatever sources
// have loaded. Pure, so tests can hold the escaping.

import type { DatasetId } from '../content/datasets';
import { fill } from '../i18n/fill';
import type { ArchiveFeed } from './archive';
import type { DataConfig } from './config';
import {
  accuracyLink,
  editorLink,
  viewerLink,
  type Catalog,
  type CatalogFeed,
  type CrimeRecord,
  type Source,
} from './feed';
import {
  escapeHtml,
  externalLink,
  formatBytes,
  formatDay,
  formatNumber,
  formatPercent,
} from './format';
import { httpUrl, own, text, type Json } from './json';
import {
  ARCHIVE_BASE,
  ARCHIVE_URL,
  CRIMES_URL,
  FEEDS_URL,
  GLOBE_BASE,
  SLUGS_URL,
} from './sources';

export interface FeedSources {
  catalog: Source<Catalog>;
  slugs: Source<Json>;
  archive: Source<Map<string, ArchiveFeed>>;
  crimes: Source<(id: string) => CrimeRecord[] | undefined>;
}

export interface FeedPage {
  title: string;
  /** Section name to HTML; empty for a section with nothing to show. */
  sections: Record<SectionId, string>;
}

export const SECTIONS = [
  'header',
  'details',
  'addresses',
  'timetables',
  'rt-archive',
  'feed-crimes',
  'absent',
  'sources',
] as const;
type SectionId = (typeof SECTIONS)[number];

const SOURCE_URLS: Record<keyof FeedSources, string> = {
  catalog: FEEDS_URL,
  slugs: SLUGS_URL,
  archive: ARCHIVE_URL,
  crimes: CRIMES_URL,
};

const DAYS_SHOWN = 7;
const HEADING = 'text-2xl font-bold tracking-tight';
const H1 = 'mt-2 text-4xl font-bold tracking-tight wrap-anywhere';

const list = (items: string[]): string =>
  `<ul class="mt-2 list-disc pl-6 wrap-anywhere">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

const paragraph = (html: string): string => `<p class="mt-2">${html}</p>`;

const alert = (message: string): string =>
  `<div class="alert alert-warning mt-4 max-w-3xl">${escapeHtml(message)}</div>`;

/** The page for `requested`, an id from the address: untrusted text. */
export function renderFeedPage(
  requested: string | null,
  sources: FeedSources,
  config: DataConfig
): FeedPage {
  const { copy, lang, apps } = config;
  const sections = Object.fromEntries(
    SECTIONS.map((id) => [id, ''])
  ) as FeedPage['sections'];
  if (!requested) {
    sections.header = `<h1 class="${H1}">${escapeHtml(copy.noIdHeading)}</h1>${paragraph(escapeHtml(copy.noId))}`;
    return { title: copy.noIdHeading, sections };
  }

  const { catalog, slugs, archive, crimes } = sources;
  sections.sources = sourceList(sources, config);
  const lookup = catalog.state === 'ok' ? catalog.value : undefined;
  const id = lookup?.feed(requested)
    ? requested
    : (lookup?.movedTo(requested) ?? requested);
  const feed = lookup?.feed(id);
  if (lookup && !feed) {
    sections.header = `<h1 class="${H1}">${escapeHtml(copy.unknownHeading)}</h1>${paragraph(escapeHtml(fill(copy.unknown, { id: requested })))}`;
    return { title: copy.unknownHeading, sections };
  }

  const slug = slugs.state === 'ok' ? text(own(slugs.value, id)) : undefined;
  const recorded = archive.state === 'ok' ? archive.value.get(id) : undefined;
  const record = crimes.state === 'ok' ? crimes.value(id) : undefined;
  const partners = (ids: string[]): CatalogFeed[] =>
    ids
      .map((partner) => lookup?.feed(partner))
      .filter((partner) => partner !== undefined);
  const crimesPage = `${apps.crimes}/feed/${encodeURIComponent(id)}`;
  const globePage = slug && `${apps.globe}/${encodeURIComponent(slug)}/`;
  // The newest day with trips: an empty day has nothing to score.
  const scored = recorded?.days.find((day) => day.trips);

  const actions = [
    [globePage, copy.openGlobe],
    [feed && editorLink(apps.editor, feed), copy.openEditor],
    [
      feed &&
        viewerLink(
          apps.viewer,
          feed,
          partners([...feed.realtimeIds, ...feed.scheduleIds])
        ),
      copy.openViewer,
    ],
    [
      recorded &&
        scored &&
        accuracyLink(apps.accuracy, recorded.key, scored.date),
      copy.openAccuracy,
    ],
    [record && crimesPage, copy.openCrimes],
  ] as const;
  const buttons = actions
    .flatMap(([url, label]) =>
      url ? [externalLink(url, label, 'btn btn-outline btn-sm')] : []
    )
    .join('');

  const name = feed?.name ?? id;
  const place = feed?.place.join(', ');
  sections.header = [
    `<h1 class="${H1}">${escapeHtml(name)}</h1>`,
    place ? paragraph(escapeHtml(place)) : '',
    requested !== id
      ? paragraph(escapeHtml(fill(copy.moved, { id: requested })))
      : '',
    catalog.state === 'loading' ? paragraph(escapeHtml(copy.loading)) : '',
    catalog.state === 'failed' || catalog.state === 'missing'
      ? alert(fill(copy.catalogFailed, { host: 'data.gtfs.zone' }))
      : '',
    buttons ? `<div class="mt-4 flex flex-wrap gap-2">${buttons}</div>` : '',
  ].join('');

  const feedList = (label: string, feeds: CatalogFeed[]): string =>
    feeds.length > 0
      ? `<h3 class="mt-4 font-bold">${escapeHtml(label)}</h3>${list(
          feeds.map(
            (f) =>
              `<a class="link link-primary" href="${escapeHtml(`${config.feedPath}?id=${encodeURIComponent(f.id)}`)}">${escapeHtml(f.name)}</a> <span class="font-mono text-sm opacity-70">${escapeHtml(f.id)}</span>`
          )
        )}`
      : '';

  if (feed) {
    sections.details = `<h2 class="${HEADING}">${escapeHtml(copy.detailsHeading)}</h2>${details(feed, config)}`;
    const addresses = feed.addresses.map(
      ({ role, urls, needsKey }) =>
        `<li>${escapeHtml(copy.roles[role])}${needsKey ? ` (${escapeHtml(copy.needsKey)})` : ''}: ${urls.map((url) => externalLink(url)).join(', ')}</li>`
    );
    sections.addresses = [
      `<h2 class="${HEADING}">${escapeHtml(copy.addressesHeading)}</h2>`,
      addresses.length > 0
        ? `<ul class="mt-2 list-disc pl-6 wrap-anywhere">${addresses.join('')}</ul>`
        : paragraph(escapeHtml(copy.noAddresses)),
      feedList(copy.realtimeFeeds, partners(feed.realtimeIds)),
      feedList(copy.scheduleFeeds, partners(feed.scheduleIds)),
    ].join('');
  }

  const absent: DatasetId[] = [];
  /** A dataset's section: its content, or why it is missing. */
  const section = (
    dataset: DatasetId,
    source: Source<unknown>,
    host: string,
    body: string | undefined,
    failure = fill(copy.failed, { host })
  ): string => {
    if (source.state === 'ok' && !body) {
      absent.push(dataset);
      return '';
    }
    const { title, path } = config.datasets[dataset];
    const content =
      source.state === 'loading'
        ? paragraph(escapeHtml(copy.loading))
        : source.state !== 'ok'
          ? paragraph(failure)
          : body;
    return `<h2 class="${HEADING}">${escapeHtml(title)}</h2>${content}
      <p class="mt-4 text-sm"><a class="link link-hover" href="${escapeHtml(path)}">${escapeHtml(copy.aboutDataset)}<span class="sr-only">: ${escapeHtml(title)}</span></a></p>`;
  };

  // Files exist only for a schedule that could be read.
  const built = feed?.routes !== undefined;
  sections.timetables = section(
    'timetables',
    slugs,
    'globe.gtfs.zone',
    slug &&
      list([
        externalLink(globePage!, copy.timetablePage),
        ...(built
          ? [
              externalLink(
                `${GLOBE_BASE}/_data/v1/${encodeURIComponent(slug)}/index.json`,
                copy.timetableFiles
              ),
              externalLink(
                `${GLOBE_BASE}/_lines/${encodeURIComponent(slug)}.geojsonl.gz`,
                copy.lineFile
              ),
            ]
          : []),
      ])
  );
  sections['rt-archive'] = section(
    'rt-archive',
    archive,
    'rt-archive.gtfs.zone',
    recorded && archiveDays(recorded, config)
  );
  sections['feed-crimes'] = section(
    'feed-crimes',
    crimes,
    'crimes.gtfs.zone',
    record &&
      [
        paragraph(
          escapeHtml(
            fill(copy.crimesCount, { count: formatNumber(record.length, lang) })
          )
        ),
        record.length > 0
          ? list(
              record.map(
                ({ slug: crime, summary }) =>
                  externalLink(
                    `${apps.crimes}/crime/${crime}`,
                    crime.replace(/-/g, ' ')
                  ) + (summary ? `: ${escapeHtml(summary)}` : '')
              )
            )
          : '',
        paragraph(externalLink(crimesPage, copy.crimesPage)),
      ].join(''),
    `${escapeHtml(fill(copy.crimesFailed, { host: 'crimes.gtfs.zone' }))} ${externalLink(crimesPage, copy.crimesPage)}`
  );
  if (absent.length > 0) {
    const titles = absent.map((dataset) => config.datasets[dataset].title);
    sections.absent = `<p class="opacity-80">${escapeHtml(fill(copy.absent, { datasets: titles.join(', ') }))}</p>`;
  }
  return { title: name, sections };
}

/** The files behind the page, each with how reading it went. */
function sourceList(
  sources: FeedSources,
  { copy, formatPath }: DataConfig
): string {
  const items = (Object.keys(SOURCE_URLS) as (keyof FeedSources)[]).map(
    (name) => {
      const url = SOURCE_URLS[name];
      const { state } = sources[name];
      const file =
        state === 'missing'
          ? `<span>${escapeHtml(url)}</span>`
          : externalLink(url);
      return `<li>${file}: ${escapeHtml(copy.sources[name])} (${escapeHtml(copy.sourceStates[state])})</li>`;
    }
  );
  return `<h2 class="${HEADING}">${escapeHtml(copy.sourcesHeading)}</h2>
    ${paragraph(escapeHtml(copy.sourcesBody))}
    <ul class="mt-2 list-disc pl-6 wrap-anywhere">${items.join('')}</ul>
    <p class="mt-4">${escapeHtml(copy.sourcesFormat)} <a class="link link-primary" href="${escapeHtml(formatPath)}">${escapeHtml(copy.formatLink)}</a></p>`;
}

function details(feed: CatalogFeed, { copy, lang }: DataConfig): string {
  const day = (value: string | undefined): string =>
    value ? formatDay(value, lang) : '';
  const number = (value: number | undefined): string =>
    value === undefined ? '' : formatNumber(value, lang);
  const since =
    feed.since && feed.state !== 'unknown'
      ? ` (${fill(copy.since, { date: day(feed.since) })})`
      : '';
  const licenses = [
    ...feed.spdxIds.map(escapeHtml),
    ...feed.licenseUrls.map((url) => externalLink(url)),
  ];
  const rows: [string, string][] = [
    [copy.feedId, `<span class="font-mono">${escapeHtml(feed.id)}</span>`],
    [copy.operators, escapeHtml(feed.operators.join(', '))],
    [copy.state, escapeHtml(copy.states[feed.state] + since)],
    [copy.modified, escapeHtml(day(feed.modified))],
    [
      copy.serviceDates,
      feed.serviceStart && feed.serviceEnd
        ? escapeHtml(
            fill(copy.range, {
              from: day(feed.serviceStart),
              to: day(feed.serviceEnd),
            })
          )
        : '',
    ],
    [copy.routes, number(feed.routes)],
    [copy.stops, number(feed.stops)],
    [copy.trips, number(feed.trips)],
    [copy.size, feed.bytes ? formatBytes(feed.bytes, lang) : ''],
    [
      copy.licenses,
      [
        licenses.length > 0
          ? licenses.join('<br>')
          : escapeHtml(copy.licenseUnknown),
        feed.redistributable ? '' : escapeHtml(copy.noRedistribution),
      ]
        .filter(Boolean)
        .join('<br>'),
    ],
    [copy.creditText, feed.creditTexts.map(escapeHtml).join('<br>')],
    [
      copy.listedIn,
      feed.catalogLinks
        .filter((url) => httpUrl(url))
        .map((url) => externalLink(url))
        .join('<br>'),
    ],
  ];
  return `<dl class="mt-4 grid gap-x-6 gap-y-1 sm:grid-cols-[12rem_1fr] sm:gap-y-2">${rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<dt class="mt-2 font-medium sm:mt-0">${escapeHtml(label)}</dt><dd class="wrap-anywhere">${value}</dd>`
    )
    .join('')}</dl>`;
}

function archiveDays(
  { key, days }: ArchiveFeed,
  { copy, lang, datasets }: DataConfig
): string {
  const shown = days.slice(0, DAYS_SHOWN);
  const cell = (value: string): string =>
    `<td class="px-2 text-right">${escapeHtml(value)}</td>`;
  const heading = (label: string, className = ''): string =>
    `<th scope="col" class="px-2 ${className}">${escapeHtml(label)}</th>`;
  const rows = shown.map(({ date, trips, predictions, coverage }) => {
    const url = `${ARCHIVE_BASE}/tides/${encodeURIComponent(key)}/${date}/datapackage.json`;
    return `<tr>
<th scope="row" class="whitespace-nowrap px-2 font-normal"><a class="link link-primary" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(formatDay(date, lang))}</a></th>
      ${cell(trips === undefined ? '' : formatNumber(trips, lang))}
      ${cell(predictions === undefined ? '' : formatNumber(predictions, lang))}
      ${cell(coverage === undefined ? '' : formatPercent(coverage, lang))}
    </tr>`;
  });
  return `${paragraph(
    escapeHtml(
      fill(copy.archiveDays, {
        count: formatNumber(days.length, lang),
        from: formatDay(days[days.length - 1].date, lang),
        to: formatDay(days[0].date, lang),
      })
    )
  )}
    ${paragraph(escapeHtml(fill(copy.archiveLatest, { shown: shown.length })))}
    <div class="mt-2 overflow-x-auto" tabindex="0" role="group" aria-label="${escapeHtml(copy.recordedTable)}">
      <table class="table table-sm">
        <thead><tr>${heading(copy.day)}${heading(copy.trips, 'text-right')}${heading(copy.predictions, 'text-right')}${heading(copy.coverage, 'text-right')}</tr></thead>
        <tbody>${rows.join('')}</tbody>
      </table>
    </div>
    ${paragraph(`<a class="link link-primary" href="${escapeHtml(`${datasets['rt-archive'].path}?feed=${encodeURIComponent(key)}`)}">${escapeHtml(copy.archiveAll)}</a>`)}`;
}
