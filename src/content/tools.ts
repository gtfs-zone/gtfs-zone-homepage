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

export interface Shot {
  /** Folder of the app that took the shot, under SCREENSHOTS_BASE. */
  app: string;
  /** The tool the shot shows, for its alt text. */
  shows: ToolId;
  slug: string;
}

/**
 * The shot on each stable tool's card. viz-rt, diff and sites have no shots
 * of their own yet, so they show an editor shot until theirs are published.
 */
export const SHOTS: Partial<Record<ToolId, Shot>> = {
  edit: { app: 'edit', shows: 'edit', slug: '05-route-red' },
  'viz-rt': { app: 'edit', shows: 'edit', slug: '01-home-overview' },
  diff: { app: 'edit', shows: 'edit', slug: '31-feed-issues' },
  sites: { app: 'edit', shows: 'edit', slug: '19-timetable-cr' },
};

/** Every tool but the homepage itself. */
const listed = TOOLS.filter((tool) => tool.id !== 'home');

/** Stable tools, each with its card shot. Throws if one has none. */
export const stableTools: { tool: Tool; shot: Shot }[] = listed
  .filter((tool) => tool.status === 'stable')
  .map((tool) => {
    const shot = SHOTS[tool.id];
    if (!shot) {
      throw new Error(
        `[tools] stable tool ${tool.id} has no screenshot in SHOTS (src/content/tools.ts)`
      );
    }
    return { tool, shot };
  });

export const betaTools: Tool[] = listed.filter(
  (tool) => tool.status === 'beta'
);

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
