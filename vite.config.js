import { defineConfig } from 'vite';

export default defineConfig({
  // Base public path (penting untuk deployment di subfolder jika perlu)
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});