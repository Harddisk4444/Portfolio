import { defineConfig, type Plugin } from 'vite';
import { CERTS } from './src/data/certs';
import {
  renderCertsSection,
  renderContactSection,
  renderHero,
  renderNav,
  renderProcessAndFaq,
  renderProjects,
  renderServices,
  renderStickyBar,
  renderTrustStrip
} from './src/render/markup';

const CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";

/**
 * Renders every content section into index.html at build (and dev) time so the
 * initial HTML is complete in Thai before any JavaScript runs (instant LCP, zero CLS).
 */
function staticContent(): Plugin {
  const slots: Record<string, () => string> = {
    '<!--@nav-->': () => renderNav('th'),
    '<!--@hero-->': () => renderHero('th'),
    '<!--@trust-->': () => renderTrustStrip('th'),
    '<!--@services-->': () => renderServices('th'),
    '<!--@projects-->': () => renderProjects('th', 'all'),
    '<!--@process-->': () => renderProcessAndFaq('th'),
    '<!--@certs-->': () => renderCertsSection('th', 'all', CERTS[0].id),
    '<!--@contact-->': () => renderContactSection('th'),
    '<!--@sticky-cta-->': () => renderStickyBar('th')
  };

  return {
    name: 'ggsk-static-content',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        for (const [slot, render] of Object.entries(slots)) {
          if (!html.includes(slot)) {
            throw new Error(`[static-content] missing slot ${slot} in index.html`);
          }
          html = html.replace(slot, render());
        }
        return html.replaceAll('{{cert-count}}', String(CERTS.length));
      }
    }
  };
}

export default defineConfig({
  base: './',
  appType: 'mpa',
  plugins: [staticContent()],
  esbuild: {
    drop: ['console', 'debugger']
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    minify: 'esbuild',
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: {
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: ({ name }) => {
          if (/\.(gif|jpe?g|png|svg|webp)$/.test(name ?? '')) {
            return 'assets/img/[name]-[hash][extname]';
          }
          if (/\.css$/.test(name ?? '')) {
            return 'assets/css/[name]-[hash][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        }
      }
    }
  },
  server: {
    port: 5173,
    headers: { 'Content-Security-Policy': CSP }
  }
});
