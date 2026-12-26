// The datasets listed at /data/, one entry per dataset id. Titles and prose
// are in the catalogs (dataPages.datasets.<id>); sizes and dates come from
// each producer's datapackage.json in the browser (src/data/descriptor.ts).
//
// A new dataset is one entry here, one in every catalog, and a producer that
// publishes a datapackage.json. Ids are permanent: they are page addresses.

import { ARCHIVE_URL, SNAPSHOTS_URL } from '../data/sources';
import { CATALOG_URL, type ToolId } from './tools';

export const DATASET_IDS = [
  'feed-catalog',
  'timetables',
  'route-lines',
  'rt-archive',
  'feed-crimes',
] as const;
export type DatasetId = (typeof DATASET_IDS)[number];

interface Credit {
  name: string;
  url: string;
}

interface DatasetEntry {
  /** The producer's datapackage.json. */
  descriptor: string;
  /** The main files, linked in the static page. */
  files: string[];
  /**
   * The index of its dated versions, listed on the page by src/data/browse.ts;
   * left out when only the current version is published.
   */
  versions?: string;
  /** The gtfs.zone tools that read it. */
  tools: (ToolId | 'crimes')[];
  credits: Credit[];
  source: string;
  /** A browser or Node module that runs as it stands. */
  example: string;
}

const DATA = 'https://data.gtfs.zone';
const GLOBE = 'https://globe.gtfs.zone';
const ARCHIVE = 'https://rt-archive.gtfs.zone';
const CRIMES = 'https://crimes.gtfs.zone/data';
const REPOS = 'https://github.com/gtfs-zone';

const CATALOGS: Credit[] = [
  {
    name: 'Transitland Atlas',
    url: 'https://github.com/transitland/transitland-atlas',
  },
  { name: 'Mobility Database', url: 'https://mobilitydatabase.org' },
  {
    name: 'National Transit Database (FTA)',
    url: 'https://data.transportation.gov/d/2u7n-ub22',
  },
  {
    name: 'Transitous',
    url: 'https://github.com/public-transport/transitous',
  },
];

export const DATASETS: Record<DatasetId, DatasetEntry> = {
  'feed-catalog': {
    descriptor: `${DATA}/datapackage.json`,
    files: [CATALOG_URL, `${DATA}/search.json`, `${DATA}/manifest.json`],
    versions: SNAPSHOTS_URL,
    tools: ['edit', 'viz-rt', 'sites', 'crimes'],
    credits: [
      ...CATALOGS,
      {
        name: 'Overture Maps Foundation, from OpenStreetMap contributors',
        url: 'https://docs.overturemaps.org/attribution/',
      },
    ],
    source: `${REPOS}/gtfs-zone-feed-catalog`,
    example: `const res = await fetch('${CATALOG_URL}');
const { feeds } = await res.json();
const swiss = feeds.filter((feed) => feed.country_code === 'CH');
console.log(swiss.map((feed) => [feed.name, feed.urls.scheduled]));`,
  },
  timetables: {
    descriptor: `${GLOBE}/_data/timetables/datapackage.json`,
    files: [`${GLOBE}/slugs.json`, `${GLOBE}/_data/v1/sun-tran/index.json`],
    tools: ['sites'],
    credits: CATALOGS,
    source: `${REPOS}/gtfs-zone-timetable-sites`,
    example: `const slugs = await (await fetch('${GLOBE}/slugs.json')).json();
const base = \`${GLOBE}/_data/v1/\${slugs['f-8c5d5cc66b']}\`;
const { files } = await (await fetch(\`\${base}/index.json\`)).json();
const name = Object.keys(files).find((path) => path.startsWith('routes/'));
console.log(await (await fetch(\`\${base}/\${name}\`)).json());`,
  },
  'route-lines': {
    descriptor: `${GLOBE}/_data/route-lines/datapackage.json`,
    files: [
      `${GLOBE}/_data/v1/globe.json`,
      `${GLOBE}/_lines/sun-tran.geojsonl.gz`,
    ],
    tools: ['sites'],
    credits: CATALOGS,
    source: `${REPOS}/gtfs-zone-timetable-sites`,
    example: `const res = await fetch('${GLOBE}/_lines/sun-tran.geojsonl.gz');
const unzipped = res.body.pipeThrough(new DecompressionStream('gzip'));
const text = await new Response(unzipped).text();
const lines = text.trim().split('\\n').map((line) => JSON.parse(line));
console.log(lines.length, lines[0].properties);`,
  },
  'rt-archive': {
    descriptor: `${ARCHIVE}/datapackage.json`,
    files: [ARCHIVE_URL],
    versions: ARCHIVE_URL,
    tools: ['accuracy-rt'],
    credits: [],
    source: `${REPOS}/gtfs-zone-rt-archive`,
    example: `const { feeds } = await (await fetch('${ARCHIVE}/index.json')).json();
const day = Object.keys(feeds.suntran.dates).sort().at(-1);
const base = \`${ARCHIVE}/tides/suntran/\${day}\`;
const tides = await (await fetch(\`\${base}/datapackage.json\`)).json();
console.log(tides.resources.map((table) => \`\${base}/\${table.path}\`));`,
  },
  'feed-crimes': {
    descriptor: `${CRIMES}/datapackage.json`,
    files: [`${CRIMES}/crimes.json`],
    tools: ['crimes'],
    credits: CATALOGS,
    source: `${REPOS}/gtfs-zone-crimes`,
    example: `const res = await fetch('${CRIMES}/crimes.json');
const { convictions } = await res.json();
const fast = convictions.filter(({ crime }) => crime === 'supersonic');
console.log(fast.map(({ feedId, summary }) => [feedId, summary]));`,
  },
};
