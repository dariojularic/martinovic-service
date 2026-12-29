// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Old URLs that moved; the build writes a page at each that forwards to the new one.
  redirects: {
    '/moebelmontage/kommoden-regale-sideboards': '/moebelmontage/kommoden-regale',
  },
});
