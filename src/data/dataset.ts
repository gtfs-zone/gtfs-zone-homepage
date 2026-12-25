// Fills in what only a dataset's descriptor knows: when it was updated, its
// files and their sizes. Without one, the static page stands as it is.

import { fill } from '../i18n/fill';
import type { DataConfig } from './config';
import { parseDescriptor, type DatasetInfo } from './descriptor';
import { escapeHtml, externalLink, formatBytes, formatTime } from './format';
import { FAILED, MISSING, type Source } from './feed';
import { httpUrl } from './json';
import { loadDescriptor, MissingError } from './sources';

function filesTable(info: DatasetInfo, { copy, lang }: DataConfig): string {
  const rows = info.files
    .map(
      (file) => `<tr>
        <td class="wrap-anywhere">${externalLink(file.url, file.path)}</td>
        <td class="hidden sm:table-cell">${escapeHtml(file.type)}</td>
        <td class="whitespace-nowrap text-right">${escapeHtml(formatBytes(file.bytes, lang))}</td>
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
      ? `<ul class="mt-2 list-disc pl-6">${info.attribution.map(({ name, url }) => `<li>${externalLink(url, name)}</li>`).join('')}</ul>`
      : ''
  }${
    license
      ? `<p class="mt-4">${fill(escapeHtml(copy.license), { license: httpUrl(license) ? externalLink(license) : escapeHtml(license) })}</p>`
      : ''
  }`;
}

/** The descriptor's link, unlinked when there is no file, and its content. */
function showDescriptor(
  id: string,
  result: Source<unknown>,
  descriptor: string,
  { copy }: DataConfig
): void {
  const box = document.querySelector(`[data-descriptor="${id}"]`);
  if (!box || result.state === 'loading') {
    return;
  }
  if (result.state === 'missing') {
    box.innerHTML = `<p class="mt-2 wrap-anywhere">${escapeHtml(descriptor)}</p>`;
  }
  box.insertAdjacentHTML(
    'beforeend',
    result.state === 'ok'
      ? `<details class="mt-2">
          <summary class="cursor-pointer">${escapeHtml(copy.showJson)}</summary>
          <pre class="mt-2 max-h-96 overflow-auto rounded-box border border-base-300 bg-base-200 p-4 text-sm" tabindex="0"><code>${escapeHtml(JSON.stringify(result.value, null, 2))}</code></pre>
        </details>`
      : `<p class="mt-2">${escapeHtml(result.state === 'missing' ? copy.descriptorMissing : copy.descriptorUnread)}</p>`
  );
  if (result.state === 'ok') {
    const alternate = document.createElement('link');
    alternate.rel = 'alternate';
    alternate.type = 'application/json';
    alternate.href = descriptor;
    document.head.append(alternate);
  }
}

async function load(descriptor: string): Promise<Source<unknown>> {
  try {
    return { state: 'ok', value: await loadDescriptor(descriptor) };
  } catch (error) {
    console.warn('[data] descriptor failed:', error);
    return error instanceof MissingError ? MISSING : FAILED;
  }
}

function parse(
  id: string,
  doc: unknown,
  descriptor: string
): DatasetInfo | undefined {
  try {
    const info = parseDescriptor(doc, descriptor).get(id);
    if (!info) {
      console.warn(`[data] ${descriptor} does not describe ${id}`);
    }
    return info;
  } catch (error) {
    console.warn('[data] descriptor malformed:', error);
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
      const result = await load(descriptor);
      showDescriptor(id, result, descriptor, config);
      const info =
        result.state === 'ok' ? parse(id, result.value, descriptor) : undefined;
      if (!info) {
        updated.textContent = copy.updatedMissing;
        return;
      }
      updated.innerHTML = fill(escapeHtml(copy.updated), {
        time: `<time datetime="${info.modified.toISOString()}">${escapeHtml(formatTime(info.modified, config.lang))}</time>`,
      });
      const files = document.querySelector(`[data-files="${id}"]`);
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
