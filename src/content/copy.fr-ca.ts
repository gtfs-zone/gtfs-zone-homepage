// The Canadian French catalog: copy.fr.ts with Quebec typography (no space
// before `;`, `?` and `!`) and the OQLF terms where France French differs.

import { canadianFrench, regional } from '../i18n/regional';
import { copy as fr } from './copy.fr';
import type { Copy } from './copy';

export const copy: Copy = regional(fr, canadianFrench, {
  openSource: {
    body: 'Chaque outil est sous licence AGPL-3.0-or-later et développé ouvertement sur GitHub. Hébergez-les vous-même, signalez un bogue ou proposez une demande de tirage.',
    newIssue: 'Signaler un bogue',
  },
});
