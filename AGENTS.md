# AGENTS.md

The gtfs.zone homepage and the data pages under `/data/`: static pages (Vite,
TypeScript, Tailwind, DaisyUI, no framework), deployed to `https://gtfs.zone` from `v*` tags.

Deployed to its Cloudflare Worker (`wrangler.jsonc`) by `deploy.yml`: `v*`
tags go to production, pull requests get a preview, and kept builds are served
under `/v/<version>/` (ADR 0006), so every internal path in the build goes
through the base (`withBase` in `vite.config.ts`). The Worker and its domain
are in gtfs-zone-infra's `tofu/apps.tf`.

## Architecture

`index.html` is head only; `vite.config.ts` inlines a body from its `PAGES` list
(`src/page.html` or `src/pages/*.html`) between `src/partials/`' header and footer,
expands the `@tools` and `@tool-links` markers from web-common's `tools.json`,
fetches each card's screenshot from `data.gtfs.zone`, reads the combined
catalog's size for `@catalog`, and **fails the build** if a shot is missing or
an external anchor lacks `target="_blank" rel="noopener noreferrer"`. Details
in [README.md](README.md).

- The tool list is web-common's `src/tools.json`, read through its `TOOLS`
  in `src/content/tools.ts`. Never list a tool by hand. `SHOTS` there picks
  each card's screenshots, `FEATURED_IDS` the full-width cards.
- All copy lives in the catalogs, `src/content/copy.ts` (English, source of the
  keys) and its translations in `src/content/copy.*.ts`; `src/page.html` reads
  it through `{{key}}` markers that the build fills with real text, so each
  locale's page must read with JS disabled. A new string goes in `copy.ts`,
  `copy.fr.ts` and `copy.de.ts`; the regional catalogs (`copy.fr-ca.ts`,
  `copy.de-ch.ts`) only hold overrides where the region's wording differs.
- URLs come from `src/content/links.ts` (`{{href:name}}` in `page.html`) or
  `tools.json`. Never hardcode one elsewhere.
- Every page is `index.html` plus one body, rendered once per locale (`/`,
  `/fr/`, `/fr-ca/`, `/de/`, `/de-ch/`). A new page is an entry in `PAGES`.
- The data pages index datasets and store none
  ([ADR 0016](https://github.com/gtfs-zone/.github/blob/main/docs/adr/0016-dataset-buckets.md),
  [ADR 0017](https://github.com/gtfs-zone/.github/blob/main/docs/adr/0017-data-package-descriptors.md)).
  A dataset is an entry in `src/content/datasets.ts` and its prose in each
  catalog's `dataPages.datasets`; ids are permanent. `src/data/` runs in the
  browser on those pages only: published JSON is untrusted, so it is read
  through `json.ts`, escaped, and linked only when http(s), and each source
  fails on its own. Browser strings are the catalogs' `dataPages.client`,
  embedded per locale; never import a catalog there. A dataset is
  described by its producer's `datapackage.json`, a standard Data Package read
  by `src/data/descriptor.ts`. A new field under `gtfs_zone` also goes in
  `EXTRA_FIELDS` in `src/content/data-pages.ts` and in every catalog's
  `dataPages.format.fields`; never add one the standard already has.
- Styles are Tailwind utilities and DaisyUI components with the apps' `light`
  and `dark` themes. No animations.

## Conventions

- **Commits**: Conventional Commits, enforced by the `commit-msg` hook. Never
  add Co-Authored-By trailers. Setup and release are in
  [CONTRIBUTING.md](CONTRIBUTING.md).
- **Tests**: Vitest in `tests/` (`pnpm test`, part of `pnpm check`).
- **Copy**: no m-dashes in page copy, comments or docs. Use a colon or a semicolon.
- **Plans**: write plans to `CURRENT_PLAN.md` at the repo root as a
  checklist (`- [ ]`), ticked off as work lands. It is neither tracked nor
  gitignored: never stage or commit it.
