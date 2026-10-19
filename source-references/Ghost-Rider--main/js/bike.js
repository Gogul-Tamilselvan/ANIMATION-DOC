/* ═══════════════════════════════════════════════════════════════
   INTERLUDE — THE HELL CYCLE
   The machine is revealed before its rider.

   One pinned track, three movements, all pure functions of a
   spring-smoothed progress value:

     0.00–0.34  the approach — VIDEOS.transition, scroll-driven
     0.34–0.44  the ignition — a hellfire burst carries us over,
                so the two clips never hard-cut
     0.44–1.00  the showcase — VIDEOS.showcase rotates under the
                scroll while the specification panels surface one
                at a time

   Nothing autoplays and nothing loops: scroll is the projector,
   and every value reverses exactly on the way back up.
   ═══════════════════════════════════════════════════════════════ */

import { SpringProgress, beat, easeInOut, easeOut } from "./scroll.js";
import { Atmos } from "./atmos.js";

/* Transcoded all-intra from the uploads, so every scrub seek is a
   single-frame decode. Swap a src to change a movement's footage. */
export const VIDEOS = {
  transition: { src: "assets/video/bike-transition.mp4", fps: 30, duration: 13.17 },
  showcase: { src: "assets/video/bike-showcase.mp4", fps: 24, duration: 8 },
};

const BEATS = {
  approach: { a: 0.00, b: 0.34 },
  ignition: { a: 0.34, b: 0.44 },
  showcase: { a: 0.44, b: 1.00 },
};

/* The Hell Cycle, as the myth tells it. Placeholder copy — swap the
   text freely, the reveal choreography reads the array's length. */
export const SPECS = [
  { k: "Hell Cycle",    v: "Not built. Claimed. Whatever he touches becomes the machine." },
  { k: "Engine",        v: "Burns hellfire, never fuel. It has never once been refuelled." },
  { k: "Wheels",        v: "Leave the road on fire. Climb sheer walls. Cross open water." },
  { k: "Frame",         v: "Reforged from the vehicle he takes — chrome drawn over bone." },
  { k: "Chain",         v: "Coiled at the flank. It lengthens, it burns, it obeys." },
  { k: "Fire",          v: "Ignition on command. A trail that keeps burning long after." },
  { k: "Supernatural",  v: "Answers to no physics. Cannot be outrun, only outlived." },
  { k: "Signature",     v: "Two rings of flame in the dark, and the smell of scorched air." },
];

export class Bike {
  constructor(section) {
    this.section = section;
    this.spring = new SpringProgress(section);

    this.approachEl = section.querySelector("#bk-approach");
    this.showcaseEl = section.querySelector("#bk-showcase");
    this.flash = section.querySelector("#bk-flash");
    this.head = section.querySelector(".bk-head");
    this.specWrap = section.querySelector("#bk-specs");

    this.media = {};
    this.mount("transition", this.approachEl);
    this.mount("showcase", this.showcaseEl);

    this.buildSpecs();

    this.atmos = null;
    try {
      const c = section.querySelector("#bk-atmos");
      if (c) {
        this.atmos = new Atmos(c);
        if (this.atmos.dead) this.atmos = null;
      }
    } catch (e) { console.warn("bike atmos failed", e); }

    this.t = 0;
    this.fired = false;
  }

  /* the single seam where footage arrives */
  async mount(key, host) {
    const cfg = VIDEOS[key];
    const slot = { cfg, video: null, ready: false, duration: cfg.duration };
    this.media[key] = slot;
    if (!host) return;
    if (!cfg.src) { host.classList.add("is-awaiting"); return; }

    const v = document.createElement("video");
    v.muted = true; v.playsInline = true; v.preload = "auto";
    v.autoplay = false; v.loop = false;      /* scroll drives it */
    try {
      const r = await fetch(cfg.src);
      v.src = URL.createObjectURL(await r.blob());   /* instant seeks */
    } catch { v.src = cfg.src; }
    await new Promise((res) => {
      v.addEventListener("loadeddata", res, { once: true });
      setTimeout(res, 6000);
    });
    host.appendChild(v);
    slot.video = v;
    slot.duration = v.duration || cfg.duration;
    slot.ready = v.readyState >= 2;
    if (slot.ready) v.currentTime = 0.001;
  }

  buildSpecs() {
    if (!this.specWrap) return;
    this.specWrap.innerHTML = "";
    this.specEls = SPECS.map((s, i) => {
      const el = document.createElement("li");
      el.className = "bk-spec";
      el.innerHTML =
        `<span class="bk-spec-no">${String(i + 1).padStart(2, "0")}</span>` +
        `<span class="bk-spec-k">${s.k}</span>` +
        `<span class="bk-spec-v">${s.v}</span>`;
      this.specWrap.appendChild(el);
      return el;
    });
  }

  /* frame-accurate scrub; only seeks once the last one has landed */
  scrub(key, s) {
    const slot = this.media[key];
    if (!slot || !slot.ready || !slot.video || slot.video.seeking) return;
    const want = s * Math.max(slot.duration - 0.05, 0);
    if (Math.abs(want - slot.video.currentTime) > 1 / slot.cfg.fps) {
      slot.video.currentTime = want;
    }
  }

  resize() { this.atmos?.resize(); }

  update(dt) {
    const p = this.spring.update(dt);
    if (!this.spring.inView) return;
    this.t += dt;

    /* ── the approach ── */
    const ap = beat(p, BEATS.approach.a, BEATS.approach.b);
    const apOut = 1 - easeInOut(beat(p, 0.30, 0.40));
    this.approachEl.style.opacity = (easeInOut(Math.min(beat(p, 0, 0.05), 1)) * apOut).toFixed(3);
    this.approachEl.style.visibility = apOut > 0.001 ? "visible" : "hidden";
    this.scrub("transition", ap);

    /* ── the ignition: one burst carries us across ── */
    const ig = beat(p, BEATS.ignition.a, BEATS.ignition.b);
    const flare = Math.sin(Math.PI * ig) ** 1.6;
    if (this.flash) this.flash.style.opacity = (flare * 0.55).toFixed(3);
    if (ig > 0.04 && ig < 0.9 && !this.fired) {
      this.atmos?.pulse(this.t);
      this.fired = true;
    } else if (ig <= 0.02 || ig >= 0.95) {
      this.fired = false;
    }

    /* ── the showcase ── */
    const shIn = easeInOut(beat(p, 0.40, 0.50));
    this.showcaseEl.style.opacity = shIn.toFixed(3);
    this.showcaseEl.style.visibility = shIn > 0.001 ? "visible" : "hidden";
    const sh = beat(p, BEATS.showcase.a, BEATS.showcase.b);
    this.scrub("showcase", sh);

    /* the head fades out once the machine has the stage */
    if (this.head) {
      this.head.style.opacity = (1 - easeInOut(beat(p, 0.16, 0.32))).toFixed(3);
    }

    this.layoutSpecs(p);
    this.atmos?.update(dt, this.t, p);
  }

  /* specifications surface one at a time, never all at once */
  layoutSpecs(p) {
    if (!this.specEls) return;
    const START = 0.50, END = 0.98;
    const span = (END - START) / SPECS.length;
    this.specEls.forEach((el, i) => {
      const a = START + i * span;
      const inR = easeOut(beat(p, a, a + span * 0.30));
      /* each holds the stage alone, then dissolves into the next */
      const outR = 1 - easeInOut(beat(p, a + span * 0.82, a + span * 1.06));
      const o = Math.min(inR, outR);
      el.style.opacity = o.toFixed(3);
      el.style.transform = `translate3d(0, ${((1 - inR) * 20).toFixed(1)}px, 0)`;
      el.style.filter = `blur(${((1 - o) * 5).toFixed(1)}px)`;
    });
  }
}
