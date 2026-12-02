import {defineConfig} from 'vite';
import {readdirSync, copyFileSync, mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
export default defineConfig({
  base: './',
  esbuild: {jsx: 'automatic'},
  plugins: [{name: 'copy-sitemap', closeBundle() {copyFileSync('sitemap.xml', 'dist/sitemap.xml'); mkdirSync('dist/images', {recursive: true}); copyFileSync('images/preview.jpg', 'dist/images/preview.jpg');}}],
  build: {rollupOptions: {input: Object.fromEntries(readdirSync('.').filter(file => file.endsWith('.html')).map(file => [file.replace('.html', ''), resolve(file)]))}}
});
