// Every off-site destination the page names, in one table. Tool URLs come
// from tools.json (src/content/tools.ts); page.html reads a URL with
// `{{href:name}}`.
//
// New-tab attributes are not attached here. The vite plugin in vite.config.ts
// stamps `target="_blank" rel="noopener noreferrer"` onto every external anchor
// in the built HTML and fails the build if one slips through.

import { toolUrl } from './tools';

export const CONTACT_EMAIL = 'inquiry@gtfs.zone';

export const links = {
  editor: toolUrl('edit'),
  visualizer: toolUrl('viz-rt'),

  gtfs: 'https://gtfs.org',
  scheduleReference: 'https://gtfs.org/documentation/schedule/reference/',
  realtimeReference: 'https://gtfs.org/documentation/realtime/reference/',

  source: 'https://github.com/gtfs-zone',
  homepageRepo: 'https://github.com/gtfs-zone/gtfs-zone-homepage',

  // Filing an issue needs a GitHub account; the contact address does not.
  newIssue: 'https://github.com/gtfs-zone/gtfs-zone-homepage/issues/new',

  contact: `mailto:${CONTACT_EMAIL}`,
} as const satisfies Record<string, string>;
