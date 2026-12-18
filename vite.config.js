import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-h3s2/
export default defineConfig({
  base: '/joye-h3s2/',
  server: {
    port: 5196,
    open: false
  },
  preview: {
    port: 4196
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
