// What the build hands the /data/ pages: the locale's strings and addresses,
// in a JSON script element, so the browser loads no other locale's catalog.

import type { Copy } from '../content/copy';
import type { DatasetId } from '../content/datasets';

export interface DataConfig {
  lang: string;
  copy: Copy['dataPages']['client'];
  /** Site path of the feed page; a feed is `?id=<feedId>` on it. */
  feedPath: string;
  /** Site path of the page on how datasets are described. */
  formatPath: string;
  datasets: Record<
    DatasetId,
    { title: string; path: string; descriptor: string }
  >;
  /** Origins of the apps, without a trailing slash. */
  apps: {
    editor: string;
    viewer: string;
    globe: string;
    accuracy: string;
    crimes: string;
  };
}

const DATA_CONFIG_ID = 'data-config';

export function readConfig(): DataConfig {
  const text = document.getElementById(DATA_CONFIG_ID)?.textContent;
  if (!text) {
    throw new Error(`[data] no #${DATA_CONFIG_ID} in the page`);
  }
  return JSON.parse(text) as DataConfig;
}
