// The tools the page lists, read from gtfs-zone-web-common's tools.json
// through its validated `TOOLS`, and the screenshot each card shows.
//
// Shots come from data.gtfs.zone, published by each app's screenshots
// workflow on a `v*` tag as `screenshots/<app>/latest/{light,dark}/<slug>`
// in WebP and AVIF. The build fetches them (vite.config.ts) and fails if one
// is missing.

import {
  TOOLS,
  type Tool,
  type ToolId,
} from '../../node_modules/gtfs-zone-web-common/src/ui/tools';

import type { Copy } from './copy';

export type { Tool, ToolId };

export const SCREENSHOTS_BASE = 'https://data.gtfs.zone/screenshots';

/** The combined feed catalog globe.gtfs.zone is built from. */
export const CATALOG_URL = 'https://data.gtfs.zone/feeds.json';

export interface Shot {
  /** Folder of the app that took the shot, under SCREENSHOTS_BASE. */
  app: string;
  /** The tool the shot shows, for its alt text. */
  shows: ToolId;
  slug: string;
  /** Its alt text in the catalogs' `tools.shots`, instead of the tool's name. */
  alt?: keyof Copy['tools']['shots'];
}

/** The shots on each tool's card. */
export const SHOTS: Partial<Record<ToolId, Shot[]>> = {
  edit: [
    { app: 'edit', shows: 'edit', slug: '05-route-red', alt: 'route' },
    { app: 'edit', shows: 'edit', slug: '16-station-layers', alt: 'layers' },
  ],
  'viz-rt': [
    { app: 'viz-rt', shows: 'viz-rt', slug: '01-home-overview' },
    { app: 'viz-rt', shows: 'viz-rt', slug: '03-vehicle', alt: 'vehicle' },
  ],
  diff: [{ app: 'diff', shows: 'diff', slug: '01-comparison' }],
  'accuracy-rt': [
    { app: 'accuracy-rt', shows: 'accuracy-rt', slug: '01-scores' },
  ],
  'manage-rt': [{ app: 'manage-rt', shows: 'manage-rt', slug: '02-tracker' }],
  stations: [
    {
      app: 'stations',
      shows: 'stations',
      slug: '01-station-layers',
      alt: 'station',
    },
  ],
};

/** Every tool but the homepage itself. */
const listed = TOOLS.filter((tool) => tool.id !== 'home');

/** Every stable tool, for the footer links and the sitemap. */
export const stableTools: Tool[] = listed.filter(
  (tool) => tool.status === 'stable'
);

/** Stable tools with a section of their own instead of a card. */
const SECTION_TOOL_IDS: ToolId[] = ['sites'];

/** Stable tool cards that carry a Beta badge. */
const BETA_CARD_IDS: ToolId[] = ['diff'];

/** Tools with a full-width card above the others. */
const FEATURED_IDS: ToolId[] = ['edit', 'viz-rt'];

export interface ToolCard {
  tool: Tool;
  /** Empty only on a beta tool with no screenshot yet. */
  shots: Shot[];
  beta: boolean;
  featured: boolean;
}

/**
 * Every tool shown as a card: stable ones first, then beta ones. A stable
 * tool must have a shot (throws if not); a beta tool's card shows one once
 * it is added to SHOTS.
 */
export const toolCardsList: ToolCard[] = [
  ...stableTools
    .filter((tool) => !SECTION_TOOL_IDS.includes(tool.id))
    .map((tool) => {
      const shots = SHOTS[tool.id];
      if (!shots) {
        throw new Error(
          `[tools] stable tool ${tool.id} has no screenshot in SHOTS (src/content/tools.ts)`
        );
      }
      return {
        tool,
        shots,
        beta: BETA_CARD_IDS.includes(tool.id),
        featured: FEATURED_IDS.includes(tool.id),
      };
    }),
  ...listed
    .filter((tool) => tool.status === 'beta')
    .map((tool) => ({
      tool,
      shots: SHOTS[tool.id] ?? [],
      beta: true,
      featured: FEATURED_IDS.includes(tool.id),
    })),
];

/** The tool with `id`; tools.json is the one list of URLs. */
export function toolUrl(id: ToolId): string {
  const tool = TOOLS.find((entry) => entry.id === id);
  if (!tool) {
    throw new Error(`[tools] no tool with id ${id}`);
  }
  return tool.url;
}

/** A tool's card title and description in `copy`'s locale. */
export function toolCopy(
  copy: Copy,
  id: ToolId
): { name: string; body: string } {
  if (id === 'home') {
    throw new Error('[tools] the homepage has no card');
  }
  return copy.tools[id];
}
