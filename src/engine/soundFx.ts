/**
 * Lightweight Web Audio API sound effects (no external audio files required).
 * Safely no-ops if muted or if browser audio context is unavailable.
 */
class SoundFxEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainLevel = 0.08,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playPickupDrink() {
    this.playTone(440, 0.09, 'triangle', 0.09, 0);
    this.playTone(620, 0.12, 'triangle', 0.08, 0.06);
  }

  public playClueFound() {
    this.playTone(523.25, 0.1, 'sine', 0.08, 0);
    this.playTone(659.25, 0.1, 'sine', 0.08, 0.07);
    this.playTone(783.99, 0.16, 'sine', 0.09, 0.14);
  }

  public playTokenCollect() {
    this.playTone(880, 0.08, 'sine', 0.07, 0);
    this.playTone(1174.66, 0.16, 'sine', 0.08, 0.06);
  }

  public playRefusal() {
    this.playTone(220, 0.12, 'sawtooth', 0.04, 0);
    this.playTone(175, 0.16, 'sawtooth', 0.04, 0.09);
  }

  public playWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((note, idx) => {
      this.playTone(note, 0.22, 'triangle', 0.09, idx * 0.09);
    });
  }
}

export const soundFx = new SoundFxEngine();
