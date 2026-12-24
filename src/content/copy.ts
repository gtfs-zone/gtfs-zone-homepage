// The English catalog: every string the page shows, in one typed object. It is
// the source of truth for the page's keys; copy.fr.ts and copy.de.ts are typed
// against it, and the regional catalogs (copy.fr-ca.ts, copy.de-ch.ts) derive
// from those.
//
// page.html reads a string with `{{section.key}}`; the tool cards and feed
// links are built in vite.config.ts from the same catalog. Values are plain
// text and are HTML-escaped on the way into the page. `{name}` placeholders
// are filled by the build.
//
// Every sentence states a fact, a feature, or an action. Anything describing
// GTFS itself follows gtfs.org's own language. URLs live in links.ts.

export const copy = {
  meta: {
    title: 'gtfs.zone: free, open source GTFS and GTFS Realtime tools',
    description:
      'Free and open source tools for editing, inspecting, comparing and publishing GTFS Schedule and GTFS Realtime feeds.',
    requiresJs: 'Requires JavaScript and WebGL',
  },
  controls: {
    theme: 'Toggle light and dark',
    // Labels the language switcher.
    language: 'Language',
    github: 'Source code on GitHub',
  },
  nav: {
    tools: 'Tools',
    data: 'Browse the data',
    gtfs: 'GTFS',
    openSource: 'Open source',
    contact: 'Contact',
  },
  hero: {
    heading: 'Open source tools for transit data.',
    body: 'Edit, inspect, compare and publish GTFS Schedule and GTFS Realtime feeds. Free, in the browser, with no account.',
    editor: 'Open the editor',
    source: 'View on GitHub',
  },
  tools: {
    heading: 'Tools',
    // Button on a tool card; {host} is the tool's host name.
    open: 'Open {host}',
    // Alt text of a card's screenshot; {name} is the tool shown in the image.
    shotAlt: 'Screenshot: {name}',
    feedsLabel: 'Try it with a real feed:',
    // Tooltip on a Beta badge.
    betaHint: 'Public, but not finished. Expect rough edges.',
    beta: 'Beta',
    // Per tool id: the card title and one or two sentences on what it does.
    edit: {
      name: 'GTFS editor',
      body: 'Load, inspect, edit, validate and export a GTFS Schedule feed on a map. Runs in the browser: nothing is uploaded, and it handles any size feed smoothly.',
    },
    'viz-rt': {
      name: 'GTFS Realtime visualizer',
      body: 'Vehicle positions, trip updates and service alerts from any GTFS Realtime feed on a live map, read against the schedule they follow.',
    },
    diff: {
      name: 'GTFS diff',
      body: 'Compare two versions of GTFS feeds and see the differences on the map.',
    },
    sites: {
      name: 'Timetable sites',
      body: 'Every public GTFS feed, cataloged in one place, with a simple timetable site for each, so riders get a consistent view of exactly what data each feed provides.',
    },
    'accuracy-rt': {
      name: 'Realtime accuracy',
      body: 'Measure how accurate GTFS Realtime stop time predictions are, from a TIDES data package.',
    },
    'manage-rt': {
      name: 'Realtime manager',
      body: 'Run your own GTFS Realtime feed: trackers, vehicle positions, trip updates and service alerts. Needs an account.',
    },
    stations: {
      name: 'Stations',
      body: 'See inside transit stations around the world: entrances, platforms, levels and the pathways between them, from GTFS feeds and OpenStreetMap.',
    },
  },
  data: {
    heading: 'Browse the data',
    download: 'Download feeds.json',
    // After the download button; {size} is the file size, e.g. 10 MB.
    downloadSize: '({size})',
    catalogs: 'Built from these public feed catalogs:',
    // The NTD's GTFS weblinks dataset.
    ntd: 'National Transit Database (FTA)',
    open: 'Open globe.gtfs.zone',
    sources: 'How the catalogs are combined',
  },
  // Off-screen suffix on a feed link, so the same feed name in two cards
  // does not read as one link.
  feeds: {
    editorDestination: 'open in the editor',
    visualizerDestination: 'open in the visualizer',
  },
  gtfs: {
    heading: 'What is GTFS?',
    body: 'The General Transit Feed Specification is a community-driven open standard for rider-facing transit information. Over 10,000 agencies in 100+ countries publish GTFS, and every major trip planning app reads it.',
    schedule:
      'GTFS Schedule describes the planned service: routes, stops, timetables, fares and station pathways.',
    realtime:
      'GTFS Realtime covers what changes during the day: vehicle positions, trip updates and service alerts.',
    scheduleReference: 'Schedule reference',
    realtimeReference: 'Realtime reference',
    tides:
      'TIDES, the Transit ITS Data Exchange Specification, is an open standard for historical transit operations data: what actually ran, including vehicle locations, stop visits, passenger counts and fare transactions. It is not part of GTFS, but works well alongside it.',
    tidesReference: 'TIDES specification',
    learnMore: 'Learn more at gtfs.org',
  },
  openSource: {
    heading: 'Open source',
    body: 'Every tool is licensed AGPL-3.0-or-later and developed in the open on GitHub. Run them yourself, report a bug, or send a pull request.',
    source: 'Browse the code',
    newIssue: 'Report a bug',
  },
  contact: {
    heading: 'Contact',
    body: 'If you run transit and want help getting your feed in front of riders, write to us.',
  },
  footer: {
    source: 'Source',
  },
} as const;

type Widen<T> = T extends string
  ? string
  : { readonly [K in keyof T]: Widen<T[K]> };

/** The catalog shape: every locale has exactly the English keys. */
export type Copy = Widen<typeof copy>;
