import { PROFILE } from '../data/profile';
import type { TrackId } from '../data/tracks';
import type { Lang } from '../data/types';
import { buildInquiryMessage, renderContactSection } from '../render/markup';
import { sfx } from '../core/sfx';
import { showToast } from './toast';

export class ContactBoxController {
  private container: HTMLElement;
  private lang: Lang;
  private selectedTrack: TrackId = 'web';
  private selectedPackage = '';

  constructor(container: HTMLElement, lang: Lang) {
    this.container = container;
    this.lang = lang;
    this.bind();
    this.syncLiveOutputs();
  }

  public setLang(lang: Lang) {
    const existingNote = this.getNote();
    this.lang = lang;
    this.selectedPackage = '';
    this.render(existingNote);
  }

  public selectTrack(track: TrackId, shouldScroll = false, packageLabel?: string, preservedNoteOverride?: string) {
    const existingNote = preservedNoteOverride !== undefined ? preservedNoteOverride : this.getNote();
    const trackChanged = track !== this.selectedTrack;
    this.selectedTrack = track;
    if (packageLabel !== undefined) {
      this.selectedPackage = packageLabel;
    } else if (trackChanged) {
      this.selectedPackage = '';
    }
    this.render(existingNote);
    if (shouldScroll) {
      this.container.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        document.getElementById('contact-note')?.focus({ preventScroll: true });
      }, 320);
    }
  }

  private getNote(): string {
    const el = document.getElementById('contact-note');
    return el instanceof HTMLTextAreaElement ? el.value : '';
  }

  private render(preservedNote = '') {
    this.container.innerHTML = renderContactSection(this.lang, this.selectedTrack, this.selectedPackage);
    this.container.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el => el.classList.add('is-in'));
    if (preservedNote) {
      const el = document.getElementById('contact-note');
      if (el instanceof HTMLTextAreaElement) el.value = preservedNote;
    }
    this.syncLiveOutputs();
  }

  private buildMessage(): string {
    return buildInquiryMessage(this.lang, this.selectedTrack, this.selectedPackage, this.getNote());
  }

  private syncLiveOutputs() {
    const msg = this.buildMessage();
    const preview = document.getElementById('contact-msg-preview');
    if (preview) preview.textContent = msg;

    const link = document.getElementById('contact-send-email');
    if (link instanceof HTMLAnchorElement) {
      const subject = this.lang === 'th' ? 'สอบถามงานกับฮาร์ดดิสก์ (ggsk.dev)' : 'Project inquiry via ggsk.dev';
      link.href = `mailto:${PROFILE.links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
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
        this.syncLiveOutputs();
      }
    });

    this.container.addEventListener('click', async e => {
      const target = e.target instanceof Element ? e.target : null;

      if (target?.closest('#clear-selected-pkg')) {
        sfx.play('tick');
        const note = this.getNote();
        this.selectedPackage = '';
        this.render(note);
        return;
      }

      const trackChip = target?.closest<HTMLButtonElement>('[data-contact-track]');
      if (trackChip?.dataset.contactTrack) {
        sfx.play('switch');
        this.selectTrack(trackChip.dataset.contactTrack as TrackId, false);
        return;
      }

      const promptChip = target?.closest<HTMLButtonElement>('[data-fill-prompt]');
      if (promptChip?.dataset.fillPrompt) {
        sfx.play('tick');
        const el = document.getElementById('contact-note');
        if (el instanceof HTMLTextAreaElement) {
          el.value = promptChip.dataset.fillPrompt;
          el.focus();
          this.syncLiveOutputs();
        }
        return;
      }

      if (target?.closest('#copy-line-id')) {
        sfx.play('confirm');
        await this.copyText(PROFILE.links.lineId);
        showToast(
          this.lang === 'th' ? 'คัดลอก LINE ID แล้ว' : 'Copied LINE ID',
          `${PROFILE.links.lineId}`
        );
        return;
      }

      if (target?.closest('#contact-copy-btn')) {
        sfx.play('confirm');
        await this.copyText(this.buildMessage());
        showToast(
          this.lang === 'th' ? 'คัดลอกข้อความแล้ว' : 'Message copied',
          this.lang === 'th' ? 'นำไปวางใน LINE หรือแชทได้เลยครับ' : 'Paste into LINE or Messenger.'
        );
        return;
      }

      if (target?.closest('#contact-send-line')) {
        sfx.play('confirm');
        await this.copyText(this.buildMessage());
        showToast(
          this.lang === 'th' ? 'คัดลอกข้อความแล้ว — กำลังเปิด LINE' : 'Copied — opening LINE',
          this.lang === 'th' ? 'วางข้อความในแชท LINE @hddlegend ได้เลย' : 'Paste in LINE (@hddlegend).'
        );
        window.open(PROFILE.links.lineUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      if (target?.closest('#contact-send-messenger')) {
        sfx.play('confirm');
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
