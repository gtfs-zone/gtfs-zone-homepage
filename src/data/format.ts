// Numbers, dates and links as the locale writes them, as HTML-safe strings.

import { escapeHtml } from '../../node_modules/gtfs-zone-web-common/src/util/escape-html';
import { httpUrl } from './json';

export { escapeHtml };

/** Bytes as `4.8 MB` or `4,8 Mo`. */
export function formatBytes(bytes: number, lang: string): string {
  const [unit, scale] =
    bytes >= 1e6
      ? ['megabyte', 1e6]
      : bytes >= 1e3
        ? ['kilobyte', 1e3]
        : ['byte', 1];
  return new Intl.NumberFormat(lang, {
    style: 'unit',
    unit: unit as string,
    maximumFractionDigits: scale === 1e6 ? 1 : 0,
  }).format(bytes / (scale as number));
}

export function formatNumber(value: number, lang: string): string {
  return new Intl.NumberFormat(lang).format(value);
}

export function formatPercent(share: number, lang: string): string {
  return new Intl.NumberFormat(lang, { style: 'percent' }).format(share);
}

/** A YYYY-MM-DD date, or the text itself when it names no real day. */
export function formatDay(date: string, lang: string): string {
  const parsed = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(parsed.getTime())
    ? date
    : new Intl.DateTimeFormat(lang, {
        dateStyle: 'medium',
        timeZone: 'UTC',
      }).format(parsed);
}

export function formatTime(time: Date, lang: string): string {
  const shown = new Intl.DateTimeFormat(lang, {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(time);
  return `${shown} UTC`;
}

/** A link opening in a new tab; plain text when `url` is not http(s). */
export function externalLink(
  url: string,
  label: string = url,
  className = 'link link-primary'
): string {
  return httpUrl(url)
    ? `<a class="${className}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`
    : `<span>${escapeHtml(label)}</span>`;
}
