// Reading fields from published JSON, which is untrusted: a value of the wrong
// type reads as missing.

export type Json = Record<string, unknown>;

export function isObject(value: unknown): value is Json {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function object(value: unknown): Json {
  return isObject(value) ? value : {};
}

export function text(value: unknown): string | undefined {
  return typeof value === 'string' && value !== '' ? value : undefined;
}

export function texts(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((v): v is string => text(v) !== undefined)
    : [];
}

export function count(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
    ? value
    : undefined;
}

/** An own property, so an id such as `constructor` finds nothing. */
export function own(map: Json, key: string): unknown {
  return Object.prototype.hasOwnProperty.call(map, key) ? map[key] : undefined;
}

/** `value` as an http(s) URL, or undefined for anything else. */
export function httpUrl(value: unknown): string | undefined {
  const raw = text(value);
  if (!raw) {
    return undefined;
  }
  try {
    const { protocol } = new URL(raw);
    return protocol === 'https:' || protocol === 'http:' ? raw : undefined;
  } catch {
    return undefined;
  }
}
