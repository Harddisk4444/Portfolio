import { PROFILE } from '../data/profile';
import type { TrackId } from '../data/tracks';
import type { Lang } from '../data/types';
import { buildInquiryMessage, renderQuickBriefMarkup } from '../render/markup';
import { sfx } from '../core/sfx';
import { showToast } from './toast';

export class QuickBriefController {
  private container: HTMLElement;
  private lang: Lang;
  private selectedTrack: TrackId = 'web';
  private selectedPackage = '';
  private onJumpToContact: (track: TrackId, pkg: string, note: string) => void;

  constructor(
    container: HTMLElement,
    lang: Lang,
    onJumpToContact: (track: TrackId, pkg: string, note: string) => void
  ) {
    this.container = container;
    this.lang = lang;
    this.onJumpToContact = onJumpToContact;
    this.bind();
  }

  public setLang(lang: Lang): void {
    const dialog = this.getDialog();
    const wasOpen = dialog?.open ?? false;
    const note = this.getNote();
    this.lang = lang;
    this.selectedPackage = '';
    this.render(note, wasOpen);
  }

  private getDialog(): HTMLDialogElement | null {
    const el = this.container.querySelector('#quick-brief-dialog');
    return el instanceof HTMLDialogElement ? el : null;
  }

  private getNote(): string {
    const el = this.container.querySelector('#qb-note');
    return el instanceof HTMLTextAreaElement ? el.value : '';
  }

  private render(preservedNote = '', reopen = false): void {
    const launcherWasVisible =
      this.container.querySelector('#quick-brief-launcher')?.classList.contains('is-visible') ?? false;
    this.container.innerHTML = renderQuickBriefMarkup(this.lang, this.selectedTrack, this.selectedPackage);
    if (launcherWasVisible) {
      this.container.querySelector('#quick-brief-launcher')?.classList.add('is-visible');
    }
    if (preservedNote) {
      const el = this.container.querySelector('#qb-note');
      if (el instanceof HTMLTextAreaElement) el.value = preservedNote;
    }
    if (reopen) {
      this.getDialog()?.showModal();
    }
  }

  private async copyText(text: string): Promise<void> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // ignore clipboard errors
    }
  }

  private bind(): void {
    this.container.addEventListener('click', async e => {
      const target = e.target instanceof Element ? e.target : null;
      const dialog = this.getDialog();

      // Backdrop click closes dialog
      if (dialog && e.target === dialog) {
        dialog.close();
        return;
      }

      if (target?.closest('#quick-brief-launcher')) {
        sfx.play('switch');
        void import('../styles/modals.css').then(() => {
          if (!this.getDialog()) {
            this.render('', true);
          } else {
            this.getDialog()?.showModal();
          }
        });
        return;
      }

      if (target?.closest('#qb-close')) {
        sfx.play('tick');
        dialog?.close();
        return;
      }

      const trackBtn = target?.closest<HTMLButtonElement>('[data-qb-track]');
      if (trackBtn?.dataset.qbTrack) {
        sfx.play('switch');
        const note = this.getNote();
        this.selectedTrack = trackBtn.dataset.qbTrack as TrackId;
        this.selectedPackage = '';
        this.render(note, true);
        return;
      }

      const pkgBtn = target?.closest<HTMLButtonElement>('[data-qb-pkg]');
      if (pkgBtn?.dataset.qbPkg) {
        sfx.play('tick');
        const note = this.getNote();
        const nextPkg = pkgBtn.dataset.qbPkg;
        this.selectedPackage = this.selectedPackage === nextPkg ? '' : nextPkg;
        this.render(note, true);
        return;
      }

      if (target?.closest('#qb-send-line')) {
        sfx.play('confirm');
        const msg = buildInquiryMessage(this.lang, this.selectedTrack, this.selectedPackage, this.getNote());
        await this.copyText(msg);
        showToast(
          this.lang === 'th' ? 'คัดลอกข้อความแล้ว — กำลังเปิด LINE' : 'Copied — opening LINE',
          this.lang === 'th' ? 'วางข้อความในแชท LINE @hddlegend ได้เลย' : 'Paste in LINE (@hddlegend).'
        );
        dialog?.close();
        window.open(PROFILE.links.lineUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      if (target?.closest('#qb-send-messenger')) {
        sfx.play('confirm');
        const msg = buildInquiryMessage(this.lang, this.selectedTrack, this.selectedPackage, this.getNote());
        await this.copyText(msg);
        showToast(
          this.lang === 'th' ? 'คัดลอกข้อความแล้ว — กำลังเปิด Messenger' : 'Copied — opening Messenger',
          this.lang === 'th' ? 'วางข้อความในแชทเพจ GGSK ได้เลย' : 'Paste in Facebook Messenger.'
        );
        dialog?.close();
        window.open(PROFILE.links.messengerUrl, '_blank', 'noopener,noreferrer');
        return;
      }

      if (target?.closest('#qb-go-full')) {
        sfx.play('tick');
        const note = this.getNote();
        dialog?.close();
        this.onJumpToContact(this.selectedTrack, this.selectedPackage, note);
      }
    });
  }
}
