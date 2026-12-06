import type { ProjectCategory } from '../data/projects';
import { renderProjects } from '../render/markup';
import type { Lang } from '../data/types';

export class ProjectsController {
  private container: HTMLElement;
  private lang: Lang;
  private activeFilter: 'all' | ProjectCategory = 'all';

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
    this.container.innerHTML = renderProjects(this.lang, this.activeFilter);
  }

  private bind() {
    this.container.addEventListener('click', e => {
      const target = e.target instanceof Element ? e.target : null;
      const btn = target?.closest<HTMLButtonElement>('[data-project-filter]');
      if (btn?.dataset.projectFilter) {
        const next = btn.dataset.projectFilter as 'all' | ProjectCategory;
        if (next !== this.activeFilter) {
          this.activeFilter = next;
          this.render();
        }
      }
    });
  }
}
