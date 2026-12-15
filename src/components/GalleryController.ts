/**
 * Reusable Interactive Slideshow, Gallery & Full-Screen Lightbox Controller
 * - Reads slide data directly from TRACKS & WORK_HIGHLIGHTS (keeps HTML lean for Lighthouse 100)
 * - Gentle auto-play when visible (pauses on hover, focus, hidden tab, lightbox open, reduced motion)
 * - Prev/Next arrows, thumbnail or labeled pill strip, touch swipe, click-to-zoom native <dialog>
 */

import '../styles/modals.css';
import { sanitizeHTML } from '../core/security';
import { sfx } from '../core/sfx';
import type { GallerySlide } from '../data/gallery';
import { t } from '../data/i18n';
import { TRACKS } from '../data/tracks';
import type { Lang } from '../data/types';
import { WORK_HIGHLIGHTS } from '../data/work';
import { renderLightboxMarkup } from '../render/markup';

interface ResolvedSlide {
  src: string;
  fullSrc?: string;
  alt: string;
  caption: string;
  shortLabel?: string;
  badge?: string;
  verifyUrl?: string;
  fit?: 'cover' | 'contain';
}

interface GalleryState {
  el: HTMLElement;
  id: string;
  slides: ResolvedSlide[];
  index: number;
  hovered: boolean;
  focused: boolean;
  visible: boolean;
  timer: number;
}

function getSlidesById(id: string, lang: Lang): ResolvedSlide[] {
  let raw: GallerySlide[] | undefined;
  if (id.startsWith('track-')) {
    const trackId = id.slice(6);
    raw = TRACKS.find(tr => tr.id === trackId)?.proof.slides;
  } else {
    raw = WORK_HIGHLIGHTS.find(w => w.id === id)?.slides;
  }
  if (!raw) return [];
  return raw.map(s => ({
    src: s.src,
    fullSrc: s.fullSrc,
    alt: t(s.alt, lang),
    caption: t(s.caption, lang),
    shortLabel: s.shortLabel ? t(s.shortLabel, lang) : undefined,
    badge: s.badge,
    verifyUrl: s.verifyUrl,
    fit: s.fit
  }));
}

export class GalleryController {
  private lang: Lang;
  private galleries = new Map<string, GalleryState>();
  private observer: IntersectionObserver | null = null;
  private reducedMotion = false;
  private activeLightboxId: string | null = null;
  private swipeStartX = 0;
  private swipeStartY = 0;
  private swipeGalleryEl: HTMLElement | null = null;

  constructor(lang: Lang) {
    this.lang = lang;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.bindGlobalEvents();
  }

  public setLang(lang: Lang): void {
    this.lang = lang;
    this.refresh();
  }

  public refresh(): void {
    for (const st of this.galleries.values()) {
      window.clearInterval(st.timer);
    }
    this.galleries.clear();
    this.observer?.disconnect();

    const nodes = document.querySelectorAll<HTMLElement>('[data-gallery-id]');
    if (!nodes.length) return;

    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            const el = entry.target as HTMLElement;
            const id = el.dataset.galleryId;
            if (!id) continue;
            const st = this.galleries.get(id);
            if (!st) continue;
            st.visible = entry.isIntersecting;
            this.syncAutoplay(st);
          }
        },
        { threshold: 0.25 }
      );
    }

    nodes.forEach(el => {
      const id = el.dataset.galleryId;
      if (!id) return;
      const slides = getSlidesById(id, this.lang);
      if (!slides.length) return;

      const state: GalleryState = {
        el,
        id,
        slides,
        index: 0,
        hovered: false,
        focused: false,
        visible: false,
        timer: 0
      };
      this.hydrateStrip(state);
      this.galleries.set(id, state);
      this.observer?.observe(el);
    });
  }

  private hydrateStrip(st: GalleryState): void {
    const strip = st.el.querySelector<HTMLElement>('[data-gal-strip]');
    if (!strip || strip.childElementCount > 0 || st.slides.length <= 1) return;
    const mode = strip.dataset.galStrip;
    if (mode === 'pills') {
      strip.innerHTML = st.slides
        .map(
          (s, i) =>
            `<button type="button" class="gallery__pill${i === 0 ? ' is-active' : ''}" data-gal-index="${i}" aria-pressed="${i === 0}">${sanitizeHTML(s.shortLabel || String(i + 1).padStart(2, '0'))}</button>`
        )
        .join('');
    } else {
      strip.innerHTML = st.slides
        .map(
          (s, i) =>
            `<button type="button" class="gallery__thumb${i === 0 ? ' is-active' : ''}" data-gal-index="${i}" aria-pressed="${i === 0}" aria-label="${sanitizeHTML(`${i + 1}/${st.slides.length}: ${s.alt}`)}"><img src="${s.src}" alt="" width="120" height="75" loading="lazy" fetchpriority="low" decoding="async"></button>`
        )
        .join('');
    }
  }

  private syncAutoplay(st: GalleryState): void {
    window.clearInterval(st.timer);
    st.timer = 0;
    if (
      this.reducedMotion ||
      st.slides.length <= 1 ||
      !st.visible ||
      st.hovered ||
      st.focused ||
      document.hidden ||
      this.activeLightboxId !== null
    ) {
      return;
    }
    st.timer = window.setInterval(() => {
      if (document.hidden || this.activeLightboxId !== null) return;
      this.goTo(st.id, st.index + 1, false);
    }, 4500);
  }

  private goTo(id: string, nextIndex: number, withSound = true): void {
    const st = this.galleries.get(id);
    if (!st || !st.slides.length) return;
    const total = st.slides.length;
    const idx = ((nextIndex % total) + total) % total;
    st.index = idx;
    const slide = st.slides[idx];

    if (withSound) sfx.play('tick');

    const img = st.el.querySelector<HTMLImageElement>('[data-gal-img]');
    if (img) {
      img.classList.add('is-fading');
      window.setTimeout(() => {
        img.src = slide.src;
        img.alt = slide.alt;
        img.classList.toggle('is-contain', slide.fit === 'contain');
        img.classList.remove('is-fading');
      }, 80);
    }

    const counter = st.el.querySelector('[data-gal-counter]');
    if (counter) counter.textContent = `${idx + 1} / ${total}`;

    const badge = st.el.querySelector<HTMLElement>('[data-gal-badge]');
    if (badge) {
      badge.textContent = slide.badge || '';
      badge.hidden = !slide.badge;
    }

    const caption = st.el.querySelector('[data-gal-caption]');
    if (caption) caption.textContent = slide.caption;

    const thumbs = st.el.querySelectorAll<HTMLButtonElement>('[data-gal-index]');
    thumbs.forEach(btn => {
      const isCur = Number(btn.dataset.galIndex) === idx;
      btn.classList.toggle('is-active', isCur);
      btn.setAttribute('aria-pressed', String(isCur));
      if (isCur && withSound) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });

    if (this.activeLightboxId === id) {
      this.renderLightboxSlide(st);
    }
  }

  private getDialog(createIfMissing = false): HTMLDialogElement | null {
    let el = document.getElementById('gallery-lightbox');
    if (!el && createIfMissing) {
      const root = document.getElementById('lightbox-root');
      if (root) {
        root.innerHTML = renderLightboxMarkup(this.lang);
        el = document.getElementById('gallery-lightbox');
      }
    }
    return el instanceof HTMLDialogElement ? el : null;
  }

  private openLightbox(id: string): void {
    const st = this.galleries.get(id);
    const dialog = this.getDialog(true);
    if (!st || !dialog) return;

    sfx.play('switch');
    this.activeLightboxId = id;
    for (const g of this.galleries.values()) this.syncAutoplay(g);
    this.renderLightboxSlide(st);
    if (!dialog.open) dialog.showModal();
  }

  private closeLightbox(): void {
    const dialog = this.getDialog();
    if (dialog?.open) dialog.close();
    this.activeLightboxId = null;
    for (const g of this.galleries.values()) this.syncAutoplay(g);
  }

  private renderLightboxSlide(st: GalleryState): void {
    const dialog = this.getDialog();
    if (!dialog) return;
    const slide = st.slides[st.index];
    if (!slide) return;

    const img = dialog.querySelector<HTMLImageElement>('#lb-img');
    const title = dialog.querySelector('#lb-caption');
    const badge = dialog.querySelector<HTMLElement>('#lb-badge');
    const counter = dialog.querySelector('#lb-counter');
    const verify = dialog.querySelector<HTMLAnchorElement>('#lb-verify');

    if (img) {
      img.src = slide.fullSrc || slide.src;
      img.alt = slide.alt;
    }
    if (title) title.textContent = slide.caption;
    if (badge) {
      badge.textContent = slide.badge || '';
      badge.hidden = !slide.badge;
    }
    if (counter) counter.textContent = `${st.index + 1} / ${st.slides.length}`;
    if (verify) {
      if (slide.verifyUrl) {
        verify.href = slide.verifyUrl;
        verify.textContent = this.lang === 'th' ? 'เปิดลิงก์ยืนยันต้นฉบับ ↗' : 'Verify original source ↗';
        verify.hidden = false;
      } else {
        verify.hidden = true;
      }
    }
  }

  private bindGlobalEvents(): void {
    document.addEventListener('click', e => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;

      const dialog = this.getDialog();
      if (dialog && e.target === dialog) {
        this.closeLightbox();
        return;
      }
      if (target.closest('#lb-close')) {
        sfx.play('tick');
        this.closeLightbox();
        return;
      }
      if (target.closest('#lb-prev') && this.activeLightboxId) {
        const st = this.galleries.get(this.activeLightboxId);
        if (st) this.goTo(st.id, st.index - 1, true);
        return;
      }
      if (target.closest('#lb-next') && this.activeLightboxId) {
        const st = this.galleries.get(this.activeLightboxId);
        if (st) this.goTo(st.id, st.index + 1, true);
        return;
      }

      const galEl = target.closest<HTMLElement>('[data-gallery-id]');
      if (!galEl?.dataset.galleryId) return;
      const id = galEl.dataset.galleryId;
      const st = this.galleries.get(id);
      if (!st) return;

      if (target.closest('[data-gal-prev]')) {
        this.goTo(id, st.index - 1, true);
        return;
      }
      if (target.closest('[data-gal-next]')) {
        this.goTo(id, st.index + 1, true);
        return;
      }
      const idxBtn = target.closest<HTMLButtonElement>('[data-gal-index]');
      if (idxBtn?.dataset.galIndex !== undefined) {
        this.goTo(id, Number(idxBtn.dataset.galIndex), true);
        return;
      }
      if (target.closest('[data-gal-zoom]')) {
        this.openLightbox(id);
      }
    });

    document.addEventListener('pointerover', e => {
      const galEl = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-gallery-id]') : null;
      const st = galEl?.dataset.galleryId ? this.galleries.get(galEl.dataset.galleryId) : null;
      if (st && !st.hovered) {
        st.hovered = true;
        this.syncAutoplay(st);
      }
    });

    document.addEventListener('pointerout', e => {
      const galEl = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-gallery-id]') : null;
      const related = e.relatedTarget instanceof Element ? e.relatedTarget.closest<HTMLElement>('[data-gallery-id]') : null;
      if (galEl && galEl !== related && galEl.dataset.galleryId) {
        const st = this.galleries.get(galEl.dataset.galleryId);
        if (st && st.hovered) {
          st.hovered = false;
          this.syncAutoplay(st);
        }
      }
    });

    document.addEventListener('focusin', e => {
      const galEl = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-gallery-id]') : null;
      const st = galEl?.dataset.galleryId ? this.galleries.get(galEl.dataset.galleryId) : null;
      if (st && !st.focused) {
        st.focused = true;
        this.syncAutoplay(st);
      }
    });

    document.addEventListener('focusout', e => {
      const galEl = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-gallery-id]') : null;
      const related = e.relatedTarget instanceof Element ? e.relatedTarget.closest<HTMLElement>('[data-gallery-id]') : null;
      if (galEl && galEl !== related && galEl.dataset.galleryId) {
        const st = this.galleries.get(galEl.dataset.galleryId);
        if (st && st.focused) {
          st.focused = false;
          this.syncAutoplay(st);
        }
      }
    });

    document.addEventListener(
      'touchstart',
      e => {
        const stage = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-gal-stage]') : null;
        if (!stage || e.touches.length !== 1) return;
        this.swipeGalleryEl = stage.closest<HTMLElement>('[data-gallery-id]');
        this.swipeStartX = e.touches[0].clientX;
        this.swipeStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    document.addEventListener(
      'touchend',
      e => {
        if (!this.swipeGalleryEl || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - this.swipeStartX;
        const dy = e.changedTouches[0].clientY - this.swipeStartY;
        const id = this.swipeGalleryEl.dataset.galleryId;
        this.swipeGalleryEl = null;
        if (!id || Math.abs(dx) < 38 || Math.abs(dx) < Math.abs(dy)) return;
        const st = this.galleries.get(id);
        if (!st) return;
        this.goTo(id, dx < 0 ? st.index + 1 : st.index - 1, true);
      },
      { passive: true }
    );

    document.addEventListener('keydown', e => {
      if (!this.activeLightboxId) return;
      const st = this.galleries.get(this.activeLightboxId);
      if (!st) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        this.goTo(st.id, st.index + 1, true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        this.goTo(st.id, st.index - 1, true);
      } else if (e.key === 'Escape') {
        this.closeLightbox();
      }
    });

    document.addEventListener(
      'close',
      e => {
        if (e.target instanceof HTMLDialogElement && e.target.id === 'gallery-lightbox') {
          this.activeLightboxId = null;
          for (const g of this.galleries.values()) this.syncAutoplay(g);
        }
      },
      true
    );
  }
}
