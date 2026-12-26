import { vitestPreset } from 'gtfs-zone-web-common/testing/vitest-preset.js';

// Not on top of vite.config.ts: its build plugins fetch screenshots.
export default vitestPreset();
