import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  // the web game is index.html + src/ only: keep the dev server from scanning or watching the Android
  // project (Gradle writes thousands of files, and copies of index.html, into android/ during a build)
  optimizeDeps: { entries: ['index.html'] },
  server: { watch: { ignored: ['**/android/**', '**/dist/**', '**/data/work/**'] } },
});
