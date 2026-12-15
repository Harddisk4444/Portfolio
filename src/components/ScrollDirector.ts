/**
 * Editorial Scrollytelling Director
 * Handles:
 *  - Sticky topbar state + global scroll progress hairline
 *  - Rotating hero phrases (accessible, zero CLS)
 *  - Word-by-word scroll reveal for the Studio Manifesto
 *  - Staggered section reveals & animated stat counters
 *  - Scroll-linked progress (--p) for GG [tile] SK break & parallax cards
 *  - Auto-visibility for floating Quick-Brief launcher
 */

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export class ScrollDirector {
  private phraseTimer = 0;
  private raf = 0;
  private revealObs: IntersectionObserver | null = null;
  private counterObs: IntersectionObserver | null = null;
  private contactObs: IntersectionObserver | null = null;
  private contactInView = false;
  private reducedMotion = false;

  public start(): void {
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.addEventListener('scroll', this.scheduleScroll, { passive: true });
    window.addEventListener('resize', this.scheduleScroll, { passive: true });
    this.refresh();
  }

  public refresh(): void {
    const stream = document.querySelector<HTMLElement>('.hero-stream__track');
    if (stream && !stream.dataset.cloned && !this.reducedMotion) {
      stream.innerHTML += stream.innerHTML;
      stream.dataset.cloned = '1';
    }
    this.setupPhraseRotator();
    this.setupRevealObserver();
    this.setupCounterObserver();
    this.setupContactObserver();
    this.onScrollFrame();
  }

  public destroy(): void {
    window.clearInterval(this.phraseTimer);
    window.removeEventListener('scroll', this.scheduleScroll);
    window.removeEventListener('resize', this.scheduleScroll);
    this.revealObs?.disconnect();
    this.counterObs?.disconnect();
    this.contactObs?.disconnect();
    if (this.raf) cancelAnimationFrame(this.raf);
  }

  private scheduleScroll = (): void => {
    if (this.raf) return;
    this.raf = requestAnimationFrame(() => {
      this.raf = 0;
      this.onScrollFrame();
    });
  };

  private onScrollFrame(): void {
    const sy = window.scrollY || 0;
    const doc = document.documentElement;
    const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
    const globalP = clamp01(sy / maxScroll);

    doc.style.setProperty('--scroll-p', globalP.toFixed(4));

    const header = document.getElementById('topbar');
    if (header) {
      header.classList.toggle('is-stuck', sy > 12);
    }

    // Floating quick-brief launcher: show after hero, hide inside #contact
    const launcher = document.getElementById('quick-brief-launcher');
    if (launcher) {
      const showLauncher = sy > Math.min(460, window.innerHeight * 0.55) && !this.contactInView;
      launcher.classList.toggle('is-visible', showLauncher);
    }

    // Word-by-word scroll reveal for manifesto
    const manifesto = document.getElementById('manifesto');
    if (manifesto) {
      const words = manifesto.querySelectorAll<HTMLElement>('.reveal-word');
      if (words.length) {
        if (this.reducedMotion) {
          words.forEach(w => w.classList.add('is-lit'));
        } else {
          const rect = manifesto.getBoundingClientRect();
          const vh = window.innerHeight || 800;
          const start = vh * 0.9;
          const end = vh * 0.22;
          const p = clamp01((start - rect.top) / Math.max(start - end, 1));
          const litCount = Math.round(p * words.length);
          words.forEach((w, idx) => {
            w.classList.toggle('is-lit', idx < litCount);
          });
        }
      }
    }

    // Scroll progress for GG [tile] SK break
    const studioBreak = document.getElementById('studio-break');
    if (studioBreak) {
      const rect = studioBreak.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const p = this.reducedMotion ? 1 : clamp01((vh * 0.85 - rect.top) / Math.max(vh * 0.72, 1));
      studioBreak.style.setProperty('--break-p', p.toFixed(4));
      studioBreak.classList.toggle('is-open', p > 0.55);
    }
  }

  private setupPhraseRotator(): void {
    window.clearInterval(this.phraseTimer);
    const el = document.querySelector<HTMLElement>('[data-hero-rotator]');
    if (!el) return;

    let phrases: string[] = [];
    try {
      phrases = JSON.parse(el.dataset.phrases || '[]');
    } catch {
      phrases = [];
    }
    if (phrases.length <= 1 || this.reducedMotion) return;

    let idx = 0;
    this.phraseTimer = window.setInterval(() => {
      if (document.hidden) return;
      idx = (idx + 1) % phrases.length;
      el.classList.add('is-swapping');
      window.setTimeout(() => {
        el.textContent = phrases[idx];
        el.classList.remove('is-swapping');
      }, 220);
    }, 3100);
  }

  private setupRevealObserver(): void {
    this.revealObs?.disconnect();
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!targets.length) return;

    if (this.reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach(el => el.classList.add('is-in'));
      return;
    }

    this.revealObs = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            this.revealObs?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach(el => this.revealObs?.observe(el));
  }

  private setupCounterObserver(): void {
    this.counterObs?.disconnect();
    const counters = document.querySelectorAll<HTMLElement>('[data-counter]');
    if (!counters.length) return;

    if (this.reducedMotion || !('IntersectionObserver' in window)) {
      return;
    }

    this.counterObs = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          this.counterObs?.unobserve(el);
          const target = Number(el.dataset.counter || '0');
          const suffix = el.dataset.suffix || '';
          if (!Number.isFinite(target) || target <= 0) continue;

          const duration = 760;
          const startTime = performance.now();
          const step = (now: number) => {
            const t = clamp01((now - startTime) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            const val = Math.round(target * eased);
            el.textContent = `${val}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.35 }
    );

    counters.forEach(el => this.counterObs?.observe(el));
  }

  private setupContactObserver(): void {
    this.contactObs?.disconnect();
    const contactEl = document.getElementById('contact');
    if (!contactEl || !('IntersectionObserver' in window)) return;

    this.contactObs = new IntersectionObserver(
      entries => {
        this.contactInView = entries[0]?.isIntersecting ?? false;
        this.scheduleScroll();
      },
      { threshold: 0.15 }
    );
    this.contactObs.observe(contactEl);
  }
}
