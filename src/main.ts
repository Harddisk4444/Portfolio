import { BriefController } from './components/BriefBuilder';
import { CertsController } from './components/CertViewer';
import { ProjectsController } from './components/ProjectsView';
import type { ServiceId } from './data/services';
import type { Lang } from './data/types';
import { UI, t } from './data/i18n';
import {
  renderContactSection,
  renderHero,
  renderNav,
  renderProcessAndFaq,
  renderServices,
  renderStickyBar,
  renderTrustStrip
} from './render/markup';

const LANG_KEY = 'ggsk_lang';

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'th') return saved;
  } catch {
    // ignore storage errors
  }
  return 'th';
}

function init() {
  let lang: Lang = getInitialLang();
  document.documentElement.lang = lang;

  const navEl = document.getElementById('topbar');
  const heroEl = document.getElementById('top');
  const trustEl = document.getElementById('trust');
  const servicesEl = document.getElementById('services');
  const projectsEl = document.getElementById('projects');
  const processEl = document.getElementById('process');
  const certsEl = document.getElementById('certs');
  const contactEl = document.getElementById('contact');
  const stickyEl = document.getElementById('sticky-cta');
  const skipEl = document.getElementById('skip-link');
  const footerNoteEl = document.getElementById('footer-note');

  const projectsCtrl = projectsEl ? new ProjectsController(projectsEl, lang) : null;
  const certsCtrl = certsEl ? new CertsController(certsEl, lang) : null;
  const briefCtrl = new BriefController(lang);

  const renderAllStaticSections = (nextLang: Lang) => {
    document.documentElement.lang = nextLang;
    if (skipEl) skipEl.textContent = t(UI.skipLink, nextLang);
    if (navEl) navEl.innerHTML = renderNav(nextLang);
    if (heroEl) heroEl.innerHTML = renderHero(nextLang);
    if (trustEl) trustEl.innerHTML = renderTrustStrip(nextLang);
    if (servicesEl) servicesEl.innerHTML = renderServices(nextLang);
    if (processEl) processEl.innerHTML = renderProcessAndFaq(nextLang);
    if (contactEl) {
      contactEl.innerHTML = renderContactSection(nextLang);
      briefCtrl.bind();
    }
    if (stickyEl) stickyEl.innerHTML = renderStickyBar(nextLang);
    if (footerNoteEl) footerNoteEl.textContent = t(UI.footerNote, nextLang);
    projectsCtrl?.setLang(nextLang);
    certsCtrl?.setLang(nextLang);
    briefCtrl.setLang(nextLang);
  };

  // Initial pass only needed if user previously chose EN (default static HTML is TH)
  if (lang === 'en') {
    renderAllStaticSections('en');
  }

  document.addEventListener('click', e => {
    const target = e.target instanceof Element ? e.target : null;

    if (target?.closest('#lang-toggle')) {
      lang = lang === 'th' ? 'en' : 'th';
      try {
        localStorage.setItem(LANG_KEY, lang);
      } catch {
        // ignore storage errors
      }
      renderAllStaticSections(lang);
      return;
    }

    const serviceBtn = target?.closest<HTMLElement>('[data-select-service]');
    if (serviceBtn?.dataset.selectService) {
      briefCtrl.selectService(serviceBtn.dataset.selectService as ServiceId);
    }
  });
}

init();
