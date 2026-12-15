#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const DIST = resolve('dist');
const SITE = 'https://ggsk.dev';
const failures = [];

function fail(msg) {
  failures.push(msg);
  console.error(`✘ ${msg}`);
}

const sitemapPath = join(DIST, 'sitemap.xml');
if (!existsSync(sitemapPath)) {
  fail('dist/sitemap.xml is missing');
  process.exit(1);
}

const sitemapXml = readFileSync(sitemapPath, 'utf8');
const locs = [...sitemapXml.matchAll(/<loc>(https:\/\/ggsk\.dev[^<]*)<\/loc>/g)].map(m => m[1]);
if (locs.length < 10) {
  fail(`Expected at least 10 URLs in sitemap.xml, found ${locs.length}`);
}

for (const loc of locs) {
  const relPath = loc.slice(SITE.length); // e.g. "/" or "/services/web/"
  const htmlPath = relPath === '/' ? join(DIST, 'index.html') : join(DIST, relPath.replace(/^\//, ''), 'index.html');
  if (!existsSync(htmlPath)) {
    fail(`Missing HTML file for sitemap URL ${loc} (expected ${htmlPath})`);
    continue;
  }

  const html = readFileSync(htmlPath, 'utf8');

  // 1. Title
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || titleMatch[1].trim().length < 20) {
    fail(`${relPath}: missing or too-short <title>`);
  }

  // 2. Meta description
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  if (!descMatch || descMatch[1].trim().length < 70) {
    fail(`${relPath}: missing or too-short meta description`);
  }

  // 3. Canonical matches sitemap exactly
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch || canonMatch[1] !== loc) {
    fail(`${relPath}: canonical "${canonMatch?.[1] ?? 'none'}" does not match sitemap "${loc}"`);
  }

  // 4. Exactly one <h1>
  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  if (h1Count !== 1) {
    fail(`${relPath}: expected 1 <h1>, found ${h1Count}`);
  }

  // 5. Valid JSON-LD
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (!ldMatches.length) {
    fail(`${relPath}: missing JSON-LD structured data`);
  } else {
    for (const m of ldMatches) {
      try {
        JSON.parse(m[1]);
      } catch (err) {
        fail(`${relPath}: invalid JSON-LD (${err.message})`);
      }
    }
  }

  // 6. Verify local image, font preload, and internal page links exist in dist
  const assetRefs = [
    ...[...html.matchAll(/<img[^>]+src="([^"]+)"/gi)].map(m => ({ kind: 'img', ref: m[1] })),
    ...[...html.matchAll(/<link[^>]+rel="preload"[^>]+href="([^"]+)"/gi)].map(m => ({ kind: 'preload', ref: m[1] })),
    ...[...html.matchAll(/<a[^>]+href="(\/[^"#?]*)"/gi)].map(m => ({ kind: 'link', ref: m[1] }))
  ];

  for (const { kind, ref } of assetRefs) {
    if (ref.startsWith('data:') || ref.startsWith('http://') || ref.startsWith('https://')) continue;
    let cleanRef = ref;
    if (cleanRef.startsWith('./')) {
      cleanRef = relPath === '/' ? `/${cleanRef.slice(2)}` : `${relPath}${cleanRef.slice(2)}`;
    }
    const target = cleanRef.endsWith('/')
      ? join(DIST, cleanRef.replace(/^\//, ''), 'index.html')
      : join(DIST, cleanRef.replace(/^\//, ''));
    if (!existsSync(target)) {
      fail(`${relPath}: broken ${kind} ref "${ref}" (missing ${target})`);
    }
  }

  // 7. No unwanted location leak
  if (/พิษณุโลก|Phitsanulok/i.test(html)) {
    fail(`${relPath}: found unwanted location text (พิษณุโลก/Phitsanulok)`);
  }

  console.log(`✔ ${relPath.padEnd(36)} title=${titleMatch?.[1].length ?? 0}ch · jsonld=${ldMatches.length}`);
}

for (const extra of ['robots.txt', 'llms.txt', 'CNAME']) {
  if (!existsSync(join(DIST, extra))) fail(`Missing dist/${extra}`);
}

if (failures.length) {
  console.error(`\n✘ SEO audit failed with ${failures.length} issue(s).`);
  process.exit(1);
}

console.log(`\n✔ SEO audit passed across all ${locs.length} canonical URLs with zero broken assets/links.`);
