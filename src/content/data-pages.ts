// Build-time markup of the /data/ pages: the dataset cards, each dataset's
// static links, and the config block the browser code reads.

import { escapeHtml } from '../../node_modules/gtfs-zone-web-common/src/util/escape-html';
import type { DataConfig } from '../data/config';
import type { Copy } from './copy';
import { DATASET_IDS, DATASETS, type DatasetId } from './datasets';
import { links } from './links';
import { toolCopy, toolUrl } from './tools';

/** A locale's site path for a page such as `data/feed/`. */
type PathOf = (page: string) => string;

const link = (url: string, label: string): string =>
  `<a class="link link-primary" href="${escapeHtml(url)}">${escapeHtml(label)}</a>`;

const list = (items: string[]): string =>
  `<ul class="mt-2 list-disc pl-6 wrap-anywhere">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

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

/** The `@dataset-*` markers of src/pages/dataset.html. */
export function datasetMarkers(
  id: DatasetId,
  copy: Copy
): Record<string, string> {
  const { files, tools, credits, source, example } = DATASETS[id];
  return {
    files: list(files.map((url) => link(url, url))),
    tools: list(
      tools.map((tool) =>
        tool === 'crimes'
          ? link(links.crimes, 'crimes.gtfs.zone')
          : link(toolUrl(tool), toolCopy(copy, tool).name)
      )
    ),
    // tabindex: a wide example scrolls, which the keyboard must reach.
    example: `<pre class="mt-2 overflow-x-auto rounded-box border border-base-300 bg-base-200 p-4 text-sm" tabindex="0"><code>${escapeHtml(example)}</code></pre>`,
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
