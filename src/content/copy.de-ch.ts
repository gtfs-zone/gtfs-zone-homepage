// The Swiss German catalog: copy.de.ts in Swiss Standard German, with `ss` for
// `ß`, guillemets for quotes, `’` as the thousands separator, and Swiss terms
// where they differ.

import { regional, swissGerman } from '../i18n/regional';
import { copy as de } from './copy.de';
import type { Copy } from './copy';

export const copy: Copy = regional(de, swissGerman, {
  gtfs: {
    body: 'Die General Transit Feed Specification ist ein offener, von der Community getragener Standard für Fahrgastinformationen. Über 10’000 Verkehrsunternehmen in mehr als 100 Ländern veröffentlichen GTFS, und jede grosse Routenplaner-App liest es.',
  },
});
