import { defineConfig, type Plugin } from 'vite';
import { execSync } from 'child_process';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import process from 'process';
import type { Copy } from './src/content/copy';
import {
  dataConfig,
  datasetCards,
  datasetCatalog,
  datasetMarkers,
  formatMarkers,
  CATALOG_PATH,
  jsonLinks,
} from './src/content/data-pages';
import { DATASET_IDS, type DatasetId } from './src/content/datasets';
import { editorLink, feeds, visualizerLink } from './src/content/feeds';
import { links } from './src/content/links';
import { structuredData } from './src/content/structured-data';
import {
  CATALOG_URL,
  SCREENSHOTS_BASE,
  stableTools,
  toolCardsList,
  toolCopy,
  type Shot,
  type ToolCard,
  type ToolId,
} from './src/content/tools';
import {
  catalogs,
  DEFAULT_LOCALE,
  LOCALE_ALIASES,
  localeInfo,
  LOCALES,
  type Locale,
} from './src/i18n/catalogs';
import { fill } from './src/i18n/fill';
import { localeRedirect } from './src/i18n/preference';

// Every page is index.html around one of the bodies in PAGES; the tool cards
// are generated from web-common's tools.json (src/content/tools.ts).
//
// Each page is rendered once per locale: `/` (English), `/fr/`, `/fr-ca/`,
// `/de/` and `/de-ch/` (see src/i18n/catalogs.ts), then `/data/`, `/fr/data/`
// and so on. Only the English homepage has a file; the others are index.html
// served under <path>/index.html, and the passes below pick the locale and the
// page from that path.
//
// Passes, in order:
//   1. @page, @include:  inline the page's body and the shared parts
//   2. @tools:           a card per tool, stable then beta, with its screenshot
//      @tool-links:      a footer link per stable tool
//      @catalog:         the combined catalog's download link, with its size
//      @datasets:        a card per dataset
//      @dataset-*:       one dataset's files, tools, example, credits and source
//      @format-*:        the format page's example, field tables, code and steps
//      @json-*:          links to index.json and the schema
//      @data-config:     the strings and addresses src/data/ reads
//   3. @version:         stamp the build version from git tags
//   4. @jsonld:          on the homepage, emit the schema.org JSON-LD from structured-data.ts
//      @robots:          keep a page that is empty without a feed out of the index
//   5. @alternates:      emit the hreflang links and og:locale:alternate tags
//   6. @locale-redirect: on the default locale's pages, send another preference to its page
//   7. @locales:         emit the language switcher's links
//   8. {{...}}:          fill copy from the locale's catalog, URLs from links.ts and
//                          per-page values, then assert no marker is left
//   9. new-tab:          stamp target/rel on every external anchor, then assert none
//                          were missed
//
// The screenshots plugin fetches every card's shot from data.gtfs.zone at
// startup, serves them in dev and emits them into the bundle; a missing shot
// fails the build.

const SITE = 'https://gtfs.zone';

// The deploy workflow builds kept versions with BASE_PATH=/v/<version>/.
const BASE = process.env.BASE_PATH ?? '/';

/** A root-relative site path such as /fr/ under the build's base. */
function withBase(path: string): string {
  return BASE + path.slice(1);
}

interface Page {
  /** Path below the locale's, '' for the homepage. */
  path: string;
  /** Body markup, under src/. */
  body: string;
  dataset?: DatasetId;
  /** Left out of the sitemap and the search index. */
  noindex?: boolean;
}

const HOME: Page = { path: '', body: 'page.html' };
const PAGES: Page[] = [
  HOME,
  { path: 'data/', body: 'pages/data.html' },
  ...DATASET_IDS.map((dataset) => ({
    path: `data/${dataset}/`,
    body: 'pages/dataset.html',
    dataset,
  })),
  { path: 'data/format/', body: 'pages/format.html' },
  { path: 'data/feed/', body: 'pages/feed.html', noindex: true },
];

/** Root-relative path of a page in a locale, without the build's base. */
function sitePath(locale: Locale, page: string): string {
  return localeInfo[locale].path + page;
}

const EXTERNAL_ANCHOR =
  /<a\s([^>]*?)href="((?:https?:|mailto:)[^"]*)"([^>]*?)>/g;

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const SHOT_THEMES = ['light', 'dark'] as const;
const SHOT_FORMATS = ['avif', 'webp'] as const;
// Size of the shots the screenshots workflow takes.
const SHOT_WIDTH = 1600;
const SHOT_HEIGHT = 1000;

/** Site path of a shot file, e.g. /shots/edit/05-route-red-dark.webp. */
function shotPath(shot: Shot, theme: string, format: string): string {
  return `/shots/${shot.app}/${shot.slug}-${theme}.${format}`;
}

/** Every shot file the cards use: site path to its data.gtfs.zone URL. */
function shotSources(): Map<string, string> {
  const out = new Map<string, string>();
  for (const shot of toolCardsList.flatMap(({ shots }) => shots)) {
    for (const theme of SHOT_THEMES) {
      for (const format of SHOT_FORMATS) {
        out.set(
          shotPath(shot, theme, format),
          `${SCREENSHOTS_BASE}/${shot.app}/latest/${theme}/${shot.slug}.${format}`
        );
      }
    }
  }
  return out;
}

// Both themes' pictures; CSS hides the inactive one (src/styles/main.css).
function shotMarkup(shot: Shot, alt: string): string {
  return SHOT_THEMES.map(
    (theme) => `<picture class="shot-${theme}">
          <source type="image/avif" srcset="${withBase(shotPath(shot, theme, 'avif'))}" />
          <img src="${withBase(shotPath(shot, theme, 'webp'))}" alt="${escapeHtml(alt)}" width="${SHOT_WIDTH}" height="${SHOT_HEIGHT}" loading="lazy" decoding="async" class="block h-auto w-full" />
        </picture>`
  ).join('\n        ');
}

/** The real-feed links under the editor and visualizer cards. */
function feedLinks(id: ToolId, copy: Copy): string {
  if (id !== 'edit' && id !== 'viz-rt') {
    return '';
  }
  const href = id === 'edit' ? editorLink : visualizerLink;
  // The same feed appears under both cards, so each link states its
  // destination off-screen.
  const destination =
    id === 'edit'
      ? copy.feeds.editorDestination
      : copy.feeds.visualizerDestination;
  const items = feeds
    .map((feed) => ({ feed, url: href(feed) }))
    .filter((item): item is { feed: (typeof feeds)[number]; url: string } =>
      Boolean(item.url)
    )
    .map(
      ({ feed, url }) =>
        `<li><a class="btn btn-outline btn-xs" href="${escapeHtml(url)}">${escapeHtml(feed.name)}<span class="sr-only">, ${escapeHtml(destination)}</span></a></li>`
    )
    .join('');
  return `<p class="mt-2 grow-0 text-sm opacity-80">${escapeHtml(copy.tools.feedsLabel)}</p>
        <ul class="flex flex-wrap gap-2">${items}</ul>`;
}

function shotAlt(shot: Shot, copy: Copy): string {
  return shot.alt
    ? copy.tools.shots[shot.alt]
    : fill(copy.tools.shotAlt, { name: toolCopy(copy, shot.shows).name });
}

function toolCard(
  { tool, shots, beta, featured }: ToolCard,
  copy: Copy
): string {
  const { name, body } = toolCopy(copy, tool.id);
  // A featured card with one shot sets it beside the text; two share a row.
  const beside = featured && shots.length === 1;
  const pictures = shots
    .map((shot) => `<div>${shotMarkup(shot, shotAlt(shot, copy))}</div>`)
    .join('\n        ');
  const figure = shots.length
    ? `<figure class="${
        beside
          ? 'border-b border-base-300 bg-base-200 md:w-1/2 md:shrink-0 md:border-r md:border-b-0'
          : `grid border-b border-base-300 bg-base-200${shots.length > 1 ? ' gap-px md:grid-cols-2' : ''}`
      }">
        ${pictures}
      </figure>
      `
    : '';
  const betaBadge = beta
    ? ` <span class="badge badge-warning badge-sm" title="${escapeHtml(copy.tools.betaHint)}">${escapeHtml(copy.tools.beta)}</span>`
    : '';
  return `<li class="card overflow-hidden border border-base-300 bg-base-100 ${featured ? (beside ? 'md:flex-row' : '') : 'card-sm'}">
      ${figure}<div class="card-body">
        <h3 class="card-title flex-wrap${featured ? ' text-2xl' : ''}">${escapeHtml(name)} <span class="font-mono text-sm font-normal opacity-70">${escapeHtml(tool.host)}</span>${betaBadge}</h3>
        <p${featured ? ' class="grow-0"' : ''}>${escapeHtml(body)}</p>
        ${feedLinks(tool.id, copy)}
        <div class="card-actions mt-4">
          <a class="btn btn-sm ${featured ? 'btn-primary' : 'btn-outline'}" href="${escapeHtml(tool.url)}">${escapeHtml(fill(copy.tools.open, { host: tool.host }))}</a>
        </div>
      </div>
    </li>`;
}

function toolCards(copy: Copy): string {
  const list = (featured: boolean, columns: string): string =>
    `<ul class="grid gap-6${columns}">
    ${toolCardsList
      .filter((card) => card.featured === featured)
      .map((card) => toolCard(card, copy))
      .join('\n    ')}
  </ul>`;
  return `<div class="mt-8 space-y-6">
  ${list(true, '')}
  ${list(false, ' sm:grid-cols-2 lg:grid-cols-4')}
  </div>`;
}

function toolLinks(copy: Copy): string {
  return stableTools
    .map(
      (tool) =>
        `<a class="link link-hover" href="${escapeHtml(tool.url)}">${escapeHtml(toolCopy(copy, tool.id).name)}</a>`
    )
    .join('\n    ');
}

/**
 * Size in bytes of the combined catalog, read once from its Content-Length.
 * data.gtfs.zone answers an occasional 500, so it tries 3 times, then fails
 * the build.
 */
let catalogBytes: Promise<number> | undefined;
function catalogSize(): Promise<number> {
  catalogBytes ??= (async () => {
    let failure = '';
    for (let attempt = 1; attempt <= 3; attempt++) {
      // identity: a compressed answer carries no Content-Length.
      const res = await fetch(CATALOG_URL, {
        method: 'HEAD',
        headers: { 'accept-encoding': 'identity' },
      });
      const length = Number(res.headers.get('content-length'));
      if (res.ok && length) {
        console.log(`[catalog] ${CATALOG_URL}: ${length} bytes`);
        return length;
      }
      failure = `HTTP ${res.status}, content-length ${res.headers.get('content-length')}`;
      console.warn(`[catalog] ${CATALOG_URL}: attempt ${attempt}: ${failure}`);
    }
    throw new Error(`[catalog] ${CATALOG_URL}: ${failure}`);
  })();
  return catalogBytes;
}

async function catalogLink(locale: Locale, copy: Copy): Promise<string> {
  const size = new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: 'megabyte',
    maximumFractionDigits: 0,
  }).format(Math.max(1, (await catalogSize()) / 1e6));
  return `<a class="btn btn-outline btn-sm" href="${escapeHtml(CATALOG_URL)}" download>${escapeHtml(copy.data.download)} <span class="font-normal opacity-70">${escapeHtml(fill(copy.data.downloadSize, { size }))}</span></a>`;
}

/**
 * Fetches every card's shot once at startup (build and dev), serves them in
 * dev and emits them into the bundle. A missing shot fails the build.
 */
function screenshots(): Plugin {
  const files = new Map<string, Buffer>();
  return {
    name: 'screenshots',
    async buildStart() {
      await Promise.all(
        [...shotSources()].map(async ([path, url]) => {
          const res = await fetch(url);
          if (!res.ok) {
            throw new Error(`[screenshots] ${url}: HTTP ${res.status}`);
          }
          files.set(path, Buffer.from(await res.arrayBuffer()));
        })
      );
      console.log(`[screenshots] fetched ${files.size} shots`);
    },
    generateBundle() {
      for (const [path, source] of files) {
        this.emitFile({ type: 'asset', fileName: path.slice(1), source });
      }
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url ?? '').split(/[?#]/)[0];
        const file = files.get(path);
        if (!file) {
          next();
          return;
        }
        const type = path.endsWith('.avif') ? 'image/avif' : 'image/webp';
        res.setHeader('Content-Type', type).end(file);
      });
    },
  };
}

// Build version, read from git tags the same way the editor reads it. Exactly on
// a tag gives the clean version; anywhere else appends the commit distance and
// hash, so a page served off an untagged build says so.
function buildVersion(): string {
  const git = (cmd: string): string =>
    execSync(cmd, {
      encoding: 'utf-8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  try {
    const described = git('git describe --tags --long --abbrev=7');
    const parts = /^(.*)-(\d+)-g([0-9a-f]+)$/.exec(described);
    if (!parts) return described.replace(/^v/, '');
    const [, tag, distance, hash] = parts;
    const clean = tag.replace(/^v/, '');
    return distance === '0' ? clean : `${clean}-${distance}-g${hash}`;
  } catch {
    try {
      return `0.0.0-dev.${git('git rev-parse --short HEAD')}`;
    } catch {
      return '0.0.0-development';
    }
  }
}

const version = buildVersion();

/** The locale whose page lives at `path`; anything not under a locale's directory is the default. */
function localeOf(path: string): Locale {
  return (
    LOCALES.find(
      (l) => l !== DEFAULT_LOCALE && path.startsWith(localeInfo[l].path)
    ) ?? DEFAULT_LOCALE
  );
}

/** The page at `path`, an entry's path such as /fr/data/index.html. */
function pageOf(path: string): Page {
  const below = path
    .slice(localeInfo[localeOf(path)].path.length)
    .replace(/index\.html$/, '');
  const page = PAGES.find((p) => p.path === below);
  if (!page) {
    throw new Error(`${path}: no such page`);
  }
  return page;
}

/** A page's title and description. */
function pageMeta(page: Page, copy: Copy): { title: string; text: string } {
  if (page.dataset) {
    const { title, summary } = copy.dataPages.datasets[page.dataset];
    return { title: `${title} - gtfs.zone`, text: summary };
  }
  switch (page.path) {
    case 'data/':
      return {
        title: copy.dataPages.title,
        text: copy.dataPages.description,
      };
    case 'data/format/':
      return {
        title: `${copy.dataPages.format.title} - gtfs.zone`,
        text: copy.dataPages.format.intro,
      };
    case 'data/feed/':
      return {
        title: copy.dataPages.feedTitle,
        text: copy.dataPages.feedDescription,
      };
    default:
      return { title: copy.meta.title, text: copy.meta.description };
  }
}

/** The catalog string at a dotted path such as `scheduled.features.0.term`. */
function catalogString(copy: Copy, key: string): string | undefined {
  let node: unknown = copy;
  for (const part of key.split('.')) {
    if (typeof node !== 'object' || node === null || !(part in node)) {
      return undefined;
    }
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === 'string' ? node : undefined;
}

/**
 * The value behind a `{{...}}` marker: `href:<name>` is a URL from links.ts,
 * `path:<name>` the locale's path of a page (`home`, `data`, `format`), `page:<name>` a
 * value of the page, `dataset:<name>` one of its dataset, anything else a
 * catalog key.
 */
function markerValue(
  locale: Locale,
  page: Page,
  marker: string
): string | undefined {
  const [ns, name] = marker.includes(':') ? marker.split(':', 2) : ['', marker];
  if (ns === 'href') {
    return (links as Record<string, string>)[name];
  }
  if (ns === 'path') {
    const paths: Record<string, string> = {
      home: '',
      data: 'data/',
      format: 'data/format/',
    };
    return name in paths ? withBase(sitePath(locale, paths[name])) : undefined;
  }
  if (ns === 'dataset' && page.dataset) {
    return name === 'id'
      ? page.dataset
      : catalogString(
          catalogs[locale],
          `dataPages.datasets.${page.dataset}.${name}`
        );
  }
  if (ns === 'page') {
    const { title, text } = pageMeta(page, catalogs[locale]);
    const values: Record<string, string> = {
      title,
      description: text,
      lang: locale,
      url: SITE + sitePath(locale, page.path),
      ogLocale: localeInfo[locale].ogLocale,
      localeCode: localeInfo[locale].code,
    };
    return values[name];
  }
  return ns === '' ? catalogString(catalogs[locale], name) : undefined;
}

function alternates(locale: Locale, page: Page): string {
  return [
    ...(page.path === 'data/'
      ? [
          `<link rel="alternate" type="application/json" href="${SITE}${CATALOG_PATH}" />`,
        ]
      : []),
    ...LOCALES.map(
      (l) =>
        `<link rel="alternate" hreflang="${l}" href="${SITE}${sitePath(l, page.path)}" />`
    ),
    `<link rel="alternate" hreflang="x-default" href="${SITE}${sitePath(DEFAULT_LOCALE, page.path)}" />`,
    ...LOCALES.filter((l) => l !== locale).map(
      (l) =>
        `<meta property="og:locale:alternate" content="${localeInfo[l].ogLocale}" />`
    ),
  ].join('\n    ');
}

// One plain link per locale, so switching works with JS off. Names are
// endonyms, the same on every page, so they come from the locale table.
function localeLinks(locale: Locale, page: Page): string {
  return LOCALES.map((l) => {
    const path = sitePath(l, page.path);
    const { name } = localeInfo[l];
    const current =
      l === locale ? ' class="menu-active" aria-current="page"' : '';
    return `<li><a href="${withBase(path)}" hreflang="${l}" lang="${l}" data-locale-toggle="${l}"${current}>${escapeHtml(name)}</a></li>`;
  }).join('\n    ');
}

/** sitemap.xml: every page in every locale with its alternates, then the apps. */
function sitemap(): string {
  const pages = PAGES.filter((page) => !page.noindex).flatMap((page) => {
    const links = LOCALES.map(
      (l) =>
        `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${sitePath(l, page.path)}" />`
    ).join('\n');
    return LOCALES.map(
      (l) =>
        `  <url>\n    <loc>${SITE}${sitePath(l, page.path)}</loc>\n${links}\n  </url>`
    );
  });
  const apps = stableTools.map(
    (tool) => `  <url>\n    <loc>${tool.url}/</loc>\n  </url>`
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- The apps live on their own hosts and ship their own sitemaps; these
     cross-domain entries are the extra signal, honored only for hosts
     verified in Search Console. -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pages, ...apps].join('\n')}
</urlset>
`;
}

function buildPage(): Plugin {
  const root = __dirname;
  // Every page but the English homepage, which is index.html itself, by its
  // site path; its entry id is e.g. <root>/fr/data/index.html.
  const paths = LOCALES.flatMap((l) =>
    PAGES.map((p) => sitePath(l, p.path))
  ).filter((path) => path !== '/');
  const entries = new Set(
    paths.map((path) => resolve(root, `.${path}index.html`))
  );
  const catalogJson = `${JSON.stringify(datasetCatalog(SITE), null, 2)}\n`;
  const template = (): string =>
    readFileSync(resolve(root, 'index.html'), 'utf-8');

  return {
    name: 'build-page',
    config() {
      return {
        build: {
          rollupOptions: {
            input: [resolve(root, 'index.html'), ...entries],
          },
        },
      };
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: sitemap(),
      });
      this.emitFile({
        type: 'asset',
        fileName: CATALOG_PATH.slice(1),
        source: catalogJson,
      });
    },
    resolveId(id) {
      return entries.has(id) ? id : null;
    },
    load(id) {
      return entries.has(id) ? template() : null;
    },
    configureServer(server) {
      // Dev: serve index.html under each page's path.
      server.middlewares.use(async (req, res, next) => {
        const [path] = (req.url ?? '').split(/[?#]/);
        if (path === CATALOG_PATH) {
          res.setHeader('Content-Type', 'application/json').end(catalogJson);
          return;
        }
        if (paths.includes(`${path}/`)) {
          const query = (req.url ?? '').slice(path.length);
          res.writeHead(301, { Location: `${path}/${query}` }).end();
          return;
        }
        const page = path.replace(/index\.html$/, '');
        if (!paths.includes(page)) {
          next();
          return;
        }
        const html = await server.transformIndexHtml(
          `${page}index.html`,
          template(),
          req.originalUrl
        );
        res.setHeader('Content-Type', 'text/html').end(html);
      });
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html, ctx) {
        const locale = localeOf(ctx.path);
        const page = pageOf(ctx.path);
        const copy = catalogs[locale];
        const pathOf = (path: string): string =>
          withBase(sitePath(locale, path));

        let out = html.replace(
          /<!--\s*@page\s*-->/,
          `<!-- @include ${page.body} -->`
        );
        // Included markup may include more.
        const include = /<!--\s*@include\s+(\S+)\s*-->/g;
        while (out.search(include) !== -1) {
          out = out.replace(include, (_, file: string) =>
            readFileSync(resolve(__dirname, 'src', file), 'utf-8')
          );
        }

        out = out.replace(/<!--\s*@datasets\s*-->/g, () =>
          datasetCards(copy, pathOf)
        );
        const markers: Record<string, Record<string, string>> = {
          dataset: page.dataset ? datasetMarkers(page.dataset, copy) : {},
          format: formatMarkers(copy),
          json: jsonLinks(SITE, withBase),
        };
        out = out.replace(
          /<!--\s*@(dataset|format|json)-(\w+)\s*-->/g,
          (_, group: string, name: string) => {
            if (!(name in markers[group])) {
              throw new Error(`${ctx.path}: unknown marker @${group}-${name}`);
            }
            return markers[group][name];
          }
        );
        out = out.replace(
          /<!--\s*@data-config\s*-->/g,
          () =>
            `<script type="application/json" id="data-config">${JSON.stringify(dataConfig(copy, locale, pathOf)).replace(/</g, '\\u003c')}</script>`
        );

        out = out.replace(/<!--\s*@tools\s*-->/g, () => toolCards(copy));
        if (/<!--\s*@catalog\s*-->/.test(out)) {
          const link = await catalogLink(locale, copy);
          out = out.replace(/<!--\s*@catalog\s*-->/g, () => link);
        }
        out = out.replace(/<!--\s*@tool-links\s*-->/g, () => toolLinks(copy));

        out = out.replace(/<!--\s*@version\s*-->/g, escapeHtml(version));

        // `<` is escaped so no string in the data can close the script element.
        out = out.replace(/<!--\s*@jsonld\s*-->/g, () =>
          page !== HOME
            ? ''
            : `<script type="application/ld+json">${JSON.stringify(structuredData(copy, locale)).replace(/</g, '\\u003c')}</script>`
        );

        out = out.replace(/<!--\s*@robots\s*-->/g, () =>
          page.noindex ? '<meta name="robots" content="noindex" />' : ''
        );

        out = out.replace(/<!--\s*@alternates\s*-->/g, () =>
          alternates(locale, page)
        );

        out = out.replace(/<!--\s*@locale-redirect\s*-->/g, () => {
          if (locale !== DEFAULT_LOCALE) return '';
          const paths = Object.fromEntries(
            LOCALES.map((l) => [l, withBase(sitePath(l, page.path))])
          );
          return `<script>(${localeRedirect.toString()})(${JSON.stringify(paths)}, ${JSON.stringify(LOCALE_ALIASES)});</script>`;
        });

        out = out.replace(/<!--\s*@locales\s*-->/g, () =>
          localeLinks(locale, page)
        );

        out = out.replace(/\{\{\s*([\w.:-]+)\s*\}\}/g, (_, marker: string) => {
          const value = markerValue(locale, page, marker);
          if (value === undefined) {
            throw new Error(`${ctx.path}: unknown marker {{${marker}}}`);
          }
          return escapeHtml(value);
        });
        const unfilled = out.match(/\{\{[^}]*\}\}/g);
        if (unfilled) {
          throw new Error(
            `${ctx.path}: unfilled markers: ${unfilled.join(', ')}`
          );
        }

        out = out.replace(
          EXTERNAL_ANCHOR,
          (match, before: string, href: string, after: string) => {
            if (/\btarget=/.test(before + after)) return match;
            return `<a ${before}href="${href}" target="_blank" rel="noopener noreferrer"${after}>`;
          }
        );

        const missed = [...out.matchAll(EXTERNAL_ANCHOR)].filter(
          (m) =>
            !/\btarget="_blank"/.test(m[1] + m[3]) ||
            !/\brel="noopener noreferrer"/.test(m[1] + m[3])
        );
        if (missed.length > 0) {
          throw new Error(
            `${ctx.path}: external anchors without target="_blank" rel="noopener noreferrer":\n` +
              missed.map((m) => `  ${m[0]}`).join('\n')
          );
        }

        return out;
      },
    },
  };
}

export default defineConfig({
  plugins: [screenshots(), buildPage()],
  base: BASE,
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  server: {
    port: 8080,
    host: true,
  },
  css: {
    postcss: './postcss.config.js',
  },
});
