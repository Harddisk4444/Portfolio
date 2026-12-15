import { sanitizeHTML } from '../core/security';
import { PROFILE } from '../data/profile';
import type { GallerySlide } from '../data/gallery';
import { TRACKS, type BuyerTrack, type TrackId } from '../data/tracks';
import { GUIDE_LINKS, SERVICE_LINKS } from '../data/seoLinks';
import { FAQS } from '../data/faq';
import {
  HERO_KEYWORDS,
  HERO_PHRASES,
  JOURNEY_CARDS,
  MANIFESTO_TOKENS,
  STUDIO_METRICS,
  UI,
  t
} from '../data/i18n';
import type { Lang } from '../data/types';

function renderBrandSvg(): string {
  return `
    <svg class="brand__mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#070B14"/>
      <path d="M22 18L12 32L22 46" stroke="#60A5FA" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M42 18L52 32L42 46" stroke="#818CF8" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M35 16L29 48" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
      <circle cx="32" cy="32" r="4.5" fill="#2563EB"/>
    </svg>`;
}

export function renderNav(lang: Lang): string {
  return `
    <div class="topbar__inner">
      <a class="brand" href="#top" aria-label="ggsk.dev home">
        ${renderBrandSvg()}
        <span class="brand__text">ggsk<span class="brand__tld">.dev</span></span>
      </a>
      <nav class="topbar__links" aria-label="${lang === 'th' ? 'เมนูหลัก' : 'Primary navigation'}">
        <a href="#journey">${t(UI.navTracks, lang)}</a>
        <a href="#work">${t(UI.navWork, lang)}</a>
        <a href="#certs">${t(UI.navCerts, lang)}</a>
        <a href="/guides/">${lang === 'th' ? 'คู่มือจ้างงาน' : 'Guides'}</a>
        <a href="#contact">${t(UI.navContact, lang)}</a>
      </nav>
      <div class="topbar__actions">
        <button
          type="button"
          class="icon-pill-btn"
          data-sound-toggle
          aria-pressed="false"
          aria-label="${sanitizeHTML(t(UI.soundToggleLabel, lang))}"
          title="${sanitizeHTML(t(UI.soundToggleLabel, lang))}">
          <svg class="snd-on" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 8a5 5 0 0 1 0 8"/>
            <path d="M17.7 5a9 9 0 0 1 0 14"/>
            <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"/>
          </svg>
          <svg class="snd-off" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"/>
            <path d="M16 10l4 4m0 -4l-4 4"/>
          </svg>
        </button>
        <button type="button" class="lang-btn" id="lang-toggle" aria-label="${lang === 'th' ? 'Switch to English' : 'สลับเป็นภาษาไทย'}">
          <span class="${lang === 'th' ? 'is-active' : ''}">TH</span>
          <span aria-hidden="true">/</span>
          <span class="${lang === 'en' ? 'is-active' : ''}">EN</span>
        </button>
        <a class="btn btn-line btn-sm topbar__line-btn" href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">LINE</a>
        <details class="nav-mobile">
          <summary>${t(UI.navMenu, lang)}</summary>
          <nav class="nav-mobile__panel" aria-label="${lang === 'th' ? 'เมนูมือถือ' : 'Mobile navigation'}">
            <a href="#journey">${t(UI.navTracks, lang)}</a>
            <a href="#work">${t(UI.navWork, lang)}</a>
            <a href="#certs">${t(UI.navCerts, lang)}</a>
            <a href="/guides/">${lang === 'th' ? 'คู่มือจ้างงาน' : 'Hiring Guides'}</a>
            <a href="#contact">${t(UI.navContact, lang)}</a>
            <a href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">LINE: ${PROFILE.links.lineId}</a>
          </nav>
        </details>
      </div>
    </div>`;
}

export function renderHero(lang: Lang): string {
  const phrases = HERO_PHRASES[lang];
  const streamItems = HERO_KEYWORDS.map(k => `<li>${sanitizeHTML(k)}</li>`).join('');

  return `
    <div class="hero-stream" aria-hidden="true">
      <ul class="hero-stream__track">${streamItems}</ul>
    </div>

    <div class="wrap hero__grid">
      <div class="hero__copy">
        <p class="hero__status">
          <span class="status-dot" aria-hidden="true"></span>
          <span>${t(UI.heroStatus, lang)}</span>
        </p>
        <h1 class="hero__title">
          <span class="sr-only">${sanitizeHTML(t(PROFILE.heroTitle, lang))}</span>
          <span class="hero__title-line" aria-hidden="true">${t(UI.heroLeadLine, lang)}</span>
          <span class="hero__rot-wrap" aria-hidden="true">
            <span class="hero__rot" data-hero-rotator data-phrases="${sanitizeHTML(JSON.stringify(phrases))}">${sanitizeHTML(phrases[0])}</span>
          </span>
        </h1>
        <p class="hero__lede">${t(PROFILE.heroSub, lang)}</p>

        <div class="hero__ctas">
          <a class="btn btn-line" href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">
            <span>${t(UI.ctaLine, lang)}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>
          </a>
          <a class="btn btn-outline" href="#journey">
            <span>${t(UI.ctaSeeTracks, lang)}</span>
          </a>
        </div>
        <p class="hero__alt-links">
          ${t(UI.ctaAltLead, lang)}
          <a href="${PROFILE.links.messengerUrl}" target="_blank" rel="noopener noreferrer">${t(UI.ctaMessenger, lang)}</a>
          ·
          <a href="${PROFILE.links.fastworkUrl}" target="_blank" rel="noopener noreferrer">Fastwork (${PROFILE.links.fastworkHandle})</a>
        </p>
      </div>

      <div class="hero__stage">
        <div class="hero-canvas-wrap" aria-hidden="true">
          <canvas id="hero-canvas" width="440" height="440"></canvas>
        </div>
        <figure class="creator-card">
          <img
            class="creator-card__avatar"
            src="./assets/images/avatar-thumb.webp"
            alt="${sanitizeHTML(t(PROFILE.name, lang))}"
            width="116"
            height="116"
            decoding="async"
            fetchpriority="high">
          <figcaption class="creator-card__meta">
            <strong>${t(PROFILE.photoCaption, lang)}</strong>
            <span>${t(PROFILE.photoSub, lang)}</span>
          </figcaption>
        </figure>
      </div>
    </div>

    <a class="hero__scroll-cue" href="#manifesto" aria-label="${lang === 'th' ? 'เลื่อนลงดูรายละเอียด' : 'Scroll to manifesto'}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
    </a>`;
}

export function renderManifestoSection(lang: Lang): string {
  const tokens = MANIFESTO_TOKENS[lang];
  const fullText = tokens.map(tk => tk.text).join(' ');

  return `
    <div class="wrap">
      <p class="eyebrow">${t(UI.manifestoEyebrow, lang)}</p>
      <h2 class="manifesto__statement" id="manifesto-title" aria-label="${sanitizeHTML(fullText)}">
        <span aria-hidden="true">
          ${tokens
            .map(
              tk =>
                `<span class="reveal-word ${tk.accent ? 'reveal-word--accent' : ''}">${sanitizeHTML(tk.text)}</span>`
            )
            .join(' ')}
        </span>
      </h2>

      <div class="metrics-strip" data-reveal>
        ${STUDIO_METRICS.map(
          m => `
          <div class="metric-item">
            <span class="metric-item__val" data-counter="${m.value}" data-suffix="${sanitizeHTML(m.suffix)}">${m.value}${sanitizeHTML(m.suffix)}</span>
            <span class="metric-item__label">${t(m.label, lang)}</span>
          </div>`
        ).join('')}
      </div>
    </div>`;
}

export function renderJourneySection(lang: Lang): string {
  return `
    <div class="wrap">
      <div class="section-head" data-reveal>
        <p class="eyebrow eyebrow--dark">${t(UI.journeyEyebrow, lang)}</p>
        <h2 class="section-title" id="journey-title">${t(UI.journeyHeading, lang)}</h2>
        <p class="section-lede">${t(UI.journeySub, lang)}</p>
      </div>

      <div class="journey-grid" data-reveal>
        ${JOURNEY_CARDS.map(
          card => `
          <button type="button" class="journey-card" data-journey-track="${card.id}">
            <div class="journey-card__art">
              <img
                src="${card.plate}"
                alt="${sanitizeHTML(t(card.title, lang))}"
                width="480"
                height="300"
                loading="lazy"
                fetchpriority="low"
                decoding="async">
              <span class="journey-card__count">${t(card.countBadge, lang)}</span>
            </div>
            <div class="journey-card__body">
              <p class="journey-card__kicker">${card.num}</p>
              <h3 class="journey-card__title">${t(card.title, lang)}</h3>
              <p class="journey-card__desc">${t(card.pitch, lang)}</p>
              <div class="journey-card__foot">
                <span class="journey-card__price">${t(card.fromPrice, lang)}</span>
                <span class="journey-card__go">${t(UI.journeyExplore, lang)}</span>
              </div>
            </div>
          </button>`
        ).join('')}
      </div>
    </div>`;
}

export function renderGallery(
  id: string,
  slides: GallerySlide[],
  lang: Lang,
  opts: { browserTitle?: string; thumbMode?: 'thumbs' | 'pills' } = {}
): string {
  const first = slides[0];
  if (!first) return '';
  const thumbMode = opts.thumbMode ?? 'thumbs';

  const navControls =
    slides.length > 1
      ? `<button type="button" class="gallery__nav-btn gallery__nav-btn--prev" data-gal-prev aria-label="${sanitizeHTML(t(UI.galPrev, lang))}">‹</button><button type="button" class="gallery__nav-btn gallery__nav-btn--next" data-gal-next aria-label="${sanitizeHTML(t(UI.galNext, lang))}">›</button>`
      : '';

  const stripHtml =
    slides.length <= 1
      ? ''
      : thumbMode === 'pills'
        ? `<div class="gallery__pills" data-gal-strip="pills" role="group" aria-label="${lang === 'th' ? 'เลือกภาพในแกลเลอรี' : 'Select gallery slide'}"></div>`
        : `<div class="gallery__thumbs" data-gal-strip="thumbs" role="group" aria-label="${lang === 'th' ? 'เลือกภาพตัวอย่าง' : 'Select preview image'}"></div>`;

  return `
    <div class="gallery" data-gallery-id="${sanitizeHTML(id)}">
      ${
        opts.browserTitle
          ? `<div class="browser-shot__bar">
              <span class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></span>
              <span class="browser-url">${sanitizeHTML(opts.browserTitle)}</span>
            </div>`
          : ''
      }
      <div class="gallery__stage" data-gal-stage>
        <button type="button" class="gallery__img-btn" data-gal-zoom aria-label="${sanitizeHTML(t(UI.galZoom, lang))}">
          <img
            class="gallery__img ${first.fit === 'contain' ? 'is-contain' : ''}"
            data-gal-img
            src="${first.src}"
            alt="${sanitizeHTML(t(first.alt, lang))}"
            width="${first.width}"
            height="${first.height}"
            loading="lazy"
            fetchpriority="low"
            decoding="async">
        </button>
        <span class="gallery__badge" data-gal-badge ${first.badge ? '' : 'hidden'}>${sanitizeHTML(first.badge || '')}</span>
        <span class="gallery__counter" data-gal-counter>1 / ${slides.length}</span>
        ${navControls}
        <button type="button" class="gallery__zoom-btn" data-gal-zoom aria-label="${sanitizeHTML(t(UI.galZoom, lang))}">↗ <span>${t(UI.galZoom, lang)}</span></button>
      </div>
      <p class="gallery__caption" data-gal-caption>${sanitizeHTML(t(first.caption, lang))}</p>
      ${stripHtml}
    </div>`;
}

function renderTrackProof(track: BuyerTrack, lang: Lang): string {
  const proof = track.proof;
  const linksHtml = proof.links
    .map(lk => {
      const isExt = lk.url.startsWith('http');
      return `<a class="btn btn-ghost-dark btn-sm" href="${lk.url}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ''}>${t(lk.label, lang)}</a>`;
    })
    .join('');

  const baHtml =
    proof.kind === 'gallery-with-ba' && proof.beforeText && proof.afterText
      ? `<div class="before-after before-after--compact">
          <div class="ba-col">
            <p class="ba-label">${t(proof.beforeLabel!, lang)}</p>
            <p class="ba-text">${t(proof.beforeText, lang)}</p>
          </div>
          <div class="ba-col ba-col--after">
            <p class="ba-label">${t(proof.afterLabel!, lang)}</p>
            <p class="ba-text">${t(proof.afterText, lang)}</p>
          </div>
        </div>
        ${proof.footnote ? `<p class="proof-footnote">${t(proof.footnote, lang)}</p>` : ''}`
      : '';

  return `
    <div class="proof-box">
      <p class="proof-badge">${t(UI.proofBadge, lang)}</p>
      ${renderGallery(`track-${track.id}`, proof.slides, lang, {
        browserTitle: proof.browserTitle,
        thumbMode: 'thumbs'
      })}
      ${baHtml}
      <p class="proof-caption">${t(proof.caption, lang)}</p>
      <div class="proof-links">${linksHtml}</div>
    </div>`;
}

export function renderTracksSection(lang: Lang, activeTrack: TrackId = 'web'): string {
  const current = TRACKS.find(tr => tr.id === activeTrack) ?? TRACKS[0];

  return `
    <div class="wrap">
      <div class="section-head" data-reveal>
        <p class="eyebrow eyebrow--dark">${t(UI.tracksEyebrow, lang)}</p>
        <h2 class="section-title" id="tracks-title">${t(UI.tracksHeading, lang)}</h2>
        <p class="section-lede">${t(UI.tracksSub, lang)}</p>
      </div>

      <div class="track-tabs" role="tablist" aria-label="${t(UI.tracksHeading, lang)}">
        ${TRACKS.map(tr => {
          const selected = tr.id === current.id;
          return `
            <button
              type="button"
              role="tab"
              id="tab-${tr.id}"
              aria-selected="${selected}"
              aria-controls="track-panel-${tr.id}"
              class="track-tab ${selected ? 'is-active' : ''}"
              data-track-tab="${tr.id}">
              ${t(tr.tabLabel, lang)}
            </button>`;
        }).join('')}
      </div>

      <div class="track-panel" role="tabpanel" id="track-panel-${current.id}" aria-labelledby="tab-${current.id}">
        <div class="track-panel__info">
          <h3 class="track-panel__headline">${t(current.headline, lang)}</h3>
          <p class="track-panel__summary">${t(current.summary, lang)}</p>

          <div class="price-table">
            ${current.tiers
              .map(tier => {
                const pkgLabel = `${t(tier.name, lang)} (${t(tier.price, lang)})`;
                return `
                <button
                  type="button"
                  class="price-row"
                  data-pick-track="${current.id}"
                  data-pick-package="${sanitizeHTML(pkgLabel)}">
                  <span class="price-row__main">
                    <strong>${t(tier.name, lang)}</strong>
                    <span>${t(tier.detail, lang)}</span>
                  </span>
                  <span class="price-row__right">
                    <span class="price-val">${t(tier.price, lang)}</span>
                    <span class="price-days">${t(tier.days, lang)}</span>
                    <span class="price-pick-hint">${t(UI.tracksPickTier, lang)}</span>
                  </span>
                </button>`;
              })
              .join('')}
          </div>

          <p class="included-note">${t(current.includedNote, lang)} · <strong>${t(UI.tracksFreeNote, lang)}</strong></p>

          <div class="track-panel__actions">
            <button type="button" class="btn btn-primary" data-pick-track="${current.id}">${t(UI.tracksSelectBtn, lang)}</button>
            <a class="btn btn-ghost-dark" href="${PROFILE.links.fastworkUrl}" target="_blank" rel="noopener noreferrer">${t(UI.ctaFastwork, lang)}</a>
            <a class="btn btn-ghost-dark" href="${SERVICE_LINKS.find(s => s.trackId === current.id)?.path ?? '/services/web/'}">${lang === 'th' ? 'อ่านหน้าบริการเต็ม & FAQ →' : 'Full Service & FAQ →'}</a>
          </div>
        </div>

        ${renderTrackProof(current, lang)}
      </div>

      <nav class="track-seo-links" aria-label="${lang === 'th' ? 'หน้าบริการแยกตามสายงาน' : 'Dedicated service pages'}">
        <span class="track-seo-links__label">${lang === 'th' ? 'หน้าบริการเฉพาะทาง:' : 'Dedicated service pages:'}</span>
        ${SERVICE_LINKS.map(svc => {
          const tr = TRACKS.find(x => x.id === svc.trackId);
          return `<a href="${svc.path}">${t(tr!.tabLabel, lang)}</a>`;
        }).join('')}
        <a href="/guides/">${lang === 'th' ? 'คู่มือเตรียมตัวก่อนจ้างงาน →' : 'Hiring Guides →'}</a>
      </nav>
    </div>`;
}

export function renderStudioBreakSection(lang: Lang): string {
  return `
    <div class="wrap">
      <div class="studio-break__word">
        <span class="studio-break__letter" aria-hidden="true">GG</span>
        <div class="studio-tile">
          <svg class="studio-tile__wave" viewBox="0 0 240 48" aria-hidden="true">
            <path class="wave-grid" d="M8 24H232M152 6V42" stroke-dasharray="3 6"/>
            <path class="wave-main" d="M12 34L36 28L56 32L82 16L106 24L132 10L152 22"/>
            <path class="wave-accent" pathLength="1" d="M152 22L174 14L196 26L216 12L230 18"/>
          </svg>
          <nav class="studio-tile__nav" aria-label="${lang === 'th' ? 'ช่องทางติดตาม ggsk.dev' : 'ggsk.dev channels'}">
            <a href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">LINE</a>
            <a href="${PROFILE.links.fastworkUrl}" target="_blank" rel="noopener noreferrer">Fastwork</a>
            <a href="${PROFILE.links.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="${PROFILE.links.tiktokUrl}" target="_blank" rel="noopener noreferrer">TikTok</a>
            <a href="${PROFILE.links.youtubeUrl}" target="_blank" rel="noopener noreferrer">YouTube</a>
          </nav>
        </div>
        <span class="studio-break__letter studio-break__letter--right" aria-hidden="true">SK</span>
      </div>
      <h2 class="studio-break__sub" id="studio-break-title">${t(UI.studioBreakSub, lang)}</h2>
    </div>`;
}

export function renderFaqSection(lang: Lang): string {
  return `
    <div class="wrap faq-layout">
      <div class="faq-sticky" data-reveal>
        <p class="eyebrow">${t(UI.faqEyebrow, lang)}</p>
        <h2 class="section-title" id="faq-title">${t(UI.faqHeading, lang)}</h2>
        <p class="section-lede">${t(UI.faqSub, lang)}</p>
        <nav class="faq-guides" aria-label="${lang === 'th' ? 'คู่มือเตรียมตัวก่อนจ้างงาน' : 'Hiring guides'}">
          <p class="faq-guides__title">${lang === 'th' ? 'คู่มือเตรียมตัว & เช็กราคาก่อนจ้าง' : 'Pricing & Hiring Guides'}</p>
          <ul>
            ${GUIDE_LINKS.map(g => `<li><a href="${g.path}">${sanitizeHTML(lang === 'th' ? g.titleTh : g.titleEn)}</a></li>`).join('')}
          </ul>
          <a class="faq-guides__all" href="/guides/">${lang === 'th' ? 'ดูคู่มือทั้งหมด →' : 'View all guides →'}</a>
        </nav>
      </div>
      <div class="faq-list" data-reveal>
        ${FAQS.map(
          (item, idx) => `
          <details class="faq-item" ${idx === 0 ? 'open' : ''}>
            <summary>${t(item.q, lang)}</summary>
            <p>${t(item.a, lang)}</p>
          </details>`
        ).join('')}
      </div>
    </div>`;
}

export function buildInquiryMessage(
  lang: Lang,
  selectedTrack: TrackId,
  selectedPackage: string,
  note: string
): string {
  const tr = TRACKS.find(x => x.id === selectedTrack) ?? TRACKS[0];
  const trackTitle = t(tr.tabLabel, lang);
  const cleanNote = note.trim();
  const cleanPkg = selectedPackage.trim();

  if (lang === 'th') {
    const lines = [`สวัสดีครับฮาร์ดดิสก์ สนใจคุยเรื่องงาน: ${trackTitle}`];
    if (cleanPkg) lines.push(`แพ็กเกจที่สนใจ: ${cleanPkg}`);
    if (cleanNote) lines.push(`รายละเอียด: ${cleanNote}`);
    return lines.join('\n');
  }
  const lines = [`Hi Harddisk, I'd like to discuss: ${trackTitle}`];
  if (cleanPkg) lines.push(`Package: ${cleanPkg}`);
  if (cleanNote) lines.push(`Note: ${cleanNote}`);
  return lines.join('\n');
}

export function renderContactSection(
  lang: Lang,
  selectedTrack: TrackId = 'web',
  selectedPackage = ''
): string {
  const tr = TRACKS.find(x => x.id === selectedTrack) ?? TRACKS[0];
  const defaultMsg = buildInquiryMessage(lang, selectedTrack, selectedPackage, '');

  return `
    <div class="wrap">
      <div class="section-head" data-reveal>
        <p class="eyebrow">${t(UI.contactEyebrow, lang)}</p>
        <h2 class="section-title" id="contact-title">${t(UI.contactHeading, lang)}</h2>
        <p class="section-lede">${t(UI.contactSub, lang)}</p>
      </div>

      <div class="contact-layout">
        <div class="contact-form-card">
          ${
            selectedPackage
              ? `<div class="selected-tier-banner">
                  <span>${t(UI.contactSelectedPkg, lang)} ${sanitizeHTML(selectedPackage)}</span>
                  <button type="button" id="clear-selected-pkg" aria-label="${sanitizeHTML(t(UI.contactClearPkg, lang))}">×</button>
                </div>`
              : ''
          }

          <div class="field">
            <p class="field__label">${t(UI.contactServiceLabel, lang)}</p>
            <div class="track-chips" role="group" aria-label="${t(UI.contactServiceLabel, lang)}">
              ${TRACKS.map(
                s => `
                <button type="button" class="track-chip ${s.id === selectedTrack ? 'is-active' : ''}" data-contact-track="${s.id}" aria-pressed="${s.id === selectedTrack}">
                  ${t(s.tabLabel, lang)}
                </button>`
              ).join('')}
            </div>
          </div>

          <div class="field">
            <label class="field__label" for="contact-note">${t(UI.contactNoteLabel, lang)}</label>
            <div class="quick-prompts">
              ${tr.samplePrompts[lang]
                .map(
                  p => `<button type="button" class="prompt-chip" data-fill-prompt="${sanitizeHTML(p)}">+ ${sanitizeHTML(p)}</button>`
                )
                .join('')}
            </div>
            <textarea id="contact-note" rows="3" placeholder="${sanitizeHTML(t(tr.placeholder, lang))}"></textarea>
          </div>

          <div class="msg-preview" aria-live="polite">
            <span class="msg-preview__label">${t(UI.contactPreviewLabel, lang)}</span>
            <p class="msg-preview__body" id="contact-msg-preview">${sanitizeHTML(defaultMsg)}</p>
          </div>

          <div class="contact-actions">
            <button type="button" class="btn btn-line" id="contact-send-line">${t(UI.contactSendLine, lang)}</button>
            <button type="button" class="btn btn-primary" id="contact-send-messenger">${t(UI.contactSendMessenger, lang)}</button>
            <button type="button" class="btn btn-outline" id="contact-copy-btn">${t(UI.contactCopyBtn, lang)}</button>
            <a class="btn btn-outline" id="contact-send-email" href="mailto:${PROFILE.links.email}">${t(UI.contactEmailBtn, lang)}</a>
          </div>
        </div>

        <aside class="qr-card">
          <p class="qr-card__title">${t(UI.qrTitle, lang)}</p>
          <div class="qr-box">
            <img src="./assets/images/line-qr.svg" alt="QR Code LINE @hddlegend" width="176" height="176" loading="lazy">
          </div>
          <div class="qr-id-row">
            <span>LINE ID: <strong>${PROFILE.links.lineId}</strong></span>
            <button type="button" class="btn btn-outline btn-sm" id="copy-line-id">${t(UI.qrCopyId, lang)}</button>
          </div>
          <div class="qr-card__links">
            <p>${t(UI.qrSafeNote, lang)}<a href="${PROFILE.links.fastworkUrl}" target="_blank" rel="noopener noreferrer">Fastwork (${PROFILE.links.fastworkHandle}) →</a></p>
            <p><a href="${PROFILE.links.facebookUrl}" target="_blank" rel="noopener noreferrer">Facebook: hddGGSK</a> · <a href="mailto:${PROFILE.links.email}">${PROFILE.links.email}</a></p>
          </div>
        </aside>
      </div>
    </div>`;
}

export function renderQuickBriefMarkup(
  lang: Lang,
  selectedTrack: TrackId = 'web',
  selectedPackage = '',
  includeDialog = true
): string {
  const tr = TRACKS.find(x => x.id === selectedTrack) ?? TRACKS[0];

  const dialogHtml = includeDialog
    ? `<dialog class="quick-brief-dialog" id="quick-brief-dialog" aria-labelledby="qb-title">
      <div class="qb-modal__head">
        <div>
          <h2 id="qb-title">${t(UI.qbTitle, lang)}</h2>
          <p>${t(UI.qbSub, lang)}</p>
        </div>
        <button type="button" class="qb-close" id="qb-close" aria-label="${sanitizeHTML(t(UI.qbClose, lang))}">×</button>
      </div>
      <div class="qb-modal__body">
        <div class="track-chips" role="group" aria-label="${t(UI.contactServiceLabel, lang)}">
          ${TRACKS.map(
            s => `
            <button type="button" class="track-chip ${s.id === selectedTrack ? 'is-active' : ''}" data-qb-track="${s.id}" aria-pressed="${s.id === selectedTrack}">
              ${t(s.tabLabel, lang)}
            </button>`
          ).join('')}
        </div>

        <div>
          <p class="field__label">${t(UI.qbTierLabel, lang)}</p>
          <div class="qb-tiers">
            ${tr.tiers
              .map(tier => {
                const pkgLabel = `${t(tier.name, lang)} (${t(tier.price, lang)})`;
                const active = selectedPackage === pkgLabel;
                return `
                  <button type="button" class="qb-tier-chip ${active ? 'is-active' : ''}" data-qb-pkg="${sanitizeHTML(pkgLabel)}" aria-pressed="${active}">
                    ${t(tier.name, lang)} · ${t(tier.price, lang)}
                  </button>`;
              })
              .join('')}
          </div>
        </div>

        <div>
          <label class="field__label" for="qb-note">${t(UI.qbNoteLabel, lang)}</label>
          <textarea id="qb-note" rows="3" placeholder="${sanitizeHTML(t(tr.placeholder, lang))}"></textarea>
        </div>

        <div class="qb-modal__actions">
          <button type="button" class="btn btn-line btn-sm" id="qb-send-line">${t(UI.contactSendLine, lang)}</button>
          <button type="button" class="btn btn-primary btn-sm" id="qb-send-messenger">${t(UI.contactSendMessenger, lang)}</button>
          <button type="button" class="btn btn-outline btn-sm" id="qb-go-full">${t(UI.qbGoFull, lang)}</button>
        </div>
      </div>
    </dialog>`
    : '';

  return `
    <button
      type="button"
      class="qb-launcher"
      id="quick-brief-launcher"
      aria-haspopup="dialog"
      aria-controls="quick-brief-dialog">
      <span class="qb-launcher__dot" aria-hidden="true"></span>
      <span>${t(UI.qbLauncher, lang)}</span>
    </button>${dialogHtml}`;
}

export function renderLightboxMarkup(lang: Lang): string {
  return `
    <dialog class="lightbox-dialog" id="gallery-lightbox" aria-label="${sanitizeHTML(t(UI.galZoom, lang))}">
      <div class="lb-head">
        <div class="lb-head__meta">
          <span class="lb-badge" id="lb-badge" hidden></span>
          <span class="lb-counter" id="lb-counter">1 / 1</span>
        </div>
        <button type="button" class="lb-close" id="lb-close" aria-label="${sanitizeHTML(t(UI.lbClose, lang))}">×</button>
      </div>
      <div class="lb-stage">
        <button type="button" class="lb-nav lb-nav--prev" id="lb-prev" aria-label="${sanitizeHTML(t(UI.galPrev, lang))}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6l6 6"/></svg>
        </button>
        <img id="lb-img" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" alt="">
        <button type="button" class="lb-nav lb-nav--next" id="lb-next" aria-label="${sanitizeHTML(t(UI.galNext, lang))}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6l-6 6"/></svg>
        </button>
      </div>
      <div class="lb-foot">
        <p class="lb-caption" id="lb-caption"></p>
        <a class="btn btn-ghost-dark btn-sm" id="lb-verify" href="#" target="_blank" rel="noopener noreferrer" hidden></a>
      </div>
    </dialog>`;
}
