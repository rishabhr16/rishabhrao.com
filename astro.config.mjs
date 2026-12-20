// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rishabhrao.com',
  // Astro 7 defaults compressHTML to 'jsx', which collapses whitespace between
  // inline elements and can glue words together. `true` is the classic, safe minifier.
  compressHTML: true,
});
