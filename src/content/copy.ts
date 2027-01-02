// The English catalog: every string the page shows, in one typed object. It is
// the source of truth for the page's keys; copy.fr.ts and copy.de.ts are typed
// against it, and the regional catalogs (copy.fr-ca.ts, copy.de-ch.ts) derive
// from those.
//
// The markup reads a string with `{{section.key}}`; the tool cards and feed
// links are built in vite.config.ts from the same catalog. Values are plain
// text and are HTML-escaped on the way into the page. `{name}` placeholders
// are filled by the build.
//
// Every sentence states a fact, a feature, or an action. Anything describing
// GTFS itself follows gtfs.org's own language. URLs live in links.ts.

export const copy = {
  meta: {
    title: 'Edit, view and manage GTFS and GTFS Realtime for free',
    description:
      'Edit GTFS stops, routes, timetables, fares and station pathways, and view GTFS Realtime vehicles, trip updates and alerts on a live map. Free and open source.',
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
    heading: 'Edit, view and manage GTFS and GTFS Realtime for free',
    body: 'On a map, in your browser. Open source.',
    editor: 'Open the editor',
    viewer: 'Open the realtime viewer',
  },
  tools: {
    heading: 'Tools',
    // Button on a tool card; {host} is the tool's host name.
    open: 'Open {host}',
    // Alt text of a card's screenshot; {name} is the tool shown in the image.
    shotAlt: 'Screenshot: {name}',
    // Alt text of the shots that show one part of a tool.
    shots: {
      route: 'GTFS editor: a route on the map and the stops it serves',
      layers:
        'GTFS editor: the levels of a station, with the pathways on them and between them',
      vehicle:
        'GTFS Realtime viewer: a late bus on the map, with the scheduled and expected times at its next stops',
      station:
        'Stations: the levels of a station, with the pathways on them and between them',
    },
    feedsLabel: 'Try it with a real feed:',
    // Tooltip on a Beta badge.
    betaHint: 'Public, but not finished. Expect rough edges.',
    beta: 'Beta',
    // Per tool id: the card title and one or two sentences on what it does.
    edit: {
      name: 'GTFS editor',
      body: 'Edit stops, routes, timetables, fares and station pathways on a map, then validate and export the feed. Runs in the browser: nothing is uploaded.',
    },
    'viz-rt': {
      name: 'GTFS Realtime viewer',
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
      body: 'Compare recorded GTFS Realtime stop time predictions with the actual times.',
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
    datasets: 'All datasets',
  },
  // The pages under /data/. `client` is what they show from the published
  // files, filled in the browser; the build puts it in the page.
  dataPages: {
    // The footer link.
    nav: 'Data',
    title: 'Transit data - gtfs.zone',
    description:
      'Public datasets from gtfs.zone: a catalog of GTFS feeds, timetables, route lines, recorded GTFS Realtime and feed checks.',
    heading: 'Data',
    intro:
      'The datasets behind the gtfs.zone tools. They are public and need no account. Each one is published on its own host; this page only links to them.',
    searchHeading: 'Find a feed',
    searchLabel: 'Feed name, operator, place or feed id',
    noscript: 'Looking up a feed needs JavaScript.',
    datasetsHeading: 'Datasets',
    // Followed by the link to /data/datapackage.json.
    listAsJson: 'This list as JSON:',
    selfDescribed:
      'Each dataset is described by a file named datapackage.json, in the Data Package standard.',
    formatLink: 'How the datasets are described',
    // Link on a dataset card, followed off-screen by the dataset's title.
    open: 'Files and details',
    breadcrumb: 'Breadcrumb',
    whatHeading: 'What it is',
    // On a dataset's page: the list of its published versions, which the
    // browser fills in, or that there are none but the current one.
    browse: {
      'rt-archive': {
        heading: 'Recorded days',
        body: 'Every feed and service day, newest first. Open a day to download its files.',
      },
      'feed-catalog': {
        heading: 'Daily snapshots',
        body: 'Each snapshot is the status.json of one day: how every address in the catalog answered. It does not have the rest of feeds.json, which is published only in its current version. A day with the same answers as the snapshot before it has none. After 30 days one snapshot per week is kept, and after a year one per month.',
      },
    },
    // Followed by the link to the file the list is made from.
    browseSource: 'This list as JSON:',
    olderHeading: 'Older versions',
    olderNone:
      'There are none to download. Only the current version is published, and each update replaces it.',
    howHeading: 'How it is made',
    freshHeading: 'How fresh it is',
    filesHeading: 'Files',
    descriptorHeading: 'Description as a Data Package',
    // Followed by the link to the dataset's datapackage.json.
    descriptorBody:
      'The update date, the file list and the versions of the code come from this file:',
    useHeading: 'How to use it',
    exampleHeading: 'Example in JavaScript',
    creditHeading: 'Attribution and terms',
    sourceHeading: 'Source code',
    termsHeading: 'Terms',
    terms:
      'Each feed belongs to its publisher and keeps its own license terms. Check them before you reuse the data. The license information shown here comes from the source catalogs and may be wrong or incomplete.',
    feedCrumb: 'Feed',
    feedTitle: 'Feed - gtfs.zone',
    feedDescription:
      'Addresses, license, timetables, recorded realtime and checks of one GTFS feed.',
    datasets: {
      'feed-catalog': {
        title: 'Feed catalog',
        summary:
          'The public GTFS and GTFS Realtime feeds listed by four catalogs, with their addresses, their place and whether they answer.',
        what: 'One entry per feed: its name, operators and place, its download and realtime addresses, the state of each address, the size of its schedule, and the license the source catalogs record. feeds.json has all of it; search.json is a smaller file for search boxes.',
        how: 'Four public catalogs are read, and entries for the same feed are merged into one. Each schedule is downloaded if it changed, and each realtime address is checked.',
        fresh:
          'Made again once a day. The state of a feed is the result of that day’s check.',
        use: 'Read feeds.json for the full list. manifest.json has the hash of each file, so you can tell whether anything changed before you download it again. These tools read the catalog:',
        credit: 'Made from these sources:',
      },
      timetables: {
        title: 'Timetables',
        summary:
          'The routes, stops and times of each feed as JSON, the data behind the pages on globe.gtfs.zone.',
        what: 'One folder per feed, named by the feed’s slug; slugs.json gives the slug for each feed id. The index.json in a folder lists its files: one per route with its stops and times, a map, and fares if the feed has them. The v1 in the address is the version of the format.',
        how: 'Each schedule in the feed catalog that can be downloaded is read and written out by route, direction and service day.',
        fresh:
          'Checked after each daily run of the feed catalog. A feed is made again when its schedule changes.',
        use: 'Look up the slug of a feed, then read the index.json in its folder. This tool shows the timetables as pages:',
        credit: 'The feeds were found through these catalogs:',
      },
      'route-lines': {
        title: 'Route lines',
        summary:
          'The lines of every route on a map, as one file per feed and as map tiles.',
        what: 'One gzipped file per feed, with one GeoJSON line per row. Each has the feed id (f), the route color (c) and the last date of service (z). The same lines are in one PMTiles file for drawing them all at once; globe.json names the current one, relative to its own address.',
        how: 'The lines come from shapes.txt. Where a feed has no shapes, its stops are joined with straight lines.',
        fresh:
          'Made with the timetables of each feed. The map tiles are made after all feeds are done.',
        use: 'The file of a feed is named by its slug; slugs.json on the same host gives the slug for each feed id. This tool draws the lines on a globe:',
        credit: 'The feeds were found through these catalogs:',
      },
      'rt-archive': {
        title: 'Recorded realtime',
        summary:
          'Recorded GTFS Realtime of a few feeds, as one TIDES data package per feed and service day.',
        what: 'Each package has the trips that ran, the visits to each stop, the vehicle positions, and the stop time predictions the feed gave. index.json lists the days of each feed, with the number of trips and predictions and the share of the day that was recorded.',
        how: 'The feeds are read all day and every answer is kept. Once a day the answers are turned into tables. The actual stop times are worked out from vehicle positions, not reported by the operator; the actual_source column says which ones are interpolated.',
        fresh:
          'Made every day at 16:00 UTC. The newest service day is one or more days old, depending on the feed.',
        use: 'Read index.json for the feeds and days, then the datapackage.json of a day for its tables. This tool compares the predictions with the actual times:',
        credit:
          'The realtime feeds belong to the operators that publish them. gtfs.zone recorded them.',
      },
      'feed-crimes': {
        title: 'Feed crimes',
        summary:
          'The feeds that fail our checks for common mistakes and bad practice.',
        what: 'crimes.json lists each check with the number of feeds it judged, the feeds that fail it with the evidence, and the feeds that failed and have since been fixed. The checks are opinions, and crimes.gtfs.zone explains each one.',
        how: 'The file, the tables and the download answer of each feed in the catalog are tested against each check.',
        fresh:
          'Made after each daily run of the feed catalog. A feed is judged again when its file changes.',
        use: 'Each entry in convictions names its check (crime) and feed (feedId). This tool shows the results:',
        credit: 'The feeds were found through these catalogs:',
      },
    },
    // /data/format/. `fields` are the extra fields under gtfs_zone; data-pages.ts
    // says which are required.
    format: {
      title: 'How the datasets are described',
      intro:
        'Each dataset on gtfs.zone is described by a file named datapackage.json. The files are standard Data Packages, version 2, so any tool that reads Data Packages can read them.',
      exampleHeading: 'Example',
      exampleBody: 'The description of the recorded realtime dataset:',
      standardHeading: 'The standard',
      standardBody:
        'Data Package is an open standard, not a format of ours. Its site explains every field:',
      profile: 'The profile, a JSON Schema',
      usageBody:
        'On gtfs.zone, created is the time the data was last published, in UTC. bytes and hash describe the uncompressed file. A field is left out when its value is unknown.',
      extrasHeading: 'Extra fields',
      extrasBody:
        'A few things have no field in the standard. They are all in gtfs_zone, and other tools ignore them. The package of each recorded day in the realtime archive also has a gtfs_zone, with fields of its own.',
      field: 'Field',
      required: 'Required',
      yes: 'yes',
      no: 'no',
      meaning: 'Meaning',
      fields: {
        index: 'The URL of the file that lists everything in the dataset.',
        feed_url:
          'The URL of one feed in the dataset, with {feedId} in place of its id.',
        documentation:
          'The URL of the page or schema that explains what is in the files.',
        generators:
          'The code that made the data: name, url of the repository and, when it could be read, version. The first one publishes the dataset; the others are the libraries and tools whose version changes the data.',
      },
      findHeading: 'Find every dataset from code',
      findBody:
        'This site lists every dataset in a datapackage.json of its own, as a Data Catalog: each resource is one dataset, and its path is the URL of the dataset’s datapackage.json.',
      addHeading: 'Add a dataset',
      steps: [
        'Publish the data in a bucket of its own, readable from any origin (Access-Control-Allow-Origin: *).',
        'Put datapackage.json next to it, written last in each publish run, so it never names a file that is not there yet. Check it against the official profile, linked above.',
        'Open a pull request on this site’s repository: one entry in src/content/datasets.ts, and its text in English, French and German. The id is permanent.',
      ],
      repo: 'This site’s repository',
    },
    client: {
      updated: 'Last updated: {time}',
      updatedLoading: 'Last updated: loading',
      updatedMissing: 'Last updated: not available right now',
      descriptorMissing:
        'The description of this dataset is not available yet: there is no file at this address (404). File sizes, the update date and the versions of the code are missing until it is published.',
      descriptorUnread:
        'This page could not read this file, so file sizes, the update date and the versions of the code are missing.',
      documentation: 'Format of these files',
      // {list} is the repositories with their versions, or empty before a list.
      generators: 'Made with: {list}',
      packagePending: 'not available yet (404)',
      packageUnread: 'not readable from this page',
      showJson: 'Show the file',
      file: 'File',
      type: 'Type',
      size: 'Size',
      license: 'License: {license}',
      searchLoading: 'Loading the feed list',
      searchFailed: 'The feed list could not be loaded. Type again to retry.',
      searchNone: 'No feed matches.',
      searchCount: 'Matches: {count}',
      searchCapped: 'Matches: {count}, the first {shown} are shown',
      loading: 'Loading',
      // {host} is where the file that did not load is published.
      failed: 'This part could not be loaded from {host}.',
      aboutDataset: 'About this dataset',
      noIdHeading: 'No feed chosen',
      noId: 'Find one by name below.',
      unknownHeading: 'Unknown feed',
      unknown:
        'The catalog has no feed with the id {id}. Find one by name below.',
      catalogFailed:
        'The feed catalog could not be loaded from {host}, so the name and addresses of this feed are missing. Reload the page to try again.',
      moved:
        'The id {id} was replaced when catalog entries were merged. This is the feed it belongs to now.',
      states: {
        up: 'Up',
        partial: 'Partial',
        down: 'Down',
        unknown: 'Inaccessible',
      },
      since: 'since {date}',
      roles: {
        scheduled: 'Schedule',
        vehicles: 'Vehicle positions',
        trip_updates: 'Trip updates',
        alerts: 'Service alerts',
        realtime: 'Realtime (type not declared)',
      },
      needsKey: 'needs an API key',
      openGlobe: 'Timetables',
      openEditor: 'Open in the editor',
      openViewer: 'Open in the viewer',
      openAccuracy: 'Realtime accuracy',
      openCrimes: 'Feed crimes',
      detailsHeading: 'About the feed',
      feedId: 'Feed id',
      operators: 'Operators',
      place: 'Place',
      state: 'State',
      modified: 'Schedule changed',
      serviceDates: 'Service dates',
      // {from} and {to} are dates.
      range: '{from} to {to}',
      routes: 'Routes',
      stops: 'Stops',
      trips: 'Trips',
      licenses: 'License',
      licenseUnknown: 'Unknown: the catalogs record none',
      noRedistribution: 'The catalogs say this feed may not be redistributed.',
      creditText: 'Required attribution',
      listedIn: 'Listed in',
      addressesHeading: 'Addresses',
      noAddresses: 'The catalog has no address for this feed.',
      realtimeFeeds: 'Realtime feeds for this schedule',
      scheduleFeeds: 'Schedules for this realtime feed',
      timetablePage: 'Timetables on globe.gtfs.zone',
      timetableFiles: 'Timetable files (index.json)',
      lineFile: 'Route lines (gzipped GeoJSON)',
      archiveDays: 'Days recorded: {count} ({from} to {to})',
      archiveLatest: 'The latest {shown}, each linking to its data package:',
      browse: {
        listFailed:
          'The list could not be loaded from {url}. Reload the page to try again.',
        date: 'Date',
        feed: 'Feed',
        allFeeds: 'All feeds',
        noFeed: 'There is no recorded feed named {feed}, so all are shown.',
        daysShown: 'Days: {count}',
        snapshotsShown: 'Snapshots: {count}',
        files: 'Files',
        rows: 'Rows: {count}',
        gtfs: 'GTFS schedule of that day',
        packageFailed:
          'The GTFS schedule cannot be linked, because {url} could not be read. Close and open this day to try again.',
        noGtfs: 'datapackage.json names no GTFS schedule for this day.',
        variantsHeading: 'Replayed predictions',
        variantsBody:
          'What other prediction methods would have said on that day, calculated afterwards from the recording. The columns are those of stop_time_predictions.csv; the sizes are compressed.',
        saving: 'Downloading',
        saved: 'Downloaded',
        saveFailed:
          'Not downloaded: {host} did not send the file. Try again, or open the link in a new tab.',
      },
      archiveAll: 'All recorded days, with downloads',
      recordedTable: 'Recorded days',
      day: 'Service day',
      predictions: 'Predictions',
      coverage: 'Recorded',
      crimesCount: 'Checks failed: {count}',
      crimesPage: 'Record on crimes.gtfs.zone',
      crimesFailed:
        'The checks could not be read from {host}. The record there may have this feed.',
      absent: 'Not available for this feed: {datasets}.',
      sourcesHeading: 'Where this page comes from',
      sourcesBody: 'Your browser made this page from these files:',
      // What each file gives the page.
      sources: {
        catalog: 'name, license, addresses',
        slugs: 'timetable page',
        archive: 'recorded days',
        crimes: 'checks failed',
      },
      sourceStates: {
        loading: 'loading',
        ok: 'read',
        missing: 'not there (404)',
        failed: 'not readable from this page',
      },
      sourcesFormat:
        'Each belongs to a dataset described by a datapackage.json.',
      formatLink: 'How the datasets are described',
    },
  },
  // Off-screen suffix on a feed link, so the same feed name in two cards
  // does not read as one link.
  feeds: {
    editorDestination: 'open in the editor',
    visualizerDestination: 'open in the viewer',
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
