// Build-time markup of the /data/ pages: the dataset cards, each dataset's
// static links, and the config block the browser code reads.

import { escapeHtml } from '../../node_modules/gtfs-zone-web-common/src/util/escape-html';
import type { DataConfig } from '../data/config';
import { copy as english, type Copy } from './copy';
import { DATASET_IDS, DATASETS, type DatasetId } from './datasets';
import { links } from './links';
import examplePackage from './package-example.json';
import { toolCopy, toolUrl } from './tools';

/** A locale's site path for a page such as `data/feed/`. */
type PathOf = (page: string) => string;

const link = (url: string, label: string): string =>
  `<a class="link link-primary" href="${escapeHtml(url)}">${escapeHtml(label)}</a>`;

const list = (items: string[]): string =>
  `<ul class="mt-2 list-disc pl-6 wrap-anywhere">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

// tabindex: a wide block scrolls, which the keyboard must reach.
const codeBlock = (code: string): string =>
  `<pre class="mt-2 overflow-x-auto rounded-box border border-base-300 bg-base-200 p-4 text-sm" tabindex="0"><code>${escapeHtml(code)}</code></pre>`;

export const CATALOG_PATH = '/data/datapackage.json';

/** /data/datapackage.json: a Data Catalog, one resource per dataset. */
export function datasetCatalog(site: string): object {
  return {
    $schema: links.dataPackageProfile,
    profile: 'data-package-catalog',
    name: 'gtfs-zone',
    id: `${site}/data/`,
    title: english.dataPages.title,
    description: english.dataPages.description,
    homepage: `${site}/data/`,
    resources: DATASET_IDS.map((id) => ({
      name: id,
      path: DATASETS[id].descriptor,
      profile: 'data-package',
      title: english.dataPages.datasets[id].title,
      format: 'json',
    })),
  };
}

const FIND_EXAMPLE = `const catalog = await fetch('https://gtfs.zone/data/datapackage.json');
const { resources: datasets } = await catalog.json();
for (const { name, path } of datasets) {
  const res = await fetch(path);
  if (!res.ok) continue;
  const { created, resources } = await res.json();
  console.log(name, created, resources.map((file) => new URL(file.path, path).href));
}`;

/** The fields under `gtfs_zone`, and whether each is required. */
const EXTRA_FIELDS = {
  index: false,
  feed_url: false,
  documentation: false,
  generators: true,
};

function extraFields({ dataPages }: Copy): string {
  const { fields, field, required, meaning, yes, no } = dataPages.format;
  const rows = (Object.keys(EXTRA_FIELDS) as (keyof typeof EXTRA_FIELDS)[]).map(
    (name) => `<tr>
          <th scope="row" class="px-2 align-top font-mono font-normal">${name}</th>
          <td class="px-2 align-top">${escapeHtml(EXTRA_FIELDS[name] ? yes : no)}</td>
          <td class="px-2 align-top">${escapeHtml(fields[name])}</td>
        </tr>`
  );
  return `<table class="table table-sm mt-2">
        <thead><tr><th scope="col" class="px-2">${escapeHtml(field)}</th><th scope="col" class="px-2">${escapeHtml(required)}</th><th scope="col" class="px-2">${escapeHtml(meaning)}</th></tr></thead>
        <tbody>${rows.join('')}</tbody>
      </table>`;
}

/** The `@format-*` markers of src/pages/format.html. */
export function formatMarkers(copy: Copy): Record<string, string> {
  return {
    example: codeBlock(JSON.stringify(examplePackage, null, 2)),
    fields: extraFields(copy),
    find: codeBlock(FIND_EXAMPLE),
    steps: `<ol class="mt-2 list-decimal space-y-2 pl-6 wrap-anywhere">${copy.dataPages.format.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>`,
  };
}

/** The link to this site's own JSON file, with its public URL as text. */
export function jsonLinks(
  site: string,
  withBase: (path: string) => string
): Record<string, string> {
  return {
    catalog: `<a class="link link-primary wrap-anywhere" href="${escapeHtml(withBase(CATALOG_PATH))}">${escapeHtml(site + CATALOG_PATH)}</a>`,
  };
}

export function datasetCards(copy: Copy, pathOf: PathOf): string {
  const cards = DATASET_IDS.map((id) => {
    const { title, summary } = copy.dataPages.datasets[id];
    return `<li class="card border border-base-300 bg-base-100">
      <div class="card-body">
        <h3 class="card-title">${escapeHtml(title)}</h3>
        <p>${escapeHtml(summary)}</p>
        <p class="min-h-5 grow-0 text-sm opacity-80" data-updated="${id}"></p>
        <p class="grow-0 text-sm wrap-anywhere" data-card="${id}">${link(DATASETS[id].descriptor, 'datapackage.json')}</p>
        <div class="card-actions">
          <a class="btn btn-outline btn-sm" href="${escapeHtml(pathOf(`data/${id}/`))}">${escapeHtml(copy.dataPages.open)}<span class="sr-only">: ${escapeHtml(title)}</span></a>
        </div>
      </div>
    </li>`;
  });
  return `<ul class="mt-4 grid gap-6 md:grid-cols-2">${cards.join('\n')}</ul>`;
}

/**
 * The dataset's published versions, filled in by src/data/browse.ts, or that
 * only the current one is.
 */
function versionMarkers(
  id: DatasetId,
  { dataPages }: Copy
): { browse: string; older: string } {
  const heading = (text: string, attributes = ''): string =>
    `<h2${attributes} class="text-2xl font-bold tracking-tight">${escapeHtml(text)}</h2>`;
  const { versions } = DATASETS[id];
  if (!versions) {
    return {
      browse: '',
      older: `<section>${heading(dataPages.olderHeading)}<p class="mt-2">${escapeHtml(dataPages.olderNone)}</p></section>`,
    };
  }
  const { heading: title, body } =
    dataPages.browse[id as keyof typeof dataPages.browse];
  return {
    browse: `<section class="mt-8 max-w-4xl">
      ${heading(title, ' id="versions"')}
      <p class="mt-2 max-w-3xl">${escapeHtml(body)}</p>
      <div data-browse="${id}"></div>
      <p class="mt-2 text-sm wrap-anywhere">${escapeHtml(dataPages.browseSource)} ${link(versions, versions)}</p>
    </section>`,
    older: '',
  };
}

/** The `@dataset-*` markers of src/pages/dataset.html. */
export function datasetMarkers(
  id: DatasetId,
  copy: Copy
): Record<string, string> {
  const { descriptor, files, tools, credits, source, example } = DATASETS[id];
  return {
    ...versionMarkers(id, copy),
    files: list(files.map((url) => link(url, url))),
    descriptor: `<p class="mt-2 wrap-anywhere">${link(descriptor, descriptor)}</p>`,
    tools: list(
      tools.map((tool) =>
        tool === 'crimes'
          ? link(links.crimes, 'crimes.gtfs.zone')
          : link(toolUrl(tool), toolCopy(copy, tool).name)
      )
    ),
    example: codeBlock(example),
    credits:
      credits.length > 0
        ? list(credits.map(({ name, url }) => link(url, name)))
        : '',
    source: `<p class="mt-2">${link(source, source)}</p>`,
  };
}

export function dataConfig(
  copy: Copy,
  lang: string,
  pathOf: PathOf
): DataConfig {
  return {
    lang,
    copy: copy.dataPages.client,
    feedPath: pathOf('data/feed/'),
    formatPath: pathOf('data/format/'),
    datasets: Object.fromEntries(
      DATASET_IDS.map((id) => [
        id,
        {
          title: copy.dataPages.datasets[id].title,
          path: pathOf(`data/${id}/`),
          descriptor: DATASETS[id].descriptor,
        },
      ])
    ) as DataConfig['datasets'],
    apps: {
      editor: links.editor,
      viewer: links.visualizer,
      globe: links.sites,
      accuracy: links.accuracy,
      crimes: links.crimes,
    },
  };
}
