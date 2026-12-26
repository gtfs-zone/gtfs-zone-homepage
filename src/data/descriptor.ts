// A dataset's datapackage.json: a Data Package, version 2, with this site's
// extra fields under `gtfs_zone` (https://gtfs.zone/data/format/). Published
// JSON is untrusted: a field of the wrong type reads as missing, and a
// malformed entry is left out.

import { count, httpUrl, isObject, object, text } from './json';

export interface PackageFile {
  path: string;
  url: string;
  /** The media type, or the format without one. */
  type?: string;
  bytes?: number;
  /** In English, whatever the page's language. */
  description?: string;
}

export interface PackageLink {
  name: string;
  url: string;
}

export interface Generator {
  name: string;
  version?: string;
  url?: string;
}

export interface PackageInfo {
  created?: Date;
  files: PackageFile[];
  licenses: { label: string; url?: string }[];
  sources: PackageLink[];
  /** The page or schema that explains the files. */
  documentation?: string;
  generators: Generator[];
}

const objects = (value: unknown): Record<string, unknown>[] =>
  Array.isArray(value) ? (value as unknown[]).filter(isObject) : [];

/**
 * A resource path as an address: an http(s) URL, or a path beside or below the
 * descriptor, as the standard requires.
 */
function resolvePath(path: string, base: string): string | undefined {
  if (httpUrl(path)) {
    return path;
  }
  if (/^[/~]|^[a-z][a-z0-9+.-]*:|\\/i.test(path)) {
    return undefined;
  }
  return path.split('/').includes('..') ? undefined : new URL(path, base).href;
}

/**
 * The package a document published at `url` describes. Throws when it is not
 * the Data Package named `name`.
 */
export function parseDescriptor(
  doc: unknown,
  url: string,
  name: string
): PackageInfo {
  if (!isObject(doc) || !Array.isArray(doc.resources) || doc.name !== name) {
    throw new Error(`${url}: not the Data Package ${name}`);
  }
  const created = new Date(text(doc.created) ?? NaN);
  const extra = object(doc.gtfs_zone);
  return {
    created: Number.isNaN(created.getTime()) ? undefined : created,
    files: objects(doc.resources).flatMap((raw) => {
      const path = text(raw.path);
      const target = path && resolvePath(path, url);
      return target
        ? [
            {
              path,
              url: target,
              type: text(raw.mediatype) ?? text(raw.format),
              bytes: count(raw.bytes),
              description: text(raw.description),
            },
          ]
        : [];
    }),
    licenses: objects(doc.licenses).flatMap((raw) => {
      const link = httpUrl(raw.path);
      const label = text(raw.title) ?? text(raw.name) ?? link;
      return label ? [{ label, url: link }] : [];
    }),
    sources: objects(doc.sources).flatMap((raw) => {
      const title = text(raw.title);
      const link = httpUrl(raw.path);
      return title && link ? [{ name: title, url: link }] : [];
    }),
    documentation: httpUrl(extra.documentation),
    generators: objects(extra.generators).flatMap((raw) => {
      const generator = text(raw.name);
      return generator
        ? [
            {
              name: generator,
              version: text(raw.version),
              url: httpUrl(raw.url),
            },
          ]
        : [];
    }),
  };
}
