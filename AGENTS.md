# AGENTS.md

The gtfs.zone homepage: a static single page (Vite, TypeScript, Tailwind,
DaisyUI, no framework), deployed to `https://gtfs.zone` from `v*` tags.

Deployed to OpenRail's Uberspace for gtfs.zone (user `oragtfs`) by
`deploy.yml` with web-deployment-action: `v*` release tags go to production,
and pull requests get a preview under `https://oragtfs.uber.space/home-pr-<n>/`,
so every internal path in the build goes through the base (`withBase` in
`vite.config.ts`). The workflow writes the `.htaccess` (www to the apex, 404
page, cache headers).

## Architecture

`index.html` is head only; `vite.config.ts` inlines `src/page.html` as the body,
expands the `@tools` and `@tool-links` markers from web-common's `tools.json`,
fetches each card's screenshot from `data.gtfs.zone`, reads the combined
catalog's size for `@catalog`, and **fails the build** if a shot is missing or
an external anchor lacks `target="_blank" rel="noopener noreferrer"`. Details
in [README.md](README.md).

- The tool list is web-common's `src/tools.json`, read through its `TOOLS`
  in `src/content/tools.ts`. Never list a tool by hand. `SHOTS` there picks
  each stable tool's screenshot.
- All copy lives in the catalogs, `src/content/copy.ts` (English, source of the
  keys) and its translations in `src/content/copy.*.ts`; `src/page.html` reads
  it through `{{key}}` markers that the build fills with real text, so each
  locale's page must read with JS disabled. A new string goes in `copy.ts`,
  `copy.fr.ts` and `copy.de.ts`; the regional catalogs (`copy.fr-ca.ts`,
  `copy.de-ch.ts`) only hold overrides where the region's wording differs.
- URLs come from `src/content/links.ts` (`{{href:name}}` in `page.html`) or
  `tools.json`. Never hardcode one elsewhere.
- One HTML template (`index.html` + `src/page.html`), rendered once per locale
  (`/`, `/fr/`, `/fr-ca/`, `/de/`, `/de-ch/`). Do not add a second template
  without a reason.
- Styles are Tailwind utilities and DaisyUI components with the apps' `light`
  and `dark` themes. No animations.

## Conventions

- **Commits**: Conventional Commits, enforced by the `commit-msg` hook. Never
  add Co-Authored-By trailers. Setup and release are in
  [CONTRIBUTING.md](CONTRIBUTING.md).
- **Copy**: no m-dashes in page copy, comments or docs. Use a colon or a semicolon.
- **Plans**: write plans to `CURRENT_PLAN.md` at the repo root as a
  checklist (`- [ ]`), ticked off as work lands. It is neither tracked nor
  gitignored: never stage or commit it.
