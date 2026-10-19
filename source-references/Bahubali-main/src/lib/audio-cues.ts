/**
 * A tiny synthesized cinematic audio bus — placeholder cues generated with the
 * Web Audio API so the duel has real, scroll-synchronized sound (thunder,
 * impacts, sword clashes, a tension rumble) without shipping any audio files.
 *
 * Everything is gated behind `enabled`, which is flipped by the sound toggle on
 * a genuine user gesture (browsers block audio otherwise). To use real audio
 * later, swap these synths for buffer playback — the cue API stays the same.
 */

type RumbleVoice = { o: OscillatorNode; o2: OscillatorNode; g: GainNode };
type AmbienceVoices = {
  drone: OscillatorNode;
  drone2: OscillatorNode;
  wind: AudioBufferSourceNode;
  g: GainNode;
};

class AudioBus {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private rumble: RumbleVoice | null = null;
  private ambience: AmbienceVoices | null = null;
  enabled = false;

  private ensure() {
    if (this.ctx) return;
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctor) return;
    this.ctx = new Ctor();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0001;
    this.master.connect(this.ctx.destination);
  }

  /** Resume the context under a user gesture and fade the bus up. */
  async enable() {
    this.ensure();
    if (!this.ctx || !this.master) return;
    if (this.ctx.state === "suspended") await this.ctx.resume();
    this.enabled = true;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), t);
    this.master.gain.linearRampToValueAtTime(0.85, t + 0.6);
  }

  disable() {
    this.enabled = false;
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.linearRampToValueAtTime(0.0001, t + 0.35);
    this.stopRumble();
    this.stopAmbience();
  }

  private ready() {
    return (
      this.enabled &&
      !!this.ctx &&
      !!this.master &&
      this.ctx.state === "running"
    );
  }

  private noise(dur: number): AudioBuffer {
    const ctx = this.ctx!;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  /** A rolling thunder crack: filtered noise sweep + a decaying sub-boom. */
  thunder(gain = 1) {
    if (!this.ready()) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noise(2.6);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(900, t);
    lp.frequency.exponentialRampToValueAtTime(110, t + 2.2);
    lp.Q.value = 0.7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.9 * gain, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0006, t + 2.4);
    src.connect(lp).connect(g).connect(this.master!);
    src.start(t);
    src.stop(t + 2.6);

    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(62, t);
    o.frequency.exponentialRampToValueAtTime(36, t + 1.8);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(0.85 * gain, t + 0.06);
    og.gain.exponentialRampToValueAtTime(0.0006, t + 2.0);
    o.connect(og).connect(this.master!);
    o.start(t);
    o.stop(t + 2.1);
  }

  /** A deep body-blow impact: pitch-dropping sine + a filtered click. */
  impact(intensity = 1) {
    if (!this.ready()) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;

    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(140, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.95 * intensity, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0006, t + 0.4);
    o.connect(g).connect(this.master!);
    o.start(t);
    o.stop(t + 0.42);

    const src = ctx.createBufferSource();
    src.buffer = this.noise(0.12);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 240;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.5 * intensity, t);
    ng.gain.exponentialRampToValueAtTime(0.0006, t + 0.14);
    src.connect(lp).connect(ng).connect(this.master!);
    src.start(t);
    src.stop(t + 0.14);
  }

  /** A metallic sword clash: bright bandpassed noise + detuned partials. */
  clash() {
    if (!this.ready()) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noise(0.22);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 3200;
    bp.Q.value = 0.9;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.45, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0006, t + 0.2);
    src.connect(bp).connect(g).connect(this.master!);
    src.start(t);
    src.stop(t + 0.22);

    [2600, 3300, 3900].forEach((f) => {
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.value = f;
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.0001, t);
      og.gain.exponentialRampToValueAtTime(0.1, t + 0.004);
      og.gain.exponentialRampToValueAtTime(0.0004, t + 0.16);
      o.connect(og).connect(this.master!);
      o.start(t);
      o.stop(t + 0.18);
    });
  }

  /** Start the low sub-bass tension drone (idempotent). */
  startRumble() {
    if (!this.ready() || this.rumble) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.value = 40;
    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.value = 41.3; // slow beating for unease
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 120;
    const g = ctx.createGain();
    g.gain.value = 0.0001;
    o.connect(lp);
    o2.connect(lp);
    lp.connect(g).connect(this.master!);
    o.start(t);
    o2.start(t);
    this.rumble = { o, o2, g };
  }

  /** Set tension drone intensity (0 → 1). */
  setTension(x: number) {
    if (!this.rumble || !this.ctx) return;
    const t = this.ctx.currentTime;
    this.rumble.g.gain.linearRampToValueAtTime(0.0001 + 0.5 * Math.max(0, Math.min(1, x)), t + 0.2);
  }

  stopRumble() {
    if (!this.rumble || !this.ctx) return;
    const t = this.ctx.currentTime;
    const voice = this.rumble;
    voice.g.gain.cancelScheduledValues(t);
    voice.g.gain.linearRampToValueAtTime(0.0001, t + 0.5);
    window.setTimeout(() => {
      try {
        voice.o.stop();
        voice.o2.stop();
      } catch {
        /* already stopped */
      }
    }, 620);
    this.rumble = null;
  }

  /** Sacred ambience — a deep drone + soft wind (for the prophecy chapter). */
  startAmbience() {
    if (!this.ready() || this.ambience) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const g = ctx.createGain();
    g.gain.value = 0.0001;
    g.connect(this.master!);

    const drone = ctx.createOscillator();
    drone.type = "sine";
    drone.frequency.value = 55;
    const drone2 = ctx.createOscillator();
    drone2.type = "sine";
    drone2.frequency.value = 82.4; // a fifth above — solemn
    const dlp = ctx.createBiquadFilter();
    dlp.type = "lowpass";
    dlp.frequency.value = 220;
    const dg = ctx.createGain();
    dg.gain.value = 0.5;
    drone.connect(dlp);
    drone2.connect(dlp);
    dlp.connect(dg).connect(g);

    const wind = ctx.createBufferSource();
    wind.buffer = this.noise(4);
    wind.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 480;
    bp.Q.value = 0.6;
    const wg = ctx.createGain();
    wg.gain.value = 0.14;
    wind.connect(bp).connect(wg).connect(g);

    drone.start(t);
    drone2.start(t);
    wind.start(t);
    g.gain.linearRampToValueAtTime(0.5, t + 2.5);
    this.ambience = { drone, drone2, wind, g };
  }

  stopAmbience() {
    if (!this.ambience || !this.ctx) return;
    const t = this.ctx.currentTime;
    const a = this.ambience;
    a.g.gain.cancelScheduledValues(t);
    a.g.gain.linearRampToValueAtTime(0.0001, t + 1.5);
    window.setTimeout(() => {
      try {
        a.drone.stop();
        a.drone2.stop();
        a.wind.stop();
      } catch {
        /* already stopped */
      }
    }, 1700);
    this.ambience = null;
  }

  /** A soft whoosh for title transitions. */
  whoosh() {
    if (!this.ready()) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noise(0.6);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.8;
    bp.frequency.setValueAtTime(300, t);
    bp.frequency.exponentialRampToValueAtTime(1800, t + 0.25);
    bp.frequency.exponentialRampToValueAtTime(400, t + 0.55);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.26, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0006, t + 0.58);
    src.connect(bp).connect(g).connect(this.master!);
    src.start(t);
    src.stop(t + 0.6);
  }

  /** A deep cinematic bass hit — for major impacts and climactic transitions. */
  bassHit(intensity = 1) {
    if (!this.ready()) return;
    const ctx = this.ctx!;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(95, t);
    o.frequency.exponentialRampToValueAtTime(28, t + 0.55);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(1.0 * intensity, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.9);
    o.connect(g).connect(this.master!);
    o.start(t);
    o.stop(t + 0.95);

    const src = ctx.createBufferSource();
    src.buffer = this.noise(0.3);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 160;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.4 * intensity, t);
    ng.gain.exponentialRampToValueAtTime(0.0005, t + 0.35);
    src.connect(lp).connect(ng).connect(this.master!);
    src.start(t);
    src.stop(t + 0.35);
  }
}

/** Shared singleton — imported by the sound toggle, duel, prophecy and finale. */
export const audioBus = new AudioBus();
