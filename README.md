# gtfs-zone-homepage

[![CI](https://img.shields.io/github/actions/workflow/status/gtfs-zone/gtfs-zone-homepage/check.yml?branch=main&label=CI)](https://github.com/gtfs-zone/gtfs-zone-homepage/actions/workflows/check.yml?query=branch%3Amain) [![License: AGPL-3.0-or-later](https://img.shields.io/badge/license-AGPL--3.0--or--later-blue)](LICENSE.txt) [![gtfs.zone](https://img.shields.io/website?url=https%3A%2F%2Fgtfs.zone&label=gtfs.zone)](https://gtfs.zone)

The gtfs.zone homepage. Deployed to `https://gtfs.zone`.

Static pages built with Vite, TypeScript, Tailwind v4 and DaisyUI: the
homepage, which says what each gtfs.zone tool is, with a screenshot of it, and
the data pages under `/data/`. No framework, no animations.

## Commands

```
pnpm install
pnpm dev         # http://localhost:8080
pnpm build
pnpm check       # typecheck, eslint, knip, vitest
pnpm test        # vitest
pnpm format
```

## Tools and screenshots

The tool list is `src/tools.json` in
[gtfs-zone-web-common](https://github.com/gtfs-zone/gtfs-zone-web-common), a
devDependency read at build time through its validated `TOOLS`
(`src/content/tools.ts`). Renovate bumps it after each web-common tag.

- Every tool gets a card: name, host, what it does, screenshot and an open
  link. `FEATURED_IDS` in `src/content/tools.ts` picks the full-width ones on
  top. A `"beta"` tool's card has a Beta badge, and may have no screenshot. The
  homepage itself is not listed.
- `SHOTS` in `src/content/tools.ts` picks each card's shots. The build
  fetches it from `https://data.gtfs.zone/screenshots/<app>/latest/` (light and
  dark, AVIF and WebP), published by the app's screenshots workflow on a `v*`
  tag, and **fails** if a shot is missing or a stable tool's card has none. sites
  has no card: it is the "Browse the data" section, with its catalog links
  in `links.ts`.
- Promoting a tool: set its `status` in web-common's `tools.json`, publish its
  shots, add it to `SHOTS`, and give it a `tools.<id>` entry in every catalog.

## Theme

DaisyUI's `light` and `dark` themes, the same as the apps. The toggle is the
same `swap swap-rotate` markup and `theme-controller` contract, run by
web-common's `ThemeController`, and shares their `theme` localStorage key. A
small inline script in `index.html` applies the stored theme before first
paint. Each card carries both themes' shots; CSS shows the active one.

## How it fits together

- `src/page.html` is the homepage's main content. A small Vite plugin inlines
  it into `index.html`, between `src/partials/`' header and footer, and expands
  `<!-- @tools -->` and
  `<!-- @tool-links -->` from the tool list, and `<!-- @catalog -->` into a
  download link for `data.gtfs.zone/feeds.json` with its size, read at build.
- The editor and viewer cards link real feeds from
  `src/content/feeds.ts`, so both lists come from one feed list.
- The plugin stamps `target="_blank" rel="noopener noreferrer"` onto every
  external anchor and **fails the build** if one escapes.
- `src/content/links.ts` is the canonical URL table (tool URLs from
  `tools.json`). Labels and prose live in the catalogs, never in `page.html`.
- `src/content/structured-data.ts` emits schema.org JSON-LD with one
  `WebApplication` per stable tool; `sitemap.xml` lists them too.

## Data pages

| Path | |
|---|---|
| `/data/` | the datasets, and a feed search |
| `/data/<id>/` | one dataset: `src/content/datasets.ts` plus its prose in the catalogs |
| `/data/format/` | how datasets are described: the Data Package standard and our `gtfs_zone` fields |
| `/data/datapackage.json` | the list as a [Data Catalog](https://datapackage.org/recipes/data-catalog/): each dataset's `datapackage.json` |
| `/data/feed/?id=<feedId>` | one feed, by its catalog id, joined in the browser |

They store no data. Prose and links are static HTML; update dates and file
lists come from each producer's `datapackage.json`, and the feed page reads
`feeds.json`, `slugs.json`, rt-archive's `index.json` and `crimes.json`
(`src/data/sources.ts`). A source that is missing, malformed or slow costs only
its own part of the page. Every page links to the JSON it is built from.

A dataset with a `versions` index in `src/content/datasets.ts` lists its dated
versions for download (`src/data/browse.ts`): rt-archive's recorded days, with
the chosen feed in `?feed=`, and the feed catalog's snapshots. The others say
that only the current version is published. A click saves the file under a name
with its feed and date (`src/data/save.ts`), because browsers ignore `download`
on a link to another host.

The descriptors are [Data Packages](https://datapackage.org/standard/data-package/),
version 2. The tests check the example and `/data/datapackage.json` against the
official profile, vendored in `tests/fixtures/`. `public/_headers` lets any
origin read `/data/datapackage.json`.

## Languages

Every page is built once per locale, from the same `index.html` and body.
Locales, paths and switcher labels are listed in
`src/i18n/catalogs.ts`:

| Locale | Path | Catalog |
|---|---|---|
| `en` | `/` | `src/content/copy.ts` (source of truth for the keys) |
| `fr` | `/fr/` | `src/content/copy.fr.ts` |
| `fr-CA` | `/fr-ca/` | `src/content/copy.fr-ca.ts`, derived from `fr` |
| `de` | `/de/` | `src/content/copy.de.ts` |
| `de-CH` | `/de-ch/` | `src/content/copy.de-ch.ts`, derived from `de` |

`copy.fr.ts` and `copy.de.ts` are typed against `copy.ts`, so a missing or
extra key is a type error. A regional catalog is its base with a string
transform applied to every value (`src/i18n/regional.ts`: Quebec typography for
`fr-CA`; `ss` for `ß` and guillemets for `de-CH`) plus explicit overrides for
the words that differ. A region only gets its own page when its text differs:
Belgium, Switzerland (French) and Austria read `/fr/` and `/de/`, which carry
the generic `fr` and `de` hreflang.

The markup uses these markers, and the build fails on an unknown or unfilled
one:

- `{{section.key}}`: a catalog string, HTML-escaped, e.g. `{{hero.heading}}`.
- `{{href:name}}`: a URL from `links.ts`.
- `{{path:name}}`: the locale's path of a page (`home`, `data`).
- `{{page:name}}`: a value of the page (`title`, `lang`, `url`, `ogLocale`, ...).
- `{{dataset:name}}`: on a dataset's page, its `id` or a string of its prose.

The tool cards read the same catalog (`tools.<id>`). GTFS field names and enum
values are never translated.

The language control next to the theme toggle is a `<details>` list of plain
links to every locale's page, so it works without JS. With JS a click also
stores the choice in a `locale` cookie on `.gtfs.zone`, the same preference the
apps read (they resolve `fr-CA` to `fr` and fall back to the browser language
for a locale they lack). A visit to an English page is redirected by a small inline script
to the same page in the stored preference or, with none stored, to the first browser
language that matches a locale exactly (`fr-CA`), through an alias (`de-LI` to
`de-CH`) or by its primary subtag (`de-AT` to `de`); without JS every page
stays where it is. `sitemap.xml` is generated from the same locale list.

## Releasing

Deploys are triggered by tags, not by merges to `main`; nothing ships until a
tag exists.

```bash
gh workflow run release.yml
```

When only `build:`, `ci:` or `docs:` commits landed since the last tag, `cz bump`
finds nothing to bump; force one with `gh workflow run release.yml -f increment=PATCH`.

The Release workflow runs `cz bump` on `main` (updates `package.json` and
`CHANGELOG.md`, commits, tags `vX.Y.Z`) and pushes the commit and the tag. The
tag push starts `.github/workflows/deploy.yml`, which checks, builds and
deploys `dist/` to the `gtfs-zone-homepage` Cloudflare Worker (`wrangler.jsonc`).
Pull requests get a preview on workers.dev, and kept builds are served under
`/v/<version>/` (built with `BASE_PATH=/v/<version>/`). The Worker and its
domain are in gtfs-zone-infra's `tofu/apps.tf`.
