// The feed search: loads the catalog on the first keystroke or focus and lists
// links to the feeds' pages. Matching is web-common's, shared with the feed
// pickers of the apps.

import { FeedMatcher, type SearchFeed } from './matcher';
import { fill } from '../i18n/fill';
import type { DataConfig } from './config';
import { escapeHtml, formatNumber } from './format';
import { loadSearch } from './sources';

const SHOWN = 20;

export function initSearch(root: HTMLElement, config: DataConfig): void {
  const { copy, lang, feedPath } = config;
  const form = root.querySelector('form')!;
  const input = root.querySelector('input')!;
  const status = root.querySelector('[role="status"]')!;
  const results = root.querySelector('ul')!;
  let matcher: Promise<FeedMatcher> | null = null;
  let latest = 0;

  const load = (): Promise<FeedMatcher> => {
    matcher ??= loadSearch()
      .then((doc) => new FeedMatcher(doc))
      .catch((error: unknown) => {
        matcher = null;
        throw error;
      });
    return matcher;
  };

  const item = ({ id, name, place }: SearchFeed): string =>
    `<li><a class="block py-2 hover:bg-base-200" href="${escapeHtml(`${feedPath}?id=${encodeURIComponent(id)}`)}">
      <span class="link link-primary wrap-anywhere">${escapeHtml(name)}</span>
      <span class="block text-sm opacity-80 wrap-anywhere">${escapeHtml(place)}</span></a></li>`;

  const run = async (): Promise<void> => {
    const query = input.value.trim();
    const turn = ++latest;
    if (!query) {
      results.innerHTML = '';
      status.textContent = '';
      return;
    }
    try {
      const pending = load();
      status.textContent ||= copy.searchLoading;
      const found = (await pending).match(query);
      if (turn !== latest) {
        return;
      }
      const count = formatNumber(found.length, lang);
      status.textContent =
        found.length === 0
          ? copy.searchNone
          : found.length > SHOWN
            ? fill(copy.searchCapped, { count, shown: SHOWN })
            : fill(copy.searchCount, { count });
      results.innerHTML = found.slice(0, SHOWN).map(item).join('');
    } catch (error) {
      console.warn('[data] feed search failed:', error);
      if (turn === latest) {
        results.innerHTML = '';
        status.textContent = copy.searchFailed;
      }
    }
  };

  // A failure here shows once something is typed.
  input.addEventListener('focus', () => void load().catch(() => undefined));
  input.addEventListener('input', () => void run());
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    void run();
  });
  root.hidden = false;
}
