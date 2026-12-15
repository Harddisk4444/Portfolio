import { CERTS } from '../data/certs';
import { FAQS } from '../data/faq';
import { PROFILE } from '../data/profile';
import {
  GUIDE_SEO_PAGES,
  SEO_UPDATED_ISO,
  SERVICE_SEO_PAGES,
  SITE_URL,
  type GuideSeoPage,
  type ServiceSeoPage
} from '../data/seo';
import { TRACKS } from '../data/tracks';

const CSP_CONTENT =
  "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";

export interface SeoFontFiles {
  displayWoff2: string;
  bodyWoff2: string;
}

function esc(s: string): string {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function toRootAsset(path: string): string {
  if (path.startsWith('./')) return `/${path.slice(2)}`;
  if (path.startsWith('/')) return path;
  return `/${path}`;
}

function parseStartingBaht(priceText: string): string {
  const m = priceText.replace(/,/g, '').match(/(\d+)/);
  return m ? m[1] : '0';
}

function brandSvg(): string {
  return `<svg class="brand__mark" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#070B14"/><path d="M22 18L12 32L22 46" stroke="#60A5FA" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M42 18L52 32L42 46" stroke="#818CF8" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 16L29 48" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="32" r="4.5" fill="#2563EB"/></svg>`;
}

export function buildHomeJsonLd(): string {
  const offerCatalogItems = SERVICE_SEO_PAGES.map(svc => {
    const track = TRACKS.find(tr => tr.id === svc.trackId);
    const offers = (track?.tiers ?? []).map(tier => ({
      '@type': 'Offer',
      name: tier.name.th,
      description: tier.detail.th,
      priceCurrency: 'THB',
      price: parseStartingBaht(tier.price.th),
      url: `${SITE_URL}${svc.path}`,
      availability: 'https://schema.org/InStock'
    }));
    return {
      '@type': 'OfferCatalog',
      name: track?.tabLabel.th ?? svc.serviceType,
      url: `${SITE_URL}${svc.path}`,
      itemListElement: offers
    };
  });

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'ggsk.dev',
        alternateName: 'ณัฏฐชัย อัจฉริยากุล (ฮาร์ดดิสก์) — ggsk.dev',
        url: `${SITE_URL}/`,
        inLanguage: ['th', 'en']
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Nattachai Atchariyakul',
        alternateName: ['ณัฏฐชัย อัจฉริยากุล', 'ฮาร์ดดิสก์', 'Harddisk', 'ggsk'],
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/assets/images/avatar-disk.webp`,
        jobTitle: 'Freelance Web Developer, AI Automation Engineer, Video Editor & Roblox Luau Developer',
        email: `mailto:${PROFILE.links.email}`,
        knowsAbout: [
          'Website Development',
          'Web Applications',
          'AI Automation',
          'LINE Chatbot Integration',
          'Short-Form Video Editing',
          'Blender 3D Graphics',
          'Roblox Studio Luau Scripting',
          'Cybersecurity (ISC2 CC)'
        ],
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          name: 'ISC2 Certified in Cybersecurity (CC)',
          credentialCategory: 'certification',
          recognizedBy: { '@type': 'Organization', name: 'ISC2' }
        },
        sameAs: [
          PROFILE.links.fastworkUrl,
          PROFILE.links.facebookUrl,
          PROFILE.links.tiktokUrl,
          PROFILE.links.youtubeUrl,
          PROFILE.links.githubUrl
        ]
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#service`,
        name: 'ggsk.dev — รับทำเว็บไซต์ ระบบ AI ตัดต่อคลิป และเกม Roblox',
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/og-image.jpg`,
        priceRange: '฿450 - ฿14,900+',
        provider: { '@id': `${SITE_URL}/#person` },
        areaServed: ['TH', 'Worldwide'],
        availableLanguage: ['Thai', 'English'],
        serviceType: SERVICE_SEO_PAGES.map(s => s.serviceType),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'บริการฟรีแลนซ์ ggsk.dev',
          itemListElement: offerCatalogItems
        }
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: FAQS.map(item => ({
          '@type': 'Question',
          name: item.q.th,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a.th
          }
        }))
      }
    ]
  };

  return JSON.stringify(graph);
}

function buildSubpageCss(fonts: SeoFontFiles): string {
  const fontFaceCss = `
@font-face{font-family:'Anuphan';src:url('${fonts.displayWoff2}') format('woff2');font-weight:500 700;font-style:normal;font-display:swap;unicode-range:U+0E01-0E5B,U+200C-200D,U+25CC}
@font-face{font-family:'IBM Plex Sans Thai';src:url('${fonts.bodyWoff2}') format('woff2');font-weight:400 700;font-style:normal;font-display:swap;unicode-range:U+0E01-0E5B,U+200C-200D,U+25CC}`;

  return `${fontFaceCss}
:root{--canvas:#fff;--tint:#f5f7fc;--surface:#fff;--rule:#dfe5f2;--ink:#0a0f1e;--ink-2:#334155;--ink-muted:#475569;--primary:#1d4ed8;--primary-hover:#1e40af;--primary-soft:#eff4ff;--line:#067a39;--line-hover:#05662f;--dark:#070b14;--dark-surface:#10182b;--dark-rule:rgba(148,174,224,.18);--on-dark:#f8fafc;--on-dark-2:#cbd5e1;--font-display:'Anuphan','IBM Plex Sans Thai',system-ui,-apple-system,sans-serif;--font-body:'IBM Plex Sans Thai','Segoe UI',system-ui,-apple-system,sans-serif;--font-mono:ui-monospace,'Cascadia Mono',Consolas,monospace;--max-w:1040px;--pad-x:clamp(18px,4.5vw,44px)}
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--canvas);color:var(--ink);font-family:var(--font-body);font-size:16px;line-height:1.72;-webkit-font-smoothing:antialiased}
img{max-width:100%;height:auto;display:block}
a{color:var(--primary);text-decoration:none}
a:hover{text-decoration:underline}
.skip-link{position:absolute;left:-9999px;top:0;background:var(--primary);color:#fff;padding:10px 16px;font-weight:600;z-index:200}
.skip-link:focus{left:12px;top:12px;border-radius:10px}
.wrap{max-width:var(--max-w);margin:0 auto;padding:0 var(--pad-x)}
.topbar{position:sticky;top:0;z-index:80;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);border-bottom:1px solid var(--rule)}
.topbar__inner{max-width:var(--max-w);margin:0 auto;padding:12px var(--pad-x);display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.brand{display:inline-flex;align-items:center;gap:10px;color:var(--ink);font-family:var(--font-display);font-weight:700;font-size:18px;letter-spacing:-.02em}
.brand:hover{text-decoration:none}
.brand__mark{width:30px;height:30px;flex:0 0 auto}
.brand__tld{color:var(--primary)}
.nav{display:flex;align-items:center;gap:16px;flex-wrap:wrap;font-size:14.5px;font-weight:600}
.nav a:not(.btn){color:var(--ink-2)}
.nav a:not(.btn)[aria-current="page"]{color:var(--primary)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 18px;border-radius:999px;font-family:var(--font-body);font-size:15px;font-weight:700;border:1px solid transparent;cursor:pointer;text-decoration:none;transition:background .15s ease,transform .15s ease}
.btn:hover{text-decoration:none;transform:translateY(-1px)}
.btn-sm{padding:8px 14px;font-size:13.5px}
.btn-line{background:var(--line);color:#fff}
.btn-line:hover{background:var(--line-hover);color:#fff}
.btn-primary{background:var(--primary);color:#fff}
.btn-primary:hover{background:var(--primary-hover);color:#fff}
.btn-outline{background:#fff;color:var(--ink);border-color:var(--rule)}
.btn-outline:hover{border-color:var(--primary);color:var(--primary)}
.btn-dark-ghost{background:rgba(255,255,255,.07);color:#fff;border-color:var(--dark-rule)}
.btn-dark-ghost:hover{background:rgba(255,255,255,.14);color:#fff}
.breadcrumb{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13.5px;color:var(--ink-muted);margin:0 0 18px;padding:0;list-style:none}
.breadcrumb a{color:var(--ink-2)}
.hero{padding:44px 0 48px;background:linear-gradient(180deg,var(--tint) 0%,#fff 100%);border-bottom:1px solid var(--rule)}
.eyebrow{margin:0 0 10px;font-family:var(--font-mono);font-size:12.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--primary)}
h1{margin:0 0 16px;font-family:var(--font-display);font-size:clamp(28px,4.2vw,44px);line-height:1.22;letter-spacing:-.02em;color:var(--ink)}
h2{margin:0 0 14px;font-family:var(--font-display);font-size:clamp(22px,2.8vw,30px);line-height:1.3;letter-spacing:-.015em;color:var(--ink)}
h3{margin:0 0 8px;font-family:var(--font-display);font-size:18.5px;line-height:1.35;color:var(--ink)}
.lede{margin:0 0 24px;font-size:17px;color:var(--ink-2);max-width:74ch}
.cta-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.meta-row{display:flex;flex-wrap:wrap;gap:14px;font-size:13.5px;color:var(--ink-muted);margin-bottom:18px}
.section{padding:48px 0}
.section--tint{background:var(--tint);border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}
.section--dark{background:var(--dark);color:var(--on-dark)}
.section--dark h2,.section--dark h3{color:var(--on-dark)}
.section--dark .eyebrow{color:#60a5fa}
.section--dark p{color:var(--on-dark-2)}
.tier-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;margin-top:20px}
.tier-card{background:var(--dark-surface);border:1px solid var(--dark-rule);border-radius:16px;padding:22px;display:flex;flex-direction:column;gap:10px}
.tier-price{font-family:var(--font-display);font-size:24px;font-weight:700;color:#60a5fa;margin:0}
.tier-days{display:inline-block;font-family:var(--font-mono);font-size:12.5px;color:#cbd5e1;background:rgba(255,255,255,.07);padding:3px 10px;border-radius:999px;align-self:flex-start}
.tier-detail{margin:0;font-size:14.5px;color:var(--on-dark-2)}
.note-box{margin-top:20px;padding:16px 18px;border-radius:12px;background:rgba(37,99,235,.14);border:1px solid rgba(96,165,250,.3);font-size:14.5px;color:#e2e8f0}
.gallery-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px;margin-top:22px}
.shot-card{margin:0;background:#fff;border:1px solid var(--rule);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}
.shot-card__media{aspect-ratio:16/10;background:#0d1322;overflow:hidden}
.shot-card__media img{width:100%;height:100%;object-fit:cover}
.shot-card__media img.is-contain{object-fit:contain;padding:10px;background:#0b1120}
.shot-card figcaption{padding:14px 16px;font-size:14px;color:var(--ink-2)}
.shot-badge{display:inline-block;margin-bottom:6px;font-family:var(--font-mono);font-size:11.5px;font-weight:700;color:var(--primary);background:var(--primary-soft);padding:2px 8px;border-radius:999px}
.two-col{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:24px;margin-top:18px}
.card{background:#fff;border:1px solid var(--rule);border-radius:16px;padding:22px}
.check-list{margin:12px 0 0;padding-left:20px;color:var(--ink-2)}
.check-list li{margin-bottom:8px}
.steps-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin-top:18px}
.step-num{font-family:var(--font-mono);font-size:13px;font-weight:700;color:var(--primary);margin:0 0 6px}
.faq-list{display:grid;gap:12px;margin-top:18px}
.faq-item{background:#fff;border:1px solid var(--rule);border-radius:14px;padding:16px 20px}
.faq-item summary{cursor:pointer;font-family:var(--font-display);font-weight:700;font-size:16.5px;color:var(--ink);list-style:none}
.faq-item summary::-webkit-details-marker{display:none}
.faq-item p{margin:10px 0 0;color:var(--ink-2);font-size:15px}
.cross-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-top:18px}
.cross-card{display:block;padding:18px;border-radius:14px;background:#fff;border:1px solid var(--rule);color:var(--ink)}
.cross-card:hover{border-color:var(--primary);text-decoration:none}
.cross-card strong{display:block;font-family:var(--font-display);font-size:16px;margin-bottom:4px}
.cross-card span{font-size:13.5px;color:var(--ink-muted)}
.article-body{max-width:780px}
.article-body section{margin-top:30px}
.article-body p{color:var(--ink-2);margin:0 0 14px}
.article-body ul{color:var(--ink-2);padding-left:22px;margin:0 0 16px}
.article-body li{margin-bottom:8px}
.data-table-wrap{overflow-x:auto;margin:16px 0 20px;border:1px solid var(--rule);border-radius:12px}
table{width:100%;border-collapse:collapse;font-size:14.5px;background:#fff}
th,td{padding:12px 14px;text-align:left;border-bottom:1px solid var(--rule)}
th{background:var(--tint);font-family:var(--font-display);font-weight:700;color:var(--ink)}
tr:last-child td{border-bottom:0}
.cta-banner{margin-top:32px;padding:26px;border-radius:18px;background:var(--dark);color:var(--on-dark);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px}
.cta-banner h2{color:#fff;font-size:22px;margin:0 0 6px}
.cta-banner p{color:var(--on-dark-2);margin:0;font-size:15px;max-width:56ch}
.site-footer{border-top:1px solid var(--rule);padding:28px 0;background:#fff;font-size:14px;color:var(--ink-muted)}
.footer-grid{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;align-items:center}
.footer-links{display:flex;flex-wrap:wrap;gap:14px}
.footer-links a{color:var(--ink-2)}
`;
}

function renderShell(opts: {
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd: object;
  bodyHtml: string;
  fonts: SeoFontFiles;
  currentPath: string;
  ogType?: 'website' | 'article';
}): string {
  const canonicalUrl = `${SITE_URL}${opts.canonicalPath}`;
  const css = buildSubpageCss(opts.fonts);

  const navItems = [
    { href: '/', label: 'หน้าแรก' },
    { href: '/services/web/', label: 'ทำเว็บ' },
    { href: '/services/ai/', label: 'AI & Bot' },
    { href: '/services/video/', label: 'ตัดต่อคลิป' },
    { href: '/services/roblox/', label: 'Roblox' },
    { href: '/guides/', label: 'คู่มือจ้างงาน' }
  ];

  const navHtml = navItems
    .map(
      item =>
        `<a href="${item.href}"${opts.currentPath === item.href ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP_CONTENT}">
<link rel="preload" href="${opts.fonts.displayWoff2}" as="font" type="font/woff2" crossorigin>
<title>${esc(opts.title)}</title>
<meta name="description" content="${esc(opts.description)}">
<link rel="canonical" href="${canonicalUrl}">
<meta name="robots" content="index, follow">
<meta name="author" content="Nattachai Atchariyakul">
<meta name="theme-color" content="#FFFFFF">
<meta property="og:type" content="${opts.ogType ?? 'website'}">
<meta property="og:locale" content="th_TH">
<meta property="og:site_name" content="ggsk.dev">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:title" content="${esc(opts.title)}">
<meta property="og:description" content="${esc(opts.description)}">
<meta property="og:image" content="${SITE_URL}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(opts.title)}">
<meta name="twitter:description" content="${esc(opts.description)}">
<meta name="twitter:image" content="${SITE_URL}/og-image.jpg">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<style>${css}</style>
<script type="application/ld+json">${JSON.stringify(opts.jsonLd)}</script>
</head>
<body>
<a class="skip-link" href="#main">ข้ามไปยังเนื้อหาหลัก</a>
<header class="topbar">
  <div class="topbar__inner">
    <a class="brand" href="/" aria-label="ggsk.dev หน้าแรก">${brandSvg()}<span>ggsk<span class="brand__tld">.dev</span></span></a>
    <nav class="nav" aria-label="เมนูหลัก">
      ${navHtml}
      <a class="btn btn-line btn-sm" href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">ทัก LINE</a>
    </nav>
  </div>
</header>
<main id="main">${opts.bodyHtml}</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <p style="margin:0">ggsk.dev · ณัฏฐชัย อัจฉริยากุล (ฮาร์ดดิสก์) · ISC2 CC · ${CERTS.length} ใบรับรอง · ปลอด Tracker</p>
    <nav class="footer-links" aria-label="ลิงก์บริการและติดต่อ">
      <a href="/services/web/">รับทำเว็บไซต์</a>
      <a href="/services/ai/">รับทำ AI</a>
      <a href="/services/video/">รับตัดต่อคลิป</a>
      <a href="/services/roblox/">รับทำ Roblox</a>
      <a href="/guides/">คู่มือจ้างงาน</a>
      <a href="${PROFILE.links.fastworkUrl}" target="_blank" rel="noopener noreferrer">Fastwork (${PROFILE.links.fastworkHandle})</a>
      <a href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">LINE: ${PROFILE.links.lineId}</a>
    </nav>
  </div>
</footer>
</body>
</html>`;
}

export function renderServiceSeoPage(svc: ServiceSeoPage, fonts: SeoFontFiles): string {
  const track = TRACKS.find(tr => tr.id === svc.trackId);
  const relatedGuide = GUIDE_SEO_PAGES.find(g => g.slug === svc.relatedGuideSlug);
  const otherServices = SERVICE_SEO_PAGES.filter(s => s.slug !== svc.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ggsk.dev', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: track?.tabLabel.th ?? svc.serviceType, item: `${SITE_URL}${svc.path}` }
        ]
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}${svc.path}#service`,
        name: svc.h1,
        serviceType: svc.serviceType,
        description: svc.description,
        url: `${SITE_URL}${svc.path}`,
        areaServed: ['TH', 'Worldwide'],
        provider: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          name: 'Nattachai Atchariyakul',
          alternateName: 'ณัฏฐชัย อัจฉริยากุล (ฮาร์ดดิสก์)',
          url: `${SITE_URL}/`
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `แพ็กเกจ${track?.tabLabel.th ?? ''}`,
          itemListElement: (track?.tiers ?? []).map(tier => ({
            '@type': 'Offer',
            name: tier.name.th,
            description: tier.detail.th,
            priceCurrency: 'THB',
            price: parseStartingBaht(tier.price.th),
            availability: 'https://schema.org/InStock',
            url: `${SITE_URL}${svc.path}`
          }))
        }
      },
      {
        '@type': 'FAQPage',
        mainEntity: svc.faqs.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      }
    ]
  };

  const tiersHtml = (track?.tiers ?? [])
    .map(
      tier => `
      <article class="tier-card">
        <h3>${esc(tier.name.th)}</h3>
        <p class="tier-price">${esc(tier.price.th)}</p>
        <span class="tier-days">ระยะเวลา ${esc(tier.days.th)}</span>
        <p class="tier-detail">${esc(tier.detail.th)}</p>
      </article>`
    )
    .join('');

  const slidesHtml = (track?.proof.slides ?? [])
    .map(
      slide => `
      <figure class="shot-card">
        <div class="shot-card__media">
          <img src="${esc(toRootAsset(slide.src))}" alt="${esc(slide.alt.th)}" width="${slide.width}" height="${slide.height}" loading="lazy" decoding="async" class="${slide.fit === 'contain' ? 'is-contain' : ''}">
        </div>
        <figcaption>
          ${slide.badge ? `<span class="shot-badge">${esc(slide.badge)}</span><br>` : ''}
          ${esc(slide.caption.th)}
        </figcaption>
      </figure>`
    )
    .join('');

  const bodyHtml = `
  <section class="hero">
    <div class="wrap">
      <ol class="breadcrumb" aria-label="Breadcrumb">
        <li><a href="/">หน้าแรก ggsk.dev</a></li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">${esc(track?.tabLabel.th ?? svc.serviceType)}</li>
      </ol>
      <p class="eyebrow">${esc(svc.eyebrow)}</p>
      <h1>${esc(svc.h1)}</h1>
      <p class="lede">${esc(svc.heroLede)}</p>
      <div class="cta-row">
        <a class="btn btn-line" href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">ทัก LINE ประเมินราคาฟรี (${PROFILE.links.lineId})</a>
        <a class="btn btn-primary" href="${PROFILE.links.fastworkUrl}" target="_blank" rel="noopener noreferrer">จ้างผ่าน Fastwork (${PROFILE.links.fastworkHandle})</a>
        <a class="btn btn-outline" href="${PROFILE.links.messengerUrl}" target="_blank" rel="noopener noreferrer">ทัก Facebook Messenger</a>
      </div>
    </div>
  </section>

  <section class="section section--dark" id="pricing">
    <div class="wrap">
      <p class="eyebrow">TRANSPARENT PRICING</p>
      <h2>แพ็กเกจและราคาเริ่มต้น (${esc(track?.tabLabel.th ?? '')})</h2>
      <p style="margin:0;max-width:68ch">${esc(track?.summary.th ?? '')}</p>
      <div class="tier-grid">${tiersHtml}</div>
      ${track?.includedNote.th ? `<div class="note-box">${esc(track.includedNote.th)} · <strong>ปรึกษาและประเมินราคาฟรีก่อนเริ่มงานครับ</strong></div>` : ''}
    </div>
  </section>

  <section class="section" id="proof">
    <div class="wrap">
      <p class="eyebrow">REAL SHIPPED WORK</p>
      <h2>ตัวอย่างผลงานจริงที่ใช้งานอยู่</h2>
      <p class="lede" style="margin-bottom:0">${esc(track?.proof.caption.th ?? '')}</p>
      <div class="gallery-grid">${slidesHtml}</div>
    </div>
  </section>

  <section class="section section--tint">
    <div class="wrap">
      <div class="two-col">
        <div class="card">
          <p class="eyebrow">WHAT YOU GET</p>
          <h2>สิ่งที่ได้รับในทุกงาน</h2>
          <ul class="check-list">${svc.deliverables.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
        </div>
        <div class="card">
          <p class="eyebrow">BEST FIT</p>
          <h2>เหมาะกับใครบ้าง?</h2>
          <ul class="check-list">${svc.idealFor.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
        </div>
      </div>

      <div style="margin-top:34px">
        <p class="eyebrow">HOW WE WORK</p>
        <h2>ขั้นตอนการทำงานแบบคุยตรง ไม่มีคนกลาง</h2>
        <div class="steps-grid">
          ${svc.processSteps
            .map(
              st => `
              <div class="card">
                <p class="step-num">STEP ${esc(st.step)}</p>
                <h3>${esc(st.title)}</h3>
                <p style="margin:0;color:var(--ink-2);font-size:14.5px">${esc(st.detail)}</p>
              </div>`
            )
            .join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="faq">
    <div class="wrap">
      <p class="eyebrow">FAQ</p>
      <h2>คำถามที่พบบ่อยก่อนจ้างงาน</h2>
      <div class="faq-list">
        ${svc.faqs
          .map(
            (f, idx) => `
          <details class="faq-item"${idx === 0 ? ' open' : ''}>
            <summary>${esc(f.q)}</summary>
            <p>${esc(f.a)}</p>
          </details>`
          )
          .join('')}
      </div>

      ${
        relatedGuide
          ? `<div class="cta-banner">
              <div>
                <p class="eyebrow" style="color:#60a5fa;margin-bottom:6px">RECOMMENDED GUIDE</p>
                <h2>${esc(relatedGuide.h1)}</h2>
                <p>${esc(relatedGuide.summary)}</p>
              </div>
              <a class="btn btn-primary" href="${relatedGuide.path}">อ่านคู่มือเตรียมตัว →</a>
            </div>`
          : ''
      }
    </div>
  </section>

  <section class="section section--tint">
    <div class="wrap">
      <p class="eyebrow">OTHER SERVICES</p>
      <h2>บริการสายอื่นของ ggsk.dev</h2>
      <div class="cross-grid">
        ${otherServices
          .map(other => {
            const otr = TRACKS.find(tr => tr.id === other.trackId);
            return `<a class="cross-card" href="${other.path}">
              <strong>${esc(otr?.tabLabel.th ?? other.serviceType)}</strong>
              <span>เริ่มต้น ฿${other.startingPriceThb.toLocaleString('en-US')} · ดูรายละเอียด →</span>
            </a>`;
          })
          .join('')}
        <a class="cross-card" href="/#certs">
          <strong>ความน่าเชื่อถือ & ใบรับรอง (${CERTS.length} ใบ)</strong>
          <span>ISC2 CC, NCSA Thailand, Google & AttackIQ →</span>
        </a>
      </div>
    </div>
  </section>`;

  return renderShell({
    title: svc.title,
    description: svc.description,
    canonicalPath: svc.path,
    jsonLd,
    bodyHtml,
    fonts,
    currentPath: svc.path,
    ogType: 'website'
  });
}

export function renderGuidesHubPage(fonts: SeoFontFiles): string {
  const path = '/guides/';
  const title = 'คู่มือเตรียมตัวและเช็กราคาก่อนจ้างทำเว็บ AI ตัดต่อคลิป และ Roblox | ggsk.dev';
  const description =
    'รวมบทความคู่มือเตรียมตัวก่อนจ้างฟรีแลนซ์ภาษาไทย: เช็กราคาทำเว็บไซต์, ทำ LINE Chatbot AI จาก PDF, เตรียมไฟล์ตัดต่อ Reels/TikTok และวิธีเช็กงานสคริปต์ Roblox กันโกง';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ggsk.dev', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'คู่มือจ้างงาน', item: `${SITE_URL}${path}` }
        ]
      },
      {
        '@type': 'CollectionPage',
        name: title,
        description,
        url: `${SITE_URL}${path}`,
        inLanguage: 'th',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: GUIDE_SEO_PAGES.map((g, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${SITE_URL}${g.path}`,
            name: g.h1
          }))
        }
      }
    ]
  };

  const bodyHtml = `
  <section class="hero">
    <div class="wrap">
      <ol class="breadcrumb" aria-label="Breadcrumb">
        <li><a href="/">หน้าแรก ggsk.dev</a></li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">คู่มือจ้างงาน</li>
      </ol>
      <p class="eyebrow">BUYER GUIDES & PRICING CHECKLISTS</p>
      <h1>คู่มือเตรียมตัวและเช็กราคาก่อนจ้างงานเว็บ AI ตัดต่อคลิป และ Roblox</h1>
      <p class="lede">เขียนจากประสบการณ์รับงานจริง เพื่อให้คุณรู้เรตราคา สิ่งที่ควรเตรียม และจุดที่ต้องเช็กก่อนจ้างงาน ไม่ว่าจะจ้างกับผมหรือทีมอื่นก็ตามครับ</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap">
      <div class="two-col">
        ${GUIDE_SEO_PAGES.map(
          g => `
          <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px">
            <div>
              <p class="eyebrow">${esc(g.eyebrow)} · ${esc(g.readTime)}</p>
              <h2 style="font-size:21px;margin-bottom:10px"><a href="${g.path}" style="color:var(--ink)">${esc(g.h1)}</a></h2>
              <p style="margin:0;color:var(--ink-2);font-size:15px">${esc(g.summary)}</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
              <a class="btn btn-primary btn-sm" href="${g.path}">อ่านคู่มือฉบับเต็ม →</a>
              <a class="btn btn-outline btn-sm" href="${g.relatedServicePath}">ดูแพ็กเกจบริการ</a>
            </div>
          </article>`
        ).join('')}
      </div>
    </div>
  </section>`;

  return renderShell({
    title,
    description,
    canonicalPath: path,
    jsonLd,
    bodyHtml,
    fonts,
    currentPath: path
  });
}

export function renderGuideSeoPage(guide: GuideSeoPage, fonts: SeoFontFiles): string {
  const otherGuides = GUIDE_SEO_PAGES.filter(g => g.slug !== guide.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'ggsk.dev', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'คู่มือจ้างงาน', item: `${SITE_URL}/guides/` },
          { '@type': 'ListItem', position: 3, name: guide.h1, item: `${SITE_URL}${guide.path}` }
        ]
      },
      {
        '@type': 'Article',
        headline: guide.h1,
        description: guide.description,
        url: `${SITE_URL}${guide.path}`,
        image: `${SITE_URL}/og-image.jpg`,
        datePublished: guide.publishedIso,
        dateModified: guide.updatedIso,
        inLanguage: 'th',
        author: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          name: 'Nattachai Atchariyakul',
          alternateName: 'ณัฏฐชัย อัจฉริยากุล (ฮาร์ดดิสก์)',
          url: `${SITE_URL}/`
        },
        publisher: {
          '@type': 'Person',
          name: 'ggsk.dev',
          url: `${SITE_URL}/`
        }
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      }
    ]
  };

  const sectionsHtml = guide.sections
    .map(sec => {
      const pHtml = sec.paragraphs.map(p => `<p>${esc(p)}</p>`).join('');
      const bHtml = sec.bullets?.length
        ? `<ul>${sec.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>`
        : '';
      const tHtml = sec.table
        ? `<div class="data-table-wrap"><table><thead><tr>${sec.table.headers
            .map(h => `<th>${esc(h)}</th>`)
            .join('')}</tr></thead><tbody>${sec.table.rows
            .map(row => `<tr>${row.map(cell => `<td>${esc(cell)}</td>`).join('')}</tr>`)
            .join('')}</tbody></table></div>`
        : '';
      return `<section><h2>${esc(sec.heading)}</h2>${pHtml}${bHtml}${tHtml}</section>`;
    })
    .join('');

  const bodyHtml = `
  <section class="hero">
    <div class="wrap">
      <ol class="breadcrumb" aria-label="Breadcrumb">
        <li><a href="/">หน้าแรก ggsk.dev</a></li>
        <li aria-hidden="true">/</li>
        <li><a href="/guides/">คู่มือจ้างงาน</a></li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">${esc(guide.eyebrow)}</li>
      </ol>
      <p class="eyebrow">${esc(guide.eyebrow)}</p>
      <h1>${esc(guide.h1)}</h1>
      <div class="meta-row">
        <span>เขียนโดย ณัฏฐชัย อัจฉริยากุล (ฮาร์ดดิสก์)</span>
        <span>·</span>
        <span>อัปเดต ${esc(guide.updatedIso)}</span>
        <span>·</span>
        <span>${esc(guide.readTime)}</span>
      </div>
      <p class="lede" style="margin-bottom:0">${esc(guide.summary)}</p>
    </div>
  </section>

  <section class="section">
    <div class="wrap article-body">
      ${sectionsHtml}

      <section>
        <h2>คำถามที่พบบ่อย</h2>
        <div class="faq-list">
          ${guide.faqs
            .map(
              (f, idx) => `
            <details class="faq-item"${idx === 0 ? ' open' : ''}>
              <summary>${esc(f.q)}</summary>
              <p>${esc(f.a)}</p>
            </details>`
            )
            .join('')}
        </div>
      </section>

      <div class="cta-banner">
        <div>
          <p class="eyebrow" style="color:#60a5fa;margin-bottom:6px">READY TO SCOPE?</p>
          <h2>อยากให้ช่วยประเมินราคาหรืองานของคุณฟรี?</h2>
          <p>แค่ส่งโจทย์คร่าวๆ มาทาง LINE หรือดูรายละเอียดแพ็กเกจและผลงานจริงในหน้าบริการได้เลยครับ</p>
        </div>
        <div class="cta-row">
          <a class="btn btn-primary" href="${guide.relatedServicePath}">${esc(guide.relatedServiceLabel)}</a>
          <a class="btn btn-line" href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">ทัก LINE (${PROFILE.links.lineId})</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section--tint">
    <div class="wrap">
      <p class="eyebrow">MORE GUIDES</p>
      <h2>คู่มือจ้างงานเรื่องอื่นที่น่าสนใจ</h2>
      <div class="cross-grid">
        ${otherGuides
          .map(
            og => `<a class="cross-card" href="${og.path}">
            <strong>${esc(og.h1)}</strong>
            <span>${esc(og.readTime)} · อ่านต่อ →</span>
          </a>`
          )
          .join('')}
      </div>
    </div>
  </section>`;

  return renderShell({
    title: guide.title,
    description: guide.description,
    canonicalPath: guide.path,
    jsonLd,
    bodyHtml,
    fonts,
    currentPath: guide.path,
    ogType: 'article'
  });
}

export function buildSitemapXml(): string {
  const urls: { loc: string; changefreq: string; priority: string }[] = [
    { loc: `${SITE_URL}/`, changefreq: 'weekly', priority: '1.0' },
    ...SERVICE_SEO_PAGES.map(s => ({
      loc: `${SITE_URL}${s.path}`,
      changefreq: 'weekly',
      priority: s.slug === 'web' || s.slug === 'ai' ? '0.95' : '0.90'
    })),
    { loc: `${SITE_URL}/guides/`, changefreq: 'weekly', priority: '0.85' },
    ...GUIDE_SEO_PAGES.map(g => ({
      loc: `${SITE_URL}${g.path}`,
      changefreq: 'monthly',
      priority: '0.80'
    }))
  ];

  const items = urls
    .map(
      u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${SEO_UPDATED_ISO}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>
`;
}
