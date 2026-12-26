// The lists of published versions on the dataset pages. A feed chosen on the
// recorded days is `?feed=<key>`, so the view can be linked.

import { fill } from '../i18n/fill';
import { parseArchiveFeeds, type ArchiveFeed } from './archive';
import {
  dayBase,
  renderDayFiles,
  renderDays,
  renderSnapshots,
} from './browse-render';
import type { DataConfig } from './config';
import { FAILED, LOADING, type Source } from './feed';
import { escapeHtml, formatNumber } from './format';
import { initSave } from './save';
import { parseSnapshots } from './snapshots';
import {
  ARCHIVE_URL,
  loadArchive,
  loadDescriptor,
  loadSnapshots,
  SNAPSHOTS_URL,
} from './sources';

const FEED_PARAM = 'feed';

function initDays(
  root: HTMLElement,
  feeds: ArchiveFeed[],
  config: DataConfig
): void {
  const { copy, lang } = config;
  const keys = feeds.map(({ key }) => key).sort();
  root.innerHTML = `<div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      <label class="flex items-center gap-2"><span class="font-medium">${escapeHtml(copy.browse.feed)}</span>
        <select class="select select-sm w-auto">
          <option value="">${escapeHtml(copy.browse.allFeeds)}</option>
          ${keys.map((key) => `<option>${escapeHtml(key)}</option>`).join('')}
        </select>
      </label>
      <p class="text-sm opacity-80" role="status"></p>
    </div>
    ${renderDays(feeds, config)}`;
  const select = root.querySelector('select')!;
  const status = root.querySelector('[role="status"]')!;
  const bodies = [
    ...root.querySelectorAll<HTMLTableSectionElement>('tbody[data-day]'),
  ];

  const filter = (): void => {
    let shown = 0;
    for (const body of bodies) {
      body.hidden = select.value !== '' && body.dataset.feed !== select.value;
      shown += body.hidden ? 0 : 1;
    }
    status.textContent = fill(copy.browse.daysShown, {
      count: formatNumber(shown, lang),
    });
    // The same view in the other languages.
    document
      .querySelectorAll<HTMLAnchorElement>('[data-locale-toggle]')
      .forEach((a) => {
        a.search = location.search;
      });
  };

  const wanted = new URLSearchParams(location.search).get(FEED_PARAM);
  if (wanted && keys.includes(wanted)) {
    select.value = wanted;
  }
  filter();
  if (wanted && !select.value) {
    status.textContent = `${fill(copy.browse.noFeed, { feed: wanted })} ${status.textContent}`;
  }
  select.addEventListener('change', () => {
    const url = new URL(location.href);
    if (select.value) {
      url.searchParams.set(FEED_PARAM, select.value);
    } else {
      url.searchParams.delete(FEED_PARAM);
    }
    history.replaceState(null, '', url);
    filter();
    root.querySelector('[role="group"]')!.scrollTop = 0;
  });

  const open = async (
    button: HTMLButtonElement,
    body: HTMLTableSectionElement
  ): Promise<void> => {
    const row = body.rows[1];
    const wasOpen = !row.hidden;
    row.hidden = wasOpen;
    button.setAttribute('aria-expanded', String(!wasOpen));
    const files = row.cells[0];
    if (wasOpen || files.dataset.ready !== undefined) {
      return;
    }
    const { feed: key, day: date } = body.dataset as {
      feed: string;
      day: string;
    };
    const day = feeds
      .find((feed) => feed.key === key)!
      .days.find((entry) => entry.date === date)!;
    const draw = (pkg: Source<unknown>): void => {
      files.innerHTML = renderDayFiles(key, day, pkg, config);
    };
    draw(LOADING);
    try {
      const value = await loadDescriptor(
        `${dayBase(key, date)}/datapackage.json`
      );
      // Read once; a day that failed is read again when it is next opened.
      files.dataset.ready = '';
      draw({ state: 'ok', value });
    } catch (error) {
      console.warn('[data] day package failed:', error);
      draw(FAILED);
    }
  };
  root.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>(
      'button[aria-controls]'
    );
    if (button) {
      void open(button, button.closest('tbody')!);
    }
  });
}

export async function initBrowse(
  root: HTMLElement,
  config: DataConfig
): Promise<void> {
  const { copy } = config;
  const archive = root.dataset.browse === 'rt-archive';
  root.innerHTML = `<p class="mt-4" role="status">${escapeHtml(copy.loading)}</p>`;
  initSave(root, config);
  try {
    if (archive) {
      initDays(root, parseArchiveFeeds(await loadArchive()), config);
    } else {
      root.innerHTML = renderSnapshots(
        parseSnapshots(await loadSnapshots()),
        config
      );
    }
  } catch (error) {
    console.warn('[data] version list failed:', error);
    root.innerHTML = `<div class="alert alert-warning mt-4 wrap-anywhere" role="alert">${escapeHtml(fill(copy.browse.listFailed, { url: archive ? ARCHIVE_URL : SNAPSHOTS_URL }))}</div>`;
  }
}
