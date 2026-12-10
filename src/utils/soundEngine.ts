// Procedural Web Audio engine for SabbaOS 2000:
// 1. Soft retro Y2K pop-up chime
// 2. Cozy lofi Y2K electric-piano chord loop (72 BPM, warm low-pass filtered)

class SabbaSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private lofiTimer: number | null = null;
  private isMusicPlaying = false;
  private stepIndex = 0;

  // Warm Y2K lofi chord progression: Fmaj7 -> Em7 -> Dm9 -> Cmaj7
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [164.81, 196.0, 246.94, 293.66], // Em7
    [146.83, 174.61, 220.0, 329.63], // Dm9
    [130.81, 164.81, 196.0, 246.94], // Cmaj7
  ];

  // Gentle top-note bell motif
  private readonly melodyNotes: (number | null)[] = [
    523.25,
    659.25,
    587.33,
    null,
    493.88,
    587.33,
    523.25,
    null,
    440.0,
    523.25,
    659.25,
    null,
    392.0,
    493.88,
    523.25,
    null,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.65;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public async unlock(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    return ctx.state === 'running';
  }

  public isRunning(): boolean {
    return this.ctx?.state === 'running';
  }

  public playPopupChime(enabled = true): void {
    if (!enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const notes = [587.33, 880.0]; // D5 -> A5 cheerful Y2K pop-up chime

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.065);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.065 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.065 + 0.24);

      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.26);
    });
  }

  private playLofiStep(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;

    const now = ctx.currentTime;

    // Trigger warm Rhodes-like chord every 4 steps (each bar)
    if (this.stepIndex % 4 === 0) {
      const chordIdx = Math.floor(this.stepIndex / 4) % this.chords.length;
      const chord = this.chords[chordIdx];

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(820, now);
      filter.connect(this.masterGain);

      chord.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        // Subtle detune for cozy lofi tape warmth
        osc.frequency.setValueAtTime(freq * (i === 1 ? 1.002 : 0.999), now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.028, now + 0.14);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);

        osc.connect(gain);
        gain.connect(filter);
        osc.start(now);
        osc.stop(now + 3.2);
      });
    }

    // Gentle high bell note on selected steps
    const melodyFreq = this.melodyNotes[this.stepIndex % this.melodyNotes.length];
    if (melodyFreq) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(melodyFreq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.018, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 1.0);
    }

    this.stepIndex = (this.stepIndex + 1) % 16;
  }

  public async startLofi(): Promise<boolean> {
    const unlocked = await this.unlock();
    if (!unlocked) return false;
    if (this.isMusicPlaying) return true;

    this.isMusicPlaying = true;
    this.playLofiStep();
    // 830ms per beat (~72 BPM)
    this.lofiTimer = window.setInterval(() => {
      this.playLofiStep();
    }, 830);
    return true;
  }

  public stopLofi(): void {
    this.isMusicPlaying = false;
    if (this.lofiTimer !== null) {
      window.clearInterval(this.lofiTimer);
      this.lofiTimer = null;
    }
  }
}

export const soundEngine = new SabbaSoundEngine();
