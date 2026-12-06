import { sanitizeHTML } from '../core/security';
import { PROFILE } from '../data/profile';
import { SERVICES } from '../data/services';
import { PROJECTS, type ProjectCategory } from '../data/projects';
import { CERTS, type Certificate, type CertCategory } from '../data/certs';
import { PROCESS_STEPS, FAQS } from '../data/faq';
import {
  BUDGET_OPTIONS,
  CERT_FILTERS,
  PROJECT_FILTERS,
  TIMELINE_OPTIONS,
  UI,
  t
} from '../data/i18n';
import type { Lang } from '../data/types';

function renderTags(items: string[], extraClass = ''): string {
  return items
    .map(tag => `<span class="tag ${extraClass}">${sanitizeHTML(tag)}</span>`)
    .join('');
}

export function renderNav(lang: Lang): string {
  return `
    <div class="topbar__inner">
      <a class="brand" href="#top">
        <span class="brand__mark" aria-hidden="true">GG</span>
        <span class="brand__text">ggsk.dev <small>GGSK Studio</small></span>
      </a>
      <nav class="topbar__links" aria-label="${lang === 'th' ? 'เมนูหลัก' : 'Primary navigation'}">
        <a href="#services">${t(UI.navServices, lang)}</a>
        <a href="#projects">${t(UI.navProjects, lang)}</a>
        <a href="#certs">${t(UI.navCerts, lang)}</a>
        <a href="#contact">${t(UI.navContact, lang)}</a>
      </nav>
      <div class="topbar__actions">
        <button type="button" class="lang-btn" id="lang-toggle" aria-label="${lang === 'th' ? 'สลับเป็นภาษาอังกฤษ' : 'Switch to Thai'}">
          <span class="${lang === 'th' ? 'is-active' : ''}">TH</span>
          <span aria-hidden="true">/</span>
          <span class="${lang === 'en' ? 'is-active' : ''}">EN</span>
        </button>
        <a class="btn btn-primary btn-sm" href="#contact">${t(UI.navCta, lang)}</a>
      </div>
    </div>`;
}

export function renderHero(lang: Lang): string {
  return `
    <div class="hero__inner">
      <div class="hero__copy">
        <div class="hero__badges">
          <span class="badge badge--live"><span class="dot" aria-hidden="true"></span>${t(PROFILE.availability, lang)}</span>
          <span class="badge">${t(PROFILE.education, lang)}</span>
          <span class="badge">ISC2 CC · ${CERTS.length} Certs</span>
        </div>
        <p class="hero__eyebrow">${sanitizeHTML(PROFILE.brandName)} · ${t(PROFILE.name, lang)}</p>
        <h1 class="hero__title">${t(PROFILE.heroTitle, lang)}</h1>
        <p class="hero__role">${t(PROFILE.roleHeadline, lang)}</p>
        <p class="hero__lede">${t(PROFILE.heroSub, lang)}</p>

        <div class="hero__ctas">
          <a class="btn btn-line" href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">
            <span class="btn__tag" aria-hidden="true">LINE</span>
            <span>${t(UI.ctaLine, lang)}</span>
          </a>
          <a class="btn btn-messenger" href="${PROFILE.links.messengerUrl}" target="_blank" rel="noopener noreferrer">
            <span>${t(UI.ctaMessenger, lang)}</span>
          </a>
          <a class="btn btn-fastwork" href="${PROFILE.links.fastworkUrl}" target="_blank" rel="noopener noreferrer">
            <span>${t(UI.ctaFastwork, lang)}</span>
          </a>
          <a class="btn btn-ghost" href="#services">
            <span>${t(UI.ctaSeeServices, lang)}</span>
          </a>
        </div>
        <p class="hero__meta">${t(PROFILE.location, lang)} · LINE ID: <strong>${PROFILE.links.lineId}</strong> · Email: <a href="mailto:${PROFILE.links.email}">${PROFILE.links.email}</a></p>
      </div>

      <aside class="hero__card" aria-label="${lang === 'th' ? 'สรุปบริการพร้อมรับงาน' : 'Available service summary'}">
        <p class="hero__card-kicker">${lang === 'th' ? '4 สายงานที่เปิดรับตอนนี้' : '4 Active Service Tracks'}</p>
        <ul class="hero-summary-list">
          ${SERVICES.map(s => `
            <li>
              <a href="#services" class="hero-summary-item" data-jump-service="${s.id}">
                <div>
                  <strong>${t(s.title, lang)}</strong>
                  <span>${t(s.turnaround, lang)}</span>
                </div>
                <span class="hero-summary-price">${t(s.startingPrice, lang)}</span>
              </a>
            </li>
          `).join('')}
        </ul>
        <a class="hero__card-foot" href="#contact">
          <span>${lang === 'th' ? 'ยังไม่แน่ใจเรื่องงบหรือสโคป? คลิกส่งบรีฟประเมินฟรี' : 'Unsure on scope? Open the quick brief estimator'}</span>
          <span aria-hidden="true">→</span>
        </a>
      </aside>
    </div>`;
}

export function renderTrustStrip(lang: Lang): string {
  const items = [
    { val: t(UI.trustCertsValue, lang), sub: t(UI.trustCertsLabel, lang) },
    { val: t(UI.trustSecurityValue, lang), sub: t(UI.trustSecurityLabel, lang) },
    { val: t(UI.trustDegreeValue, lang), sub: t(UI.trustDegreeLabel, lang) },
    { val: t(UI.trustProtectValue, lang), sub: t(UI.trustProtectLabel, lang) }
  ];
  return `
    <div class="trust-grid">
      ${items.map(i => `
        <div class="trust-item">
          <p class="trust-item__val">${i.val}</p>
          <p class="trust-item__sub">${i.sub}</p>
        </div>
      `).join('')}
    </div>`;
}

export function renderServices(lang: Lang): string {
  return `
    <div class="section__head">
      <p class="section__kicker">${t(UI.servicesKicker, lang)}</p>
      <h2 class="section__title" id="services-title">${t(UI.servicesTitle, lang)}</h2>
      <p class="section__lede">${t(UI.servicesLede, lang)}</p>
    </div>
    <div class="service-grid">
      ${SERVICES.map(svc => `
        <article class="card service-card service-card--${svc.accent}">
          <div class="service-card__top">
            <span class="service-card__badge">${sanitizeHTML(svc.badge)}</span>
            <span class="service-card__price">${t(svc.startingPrice, lang)}</span>
          </div>
          <h3 class="service-card__title">${t(svc.title, lang)}</h3>
          <p class="service-card__meta">${t(svc.turnaround, lang)} · <span class="free-note">${t(svc.priceNote, lang)}</span></p>
          <p class="service-card__summary">${t(svc.summary, lang)}</p>
          <ul class="check-list">
            ${svc.deliverables[lang].map(item => `<li>${sanitizeHTML(item)}</li>`).join('')}
          </ul>
          <p class="service-card__ideal">${t(svc.idealFor, lang)}</p>
          <div class="tag-row">${renderTags(svc.stack)}</div>
          <div class="service-card__actions">
            <button type="button" class="btn btn-primary btn-sm" data-select-service="${svc.id}">${t(UI.servicesScopeBtn, lang)}</button>
            <a class="btn btn-ghost btn-sm" href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">${t(UI.servicesDirectBtn, lang)}</a>
          </div>
        </article>
      `).join('')}
    </div>`;
}

export function renderProjects(lang: Lang, activeFilter: 'all' | ProjectCategory = 'all'): string {
  const filtered = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.categories.includes(activeFilter));

  return `
    <div class="section__head">
      <p class="section__kicker">${t(UI.projectsKicker, lang)}</p>
      <h2 class="section__title" id="projects-title">${t(UI.projectsTitle, lang)}</h2>
      <p class="section__lede">${t(UI.projectsLede, lang)}</p>
    </div>
    <div class="filter-bar" role="group" aria-label="${lang === 'th' ? 'กรองตามหมวดผลงาน' : 'Filter case studies'}">
      ${PROJECT_FILTERS.map(f => `
        <button type="button" class="filter-pill ${f.id === activeFilter ? 'is-active' : ''}" data-project-filter="${f.id}" aria-pressed="${f.id === activeFilter}">
          ${t(f.label, lang)}
        </button>
      `).join('')}
    </div>
    <div class="project-grid">
      ${filtered.map(proj => `
        <article class="card project-card">
          <div class="project-card__media">
            <img src="${proj.image}" alt="${sanitizeHTML(t(proj.alt, lang))}" width="${proj.width}" height="${proj.height}" loading="lazy" decoding="async">
            <span class="project-card__year">${sanitizeHTML(proj.year)}</span>
          </div>
          <div class="project-card__body">
            <p class="project-card__badge">${t(proj.badge, lang)}</p>
            <h3 class="project-card__title">${t(proj.title, lang)}</h3>
            <dl class="case-dl">
              <div><dt>${t(UI.labelProblem, lang)}</dt><dd>${t(proj.problem, lang)}</dd></div>
              <div><dt>${t(UI.labelSolution, lang)}</dt><dd>${t(proj.solution, lang)}</dd></div>
              <div><dt>${t(UI.labelOutcome, lang)}</dt><dd>${t(proj.outcome, lang)}</dd></div>
            </dl>
            <div class="tag-row">${renderTags(proj.stack)}</div>
            <div class="project-card__links">
              ${proj.links.map(lk => {
                const isExternal = lk.url.startsWith('http');
                return `<a class="btn btn-ghost btn-sm" href="${lk.url}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ''}>${t(lk.label, lang)}</a>`;
              }).join('')}
            </div>
          </div>
        </article>
      `).join('')}
    </div>`;
}

export function renderProcessAndFaq(lang: Lang): string {
  return `
    <div class="section__head">
      <p class="section__kicker">${t(UI.processKicker, lang)}</p>
      <h2 class="section__title" id="process-title">${t(UI.processTitle, lang)}</h2>
    </div>
    <div class="process-grid">
      ${PROCESS_STEPS.map(s => `
        <div class="card process-card">
          <span class="process-card__num">${s.step}</span>
          <h3 class="process-card__title">${t(s.title, lang)}</h3>
          <p class="process-card__detail">${t(s.detail, lang)}</p>
        </div>
      `).join('')}
    </div>
    <div class="faq-list">
      ${FAQS.map((item, idx) => `
        <details class="faq-item" ${idx === 0 ? 'open' : ''}>
          <summary>${t(item.q, lang)}</summary>
          <p>${t(item.a, lang)}</p>
        </details>
      `).join('')}
    </div>`;
}

export function renderCertDetail(cert: Certificate, lang: Lang): string {
  return `
    <div class="cert-preview__head">
      <div>
        <p class="cert-preview__meta">${sanitizeHTML(cert.issuer)} · ${sanitizeHTML(cert.date)}</p>
        <h3 class="cert-preview__title">${sanitizeHTML(cert.title)}</h3>
      </div>
      <a class="btn btn-ghost btn-sm" href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer">${t(UI.certsVerifyBtn, lang)}</a>
    </div>
    <p class="cert-preview__desc">${t(cert.description, lang)}</p>
    <div class="cert-preview__img-wrap">
      <img src="${cert.image}" alt="${sanitizeHTML(cert.title)}" width="${cert.width}" height="${cert.height}" loading="lazy" decoding="async">
    </div>`;
}

export function renderCertsSection(
  lang: Lang,
  activeCat: 'all' | CertCategory = 'all',
  selectedId: string = CERTS[0].id
): string {
  const list = activeCat === 'all' ? CERTS : CERTS.filter(c => c.category === activeCat);
  const current = list.find(c => c.id === selectedId) ?? list[0] ?? CERTS[0];

  return `
    <div class="section__head">
      <p class="section__kicker">${t(UI.certsKicker, lang)}</p>
      <h2 class="section__title" id="certs-title">${t(UI.certsTitle, lang)}</h2>
      <p class="section__lede">${t(UI.certsLede, lang)}</p>
    </div>
    <div class="certs-toolbar">
      <div class="filter-bar" role="group" aria-label="${lang === 'th' ? 'กรองใบรับรอง' : 'Filter certificates'}">
        ${CERT_FILTERS.map(f => `
          <button type="button" class="filter-pill ${f.id === activeCat ? 'is-active' : ''}" data-cert-filter="${f.id}" aria-pressed="${f.id === activeCat}">
            ${t(f.label, lang)}
          </button>
        `).join('')}
      </div>
      <a class="btn btn-ghost btn-sm" href="${PROFILE.links.certAlbumUrl}" target="_blank" rel="noopener noreferrer">${t(UI.certsAlbumBtn, lang)}</a>
    </div>
    <div class="certs-layout">
      <div class="cert-list" role="group" aria-label="${lang === 'th' ? 'รายชื่อใบรับรอง' : 'Certificate list'}">
        ${list.map(c => {
          const active = c.id === current.id;
          return `
            <button type="button" class="cert-row ${active ? 'is-active' : ''}" data-cert-id="${c.id}" aria-pressed="${active}">
              <span class="cert-row__title">${sanitizeHTML(c.title)}</span>
              <span class="cert-row__sub">${sanitizeHTML(c.issuer)} · ${sanitizeHTML(c.date)}</span>
            </button>`;
        }).join('')}
      </div>
      <div class="card cert-preview" id="cert-preview">${renderCertDetail(current, lang)}</div>
    </div>`;
}

export function renderContactSection(lang: Lang): string {
  const defaultService = t(SERVICES[0].title, lang);
  const defaultBudget = t(BUDGET_OPTIONS[0].label, lang);
  const defaultTimeline = t(TIMELINE_OPTIONS[0].label, lang);
  const defaultBrief = lang === 'th'
    ? `สวัสดีครับ สนใจจ้างงานด้าน: ${defaultService}\nงบประมาณ: ${defaultBudget}\nกำหนดส่ง: ${defaultTimeline}`
    : `Hi Disk, I'd like to discuss: ${defaultService}\nBudget: ${defaultBudget}\nTimeline: ${defaultTimeline}`;

  return `
    <div class="section__head">
      <p class="section__kicker">${t(UI.contactKicker, lang)}</p>
      <h2 class="section__title" id="contact-title">${t(UI.contactTitle, lang)}</h2>
      <p class="section__lede">${t(UI.contactLede, lang)}</p>
    </div>
    <div class="contact-layout">
      <form class="card brief-card" id="brief-form">
        <div class="field">
          <label for="brief-service">${t(UI.briefServiceLabel, lang)}</label>
          <select id="brief-service" name="service">
            ${SERVICES.map(s => `<option value="${s.id}">${t(s.title, lang)} (${t(s.startingPrice, lang)})</option>`).join('')}
          </select>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="brief-budget">${t(UI.briefBudgetLabel, lang)}</label>
            <select id="brief-budget" name="budget">
              ${BUDGET_OPTIONS.map(b => `<option value="${b.value}">${t(b.label, lang)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label for="brief-timeline">${t(UI.briefTimelineLabel, lang)}</label>
            <select id="brief-timeline" name="timeline">
              ${TIMELINE_OPTIONS.map(tm => `<option value="${tm.value}">${t(tm.label, lang)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="field">
          <label for="brief-details">${t(UI.briefDetailLabel, lang)}</label>
          <textarea id="brief-details" name="details" rows="3" placeholder="${sanitizeHTML(t(UI.briefDetailPlaceholder, lang))}"></textarea>
        </div>
        <div class="field">
          <label for="brief-preview">${t(UI.briefPreviewLabel, lang)}</label>
          <textarea id="brief-preview" class="brief-preview" rows="4" readonly>${sanitizeHTML(defaultBrief)}</textarea>
        </div>
        <div class="brief-actions">
          <button type="button" class="btn btn-line" id="brief-send-line">${t(UI.briefLineBtn, lang)}</button>
          <button type="button" class="btn btn-messenger" id="brief-send-messenger">${t(UI.briefMessengerBtn, lang)}</button>
          <button type="button" class="btn btn-ghost" id="brief-copy">${t(UI.briefCopyBtn, lang)}</button>
          <a class="btn btn-ghost" id="brief-send-email" href="mailto:${PROFILE.links.email}?subject=${encodeURIComponent('สอบถามงานกับ GGSK Studio')}&body=${encodeURIComponent(defaultBrief)}">${t(UI.briefEmailBtn, lang)}</a>
        </div>
      </form>

      <aside class="card channels-card">
        <h3 class="channels-card__title">${t(UI.channelTitle, lang)}</h3>
        <p class="channels-card__sub">${t(UI.channelSub, lang)}</p>
        <div class="channel-list">
          <a class="channel-item channel-item--line" href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">
            <div>
              <strong>LINE · ID: ${PROFILE.links.lineId}</strong>
              <span>${lang === 'th' ? 'ส่งบรีฟหรือรูปตัวอย่างสะดวกที่สุด' : 'Fastest way to send files & scope'}</span>
            </div>
            <span aria-hidden="true">→</span>
          </a>
          <a class="channel-item channel-item--messenger" href="${PROFILE.links.messengerUrl}" target="_blank" rel="noopener noreferrer">
            <div>
              <strong>Facebook Messenger · hddGGSK</strong>
              <span>${lang === 'th' ? 'ทักแชทเพจ GGSK ได้ตลอดเวลา' : 'Direct chat via Facebook Page'}</span>
            </div>
            <span aria-hidden="true">→</span>
          </a>
          <a class="channel-item channel-item--fastwork" href="${PROFILE.links.fastworkUrl}" target="_blank" rel="noopener noreferrer">
            <div>
              <strong>Fastwork · @ng7dih</strong>
              <span>${lang === 'th' ? 'สั่งจ้างผ่านระบบตัวกลาง Fastwork คุ้มครองผู้ว่าจ้าง' : 'Escrow-protected checkout via Fastwork'}</span>
            </div>
            <span aria-hidden="true">→</span>
          </a>
          <a class="channel-item" href="mailto:${PROFILE.links.email}">
            <div>
              <strong>Email · ${PROFILE.links.email}</strong>
              <span>${lang === 'th' ? 'สำหรับส่งเอกสาร TOR หรือใบเสนอราคา' : 'For formal specs or company inquiries'}</span>
            </div>
            <span aria-hidden="true">→</span>
          </a>
        </div>
        <div class="social-mini">
          <a href="${PROFILE.links.facebookUrl}" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="${PROFILE.links.tiktokUrl}" target="_blank" rel="noopener noreferrer">TikTok</a>
          <a href="${PROFILE.links.youtubeUrl}" target="_blank" rel="noopener noreferrer">YouTube</a>
          <a href="${PROFILE.links.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
      </aside>
    </div>`;
}

export function renderStickyBar(lang: Lang): string {
  return `
    <div class="sticky-cta__inner">
      <span class="sticky-cta__label">${t(UI.stickyLabel, lang)}</span>
      <a class="btn btn-line btn-xs" href="${PROFILE.links.lineUrl}" target="_blank" rel="noopener noreferrer">LINE</a>
      <a class="btn btn-messenger btn-xs" href="${PROFILE.links.messengerUrl}" target="_blank" rel="noopener noreferrer">Messenger</a>
      <a class="btn btn-fastwork btn-xs" href="${PROFILE.links.fastworkUrl}" target="_blank" rel="noopener noreferrer">Fastwork</a>
    </div>`;
}
