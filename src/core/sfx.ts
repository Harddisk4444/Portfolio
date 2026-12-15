/**
 * Lightweight opt-in Web Audio UI sound effects.
 * Disabled by default so visitors are never surprised by audio.
 */

const SFX_KEY = 'ggsk_sfx';

class SoundController {
  private enabled = false;
  private ctx: AudioContext | null = null;

  constructor() {
    try {
      this.enabled = localStorage.getItem(SFX_KEY) === 'on';
    } catch {
      this.enabled = false;
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    try {
      localStorage.setItem(SFX_KEY, this.enabled ? 'on' : 'off');
    } catch {
      // ignore storage errors
    }
    if (this.enabled) {
      this.play('confirm');
    }
    this.syncButtons();
    return this.enabled;
  }

  public syncButtons(): void {
    document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(this.enabled));
      btn.classList.toggle('is-on', this.enabled);
    });
  }

  public play(kind: 'tick' | 'switch' | 'confirm' = 'tick'): void {
    if (!this.enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      if (kind === 'tick') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(260, now + 0.028);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.032);
      } else if (kind === 'switch') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(640, now + 0.045);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.055);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.05);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.145);
      }
    } catch {
      // ignore audio context errors
    }
  }
}

export const sfx = new SoundController();
