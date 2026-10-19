/* ═══════════════════════════════════════════════════════════════
   EMBERS — procedural sound design. No audio files.
   A sub-bass rumble (filtered brown noise) + randomized crackle
   impulses. Hovering the Rider swells the fire. Off by default;
   toggled from the header.
   ═══════════════════════════════════════════════════════════════ */

export class FireAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.hoverAmt = 0;
    this.hoverTarget = 0;
  }

  init() {
    if (this.ctx) return;
    const ctx = (this.ctx = new (window.AudioContext || window.webkitAudioContext)());

    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(ctx.destination);

    /* brown noise buffer, 4 s loop */
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    }

    /* rumble: brown noise → lowpass 90 Hz */
    const rumbleSrc = ctx.createBufferSource();
    rumbleSrc.buffer = buf; rumbleSrc.loop = true;
    const rumbleLP = ctx.createBiquadFilter();
    rumbleLP.type = "lowpass"; rumbleLP.frequency.value = 90;
    this.rumbleGain = ctx.createGain();
    this.rumbleGain.gain.value = 0.5;
    rumbleSrc.connect(rumbleLP).connect(this.rumbleGain).connect(this.master);
    rumbleSrc.start();

    /* fire body: same noise → bandpass, breathes with hover */
    const bodySrc = ctx.createBufferSource();
    bodySrc.buffer = buf; bodySrc.loop = true; bodySrc.playbackRate.value = 1.7;
    this.bodyBP = ctx.createBiquadFilter();
    this.bodyBP.type = "bandpass"; this.bodyBP.frequency.value = 900; this.bodyBP.Q.value = 0.6;
    this.bodyGain = ctx.createGain();
    this.bodyGain.gain.value = 0.02;
    bodySrc.connect(this.bodyBP).connect(this.bodyGain).connect(this.master);
    bodySrc.start();

    this.noiseBuf = buf;
    this.scheduleCrackle();
  }

  /* short bandpassed noise bursts at random intervals = crackle */
  scheduleCrackle() {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const fire = () => {
      if (this.enabled) {
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuf;
        src.playbackRate.value = 2 + Math.random() * 4;
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 1400 + Math.random() * 2800;
        bp.Q.value = 8;
        const g = ctx.createGain();
        const t = ctx.currentTime;
        const amp = (0.05 + Math.random() * 0.12) * (0.5 + this.hoverAmt);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(amp, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05 + Math.random() * 0.08);
        src.connect(bp).connect(g).connect(this.master);
        src.start(t, Math.random() * 3);
        src.stop(t + 0.25);
      }
      const wait = (60 + Math.random() * 320) / (1 + this.hoverAmt * 2.2);
      this.crackleTimer = setTimeout(fire, wait);
    };
    fire();
  }

  setEnabled(on) {
    this.enabled = on;
    if (on) {
      this.init();
      this.ctx.resume();
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(0.55, this.ctx.currentTime + 1.2);
    } else if (this.ctx) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.6);
    }
  }

  setHover(on) { this.hoverTarget = on ? 1 : 0; }

  update(dt) {
    if (!this.ctx || !this.enabled) return;
    this.hoverAmt += (this.hoverTarget - this.hoverAmt) * (1 - Math.exp(-dt * 3));
    this.bodyGain.gain.value = 0.02 + this.hoverAmt * 0.09;
    this.bodyBP.frequency.value = 900 + this.hoverAmt * 700;
  }
}
