import { UI, t } from '../data/i18n';
import type { Lang } from '../data/types';
import { WORK_HIGHLIGHTS } from '../data/work';
import { renderGallery } from './markup';

export function renderWorkSection(lang: Lang): string {
  return `
    <div class="wrap">
      <div class="section-head" data-reveal>
        <p class="eyebrow eyebrow--dark">${t(UI.workEyebrow, lang)}</p>
        <h2 class="section-title" id="work-title">${t(UI.workHeading, lang)}</h2>
        <p class="section-lede">${t(UI.workSub, lang)}</p>
      </div>

      <div class="work-bento" data-reveal>
        ${WORK_HIGHLIGHTS.map(
          (item, idx) => `
          <article class="work-card ${idx === 0 ? 'work-card--featured' : ''}">
            <div class="work-card__gallery">
              ${renderGallery(item.id, item.slides, lang, { thumbMode: item.thumbMode })}
            </div>
            <div class="work-card__body">
              <p class="work-card__tag">${t(item.tag, lang)}</p>
              <h3 class="work-card__title">${t(item.title, lang)}</h3>
              <p class="work-card__summary">${t(item.summary, lang)}</p>
              <div class="work-card__links">
                ${item.links
                  .map(lk => `<a href="${lk.url}" target="_blank" rel="noopener noreferrer">${t(lk.label, lang)} →</a>`)
                  .join('')}
              </div>
            </div>
          </article>`
        ).join('')}
      </div>
    </div>`;
}
