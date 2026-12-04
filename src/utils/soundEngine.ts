/**
 * Bộ tổng hợp âm thanh Web Audio API cho THE MOONLIGHT TAROT.
 * Không phụ thuộc file âm thanh ngoài, chạy mượt trực tiếp trên trình duyệt.
 * - Nhạc nền thư giãn: mặc định TẮT, bật khi người dùng nhấn nút.
 * - Âm thanh lật bài: tiếng chuông tinh thể nhẹ nhàng khi lật hoặc xào bài.
 */

class MoonlightSoundEngine {
  private ctx: AudioContext | null = null;
  private musicNodes: {
    oscillators: OscillatorNode[];
    lfo: OscillatorNode | null;
    masterGain: GainNode;
  } | null = null;
  private isMusicPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public startAmbientMusic(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.isMusicPlaying) return true;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 1.8);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(540, ctx.currentTime);
    filter.Q.setValueAtTime(0.8, ctx.currentTime);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // D minor / Fmaj9 celestial chord pad (D3, A3, E4, F4)
    const freqs = [146.83, 220.0, 329.63, 349.23];
    const oscillators: OscillatorNode[] = freqs.map((freq, index) => {
      const osc = ctx.createOscillator();
      osc.type = index % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime((index - 1.5) * 4, ctx.currentTime);

      const voiceGain = ctx.createGain();
      voiceGain.gain.setValueAtTime(index === 0 ? 0.35 : 0.2, ctx.currentTime);

      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start();
      return osc;
    });

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.14, ctx.currentTime);
    lfoGain.gain.setValueAtTime(160, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    this.musicNodes = { oscillators, lfo, masterGain };
    this.isMusicPlaying = true;
    return true;
  }

  public stopAmbientMusic(): void {
    if (!this.ctx || !this.musicNodes) {
      this.isMusicPlaying = false;
      return;
    }

    const { oscillators, lfo, masterGain } = this.musicNodes;
    const now = this.ctx.currentTime;
    try {
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.0001), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

      window.setTimeout(() => {
        oscillators.forEach((osc) => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // ignore already stopped
          }
        });
        try {
          lfo?.stop();
          lfo?.disconnect();
          masterGain.disconnect();
        } catch {
          // ignore
        }
      }, 650);
    } catch {
      // ignore
    }

    this.musicNodes = null;
    this.isMusicPlaying = false;
  }

  public playFlipSound(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [587.33, 880.0]; // D5 -> A5 crystalline shimmer
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);

      gain.gain.setValueAtTime(0.0001, now + i * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.055 / (i + 1), now + i * 0.055 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.5);
    });
  }

  public playShuffleSound(enabled: boolean): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    [0, 0.09, 0.18].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320 + idx * 65, now + offset);
      osc.frequency.exponentialRampToValueAtTime(190, now + offset + 0.08);

      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.03, now + offset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.11);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.13);
    });
  }
}

export const soundEngine = new MoonlightSoundEngine();
