import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, dirname, resolve } from 'node:path'
import { ROUTES, renderPage, sitemapXml } from './seo.config.js'

// Production-only CSP meta tag. Not applied in dev: the dev server injects inline scripts (React Refresh).
// frame-ancestors / HSTS / X-Content-Type-Options can only be set as HTTP headers on the host.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", // inline style: framer-motion + Tailwind arbitrary values
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self' https://api.emailjs.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ')

const cspPlugin = {
  name: 'csp-meta',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
  ],
}

// Build-time prerender: one real HTML file per route (unique title, meta, JSON-LD, visible content),
// plus sitemap.xml and 404.html. The SPA still hydrates/replaces #root on load.
const seoPlugin = {
  name: 'seo-prerender',
  apply: 'build',
  closeBundle() {
    const dist = resolve('dist');
    const template = readFileSync(join(dist, 'index.html'), 'utf8');
    for (const route of ROUTES) {
      const out = route.path === '/' ? join(dist, 'index.html') : join(dist, route.path, 'index.html');
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, renderPage(template, route));
    }
    writeFileSync(join(dist, '404.html'), renderPage(template, ROUTES.find((r) => r.path === '/404')));
    writeFileSync(join(dist, 'sitemap.xml'), sitemapXml());
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), cspPlugin, seoPlugin],
})
