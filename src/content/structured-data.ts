// schema.org JSON-LD for the page head, expanded by the @jsonld pass in
// vite.config.ts once per locale: the site, the organization, and one
// WebApplication per stable tool. Names and descriptions come from the
// locale's catalog, URLs from tools.json.

import type { Copy } from './copy';
import { CONTACT_EMAIL, links } from './links';
import { stableTools, toolCopy } from './tools';

const SITE = 'https://gtfs.zone/';

// The apps' canonical URLs end in a slash; tools.json URLs do not.
const canonical = (href: string): string =>
  href.endsWith('/') ? href : `${href}/`;

const free = { '@type': 'Offer', price: '0', priceCurrency: 'USD' };

export function structuredData(copy: Copy, lang: string): object {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE}#website`,
        name: 'gtfs.zone',
        url: SITE,
        inLanguage: lang,
        publisher: { '@id': `${SITE}#org` },
      },
      {
        '@type': 'Organization',
        '@id': `${SITE}#org`,
        name: 'gtfs.zone',
        url: SITE,
        logo: `${SITE}logo.svg`,
        email: CONTACT_EMAIL,
        sameAs: [links.source],
      },
      ...stableTools.map(({ tool }) => ({
        '@type': 'WebApplication',
        name: toolCopy(copy, tool.id).name,
        description: toolCopy(copy, tool.id).body,
        alternateName: tool.host,
        url: canonical(tool.url),
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any',
        browserRequirements: copy.meta.requiresJs,
        isAccessibleForFree: true,
        offers: free,
        publisher: { '@id': `${SITE}#org` },
      })),
    ],
  };
}
