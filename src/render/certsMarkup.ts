import { sanitizeHTML } from '../core/security';
import { PROFILE } from '../data/profile';
import { CERTS, type Certificate, type CertCategory } from '../data/certs';
import { CERT_FILTERS, UI, t } from '../data/i18n';
import type { Lang } from '../data/types';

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
      <img src="${cert.image}" alt="${sanitizeHTML(cert.title)}" width="${cert.width}" height="${cert.height}" loading="lazy" fetchpriority="low" decoding="async">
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
    <div class="wrap">
      <div class="section-head section-head--row" data-reveal>
        <div>
          <p class="eyebrow">${t(UI.certsEyebrow, lang)}</p>
          <h2 class="section-title" id="certs-title">${t(UI.certsHeading, lang)}</h2>
          <p class="section-lede">${t(UI.certsSub, lang)}</p>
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
        ${
          expanded
            ? `<div class="filter-bar" role="group" aria-label="${lang === 'th' ? 'กรองหมวดใบรับรอง' : 'Filter certificates'}">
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
        </div>`
            : ''
        }
      </div>
    </div>`;
}
