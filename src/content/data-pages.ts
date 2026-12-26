// Build-time markup of the /data/ pages: the dataset cards, each dataset's
// static links, and the config block the browser code reads.

import { escapeHtml } from '../../node_modules/gtfs-zone-web-common/src/util/escape-html';
import schema from '../../public/data/dataset.schema.json';
import type { DataConfig } from '../data/config';
import type { Copy } from './copy';
import exampleDescriptor from './dataset-example.json';
import { DATASET_IDS, DATASETS, type DatasetId } from './datasets';
import { links } from './links';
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

export const INDEX_PATH = '/data/index.json';
const SCHEMA_PATH = '/data/dataset.schema.json';

/** /data/index.json: every dataset and the address of its dataset.json. */
export function datasetIndex(site: string): object {
  return {
    version: 1,
    format: `${site}/data/format/`,
    datasets: DATASET_IDS.map((id) => ({
      id,
      page: `${site}/data/${id}/`,
      descriptor: DATASETS[id].descriptor,
    })),
  };
}

const FIND_EXAMPLE = `const index = await (await fetch('https://gtfs.zone/data/index.json')).json();
for (const { id, descriptor } of index.datasets) {
  const res = await fetch(descriptor);
  if (!res.ok) continue;
  const { datasets } = await res.json();
  const { modified, files } = datasets.find((dataset) => dataset.id === id);
  console.log(id, modified, files.map(({ path }) => new URL(path, descriptor).href));
}`;

/** The schema's objects the format page has a table for. */
const FIELD_GROUPS = {
  root: schema,
  dataset: schema.$defs.dataset,
  file: schema.$defs.file,
  credit: schema.$defs.credit,
};

function fieldTables({ dataPages }: Copy): string {
  const { groups, fields, field, required, meaning, yes, no } =
    dataPages.format;
  return (Object.keys(FIELD_GROUPS) as (keyof typeof FIELD_GROUPS)[])
    .map((group) => {
      const rows = Object.entries(fields[group]).map(
        ([name, text]) => `<tr>
          <th scope="row" class="px-2 align-top font-mono font-normal">${escapeHtml(name)}</th>
          <td class="px-2 align-top">${escapeHtml(FIELD_GROUPS[group].required.includes(name) ? yes : no)}</td>
          <td class="px-2 align-top">${escapeHtml(text)}</td>
        </tr>`
      );
      return `<h3 class="mt-6 font-bold">${escapeHtml(groups[group])}</h3>
      <table class="table table-sm mt-2">
        <thead><tr><th scope="col" class="px-2">${escapeHtml(field)}</th><th scope="col" class="px-2">${escapeHtml(required)}</th><th scope="col" class="px-2">${escapeHtml(meaning)}</th></tr></thead>
        <tbody>${rows.join('')}</tbody>
      </table>`;
    })
    .join('');
}

/** The `@format-*` markers of src/pages/format.html. */
export function formatMarkers(copy: Copy): Record<string, string> {
  return {
    example: codeBlock(JSON.stringify(exampleDescriptor, null, 2)),
    fields: fieldTables(copy),
    find: codeBlock(FIND_EXAMPLE),
    steps: `<ol class="mt-2 list-decimal space-y-2 pl-6 wrap-anywhere">${copy.dataPages.format.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>`,
  };
}

/** Links to the two JSON files of this site, with their public URL as text. */
export function jsonLinks(
  site: string,
  withBase: (path: string) => string
): Record<string, string> {
  const own = (path: string): string =>
    `<a class="link link-primary wrap-anywhere" href="${escapeHtml(withBase(path))}">${escapeHtml(site + path)}</a>`;
  return { index: own(INDEX_PATH), schema: own(SCHEMA_PATH) };
}

export function datasetCards(copy: Copy, pathOf: PathOf): string {
  const cards = DATASET_IDS.map((id) => {
    const { title, summary } = copy.dataPages.datasets[id];
    return `<li class="card border border-base-300 bg-base-100">
      <div class="card-body">
        <h3 class="card-title">${escapeHtml(title)}</h3>
        <p>${escapeHtml(summary)}</p>
        <p class="min-h-5 grow-0 text-sm opacity-80" data-updated="${id}"></p>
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
