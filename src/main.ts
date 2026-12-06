import { CertsController } from './components/CertViewer';
import { ContactBoxController } from './components/ContactBox';
import { TrackTabsController } from './components/TrackTabs';
import { UI, t } from './data/i18n';
import type { TrackId } from './data/tracks';
import type { Lang } from './data/types';
import { renderFaqSection, renderHero, renderNav, renderWorkSection } from './render/markup';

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

  const skipEl = document.getElementById('skip-link');
  const navEl = document.getElementById('topbar');
  const heroEl = document.getElementById('top');
  const tracksEl = document.getElementById('tracks');
  const workEl = document.getElementById('work');
  const certsEl = document.getElementById('certs');
  const faqEl = document.getElementById('faq');
  const contactEl = document.getElementById('contact');
  const footerNoteEl = document.getElementById('footer-note');

  const contactCtrl = contactEl ? new ContactBoxController(contactEl, lang) : null;
  const tracksCtrl = tracksEl
    ? new TrackTabsController(tracksEl, lang, (trackId: TrackId) => {
        contactCtrl?.selectTrack(trackId, true);
      })
    : null;
  const certsCtrl = certsEl ? new CertsController(certsEl, lang) : null;

  const renderAll = (nextLang: Lang) => {
    document.documentElement.lang = nextLang;
    if (skipEl) skipEl.textContent = t(UI.skipLink, nextLang);
    if (navEl) navEl.innerHTML = renderNav(nextLang);
    if (heroEl) heroEl.innerHTML = renderHero(nextLang);
    if (workEl) workEl.innerHTML = renderWorkSection(nextLang);
    if (faqEl) faqEl.innerHTML = renderFaqSection(nextLang);
    if (footerNoteEl) footerNoteEl.textContent = t(UI.footerNote, nextLang);
    tracksCtrl?.setLang(nextLang);
    certsCtrl?.setLang(nextLang);
    contactCtrl?.setLang(nextLang);
  };

  if (lang === 'en') {
    renderAll('en');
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
      renderAll(lang);
    }
  });
}

init();
