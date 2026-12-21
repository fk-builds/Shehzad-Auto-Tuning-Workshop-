import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = fileURLToPath(new URL('.', import.meta.url));
export default defineConfig({
  root: '.',
  resolve: { alias: { '@': here } },
  build: {
    outDir: 'site/generated',
    emptyOutDir: false,
    sourcemap: false,
    minify: 'esbuild',
    lib: {
      entry: resolve(here, 'src/admin-theme-widget.tsx'),
      name: 'AdminThemeWidget',
      formats: ['iife'],
      fileName: () => 'admin-theme.js',
    },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
});
