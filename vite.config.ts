import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root: '.',
  resolve: { alias: { '@': here } },
  build: {
    outDir: 'site/generated',
    emptyOutDir: true,
    sourcemap: false,
    minify: 'esbuild',
    lib: {
      entry: resolve(here, 'src/gallery-widget.tsx'),
      name: 'WorkshopGalleryWidget',
      formats: ['iife'],
      fileName: () => 'hanging-glass-gallery.js',
    },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
