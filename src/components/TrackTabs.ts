import { TRACKS, type TrackId } from '../data/tracks';
import { renderTracksSection } from '../render/markup';
import type { Lang } from '../data/types';

export class TrackTabsController {
  private container: HTMLElement;
  private lang: Lang;
  private activeTrack: TrackId = 'web';
  private onPickForContact: (track: TrackId) => void;

  constructor(container: HTMLElement, lang: Lang, onPickForContact: (track: TrackId) => void) {
    this.container = container;
    this.lang = lang;
    this.onPickForContact = onPickForContact;
    this.bind();
  }

  public setLang(lang: Lang) {
    this.lang = lang;
    this.render();
  }

  public getActiveTrack(): TrackId {
    return this.activeTrack;
  }

  private render() {
    this.container.innerHTML = renderTracksSection(this.lang, this.activeTrack);
  }

  private bind() {
    this.container.addEventListener('click', e => {
      const target = e.target instanceof Element ? e.target : null;

      const tab = target?.closest<HTMLButtonElement>('[data-track-tab]');
      if (tab?.dataset.trackTab) {
        const next = tab.dataset.trackTab as TrackId;
        if (next !== this.activeTrack && TRACKS.some(t => t.id === next)) {
          this.activeTrack = next;
          this.render();
          document.getElementById(`tab-${next}`)?.focus();
        }
        return;
      }

      const pick = target?.closest<HTMLButtonElement>('[data-pick-track]');
      if (pick?.dataset.pickTrack) {
        this.onPickForContact(pick.dataset.pickTrack as TrackId);
      }
    });
  }
}
