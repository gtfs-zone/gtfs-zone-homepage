// Fills in what only a dataset's descriptor knows: when it was updated, its
// files and their sizes. Without one, the static page stands as it is.

import { fill } from '../i18n/fill';
import type { DataConfig } from './config';
import { parseDescriptor, type DatasetInfo } from './descriptor';
import { escapeHtml, externalLink, formatBytes, formatTime } from './format';
import { httpUrl } from './json';
import { loadDescriptor } from './sources';

function filesTable(info: DatasetInfo, { copy, lang }: DataConfig): string {
  const rows = info.files
    .map(
      (file) => `<tr>
        <td class="wrap-anywhere">${externalLink(file.url, file.path)}</td>
        <td class="hidden sm:table-cell">${escapeHtml(file.type)}</td>
        <td class="whitespace-nowrap text-right">${file.bytes === undefined ? '' : escapeHtml(formatBytes(file.bytes, lang))}</td>
      </tr>`
    )
    .join('');
  return `<table class="table table-sm mt-2">
    <thead><tr><th scope="col">${escapeHtml(copy.file)}</th><th scope="col" class="hidden sm:table-cell">${escapeHtml(copy.type)}</th><th scope="col" class="text-right">${escapeHtml(copy.size)}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

function credits(info: DatasetInfo, { copy }: DataConfig): string {
  const license = info.license;
  return `${
    info.attribution.length > 0
      ? `<ul class="mt-2 list-disc pl-6">${info.attribution.map(({ name, url }) => `<li>${url ? externalLink(url, name) : escapeHtml(name)}</li>`).join('')}</ul>`
      : ''
  }${
    license
      ? `<p class="mt-4">${fill(escapeHtml(copy.license), { license: httpUrl(license) ? externalLink(license) : escapeHtml(license) })}</p>`
      : ''
  }`;
}

async function read(
  id: string,
  descriptor: string
): Promise<DatasetInfo | undefined> {
  try {
    const info = parseDescriptor(
      await loadDescriptor(descriptor),
      descriptor
    ).get(id);
    if (!info) {
      console.warn(`[data] ${descriptor} does not describe ${id}`);
    }
    return info;
  } catch (error) {
    console.warn('[data] descriptor failed:', error);
    return undefined;
  }
}

export function initDatasets(config: DataConfig): void {
  const { copy, datasets } = config;
  document
    .querySelectorAll<HTMLElement>('[data-updated]')
    .forEach(async (updated) => {
      const id = updated.dataset.updated as keyof typeof datasets;
      const { descriptor } = datasets[id];
      updated.textContent = copy.updatedLoading;
      const info = await read(id, descriptor);
      const files = document.querySelector(`[data-files="${id}"]`);
      if (!info) {
        updated.textContent = copy.updatedMissing;
        files?.insertAdjacentHTML(
          'beforeend',
          `<p class="mt-4 text-sm opacity-80">${escapeHtml(fill(copy.descriptorFailed, { host: new URL(descriptor).host }))}</p>`
        );
        return;
      }
      updated.innerHTML = fill(escapeHtml(copy.updated), {
        time: `<time datetime="${info.modified.toISOString()}">${escapeHtml(formatTime(info.modified, config.lang))}</time>`,
      });
      if (files && info.files.length > 0) {
        files.innerHTML = filesTable(info, config);
      }
      const credit = document.querySelector(`[data-credits="${id}"]`);
      if (credit && info.attribution.length > 0) {
        credit.innerHTML = credits(info, config);
      } else {
        credit?.insertAdjacentHTML('beforeend', credits(info, config));
      }
    });
}
