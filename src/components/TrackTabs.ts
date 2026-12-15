import { TRACKS, type TrackId } from '../data/tracks';
import { renderTracksSection } from '../render/markup';
import { sfx } from '../core/sfx';
import type { Lang } from '../data/types';

export class TrackTabsController {
  private container: HTMLElement;
  private lang: Lang;
  private activeTrack: TrackId = 'web';
  private onPickForContact: (track: TrackId, packageLabel?: string) => void;
  private onAfterRender?: () => void;

  constructor(
    container: HTMLElement,
    lang: Lang,
    onPickForContact: (track: TrackId, packageLabel?: string) => void,
    onAfterRender?: () => void
  ) {
    this.container = container;
    this.lang = lang;
    this.onPickForContact = onPickForContact;
    this.onAfterRender = onAfterRender;
    this.bind();
  }

  public setLang(lang: Lang) {
    this.lang = lang;
    this.render();
  }

  public selectTrack(next: TrackId, scrollIntoView = false) {
    if (!TRACKS.some(t => t.id === next)) return;
    if (next !== this.activeTrack) {
      this.activeTrack = next;
      this.render();
    }
    if (scrollIntoView) {
      this.container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  public getActiveTrack(): TrackId {
    return this.activeTrack;
  }

  private render() {
    this.container.innerHTML = renderTracksSection(this.lang, this.activeTrack);
    this.container.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => el.classList.add('is-in'));
    this.onAfterRender?.();
  }

  private bind() {
    this.container.addEventListener('click', e => {
      const target = e.target instanceof Element ? e.target : null;

      const tab = target?.closest<HTMLButtonElement>('[data-track-tab]');
      if (tab?.dataset.trackTab) {
        const next = tab.dataset.trackTab as TrackId;
        if (next !== this.activeTrack && TRACKS.some(t => t.id === next)) {
          sfx.play('switch');
          this.activeTrack = next;
          this.render();
          document.getElementById(`tab-${next}`)?.focus();
        }
        return;
      }

      const pick = target?.closest<HTMLButtonElement>('[data-pick-track]');
      if (pick?.dataset.pickTrack) {
        sfx.play('confirm');
        this.onPickForContact(pick.dataset.pickTrack as TrackId, pick.dataset.pickPackage || '');
      }
    });
  }
}
