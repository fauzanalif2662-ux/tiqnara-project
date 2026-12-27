import { defineConfig } from 'astro/config';

// Hanya untuk `astro dev`: saat CSS di file .astro berubah, HTML dan modul CSS
// di browser bisa tertinggal satu versi. Setelah semua file selesai ditulis,
// kompilasi ulang file yang berubah, kosongkan cache, lalu muat ulang browser.
const freshDevStyles = {
  name: 'fresh-dev-styles',
  apply: 'serve',
  configureServer(server) {
    const changed = new Set();
    let timer;
    const clear = () => {
      for (const env of Object.values(server.environments)) {
        env.moduleGraph.invalidateAll();
        env.runner?.clearCache?.();
      }
    };
    const refresh = async () => {
      const files = [...changed];
      changed.clear();
      clear();
      await Promise.allSettled(
        files
          .filter((file) => file.endsWith('.astro'))
          .map((file) => server.environments.ssr.transformRequest(file)),
      );
      clear();
      server.environments.client.hot.send({ type: 'full-reload' });
    };
    server.watcher.on('change', (file) => {
      if (!/\.(astro|css)$/.test(file)) return;
      changed.add(file);
      clearTimeout(timer);
      timer = setTimeout(refresh, 150);
    });
  },
};

// TODO: isi `site` dengan domain resmi (dibutuhkan untuk canonical dan og:image).
export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  vite: { plugins: [freshDevStyles] },
});
