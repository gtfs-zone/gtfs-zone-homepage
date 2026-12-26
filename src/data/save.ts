// Downloads of the published files under a name of their own. Browsers ignore
// `download` on a link to another host: a CSV would be saved as
// `trips_performed.csv` whatever its feed and day, and JSON would open in the
// tab. So a plain click fetches the file and saves it as `data-save`; any other
// click, and a page without this script, uses the link as it is.

import { fill } from '../i18n/fill';
import type { DataConfig } from './config';

const busy = new WeakSet<HTMLAnchorElement>();

async function save(
  link: HTMLAnchorElement,
  name: string,
  { copy }: DataConfig
): Promise<void> {
  if (busy.has(link)) {
    return;
  }
  busy.add(link);
  const item = link.parentElement!;
  let status = item.querySelector('[data-save-status]');
  if (!status) {
    status = document.createElement('span');
    status.setAttribute('role', 'status');
    status.setAttribute('data-save-status', '');
    status.className = 'ml-2 font-medium';
    item.append(status);
  }
  status.textContent = copy.browse.saving;
  try {
    const res = await fetch(link.href);
    if (!res.ok) {
      throw new Error(`${link.href}: HTTP ${res.status}`);
    }
    const url = URL.createObjectURL(await res.blob());
    const target = document.createElement('a');
    target.href = url;
    target.download = name;
    target.click();
    // Not at once: the browser may still be reading it.
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    status.textContent = copy.browse.saved;
  } catch (error) {
    console.warn('[data] download failed:', error);
    status.textContent = fill(copy.browse.saveFailed, {
      host: new URL(link.href).host,
    });
  } finally {
    busy.delete(link);
  }
}

/** Run the `data-save` links inside `root`, present and future. */
export function initSave(root: HTMLElement, config: DataConfig): void {
  root.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>(
      'a[data-save]'
    );
    const name = link?.dataset.save;
    if (
      !link ||
      !name ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    void save(link, name, config);
  });
}
