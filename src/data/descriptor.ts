// A producer's dataset.json, version 1. Its rules are
// public/data/dataset.schema.json; tests hold this parser to the same required
// fields, but for `$schema`, which readers do not need. Unknown fields are
// ignored and a malformed entry is left out.

import { count, httpUrl, isObject, text } from './json';

export interface DatasetFile {
  path: string;
  url: string;
  type: string;
  bytes: number;
}

export interface DatasetInfo {
  id: string;
  modified: Date;
  files: DatasetFile[];
  /** An SPDX id or a URL. */
  license?: string;
  attribution: { name: string; url: string }[];
}

function parseFile(raw: unknown, base: string): DatasetFile | null {
  if (!isObject(raw)) {
    return null;
  }
  const path = text(raw.path);
  const type = text(raw.type);
  const bytes = count(raw.bytes);
  if (!path || !type || bytes === undefined) {
    return null;
  }
  let url: URL;
  try {
    url = new URL(path, base);
  } catch {
    return null;
  }
  // Paths are relative to the descriptor, so they never leave its host.
  if (url.origin !== new URL(base).origin) {
    return null;
  }
  return { path, url: url.href, type, bytes };
}

/**
 * The datasets a descriptor published at `url` describes, by id. Throws when
 * the document is not a version 1 descriptor.
 */
export function parseDescriptor(
  doc: unknown,
  url: string
): Map<string, DatasetInfo> {
  if (!isObject(doc) || doc.version !== 1 || !Array.isArray(doc.datasets)) {
    throw new Error(`${url}: not a version 1 dataset descriptor`);
  }
  const out = new Map<string, DatasetInfo>();
  for (const raw of doc.datasets as unknown[]) {
    if (!isObject(raw)) {
      continue;
    }
    const id = text(raw.id);
    const modified = new Date(text(raw.modified) ?? NaN);
    if (
      !id ||
      Number.isNaN(modified.getTime()) ||
      !Array.isArray(raw.files) ||
      !httpUrl(raw.source)
    ) {
      console.warn(`[data] ${url}: malformed dataset left out`, raw.id);
      continue;
    }
    const attribution = Array.isArray(raw.attribution) ? raw.attribution : [];
    out.set(id, {
      id,
      modified,
      files: raw.files
        .map((file) => parseFile(file, url))
        .filter((file) => file !== null),
      license: text(raw.license),
      attribution: attribution.filter(isObject).flatMap((credit) => {
        const name = text(credit.name);
        const link = httpUrl(credit.url);
        return name && link ? [{ name, url: link }] : [];
      }),
    });
  }
  return out;
}
