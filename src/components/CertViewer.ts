import '../styles/modals.css';
import { CERTS, type CertCategory } from '../data/certs';
import { renderCertsSection } from '../render/certsMarkup';
import { sfx } from '../core/sfx';
import type { Lang } from '../data/types';

export class CertsController {
  private container: HTMLElement;
  private lang: Lang;
  private expanded = false;
  private activeCat: 'all' | CertCategory = 'all';
  private selectedId: string = CERTS.find(c => c.featured)?.id ?? CERTS[0].id;

  constructor(container: HTMLElement, lang: Lang) {
    this.container = container;
    this.lang = lang;
    this.bind();
  }

  public setLang(lang: Lang) {
    this.lang = lang;
    this.render();
  }

  private render() {
    this.container.innerHTML = renderCertsSection(this.lang, this.expanded, this.activeCat, this.selectedId);
    this.container.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => el.classList.add('is-in'));
  }

  private bind() {
    this.container.addEventListener('click', e => {
      const target = e.target instanceof Element ? e.target : null;

      if (target?.closest('#certs-toggle-all')) {
        sfx.play('switch');
        this.expanded = !this.expanded;
        this.render();
        return;
      }

      const filterBtn = target?.closest<HTMLButtonElement>('[data-cert-filter]');
      if (filterBtn?.dataset.certFilter) {
        const nextCat = filterBtn.dataset.certFilter as 'all' | CertCategory;
        if (nextCat !== this.activeCat) {
          sfx.play('tick');
          this.activeCat = nextCat;
          const matching = nextCat === 'all' ? CERTS : CERTS.filter(c => c.category === nextCat);
          if (!matching.some(c => c.id === this.selectedId)) {
            this.selectedId = matching[0]?.id ?? CERTS[0].id;
          }
          this.render();
        }
        return;
      }

      const certBtn = target?.closest<HTMLButtonElement>('[data-cert-select]');
      if (certBtn?.dataset.certSelect && certBtn.dataset.certSelect !== this.selectedId) {
        sfx.play('tick');
        this.selectedId = certBtn.dataset.certSelect;
        this.render();
      }
    });
  }
}
