import type { CertsController } from './components/CertViewer';
import { ContactBoxController } from './components/ContactBox';
import type { GalleryController } from './components/GalleryController';
import { HeroCanvasController } from './components/HeroCanvas';
import { QuickBriefController } from './components/QuickBrief';
import { ScrollDirector } from './components/ScrollDirector';
import { TrackTabsController } from './components/TrackTabs';
import { sfx } from './core/sfx';
import { UI, t } from './data/i18n';
import type { TrackId } from './data/tracks';
import type { Lang } from './data/types';
import {
  renderFaqSection,
  renderHero,
  renderJourneySection,
  renderLightboxMarkup,
  renderManifestoSection,
  renderNav,
  renderStudioBreakSection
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

function scheduleIdle(fn: () => void, timeout = 450): void {
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(fn, { timeout });
  } else {
    globalThis.setTimeout(fn, 120);
  }
}

function init() {
  let lang: Lang = getInitialLang();
  document.documentElement.lang = lang;

  const skipEl = document.getElementById('skip-link');
  const navEl = document.getElementById('topbar');
  const heroEl = document.getElementById('top');
  const manifestoEl = document.getElementById('manifesto');
  const journeyEl = document.getElementById('journey');
  const tracksEl = document.getElementById('tracks');
  const workEl = document.getElementById('work');
  const studioBreakEl = document.getElementById('studio-break');
  const certsEl = document.getElementById('certs');
  const faqEl = document.getElementById('faq');
  const contactEl = document.getElementById('contact');
  const quickBriefEl = document.getElementById('quick-brief-root');
  const lightboxEl = document.getElementById('lightbox-root');
  const footerNoteEl = document.getElementById('footer-note');

  const heroCanvas = new HeroCanvasController();
  const scrollDirector = new ScrollDirector();

  let galleryCtrl: GalleryController | null = null;
  let galleryLoading: Promise<GalleryController> | null = null;
  const ensureGallery = (): Promise<GalleryController> => {
    if (galleryCtrl) return Promise.resolve(galleryCtrl);
    if (!galleryLoading) {
      galleryLoading = import('./components/GalleryController').then(mod => {
        galleryCtrl = new mod.GalleryController(lang);
        galleryCtrl.refresh();
        return galleryCtrl;
      });
    }
    return galleryLoading;
  };

  const contactCtrl = contactEl ? new ContactBoxController(contactEl, lang) : null;
  const tracksCtrl = tracksEl
    ? new TrackTabsController(
        tracksEl,
        lang,
        (trackId: TrackId, packageLabel?: string) => {
          contactCtrl?.selectTrack(trackId, true, packageLabel ?? '');
        },
        () => {
          void ensureGallery().then(g => g.refresh());
        }
      )
    : null;
  const quickBriefCtrl = quickBriefEl
    ? new QuickBriefController(quickBriefEl, lang, (trackId, pkg, note) => {
        contactCtrl?.selectTrack(trackId, true, pkg, note);
      })
    : null;

  let certsCtrl: CertsController | null = null;
  let certsLoading: Promise<CertsController | null> | null = null;

  const ensureCerts = (): Promise<CertsController | null> => {
    if (certsCtrl) return Promise.resolve(certsCtrl);
    if (!certsEl) return Promise.resolve(null);
    if (!certsLoading) {
      certsLoading = import('./components/CertViewer').then(mod => {
        certsCtrl = new mod.CertsController(certsEl, lang);
        return certsCtrl;
      });
    }
    return certsLoading;
  };

  if (certsEl) {
    certsEl.addEventListener(
      'click',
      e => {
        if (certsCtrl) return;
        const btn = e.target instanceof Element ? e.target.closest('button') : null;
        if (!btn) return;
        e.preventDefault();
        void ensureCerts().then(() => {
          const targetId = btn.id;
          const certSel = btn.getAttribute('data-cert-select');
          const certFilter = btn.getAttribute('data-cert-filter');
          if (targetId) document.getElementById(targetId)?.click();
          else if (certSel) certsEl.querySelector<HTMLButtonElement>(`[data-cert-select="${certSel}"]`)?.click();
          else if (certFilter) certsEl.querySelector<HTMLButtonElement>(`[data-cert-filter="${certFilter}"]`)?.click();
        });
      },
      { capture: true }
    );
  }

  // Ensure gallery activates immediately if user clicks before idle callback
  document.addEventListener(
    'click',
    e => {
      if (galleryCtrl) return;
      const btn = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-gal-prev],[data-gal-next],[data-gal-index],[data-gal-zoom]') : null;
      if (!btn) return;
      e.preventDefault();
      void ensureGallery().then(() => {
        btn.click();
      });
    },
    { capture: true }
  );

  const mountCanvas = () => {
    const canvas = document.getElementById('hero-canvas');
    heroCanvas.mount(canvas instanceof HTMLCanvasElement ? canvas : null);
  };

  const renderAll = (nextLang: Lang) => {
    document.documentElement.lang = nextLang;
    if (skipEl) skipEl.textContent = t(UI.skipLink, nextLang);
    if (navEl) navEl.innerHTML = renderNav(nextLang);
    if (heroEl) heroEl.innerHTML = renderHero(nextLang);
    if (manifestoEl) manifestoEl.innerHTML = renderManifestoSection(nextLang);
    if (journeyEl) journeyEl.innerHTML = renderJourneySection(nextLang);
    if (studioBreakEl) studioBreakEl.innerHTML = renderStudioBreakSection(nextLang);
    if (faqEl) faqEl.innerHTML = renderFaqSection(nextLang);
    if (lightboxEl) lightboxEl.innerHTML = renderLightboxMarkup(nextLang);
    if (footerNoteEl) footerNoteEl.textContent = t(UI.footerNote, nextLang);

    tracksCtrl?.setLang(nextLang);
    contactCtrl?.setLang(nextLang);
    quickBriefCtrl?.setLang(nextLang);
    void ensureCerts().then(ctrl => ctrl?.setLang(nextLang));
    if (workEl) {
      void import('./render/workMarkup').then(mod => {
        workEl.innerHTML = mod.renderWorkSection(nextLang);
        workEl.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => el.classList.add('is-in'));
        void ensureGallery().then(g => g.setLang(nextLang));
      });
    } else {
      void ensureGallery().then(g => g.setLang(nextLang));
    }

    sfx.syncButtons();
    mountCanvas();
    scrollDirector.refresh();
  };

  if (lang === 'en') {
    void import('./styles/modals.css');
    renderAll('en');
    scrollDirector.start();
  } else {
    sfx.syncButtons();
    requestAnimationFrame(() => scrollDirector.start());
    scheduleIdle(mountCanvas, 500);
    if (window.location.hash && window.location.hash !== '#top') {
      void import('./styles/modals.css');
    }
    const wakeBelowFold = () => {
      window.removeEventListener('scroll', wakeBelowFold);
      window.removeEventListener('pointerdown', wakeBelowFold);
      window.removeEventListener('keydown', wakeBelowFold);
      void import('./styles/modals.css');
      void ensureGallery();
    };
    window.addEventListener('scroll', wakeBelowFold, { passive: true, once: true });
    window.addEventListener('pointerdown', wakeBelowFold, { passive: true, once: true });
    window.addEventListener('keydown', wakeBelowFold, { passive: true, once: true });
  }

  document.addEventListener('click', e => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;

    if (target.closest('[data-sound-toggle]')) {
      sfx.toggle();
      return;
    }

    if (target.closest('#lang-toggle')) {
      sfx.play('switch');
      lang = lang === 'th' ? 'en' : 'th';
      try {
        localStorage.setItem(LANG_KEY, lang);
      } catch {
        // ignore storage errors
      }
      renderAll(lang);
      return;
    }

    const journeyCard = target.closest<HTMLButtonElement>('[data-journey-track]');
    if (journeyCard?.dataset.journeyTrack) {
      sfx.play('switch');
      tracksCtrl?.selectTrack(journeyCard.dataset.journeyTrack as TrackId, true);
      return;
    }

    const mobileLink = target.closest('.nav-mobile__panel a');
    if (mobileLink) {
      const details = mobileLink.closest('details');
      if (details) details.open = false;
    }
  });
}

init();
