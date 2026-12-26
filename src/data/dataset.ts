// Fills in what only a dataset's descriptor knows: when it was updated, its
// files and their sizes, what explains them and what made them. Without one,
// the static page stands as it is and says so.

import type { DatasetId } from '../content/datasets';
import { fill } from '../i18n/fill';
import type { DataConfig } from './config';
import { parseDescriptor, type PackageInfo } from './descriptor';
import { escapeHtml, externalLink, formatBytes, formatTime } from './format';
import { FAILED, MISSING, type Source } from './feed';
import { loadDescriptor, MissingError } from './sources';

/** A descriptor as published, and what it says when it is well formed. */
interface Loaded {
  doc: unknown;
  info?: PackageInfo;
}

function filesTable(info: PackageInfo, { copy, lang }: DataConfig): string {
  const rows = info.files
    .map(
      ({ url, path, type, bytes, description }) => `<tr>
        <td class="wrap-anywhere">${externalLink(url, path)}${description ? `<span class="block opacity-80" lang="en">${escapeHtml(description.replace(/`/g, ''))}</span>` : ''}</td>
        <td class="hidden sm:table-cell">${escapeHtml(type ?? '')}</td>
        <td class="whitespace-nowrap text-right">${bytes === undefined ? '' : escapeHtml(formatBytes(bytes, lang))}</td>
      </tr>`
    )
    .join('');
  return `<table class="table table-sm mt-2">
    <thead><tr><th scope="col">${escapeHtml(copy.file)}</th><th scope="col" class="hidden sm:table-cell">${escapeHtml(copy.type)}</th><th scope="col" class="text-right">${escapeHtml(copy.size)}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

const list = (items: string[]): string =>
  `<ul class="mt-2 list-disc pl-6 wrap-anywhere">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;

function licenses(info: PackageInfo, { copy }: DataConfig): string {
  return info.licenses
    .map(
      ({ label, url }) =>
        `<p class="mt-4">${fill(escapeHtml(copy.license), { license: url ? externalLink(url, label) : escapeHtml(label) })}</p>`
    )
    .join('');
}

const generators = (info: PackageInfo): string[] =>
  info.generators.map(
    ({ name, version, url }) =>
      `${url ? externalLink(url, name) : escapeHtml(name)}${version ? ` ${escapeHtml(version)}` : ''}`
  );

const documentation = (info: PackageInfo, { copy }: DataConfig): string =>
  info.documentation
    ? externalLink(info.documentation, copy.documentation)
    : '';

/** The descriptor's link, unlinked when there is no file, and its content. */
export function descriptorHtml(
  result: Source<Loaded>,
  descriptor: string,
  { copy }: DataConfig
): string {
  const address = `<p class="mt-2 wrap-anywhere">${result.state === 'missing' ? escapeHtml(descriptor) : externalLink(descriptor)}</p>`;
  if (result.state === 'ok') {
    return `${address}<details class="mt-2">
        <summary class="cursor-pointer">${escapeHtml(copy.showJson)}</summary>
        <pre class="mt-2 max-h-96 overflow-auto rounded-box border border-base-300 bg-base-200 p-4 text-sm" tabindex="0"><code>${escapeHtml(JSON.stringify(result.value.doc, null, 2))}</code></pre>
      </details>`;
  }
  return `${address}<p class="mt-2">${escapeHtml(result.state === 'missing' ? copy.descriptorMissing : copy.descriptorUnread)}</p>`;
}

/** The descriptor's lines on a dataset's card. */
export function cardHtml(
  result: Source<Loaded>,
  descriptor: string,
  config: DataConfig
): string {
  const { copy } = config;
  if (result.state === 'missing') {
    return `datapackage.json, ${escapeHtml(copy.packagePending)}`;
  }
  const file = externalLink(descriptor, 'datapackage.json');
  const info = result.state === 'ok' ? result.value.info : undefined;
  if (!info) {
    return `${file}, ${escapeHtml(copy.packageUnread)}`;
  }
  const made = generators(info);
  return `${[file, documentation(info, config)].filter(Boolean).join(', ')}${
    made.length > 0
      ? `<br>${fill(escapeHtml(copy.generators), { list: made.join(', ') })}`
      : ''
  }`;
}

async function load(
  id: DatasetId,
  descriptor: string
): Promise<Source<Loaded>> {
  let doc: unknown;
  try {
    doc = await loadDescriptor(descriptor);
  } catch (error) {
    console.warn('[data] descriptor failed:', error);
    return error instanceof MissingError ? MISSING : FAILED;
  }
  try {
    const info = parseDescriptor(doc, descriptor, id);
    return { state: 'ok', value: { doc, info } };
  } catch (error) {
    console.warn('[data] descriptor malformed:', error);
    return { state: 'ok', value: { doc } };
  }
}

/** Replace the static content of the page's `[data-<slot>]`, if it has one. */
function show(slot: string, html: string): void {
  const element = document.querySelector(`main [data-${slot}]`);
  if (element && html) {
    element.innerHTML = html;
  }
}

export function initDatasets(config: DataConfig): void {
  const { copy, datasets } = config;
  document
    .querySelectorAll<HTMLElement>('[data-updated]')
    .forEach(async (updated) => {
      const id = updated.dataset.updated as DatasetId;
      const { descriptor } = datasets[id];
      updated.textContent = copy.updatedLoading;
      const result = await load(id, descriptor);
      const info = result.state === 'ok' ? result.value.info : undefined;
      if (info?.created) {
        updated.innerHTML = fill(escapeHtml(copy.updated), {
          time: `<time datetime="${info.created.toISOString()}">${escapeHtml(formatTime(info.created, config.lang))}</time>`,
        });
      } else {
        updated.textContent = copy.updatedMissing;
      }
      const card = document.querySelector(`[data-card="${id}"]`);
      if (card) {
        card.innerHTML = cardHtml(result, descriptor, config);
        return;
      }
      show('descriptor', descriptorHtml(result, descriptor, config));
      if (!info) {
        return;
      }
      show('files', info.files.length > 0 ? filesTable(info, config) : '');
      show('documentation', documentation(info, config));
      show(
        'credits',
        info.sources.length > 0
          ? list(info.sources.map(({ name, url }) => externalLink(url, name)))
          : ''
      );
      show('licenses', licenses(info, config));
      const made = generators(info);
      show(
        'generators',
        made.length > 0
          ? `<p class="mt-2">${escapeHtml(fill(copy.generators, { list: '' }).trimEnd())}</p>${list(made)}`
          : ''
      );
      const alternate = document.createElement('link');
      alternate.rel = 'alternate';
      alternate.type = 'application/json';
      alternate.href = descriptor;
      document.head.append(alternate);
    });
}
