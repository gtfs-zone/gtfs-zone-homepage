// Entry point: the theme toggle and the language switcher. The page itself is
// static HTML rendered at build time.

import './styles/main.css';
import { ThemeController } from '../node_modules/gtfs-zone-web-common/src/ui/theme-controller';
import { initLocaleToggle } from './i18n/preference';

new ThemeController().initialize();
initLocaleToggle();

if (document.getElementById('data-config')) {
  void import('./data/main');
}
