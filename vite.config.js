import { defineConfig } from 'vite';
import { readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const areas = Object.fromEntries(readdirSync(resolve(import.meta.dirname, 'areas')).filter((f) => f.endsWith('.html')).map((f) => [`area-${f.replace('.html', '')}`, resolve(import.meta.dirname, 'areas', f)]));

const blog = Object.fromEntries(readdirSync(resolve(import.meta.dirname, 'blog')).filter((f) => f.endsWith('.html')).map((f) => [`blog-${f.replace('.html', '')}`, resolve(import.meta.dirname, 'blog', f)]));

const svcDir = resolve(import.meta.dirname, 'services');
const services = existsSync(svcDir) ? Object.fromEntries(readdirSync(svcDir).filter((f) => f.endsWith('.html')).map((f) => [`service-${f.replace('.html', '')}`, resolve(svcDir, f)])) : {};

export default defineConfig({
  base: '/northpeak-roofing/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    rollupOptions: { input: { main: resolve(import.meta.dirname, 'index.html'), notfound: resolve(import.meta.dirname, '404.html'), ...areas, ...blog, ...services } },
  },
});
