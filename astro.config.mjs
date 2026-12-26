import { defineConfig } from 'astro/config';

// TODO: isi `site` dengan domain resmi (dibutuhkan untuk canonical dan og:image).
export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
});
