// /data/feed/?id=<feedId>: draws the page again as each source settles.

import { parseArchive } from './archive';
import type { DataConfig } from './config';
import {
  FAILED,
  LOADING,
  MISSING,
  parseCatalog,
  parseCrimes,
  parseSlugs,
  type Source,
} from './feed';
import { renderFeedPage, SECTIONS, type FeedSources } from './feed-render';
import {
  loadArchive,
  loadCrimes,
  loadFeeds,
  loadSlugs,
  MissingError,
} from './sources';

export function initFeedPage(root: HTMLElement, config: DataConfig): void {
  const id = new URLSearchParams(location.search).get('id')?.trim() || null;
  // The same feed in the other languages.
  document
    .querySelectorAll<HTMLAnchorElement>('[data-locale-toggle]')
    .forEach((a) => {
      a.search = location.search;
    });

  const sources: FeedSources = {
    catalog: LOADING,
    slugs: LOADING,
    archive: LOADING,
    crimes: LOADING,
  };
  const elements = new Map(
    SECTIONS.map((name) => {
      const element = document.createElement(
        name === 'header' || name === 'absent' ? 'div' : 'section'
      );
      element.className = name === 'header' ? '' : 'mt-10 max-w-4xl';
      return [name, element] as const;
    })
  );
  root.replaceChildren(...elements.values());

  const drawn = new Map<string, string>();
  const draw = (): void => {
    const page = renderFeedPage(id, sources, config);
    document.title = `${page.title} - gtfs.zone`;
    for (const [name, element] of elements) {
      const html = page.sections[name];
      // An unchanged section keeps its elements, and with them the focus.
      if (drawn.get(name) !== html) {
        drawn.set(name, html);
        element.innerHTML = html;
        element.hidden = !html;
      }
    }
    root.setAttribute(
      'aria-busy',
      String(
        Boolean(id) &&
          Object.values(sources).some((source) => source.state === 'loading')
      )
    );
  };
  draw();
  if (!id) {
    return;
  }

  const read = async <T>(
    load: () => Promise<unknown>,
    parse: (doc: unknown) => T
  ): Promise<Source<T>> => {
    try {
      return { state: 'ok', value: parse(await load()) };
    } catch (error) {
      console.warn('[data] source failed:', error);
      return error instanceof MissingError ? MISSING : FAILED;
    }
  };
  const settle = <K extends keyof FeedSources>(
    name: K,
    source: Promise<FeedSources[K]>
  ): void => {
    void source.then((value) => {
      sources[name] = value;
      draw();
    });
  };
  settle('catalog', read(loadFeeds, parseCatalog));
  settle('slugs', read(loadSlugs, parseSlugs));
  settle('archive', read(loadArchive, parseArchive));
  settle('crimes', read(loadCrimes, parseCrimes));
}
