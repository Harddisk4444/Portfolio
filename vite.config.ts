import { defineConfig, type Plugin } from 'vite';
import { CERTS } from './src/data/certs';
import { renderCertsSection } from './src/render/certsMarkup';
import {
  renderContactSection,
  renderFaqSection,
  renderHero,
  renderJourneySection,
  renderManifestoSection,
  renderNav,
  renderQuickBriefMarkup,
  renderStudioBreakSection,
  renderTracksSection,
  renderWorkSection
} from './src/render/markup';

const CSP =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";

function staticContent(): Plugin {
  const defaultFeatured = CERTS.find(c => c.featured)?.id ?? CERTS[0].id;
  const slots: Record<string, () => string> = {
    '<!--@nav-->': () => renderNav('th'),
    '<!--@hero-->': () => renderHero('th'),
    '<!--@manifesto-->': () => renderManifestoSection('th'),
    '<!--@journey-->': () => renderJourneySection('th'),
    '<!--@tracks-->': () => renderTracksSection('th', 'web'),
    '<!--@work-->': () => renderWorkSection('th'),
    '<!--@studio-break-->': () => renderStudioBreakSection('th'),
    '<!--@certs-->': () => renderCertsSection('th', false, 'all', defaultFeatured),
    '<!--@faq-->': () => renderFaqSection('th'),
    '<!--@contact-->': () => renderContactSection('th', 'web'),
    '<!--@quick-brief-->': () => renderQuickBriefMarkup('th', 'web')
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

function preloadThaiFont(): Plugin {
  return {
    name: 'ggsk-preload-font',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const files = Object.keys(ctx.bundle ?? {}).filter(f =>
          /(anuphan-thai-700|ibm-plex-sans-thai-thai-400).*\.woff2$/.test(f)
        );
        return files.map(font => ({
          tag: 'link',
          attrs: { rel: 'preload', href: `./${font}`, as: 'font', type: 'font/woff2', crossorigin: '' },
          injectTo: 'head' as const
        }));
      }
    }
  };
}

function inlineCriticalCss(): Plugin {
  return {
    name: 'ggsk-inline-css',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const bundle = ctx.bundle ?? {};
        for (const [fileName, chunk] of Object.entries(bundle)) {
          if (fileName.endsWith('.css') && chunk.type === 'asset' && typeof chunk.source === 'string') {
            const linkRe = new RegExp(`<link[^>]+href=["']\\.?\\/${fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["'][^>]*>`, 'i');
            if (linkRe.test(html)) {
              const fixedCss = chunk.source.replace(/url\(\.\.\/fonts\//g, 'url(./assets/fonts/');
              html = html.replace(linkRe, `<style>${fixedCss}</style>`);
              delete bundle[fileName];
            }
          }
        }
        // Move entry module script to end of <body> so critical head fonts paint first on Slow 4G
        const scriptMatch = html.match(/<script type="module"[^>]+src="[^"]+"[^>]*><\/script>/i);
        if (scriptMatch) {
          html = html.replace(scriptMatch[0], '').replace('</body>', `  ${scriptMatch[0]}\n</body>`);
        }
        return html;
      }
    }
  };
}

export default defineConfig({
  base: './',
  appType: 'mpa',
  plugins: [staticContent(), preloadThaiFont(), inlineCriticalCss()],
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
          if (/\.(woff2?|eot|ttf|otf)$/.test(name ?? '')) {
            return 'assets/fonts/[name]-[hash][extname]';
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
