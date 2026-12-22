import { defineConfig, type Plugin } from 'vite';
import { execSync } from 'child_process';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import process from 'process';
import type { Copy } from './src/content/copy';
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
  type ToolId,
} from './src/content/tools';
import {
  catalogs,
  DEFAULT_LOCALE,
  fill,
  LOCALE_ALIASES,
  localeInfo,
  LOCALES,
  type Locale,
} from './src/i18n/catalogs';
import { localeRedirect } from './src/i18n/preference';

// The body markup lives in src/page.html and is inlined here; the tool cards
// are generated from web-common's tools.json (src/content/tools.ts).
//
// index.html is rendered once per locale: `/` (English), `/fr/`, `/fr-ca/`,
// `/de/` and `/de-ch/` (see src/i18n/catalogs.ts). The other locales' pages have
// no file of their own; each is index.html served under <path>/index.html, and
// the passes below pick the locale from the page's path.
//
// Passes, in order:
//   1. @include:         inline the body markup
//   2. @tools:           a card per tool, stable then beta, with its screenshot
//      @tool-links:      a footer link per stable tool
//      @catalog:         the combined catalog's download link, with its size
//   3. @version:         stamp the build version from git tags
//   4. @jsonld:          emit the schema.org JSON-LD from structured-data.ts
//   5. @alternates:      emit the hreflang links and og:locale:alternate tags
//   6. @locale-redirect: on the default locale's page, send another preference to its page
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
  for (const { shot } of toolCardsList) {
    if (!shot) continue;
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
  return `<p class="mt-2 text-sm opacity-80">${escapeHtml(copy.tools.feedsLabel)}</p>
        <ul class="flex flex-wrap gap-2">${items}</ul>`;
}

function toolCards(copy: Copy): string {
  const cards = toolCardsList.map(({ tool, shot, beta }) => {
    const { name, body } = toolCopy(copy, tool.id);
    const figure = shot
      ? `<figure class="border-b border-base-300 bg-base-200">
        ${shotMarkup(shot, fill(copy.tools.shotAlt, { name: toolCopy(copy, shot.shows).name }))}
      </figure>
      `
      : '';
    const betaBadge = beta
      ? ` <span class="badge badge-warning badge-sm" title="${escapeHtml(copy.tools.betaHint)}">${escapeHtml(copy.tools.beta)}</span>`
      : '';
    return `<li class="card overflow-hidden border border-base-300 bg-base-100">
      ${figure}<div class="card-body">
        <h3 class="card-title flex-wrap">${escapeHtml(name)} <span class="font-mono text-sm font-normal opacity-70">${escapeHtml(tool.host)}</span>${betaBadge}</h3>
        <p>${escapeHtml(body)}</p>
        ${feedLinks(tool.id, copy)}
        <div class="card-actions mt-4">
          <a class="btn btn-primary btn-sm" href="${escapeHtml(tool.url)}">${escapeHtml(fill(copy.tools.open, { host: tool.host }))}</a>
        </div>
      </div>
    </li>`;
  });
  return `<ul class="mt-8 grid gap-6 md:grid-cols-2">\n    ${cards.join('\n    ')}\n  </ul>`;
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
 * `page:<name>` a per-locale page value, anything else a catalog key.
 */
function markerValue(locale: Locale, marker: string): string | undefined {
  const [ns, name] = marker.includes(':') ? marker.split(':', 2) : ['', marker];
  if (ns === 'href') {
    return (links as Record<string, string>)[name];
  }
  if (ns === 'page') {
    const page: Record<string, string> = {
      lang: locale,
      url: SITE + localeInfo[locale].path,
      ogLocale: localeInfo[locale].ogLocale,
      localeCode: localeInfo[locale].code,
    };
    return page[name];
  }
  return ns === '' ? catalogString(catalogs[locale], name) : undefined;
}

function alternates(locale: Locale): string {
  return [
    ...LOCALES.map(
      (l) =>
        `<link rel="alternate" hreflang="${l}" href="${SITE}${localeInfo[l].path}" />`
    ),
    `<link rel="alternate" hreflang="x-default" href="${SITE}${localeInfo[DEFAULT_LOCALE].path}" />`,
    ...LOCALES.filter((l) => l !== locale).map(
      (l) =>
        `<meta property="og:locale:alternate" content="${localeInfo[l].ogLocale}" />`
    ),
  ].join('\n    ');
}

// One plain link per locale, so switching works with JS off. Names are
// endonyms, the same on every page, so they come from the locale table.
function localeLinks(locale: Locale): string {
  return LOCALES.map((l) => {
    const { path, name } = localeInfo[l];
    const current =
      l === locale ? ' class="menu-active" aria-current="page"' : '';
    return `<li><a href="${withBase(path)}" hreflang="${l}" lang="${l}" data-locale-toggle="${l}"${current}>${escapeHtml(name)}</a></li>`;
  }).join('\n    ');
}

/** sitemap.xml: every locale's page with its alternates, then the apps. */
function sitemap(): string {
  const links = LOCALES.map(
    (l) =>
      `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${localeInfo[l].path}" />`
  ).join('\n');
  const pages = LOCALES.map(
    (l) =>
      `  <url>\n    <loc>${SITE}${localeInfo[l].path}</loc>\n${links}\n  </url>`
  );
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
  // Entry ids of the non-default locales' pages, e.g. <root>/fr/index.html.
  const localePages = new Map(
    LOCALES.filter((l) => l !== DEFAULT_LOCALE).map((l) => [
      resolve(root, `.${localeInfo[l].path}index.html`),
      l,
    ])
  );
  const template = (): string =>
    readFileSync(resolve(root, 'index.html'), 'utf-8');

  return {
    name: 'build-page',
    config() {
      return {
        build: {
          rollupOptions: {
            input: [resolve(root, 'index.html'), ...localePages.keys()],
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
    },
    resolveId(id) {
      return localePages.has(id) ? id : null;
    },
    load(id) {
      return localePages.has(id) ? template() : null;
    },
    configureServer(server) {
      // Dev: serve index.html under each locale's path.
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url ?? '').split(/[?#]/)[0];
        const locale = LOCALES.find(
          (l) =>
            l !== DEFAULT_LOCALE &&
            [
              localeInfo[l].path,
              localeInfo[l].path.replace(/\/$/, ''),
              `${localeInfo[l].path}index.html`,
            ].includes(path)
        );
        if (!locale) {
          next();
          return;
        }
        if (!path.endsWith('/') && !path.endsWith('.html')) {
          res.writeHead(301, { Location: localeInfo[locale].path }).end();
          return;
        }
        const html = await server.transformIndexHtml(
          `${localeInfo[locale].path}index.html`,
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
        const copy = catalogs[locale];

        let out = html.replace(
          /<!--\s*@include\s+(\S+)\s*-->/g,
          (_, file: string) =>
            readFileSync(resolve(__dirname, 'src', file), 'utf-8')
        );

        out = out.replace(/<!--\s*@tools\s*-->/g, () => toolCards(copy));
        if (/<!--\s*@catalog\s*-->/.test(out)) {
          const link = await catalogLink(locale, copy);
          out = out.replace(/<!--\s*@catalog\s*-->/g, () => link);
        }
        out = out.replace(/<!--\s*@tool-links\s*-->/g, () => toolLinks(copy));

        out = out.replace(/<!--\s*@version\s*-->/g, escapeHtml(version));

        // `<` is escaped so no string in the data can close the script element.
        out = out.replace(
          /<!--\s*@jsonld\s*-->/g,
          () =>
            `<script type="application/ld+json">${JSON.stringify(structuredData(copy, locale)).replace(/</g, '\\u003c')}</script>`
        );

        out = out.replace(/<!--\s*@alternates\s*-->/g, () =>
          alternates(locale)
        );

        out = out.replace(/<!--\s*@locale-redirect\s*-->/g, () => {
          if (locale !== DEFAULT_LOCALE) return '';
          const paths = Object.fromEntries(
            LOCALES.map((l) => [l, withBase(localeInfo[l].path)])
          );
          return `<script>(${localeRedirect.toString()})(${JSON.stringify(paths)}, ${JSON.stringify(LOCALE_ALIASES)});</script>`;
        });

        out = out.replace(/<!--\s*@locales\s*-->/g, () => localeLinks(locale));

        out = out.replace(/\{\{\s*([\w.:-]+)\s*\}\}/g, (_, marker: string) => {
          const value = markerValue(locale, marker);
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
