/* ═══════════════════════════════════════════════════════════════
   CHAPTER V — JUDGEMENT
   A pinned, scroll-directed cinematic frame.

   The scroll IS the projector: progress drives playback, never a
   clock. No autoplay, no looping. Scrolling up rewinds exactly,
   because every value here is a pure function of progress.

   Until the final footage exists, MEDIA.src is null and the frame
   renders a placeholder that responds to scroll identically —
   timecode, transport rail and captions all track the scrub. Set
   MEDIA.src and mountMedia() swaps in the real clip; the pinning,
   smoothing and scrub mapping below never change.
   ═══════════════════════════════════════════════════════════════ */

import { SpringProgress, beat, easeInOut } from "./scroll.js";

/* transcoded all-intra, so every scrub seek is a single-frame decode */
export const MEDIA = {
  src: "assets/video/judgement.mp4",
  duration: 28.4,            /* replaced by the real duration */
  fps: 30,
};

/* the sequence occupies the middle; the edges breathe in and out */
const BEATS = { in: 0.10, out: 0.90 };

/* caption track — future copy slots in here, ranges are scrub-local */
const CAPTIONS = [
  { a: 0.06, b: 0.30, text: "Every soul keeps a ledger." },
  { a: 0.36, b: 0.60, text: "He has come to read yours." },
  { a: 0.66, b: 0.94, text: "Look into the fire. It remembers." },
];

export class Film {
  constructor(section) {
    this.section = section;
    this.frame = section.querySelector("#film-frame");
    this.mediaHost = section.querySelector("#film-media");
    this.cap = section.querySelector("#film-cap");
    this.head = section.querySelector(".film-head");

    this.spring = new SpringProgress(section);
    this.video = null;
    this.ready = false;
    this.duration = MEDIA.duration;

    this.mountMedia();
  }

  /* the single seam where the final asset arrives */
  async mountMedia() {
    if (!MEDIA.src) {
      this.mediaHost.classList.add("is-placeholder");
      return;
    }
    const v = document.createElement("video");
    v.muted = true; v.playsInline = true; v.preload = "auto";
    v.removeAttribute("autoplay"); v.loop = false;   /* scroll drives it */
    try {
      const r = await fetch(MEDIA.src);
      v.src = URL.createObjectURL(await r.blob());   /* instant seeks */
    } catch { v.src = MEDIA.src; }
    await new Promise((res) => {
      v.addEventListener("loadeddata", res, { once: true });
      setTimeout(res, 5000);
    });
    this.mediaHost.appendChild(v);
    this.video = v;
    this.duration = v.duration || MEDIA.duration;
    this.ready = v.readyState >= 2;
    if (this.ready) v.currentTime = 0.001;
  }

  update(dt) {
    const p = this.spring.update(dt);
    if (!this.spring.inView) return;

    /* frame settles in, holds, then releases into Chapter VI */
    const enter = easeInOut(beat(p, 0, BEATS.in));
    const leave = 1 - easeInOut(beat(p, BEATS.out, 1));
    const presence = Math.min(enter, leave);
    this.frame.style.opacity = presence.toFixed(3);
    this.frame.style.transform =
      `translate3d(0, ${((1 - enter) * 26 - (1 - leave) * 18).toFixed(1)}px, 0) ` +
      `scale(${(0.945 + 0.055 * enter - (1 - leave) * 0.03).toFixed(3)})`;
    if (this.head) this.head.style.opacity = (enter * leave).toFixed(3);

    /* the scrub itself */
    const s = beat(p, BEATS.in, BEATS.out);

    if (this.ready && this.video && !this.video.seeking) {
      const want = s * Math.max(this.duration - 0.05, 0);
      if (Math.abs(want - this.video.currentTime) > 1 / MEDIA.fps) {
        this.video.currentTime = want;
      }
    }

    /* transport — meaningful with or without footage */
    this.updateCaption(s);
  }

  updateCaption(s) {
    let active = null, o = 0;
    for (const c of CAPTIONS) {
      if (s <= c.a || s >= c.b) continue;
      const local = (s - c.a) / (c.b - c.a);
      o = easeInOut(Math.min(Math.min(local / 0.2, 1), Math.min((1 - local) / 0.2, 1)));
      active = c;
      break;
    }
    if (!active) { this.cap.style.opacity = 0; return; }
    if (this.cap.textContent !== active.text) this.cap.textContent = active.text;
    this.cap.style.opacity = o.toFixed(3);
    this.cap.style.transform = `translate3d(0, ${((1 - o) * 12).toFixed(1)}px, 0)`;
  }
}
