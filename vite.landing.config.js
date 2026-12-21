import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
export default defineConfig({
  plugins: [react()],
  server: { host: '0.0.0.0', allowedHosts: true },
  build: {
    outDir: 'spa-dist',
    emptyOutDir: true,
    rollupOptions: { input: resolve(process.cwd(), 'landing.html') }
  }
});
