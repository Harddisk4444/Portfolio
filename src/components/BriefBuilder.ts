import { SERVICES, type ServiceId } from '../data/services';
import { PROFILE } from '../data/profile';
import { BUDGET_OPTIONS, TIMELINE_OPTIONS, t } from '../data/i18n';
import type { Lang } from '../data/types';
import { showToast } from './toast';

export class BriefController {
  private lang: Lang;

  constructor(initialLang: Lang) {
    this.lang = initialLang;
    this.bind();
  }

  public setLang(lang: Lang) {
    this.lang = lang;
    this.updatePreview();
  }

  public selectService(id: ServiceId) {
    const sel = document.getElementById('brief-service');
    if (sel instanceof HTMLSelectElement) {
      sel.value = id;
      this.updatePreview();
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      document.getElementById('brief-details')?.focus({ preventScroll: true });
    }, 300);
  }

  private buildSummary(): string {
    const svcEl = document.getElementById('brief-service');
    const bdgEl = document.getElementById('brief-budget');
    const tmlEl = document.getElementById('brief-timeline');
    const detEl = document.getElementById('brief-details');

    const svcId = svcEl instanceof HTMLSelectElement ? svcEl.value : 'web';
    const bdgVal = bdgEl instanceof HTMLSelectElement ? bdgEl.value : 'unsure';
    const tmlVal = tmlEl instanceof HTMLSelectElement ? tmlEl.value : 'flexible';
    const details = detEl instanceof HTMLTextAreaElement ? detEl.value.trim() : '';

    const svc = SERVICES.find(s => s.id === svcId) ?? SERVICES[0];
    const bdg = BUDGET_OPTIONS.find(b => b.value === bdgVal) ?? BUDGET_OPTIONS[0];
    const tml = TIMELINE_OPTIONS.find(x => x.value === tmlVal) ?? TIMELINE_OPTIONS[0];

    if (this.lang === 'th') {
      return [
        `สวัสดีครับ สนใจจ้างงานด้าน: ${t(svc.title, 'th')}`,
        `งบประมาณ: ${t(bdg.label, 'th')}`,
        `กำหนดส่ง: ${t(tml.label, 'th')}`,
        details ? `รายละเอียด: ${details}` : ''
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      `Hi Disk, I'd like a quote for: ${t(svc.title, 'en')}`,
      `Budget: ${t(bdg.label, 'en')}`,
      `Timeline: ${t(tml.label, 'en')}`,
      details ? `Details: ${details}` : ''
    ]
      .filter(Boolean)
      .join('\n');
  }

  public updatePreview() {
    const summary = this.buildSummary();
    const preview = document.getElementById('brief-preview');
    if (preview instanceof HTMLTextAreaElement) {
      preview.value = summary;
    }
    const emailLink = document.getElementById('brief-send-email');
    if (emailLink instanceof HTMLAnchorElement) {
      const subject = this.lang === 'th' ? 'สอบถามงานกับ GGSK Studio (ggsk.dev)' : 'Project Inquiry via ggsk.dev';
      emailLink.href = `mailto:${PROFILE.links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
    }
  }

  private async copySummary(): Promise<boolean> {
    const summary = this.buildSummary();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summary);
        return true;
      }
    } catch {
      // fallback below
    }
    const preview = document.getElementById('brief-preview');
    if (preview instanceof HTMLTextAreaElement) {
      preview.select();
      return document.execCommand('copy');
    }
    return false;
  }

  public bind() {
    const form = document.getElementById('brief-form');
    if (!form) return;

    form.addEventListener('input', () => this.updatePreview());
    form.addEventListener('change', () => this.updatePreview());

    document.getElementById('brief-copy')?.addEventListener('click', async () => {
      await this.copySummary();
      showToast(
        this.lang === 'th' ? 'คัดลอกบรีฟเรียบร้อย' : 'Brief copied',
        this.lang === 'th' ? 'นำไปวางส่งในแชท LINE หรือ Messenger ได้เลยครับ' : 'Ready to paste into LINE or Messenger.'
      );
    });

    document.getElementById('brief-send-line')?.addEventListener('click', async () => {
      await this.copySummary();
      showToast(
        this.lang === 'th' ? 'คัดลอกบรีฟแล้ว — กำลังเปิด LINE' : 'Brief copied — opening LINE',
        this.lang === 'th' ? 'กดวาง (Paste) ข้อความในแชท @hddlegend ได้เลย' : 'Paste the copied summary in LINE (@hddlegend).'
      );
      window.open(PROFILE.links.lineUrl, '_blank', 'noopener,noreferrer');
    });

    document.getElementById('brief-send-messenger')?.addEventListener('click', async () => {
      await this.copySummary();
      showToast(
        this.lang === 'th' ? 'คัดลอกบรีฟแล้ว — กำลังเปิด Messenger' : 'Brief copied — opening Messenger',
        this.lang === 'th' ? 'กดวาง (Paste) ข้อความในแชทเพจ GGSK ได้เลย' : 'Paste the copied summary in Facebook Messenger.'
      );
      window.open(PROFILE.links.messengerUrl, '_blank', 'noopener,noreferrer');
    });
  }
}
