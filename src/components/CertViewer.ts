import { CERTS, type CertCategory } from '../data/certs';
import { renderCertsSection } from '../render/markup';
import type { Lang } from '../data/types';

export class CertsController {
  private container: HTMLElement;
  private lang: Lang;
  private activeCat: 'all' | CertCategory = 'all';
  private selectedId: string = CERTS[0].id;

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
    this.container.innerHTML = renderCertsSection(this.lang, this.activeCat, this.selectedId);
  }

  private bind() {
    this.container.addEventListener('click', e => {
      const target = e.target instanceof Element ? e.target : null;
      const filterBtn = target?.closest<HTMLButtonElement>('[data-cert-filter]');
      if (filterBtn?.dataset.certFilter) {
        const nextCat = filterBtn.dataset.certFilter as 'all' | CertCategory;
        if (nextCat !== this.activeCat) {
          this.activeCat = nextCat;
          const matching = nextCat === 'all' ? CERTS : CERTS.filter(c => c.category === nextCat);
          if (!matching.some(c => c.id === this.selectedId)) {
            this.selectedId = matching[0]?.id ?? CERTS[0].id;
          }
          this.render();
        }
        return;
      }

      const certBtn = target?.closest<HTMLButtonElement>('[data-cert-id]');
      if (certBtn?.dataset.certId && certBtn.dataset.certId !== this.selectedId) {
        this.selectedId = certBtn.dataset.certId;
        this.render();
      }
    });
  }
}
