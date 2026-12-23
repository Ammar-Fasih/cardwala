/**
 * Lightweight procedural ambient wedding soundtrack & tactile SFX using Web Audio API.
 * Includes:
 * - Warm tanpura-inspired drone + plucked Raga Yaman notes
 * - Soft paper rustle on hardcover book open
 * - Gentle golden chime on pull-the-tassel date reveal
 */

const MELODY_FREQS = [
  293.66, 329.63, 369.99, 415.3, 440.0, 493.88, 554.37, 587.33, 659.25, 739.99,
];

const MOTIFS = [
  [0, 2, 4, 3, 2, 0],
  [4, 5, 6, 7, 6, 4],
  [2, 4, 7, 9, 7, 4],
  [7, 6, 5, 4, 2, 1, 0],
];

class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private inputBus: BiquadFilterNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private timerId: number | null = null;
  private playing = false;
  private motifIndex = 0;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, ctx.currentTime);
      filter.Q.setValueAtTime(0.7, ctx.currentTime);

      const delay = ctx.createDelay(1.2);
      delay.delayTime.setValueAtTime(0.46, ctx.currentTime);
      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.32, ctx.currentTime);
      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.28, ctx.currentTime);

      filter.connect(master);
      filter.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay);
      delay.connect(wetGain);
      wetGain.connect(master);
      master.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = master;
      this.inputBus = filter;

      const droneFreqs = [146.83, 220.0, 293.66];
      droneFreqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.detune.setValueAtTime(idx === 1 ? 2 : -1.5, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.04 : 0.025, ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        this.droneOscs.push(osc);
      });

      return ctx;
    } catch {
      return null;
    }
  }

  private pluckNote(freq: number) {
    if (!this.ctx || !this.inputBus || !this.playing) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const shimmer = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    shimmer.type = 'sine';
    shimmer.frequency.setValueAtTime(freq * 2, now);

    const shimmerGain = this.ctx.createGain();
    shimmerGain.gain.setValueAtTime(0.18, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.11, now + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 2.1);

    osc.connect(env);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(env);
    env.connect(this.inputBus);

    osc.start(now);
    shimmer.start(now);
    osc.stop(now + 2.2);
    shimmer.stop(now + 2.2);
  }

  private scheduleNextNote() {
    if (!this.playing) return;
    const motif = MOTIFS[this.motifIndex % MOTIFS.length];
    const freqIdx = motif[this.stepIndex % motif.length];
    this.pluckNote(MELODY_FREQS[freqIdx]);

    this.stepIndex += 1;
    let waitMs = 1050 + Math.random() * 480;
    if (this.stepIndex >= motif.length) {
      this.stepIndex = 0;
      this.motifIndex += 1;
      waitMs = 2100 + Math.random() * 650;
    }

    this.timerId = window.setTimeout(() => this.scheduleNextNote(), waitMs);
  }

  /** Soft filtered-noise page turn sound (muted-safe) */
  playPageRustle() {
    if (!this.playing) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;

    try {
      const duration = 0.42;
      const sampleCount = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / sampleCount) * Math.PI);
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(1400, ctx.currentTime);
      bandpass.frequency.exponentialRampToValueAtTime(2400, ctx.currentTime + duration);
      bandpass.Q.setValueAtTime(1.1, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      source.connect(bandpass);
      bandpass.connect(gain);
      gain.connect(ctx.destination);
      source.start();
    } catch {
      // Fail quietly if Web Audio buffer is blocked
    }
  }

  /** Warm low-filtered swoosh simulating heavy velvet curtains gliding open */
  playCurtainWhoosh() {
    if (!this.playing) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;

    try {
      const duration = 0.95;
      const sampleCount = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < sampleCount; i += 1) {
        const white = Math.random() * 2 - 1;
        // Soft pink-ish velvet texture noise
        lastOut = (lastOut + 0.04 * white) / 1.04;
        data[i] = lastOut * 3.2 * Math.sin((i / sampleCount) * Math.PI);
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(280, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(920, ctx.currentTime + 0.35);
      filter.frequency.exponentialRampToValueAtTime(260, ctx.currentTime + duration);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.11, ctx.currentTime + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();
    } catch {
      // Fail quietly
    }
  }

  /** Warm crystalline golden chime on tassel reveal (muted-safe) */
  playRevealChime() {
    if (!this.playing) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;

    try {
      const chord = [587.33, 739.99, 880.0, 1174.66]; // D major radiant arpeggio
      chord.forEach((freq, idx) => {
        const now = ctx.currentTime + idx * 0.085;
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const env = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2, now);

        const ovGain = ctx.createGain();
        ovGain.gain.setValueAtTime(0.14, now);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.085, now + 0.02);
        env.gain.exponentialRampToValueAtTime(0.0006, now + 1.9);

        osc.connect(env);
        overtone.connect(ovGain);
        ovGain.connect(env);
        env.connect(ctx.destination);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + 2.0);
        overtone.stop(now + 2.0);
      });
    } catch {
      // Fail quietly
    }
  }

  async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      this.playing = true;
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.55, now + 1.3);

      if (this.timerId === null) {
        this.timerId = window.setTimeout(() => this.scheduleNextNote(), 650);
      }
      return true;
    } catch {
      return false;
    }
  }

  pause() {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  dispose() {
    this.pause();
    this.droneOscs.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    this.droneOscs = [];
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const weddingAudio = new AmbientMusicEngine();
