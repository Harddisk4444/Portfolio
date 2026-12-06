import { PROFILE } from '../data/profile';
import { TRACKS, type TrackId } from '../data/tracks';
import { t } from '../data/i18n';
import type { Lang } from '../data/types';
import { renderContactSection } from '../render/markup';
import { showToast } from './toast';

export class ContactBoxController {
  private container: HTMLElement;
  private lang: Lang;
  private selectedTrack: TrackId = 'web';

  constructor(container: HTMLElement, lang: Lang) {
    this.container = container;
    this.lang = lang;
    this.bind();
  }

  public setLang(lang: Lang) {
    const existingNote = this.getNote();
    this.lang = lang;
    this.render(existingNote);
  }

  public selectTrack(track: TrackId, shouldScroll = false) {
    const existingNote = this.getNote();
    this.selectedTrack = track;
    this.render(existingNote);
    if (shouldScroll) {
      this.container.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        document.getElementById('contact-note')?.focus({ preventScroll: true });
      }, 280);
    }
  }

  private getNote(): string {
    const el = document.getElementById('contact-note');
    return el instanceof HTMLTextAreaElement ? el.value : '';
  }

  private render(preservedNote = '') {
    this.container.innerHTML = renderContactSection(this.lang, this.selectedTrack);
    if (preservedNote) {
      const el = document.getElementById('contact-note');
      if (el instanceof HTMLTextAreaElement) el.value = preservedNote;
    }
    this.syncEmailHref();
  }

  private buildMessage(): string {
    const tr = TRACKS.find(x => x.id === this.selectedTrack) ?? TRACKS[0];
    const note = this.getNote().trim();
    const trackTitle = t(tr.tabLabel, this.lang);

    if (this.lang === 'th') {
      return note
        ? `สวัสดีครับฮาร์ดดิสก์ สนใจคุยเรื่องงาน: ${trackTitle}\nรายละเอียด: ${note}`
        : `สวัสดีครับฮาร์ดดิสก์ สนใจคุยเรื่องงาน: ${trackTitle} ครับ`;
    }
    return note
      ? `Hi Harddisk, I'd like to discuss: ${trackTitle}\nNote: ${note}`
      : `Hi Harddisk, I'd like to discuss a ${trackTitle} project.`;
  }

  private syncEmailHref() {
    const link = document.getElementById('contact-send-email');
    if (link instanceof HTMLAnchorElement) {
      const subject = this.lang === 'th' ? 'สอบถามงานกับฮาร์ดดิสก์ (ggsk.dev)' : 'Project inquiry via ggsk.dev';
      link.href = `mailto:${PROFILE.links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(this.buildMessage())}`;
    }
  }

  private async copyText(text: string): Promise<boolean> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // fallback ignored
    }
    return false;
  }

  private bind() {
    this.container.addEventListener('input', e => {
      if (e.target instanceof HTMLTextAreaElement && e.target.id === 'contact-note') {
        this.syncEmailHref();
      }
    });

    this.container.addEventListener('click', async e => {
      const target = e.target instanceof Element ? e.target : null;

      const trackChip = target?.closest<HTMLButtonElement>('[data-contact-track]');
      if (trackChip?.dataset.contactTrack) {
        this.selectTrack(trackChip.dataset.contactTrack as TrackId, false);
        return;
      }

      const promptChip = target?.closest<HTMLButtonElement>('[data-fill-prompt]');
      if (promptChip?.dataset.fillPrompt) {
        const el = document.getElementById('contact-note');
        if (el instanceof HTMLTextAreaElement) {
          el.value = promptChip.dataset.fillPrompt;
          el.focus();
          this.syncEmailHref();
        }
        return;
      }

      if (target?.closest('#copy-line-id')) {
        await this.copyText(PROFILE.links.lineId);
        showToast(
          this.lang === 'th' ? 'คัดลอก LINE ID แล้ว' : 'Copied LINE ID',
          `${PROFILE.links.lineId}`
        );
        return;
      }

      if (target?.closest('#contact-copy-btn')) {
        await this.copyText(this.buildMessage());
        showToast(
          this.lang === 'th' ? 'คัดลอกข้อความแล้ว' : 'Message copied',
          this.lang === 'th' ? 'นำไปวางใน LINE หรือแชทได้เลยครับ' : 'Paste into LINE or Messenger.'
        );
        return;
      }

      if (target?.closest('#contact-send-line')) {
        await this.copyText(this.buildMessage());
        showToast(
          this.lang === 'th' ? 'คัดลอกข้อความแล้ว — กำลังเปิด LINE' : 'Copied — opening LINE',
          this.lang === 'th' ? 'วางข้อความในแชท LINE @hddlegend ได้เลย' : 'Paste in LINE (@hddlegend).'
        );
        window.open(PROFILE.links.lineUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      if (target?.closest('#contact-send-messenger')) {
        await this.copyText(this.buildMessage());
        showToast(
          this.lang === 'th' ? 'คัดลอกข้อความแล้ว — กำลังเปิด Messenger' : 'Copied — opening Messenger',
          this.lang === 'th' ? 'วางข้อความในแชทเพจ GGSK ได้เลย' : 'Paste in Facebook Messenger.'
        );
        window.open(PROFILE.links.messengerUrl, '_blank', 'noopener,noreferrer');
      }
    });
  }
}
