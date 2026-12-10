import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react(), {
    name: 'fontsource-woff2-only',
    enforce: 'pre',
    transform(code, id) {
      if (!id.replaceAll('\\', '/').includes('/node_modules/@fontsource/') || !id.split('?')[0].endsWith('.css')) return;
      return code.replace(/,\s*url\([^)]*\.woff\)\s*format\(['"]woff['"]\)/g, '');
    },
  }],
  build: { assetsInlineLimit: 0 },
  base: './',
  server: { host: '127.0.0.1' },
});
