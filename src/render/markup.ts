import { sanitizeHTML } from '../core/security';
import { PROFILE } from '../data/profile';
import { TRACKS, type BuyerTrack, type TrackId } from '../data/tracks';
import { WORK_HIGHLIGHTS } from '../data/work';
import { CERTS, type Certificate, type CertCategory } from '../data/certs';
import { FAQS } from '../data/faq';
import { CERT_FILTERS, UI, t } from '../data/i18n';
import type { Lang } from '../data/types';

export function renderNav(lang: Lang): string {
  return `
    <div class="topbar__inner">
      <a class="brand" href="#top">
        <span class="brand__dot" aria-hidden="true"></span>
        <span>${sanitizeHTML(PROFILE.brandName)}</span>
      </a>
      <nav class="topbar__links" aria-label="${lang === 'th' ? 'เมนูหลัก' : 'Primary navigation'}">
        <a href="#tracks">${t(UI.navTracks, lang)}</a>
        <a href="#work">${t(UI.navWork, lang)}</a>
        <a href="#certs">${t(UI.navCerts, lang)}</a>
        <a href="#contact">${t(UI.navContact, lang)}</a>
      </nav>
      <div class="topbar__actions">
        <button type="button" class="lang-btn" id="lang-toggle" aria-label="${lang === 'th' ? 'Switch to English' : 'สลับเป็นภาษาไทย'}">
          <span class="${lang === 'th' ? 'is-active' : ''}">TH</span>
          <span aria-hidden="true">/</span>
          <span class="${lang === 'en' ? 'is-active' : ''}">EN</span>
        </button>
        <a class="btn btn-line btn-sm" href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">LINE</a>
      </div>
    </div>`;
}

export function renderHero(lang: Lang): string {
  return `
    <div class="hero__inner">
      <div class="hero__copy">
        <p class="hero__kicker">${t(PROFILE.heroKicker, lang)}</p>
        <h1 class="hero__title">${t(PROFILE.heroTitle, lang)}</h1>
        <p class="hero__lede">${t(PROFILE.heroSub, lang)}</p>

        <div class="hero__ctas">
          <a class="btn btn-line" href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">
            <span>${t(UI.ctaLine, lang)}</span>
          </a>
          <a class="btn btn-outline" href="#tracks">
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

      <figure class="portrait-card">
        <img src="./assets/images/avatar-disk.webp" alt="${sanitizeHTML(t(PROFILE.name, lang))}" width="320" height="320" decoding="async" fetchpriority="high">
        <figcaption>
          <strong>${t(PROFILE.photoCaption, lang)}</strong>
          <span>${t(PROFILE.photoSub, lang)}</span>
        </figcaption>
      </figure>
    </div>`;
}

function renderTrackProof(track: BuyerTrack, lang: Lang): string {
  const proof = track.proof;
  const linksHtml = proof.links
    .map(lk => {
      const isExt = lk.url.startsWith('http');
      return `<a class="btn btn-outline btn-sm" href="${lk.url}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ''}>${t(lk.label, lang)}</a>`;
    })
    .join('');

  if (proof.kind === 'before-after') {
    return `
      <div class="proof-box">
        <div class="before-after">
          <div class="ba-col">
            <p class="ba-label">${t(proof.beforeLabel!, lang)}</p>
            <p class="ba-text">${t(proof.beforeText!, lang)}</p>
          </div>
          <div class="ba-col ba-col--after">
            <p class="ba-label">${t(proof.afterLabel!, lang)}</p>
            <p class="ba-text">${t(proof.afterText!, lang)}</p>
          </div>
        </div>
        ${proof.footnote ? `<p class="proof-footnote">${t(proof.footnote, lang)}</p>` : ''}
        <p class="proof-caption">${t(proof.caption, lang)}</p>
        <div class="proof-links">${linksHtml}</div>
      </div>`;
  }

  return `
    <div class="proof-box">
      ${
        proof.browserTitle
          ? `<div class="browser-shot">
              <div class="browser-shot__bar">
                <span class="browser-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                <span class="browser-url">${sanitizeHTML(proof.browserTitle)}</span>
              </div>
              <img src="${proof.image}" alt="${sanitizeHTML(t(proof.alt!, lang))}" width="${proof.width}" height="${proof.height}" loading="lazy" decoding="async">
            </div>`
          : `<div class="media-shot">
              <img src="${proof.image}" alt="${sanitizeHTML(t(proof.alt!, lang))}" width="${proof.width}" height="${proof.height}" loading="lazy" decoding="async">
            </div>`
      }
      <p class="proof-caption">${t(proof.caption, lang)}</p>
      <div class="proof-links">${linksHtml}</div>
    </div>`;
}

export function renderTracksSection(lang: Lang, activeTrack: TrackId = 'web'): string {
  const current = TRACKS.find(tr => tr.id === activeTrack) ?? TRACKS[0];

  return `
    <div class="section__head">
      <h2 class="section__title" id="tracks-title">${t(UI.tracksHeading, lang)}</h2>
      <p class="section__lede">${t(UI.tracksSub, lang)}</p>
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
            .map(
              tier => `
              <div class="price-row">
                <div class="price-row__main">
                  <strong>${t(tier.name, lang)}</strong>
                  <span>${t(tier.detail, lang)}</span>
                </div>
                <div class="price-row__right">
                  <span class="price-val">${t(tier.price, lang)}</span>
                  <span class="price-days">${t(tier.days, lang)}</span>
                </div>
              </div>`
            )
            .join('')}
        </div>

        <p class="included-note">${t(current.includedNote, lang)} · <strong>${t(UI.tracksFreeNote, lang)}</strong></p>

        <div class="track-panel__actions">
          <button type="button" class="btn btn-accent" data-pick-track="${current.id}">${t(UI.tracksSelectBtn, lang)}</button>
          <a class="btn btn-outline" href="${PROFILE.links.fastworkUrl}" target="_blank" rel="noopener noreferrer">${t(UI.ctaFastwork, lang)}</a>
        </div>
      </div>

      ${renderTrackProof(current, lang)}
    </div>`;
}

export function renderWorkSection(lang: Lang): string {
  return `
    <div class="section__head">
      <h2 class="section__title" id="work-title">${t(UI.workHeading, lang)}</h2>
      <p class="section__lede">${t(UI.workSub, lang)}</p>
    </div>

    <div class="work-grid">
      ${WORK_HIGHLIGHTS.map(
        item => `
        <article class="work-card">
          <div class="work-card__media">
            <img src="${item.image}" alt="${sanitizeHTML(t(item.alt, lang))}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async">
          </div>
          <div class="work-card__body">
            <p class="work-card__tag">${t(item.tag, lang)}</p>
            <h3 class="work-card__title">${t(item.title, lang)}</h3>
            <p class="work-card__summary">${t(item.summary, lang)}</p>
            <div class="work-card__links">
              ${item.links
                .map(lk => `<a href="${lk.url}" target="_blank" rel="noopener noreferrer">${t(lk.label, lang)} →</a>`)
                .join('')}
            </div>
          </div>
        </article>`
      ).join('')}
    </div>`;
}

export function renderCertPreview(cert: Certificate, lang: Lang): string {
  return `
    <div class="cert-viewer__head">
      <div>
        <p class="cert-viewer__meta">${sanitizeHTML(cert.issuer)} · ${sanitizeHTML(cert.date)}</p>
        <h3 class="cert-viewer__title">${sanitizeHTML(cert.title)}</h3>
      </div>
      <a class="btn btn-outline btn-sm" href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer">${t(UI.certsVerifyLink, lang)}</a>
    </div>
    <p class="cert-viewer__desc">${t(cert.description, lang)}</p>
    <div class="cert-viewer__img">
      <img src="${cert.image}" alt="${sanitizeHTML(cert.title)}" width="${cert.width}" height="${cert.height}" loading="lazy" decoding="async">
    </div>`;
}

export function renderCertsSection(
  lang: Lang,
  expanded = false,
  activeCat: 'all' | CertCategory = 'all',
  selectedId: string = CERTS.find(c => c.featured)?.id ?? CERTS[0].id
): string {
  const featured = CERTS.filter(c => c.featured);
  const filtered = activeCat === 'all' ? CERTS : CERTS.filter(c => c.category === activeCat);
  const current = CERTS.find(c => c.id === selectedId) ?? featured[0] ?? CERTS[0];

  return `
    <div class="section__head section__head--row">
      <div>
        <h2 class="section__title" id="certs-title">${t(UI.certsHeading, lang)}</h2>
        <p class="section__lede">${t(UI.certsSub, lang)}</p>
      </div>
      <div class="certs-head-actions">
        <a class="btn btn-outline btn-sm" href="${PROFILE.links.certAlbumUrl}" target="_blank" rel="noopener noreferrer">${t(UI.certsAlbumLink, lang)}</a>
      </div>
    </div>

    <div class="cert-featured-grid">
      ${featured
        .map(c => {
          const isCurrent = c.id === current.id;
          return `
            <button type="button" class="cert-pill-card ${isCurrent ? 'is-active' : ''}" data-cert-select="${c.id}" aria-pressed="${isCurrent}">
              <strong>${sanitizeHTML(c.title)}</strong>
              <span>${sanitizeHTML(c.issuer)} · ${sanitizeHTML(c.date)}</span>
            </button>`;
        })
        .join('')}
    </div>

    <div class="cert-viewer" id="cert-viewer">${renderCertPreview(current, lang)}</div>

    <div class="cert-expand-bar">
      <button type="button" class="btn btn-outline" id="certs-toggle-all" aria-expanded="${expanded}" aria-controls="certs-all-drawer">
        ${expanded ? t(UI.certsHideAll, lang) : t(UI.certsShowAll, lang)}
      </button>
    </div>

    <div class="cert-drawer" id="certs-all-drawer" ${expanded ? '' : 'hidden'}>
      <div class="filter-bar" role="group" aria-label="${lang === 'th' ? 'กรองหมวดใบรับรอง' : 'Filter certificates'}">
        ${CERT_FILTERS.map(
          f => `
          <button type="button" class="filter-pill ${f.id === activeCat ? 'is-active' : ''}" data-cert-filter="${f.id}" aria-pressed="${f.id === activeCat}">
            ${t(f.label, lang)}
          </button>`
        ).join('')}
      </div>
      <div class="cert-all-list" role="group" aria-label="${lang === 'th' ? 'รายการใบรับรองทั้งหมด' : 'All certificates'}">
        ${filtered
          .map(
            c => `
            <button type="button" class="cert-row ${c.id === current.id ? 'is-active' : ''}" data-cert-select="${c.id}" aria-pressed="${c.id === current.id}">
              <span class="cert-row__title">${sanitizeHTML(c.title)}</span>
              <span class="cert-row__sub">${sanitizeHTML(c.issuer)} · ${sanitizeHTML(c.date)}</span>
            </button>`
          )
          .join('')}
      </div>
    </div>`;
}

export function renderFaqSection(lang: Lang): string {
  return `
    <div class="section__head">
      <h2 class="section__title" id="faq-title">${t(UI.faqHeading, lang)}</h2>
    </div>
    <div class="faq-list">
      ${FAQS.map(
        (item, idx) => `
        <details class="faq-item" ${idx === 0 ? 'open' : ''}>
          <summary>${t(item.q, lang)}</summary>
          <p>${t(item.a, lang)}</p>
        </details>`
      ).join('')}
    </div>`;
}

export function renderContactSection(lang: Lang, selectedTrack: TrackId = 'web'): string {
  const tr = TRACKS.find(x => x.id === selectedTrack) ?? TRACKS[0];
  const defaultMsg =
    lang === 'th'
      ? `สวัสดีครับ ชื่อฮาร์ดดิสก์ — สนใจคุยเรื่องงานด้าน ${t(tr.tabLabel, 'th')} ครับ`
      : `Hi Harddisk, I'd like to discuss a ${t(tr.tabLabel, 'en')} project.`;

  return `
    <div class="section__head">
      <h2 class="section__title" id="contact-title">${t(UI.contactHeading, lang)}</h2>
      <p class="section__lede">${t(UI.contactSub, lang)}</p>
    </div>

    <div class="contact-layout">
      <div class="contact-form-card">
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

        <div class="contact-actions">
          <button type="button" class="btn btn-line" id="contact-send-line">${t(UI.contactSendLine, lang)}</button>
          <button type="button" class="btn btn-accent" id="contact-send-messenger">${t(UI.contactSendMessenger, lang)}</button>
          <button type="button" class="btn btn-outline" id="contact-copy-btn">${t(UI.contactCopyBtn, lang)}</button>
          <a class="btn btn-outline" id="contact-send-email" href="mailto:${PROFILE.links.email}?subject=${encodeURIComponent(lang === 'th' ? 'สอบถามงานกับฮาร์ดดิสก์ (ggsk.dev)' : 'Project inquiry via ggsk.dev')}&body=${encodeURIComponent(defaultMsg)}">${t(UI.contactEmailBtn, lang)}</a>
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
    </div>`;
}
