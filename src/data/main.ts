// Entry of the pages under /data/, loaded by src/main.ts only there.

import { readConfig } from './config';
import { initDatasets } from './dataset';
import { initFeedPage } from './feed-page';
import { initSearch } from './search';

const config = readConfig();
initDatasets(config);
const search = document.querySelector<HTMLElement>('[data-feed-search]');
if (search) {
  initSearch(search, config);
}
const feedPage = document.querySelector<HTMLElement>('[data-feed-page]');
if (feedPage) {
  initFeedPage(feedPage, config);
}
