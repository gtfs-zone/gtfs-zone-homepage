import { copy } from '../src/content/copy';
import { dataConfig } from '../src/content/data-pages';

/** The English pages' config, as the build writes it. */
export const config = dataConfig(copy, 'en', (page) => `/${page}`);
