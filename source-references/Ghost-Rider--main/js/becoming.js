/* ═══════════════════════════════════════════════════════════════
   CHAPTER III — THE BECOMING
   One pinned scroll track, four distinct movements, all pure
   functions of a spring-smoothed progress value:

     0.00–0.34  a diagonal train of four placeholder scene-frames
                glides from lower-right to upper-left — travelling
                through a timeline of memories; per-frame depth
                (speed, scale) keeps it dimensional
     0.34–0.66  a different movement entirely: four frames aligned
                in a single horizontal row sweep left → right
                across the middle of the screen, each card lifting
                as it crosses the centre of frame
     0.64–0.80  darkness settles, the chapter title breathes in
     0.78–1.00  the transformation media placeholder: a pinned,
                scroll-scrubbed cinematic frame with timecode and
                a molten scrub rail — wired so the final footage
                drops into MEDIA.videoSrc later without touching
                the interaction logic
   ═══════════════════════════════════════════════════════════════ */

import { Atmos } from "./atmos.js";

/* the transformation is the chapter's subject, so it holds the
   longest stretch of scroll; the earlier movements keep the same
   travel they always had (the section grew to make room) */
const BEATS = {
  frames: { a: 0.0, b: 0.22 },
  row: { a: 0.22, b: 0.44 },
  title: { a: 0.42, b: 0.55 },
  media: { a: 0.54, b: 1.0 },
};

/* ── the image sequence, in order ──────────────────────────────
   The first four ride the diagonal, the last four the row — the
   visitor meets them 1 → 8. To extend or re-shoot the chapter,
   add or swap entries here; nothing else needs to change. A null
   `src` simply renders an empty frame in its place. */
export const IMAGES = [
  { src: "assets/img/scenes/scene-01.jpg" },
  { src: "assets/img/scenes/scene-02.jpg" },
  { src: "assets/img/scenes/scene-03.jpg" },
  { src: "assets/img/scenes/scene-04.jpg" },
  { src: "assets/img/scenes/scene-05.jpg" },
  { src: "assets/img/scenes/scene-06.jpg" },
  /* Image 7 arrived as a saved web page, not an image file — drop
     the real file in as scene-07.jpg and set the src below. */
  { src: null },
  { src: "assets/img/scenes/scene-08.jpg" },
];

/* the transformation sequence — full-bleed and scroll-driven.
   Transcoded all-intra so every scrub seek is a single-frame decode.
   `zoom` 1 = exact cover; raise it to push in, lower to pull back. */
export const MEDIA = {
  videoSrc: "assets/video/transform.mp4",
  fps: 30,
  duration: 21,                    /* replaced by the real duration  */
  zoom: 1,
};

/* frame train: base centres (% of viewport) along a diagonal,
   travel carries them toward the upper-left; depth varies per frame */
/* spacing scales with the frame size so the diagonal keeps the same
   layered relationship now that the images are cinematic-scale */
const TRAIN = [
  { x: 26, y: 24, depth: 0.90 },
  { x: 74, y: 64, depth: 1.00 },
  { x: 122, y: 104, depth: 1.08 },
  { x: 170, y: 144, depth: 1.18 },
];
const TRAVEL = { x: -178, y: -166 };  /* total drift in vw/vh at p=1 */

const easeInOut = (t) => t * t * (3 - 2 * t);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

export class Becoming {
  constructor(section) {
    this.section = section;
    this.pin = section.querySelector(".bec-pin");
    this.train = section.querySelector("#bec-train");
    this.rowWrap = section.querySelector("#bec-row-wrap");
    this.row = section.querySelector("#bec-row");

    /* build both movements from the image sequence, in order */
    this.buildFrames();
    this.framePairs = [...section.querySelectorAll("#bec-train .bec-frame")]
      .map((el, i) => ({ el, cfg: TRAIN[i] }))
      .filter((p) => p.cfg);
    this.cards = [...section.querySelectorAll(".bec-card")];

    /* the world this chapter travels through */
    this.atmos = null;
    try {
      const c = section.querySelector("#bec-atmos");
      if (c) {
        this.atmos = new Atmos(c);
        if (this.atmos.dead) this.atmos = null;
      }
    } catch (e) { console.warn("atmos failed", e); }
    this.lastBeat = -1;
    this.title = section.querySelector("#bec-title");
    this.media = section.querySelector("#bec-media");
    this.video = section.querySelector("#bec-video");
    this.videoReady = false;
    this.duration = MEDIA.duration;
    this.mountVideo();

    this.p = 0;
    this.targetP = 0;
    this.pVel = 0;
    this.cursor = { x: 0.5, y: 0.5 };
    this.cursorTarget = { x: 0.5, y: 0.5 };
    this.inView = false;

    new IntersectionObserver(
      (es) => { this.inView = es[0].isIntersecting; },
      { rootMargin: "20% 0px" }
    ).observe(section);

    addEventListener("pointermove", (e) => {
      this.cursorTarget.x = e.clientX / innerWidth;
      this.cursorTarget.y = e.clientY / innerHeight;
    });
  }

  /* ── frames are generated from IMAGES, in sequence ── */
  buildFrames() {
    this.train.innerHTML = "";
    this.row.innerHTML = "";
    IMAGES.forEach((item, i) => {
      const diagonal = i < TRAIN.length;
      const el = document.createElement("figure");
      el.className = diagonal ? "bec-frame" : "bec-card";
      el.dataset.index = String(i + 1);
      el.appendChild(this.makeMedia(item, i));
      (diagonal ? this.train : this.row).appendChild(el);
    });
  }

  /* the single seam where imagery arrives */
  makeMedia(item, i) {
    const host = document.createElement("div");
    host.className = "bec-media";
    if (!item.src) {
      host.classList.add("is-empty");
      return host;
    }
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    host.appendChild(img);
    return host;
  }

  /* blob-load so every scrub seek hits local memory; never autoplays */
  async mountVideo() {
    const v = this.video;
    if (!v || !MEDIA.videoSrc) return;
    v.loop = false;
    v.autoplay = false;
    try {
      const r = await fetch(MEDIA.videoSrc);
      v.src = URL.createObjectURL(await r.blob());
    } catch { v.src = MEDIA.videoSrc; }
    await new Promise((res) => {
      v.addEventListener("loadeddata", res, { once: true });
      setTimeout(res, 6000);
    });
    this.duration = v.duration || MEDIA.duration;
    this.videoReady = v.readyState >= 2;
    this.applyFraming();
    if (this.videoReady) v.currentTime = 0.001;   /* decode first frame */
  }

  resize() {
    this.atmos?.resize();
    this.applyFraming();
  }

  /* cover fills the viewport; `zoom` trims or eases the crop without
     ever stretching the frame. Tune: SOV.becoming.setZoom(0.9) */
  applyFraming() {
    if (!this.video) return;
    const z = Math.max(MEDIA.zoom, 0.5);
    this.video.style.transform = z === 1 ? "" : `scale(${z})`;
    this.video.style.objectFit = z < 1 ? "contain" : "cover";
  }

  setZoom(z) {
    MEDIA.zoom = z;
    this.applyFraming();
  }

  readScroll() {
    const r = this.section.getBoundingClientRect();
    const track = r.height - innerHeight;
    if (track <= 0) return;
    this.targetP = clamp01(-r.top / track);
  }

  update(dt) {
    this.readScroll();
    if (!this.inView) return;

    /* same liquid spring as the ride — one motion language */
    const stiff = 30;
    const damp = 2 * Math.sqrt(stiff);
    const acc = (this.targetP - this.p) * stiff - this.pVel * damp;
    this.pVel += acc * dt;
    this.p += this.pVel * dt;
    if (this.p < 0) { this.p = 0; this.pVel = 0; }
    if (this.p > 1) { this.p = 1; this.pVel = 0; }

    const ck = 1 - Math.exp(-dt * 5);
    this.cursor.x += (this.cursorTarget.x - this.cursor.x) * ck;
    this.cursor.y += (this.cursorTarget.y - this.cursor.y) * ck;

    this.layoutFrames();
    this.layoutRow();
    this.layoutTitle();
    this.layoutMedia();
    this.layoutChains();
    this.driveAtmos(dt);
  }

  local(beat) {
    return clamp01((this.p - beat.a) / (beat.b - beat.a));
  }

  layoutFrames() {
    const lp = this.local(BEATS.frames);
    /* gentle in, near-linear middle, natural slow-down as the last
       frame leaves — the travel fills the whole beat */
    const s = easeInOut(lp);
    const px = (this.cursor.x - 0.5) * -1.2;   /* vw — gentle lean */
    const py = (this.cursor.y - 0.5) * -1.0;

    const gone = lp >= 1;
    this.train.style.visibility = gone ? "hidden" : "visible";
    if (gone) return;

    for (const { el, cfg } of this.framePairs) {
      const x = cfg.x + TRAVEL.x * s * cfg.depth + px * cfg.depth;
      const y = cfg.y + TRAVEL.y * s * cfg.depth + py * cfg.depth;
      const scale = 0.94 + 0.10 * (cfg.depth - 0.9);
      el.style.transform =
        `translate3d(${x.toFixed(2)}vw, ${y.toFixed(2)}vh, 0) ` +
        `translate(-50%, -50%) scale(${scale.toFixed(3)})`;
    }
  }

  /* a single aligned row sweeping left → right across the middle;
     cards lift and brighten as they cross the centre of frame */
  layoutRow() {
    const lp = this.local(BEATS.row);
    if (lp <= 0 || lp >= 1) {
      this.rowWrap.style.visibility = "hidden";
      return;
    }
    this.rowWrap.style.visibility = "visible";

    const rowW = this.row.offsetWidth || innerWidth;
    const start = -rowW - 40;             /* fully clear of the left  */
    const end = innerWidth + 40;          /* fully clear of the right */
    const s = easeInOut(lp);
    const x = start + (end - start) * s;
    const py = (this.cursor.y - 0.5) * -12;   /* px — gentle lean */
    this.row.style.transform = `translate3d(${x.toFixed(2)}px, ${py.toFixed(1)}px, 0)`;

    /* per-card focus pass: presence peaks at screen centre */
    const mid = innerWidth / 2;
    for (const card of this.cards) {
      const c = x + card.offsetLeft + card.offsetWidth / 2;
      const d = Math.min(Math.abs(c - mid) / (innerWidth * 0.62), 1);
      const focus = 1 - d * d;
      card.style.transform = `translateY(${(-10 * focus).toFixed(1)}px) scale(${(0.95 + 0.05 * focus).toFixed(3)})`;
      card.style.opacity = (0.5 + 0.5 * focus).toFixed(3);
    }
  }

  /* heavy burning chains: one swings in over the diagonal, one
     slides across as the row passes, then both leave the dark */
  layoutChains() {
    if (!this.swing) {
      this.swing = this.section.querySelector(".bec-chain--swing");
      this.slide = this.section.querySelector(".bec-chain--slide");
    }
    const p = this.p;

    if (this.swing) {
      const s = clamp01((p - 0.02) / 0.16);
      const out = 1 - clamp01((p - 0.19) / 0.07);
      const vis = Math.min(easeOut(s), out);
      this.swing.style.opacity = (vis * 0.34).toFixed(3);
      const ang = Math.sin(this.t * 0.5) * 3.4 * vis;
      this.swing.style.transform =
        `translate3d(0, ${(-32 + 32 * easeOut(s)).toFixed(1)}vh, 0) rotate(${ang.toFixed(2)}deg)`;
    }

    if (this.slide) {
      const s = clamp01((p - 0.24) / 0.20);
      const vis = Math.sin(Math.PI * clamp01(s)) ** 0.8;
      this.slide.style.opacity = (vis * 0.30).toFixed(3);
      this.slide.style.transform =
        `translate3d(${(-30 + 150 * s).toFixed(1)}vw, 0, 0) rotate(9deg)`;
    }
  }

  /* the world escalates with progress; beats fire a shockwave */
  driveAtmos(dt) {
    if (!this.atmos) return;
    this.t = (this.t || 0) + dt;

    /* a blast at each hand-off between movements */
    const marks = [BEATS.row.a, BEATS.title.a, BEATS.media.a];
    const idx = marks.findIndex((m) => Math.abs(this.p - m) < 0.006);
    if (idx !== -1 && idx !== this.lastBeat) {
      this.atmos.pulse(this.t);
      this.lastBeat = idx;
    } else if (idx === -1) {
      this.lastBeat = -1;
    }

    this.atmos.update(dt, this.t, this.p);
  }

  layoutTitle() {
    const lp = this.local(BEATS.title);
    if (lp <= 0 || lp >= 1) {
      this.title.style.opacity = 0;
      return;
    }
    const inR = clamp01(lp / 0.35);
    const outR = clamp01((1 - lp) / 0.25);
    const o = easeInOut(Math.min(inR, outR));
    this.title.style.opacity = o.toFixed(3);
    this.title.style.filter = `blur(${((1 - o) * 6).toFixed(1)}px)`;
    /* the title exhales: tracking widens almost imperceptibly */
    const track = 0.34 + lp * 0.06;
    this.title.querySelector(".bt-name").style.letterSpacing = `${track.toFixed(3)}em`;
  }

  layoutMedia() {
    const lp = this.local(BEATS.media);
    if (lp <= 0) {
      this.media.style.opacity = 0;
      this.media.style.visibility = "hidden";
      return;
    }
    this.media.style.visibility = "visible";

    /* rises out of the darkness — no frame, no card, just the scene */
    const enter = easeInOut(clamp01(lp / 0.07));
    this.media.style.opacity = enter.toFixed(3);

    /* scroll IS the projector: never autoplays, never loops, and
       rewinds exactly because the scrub is a pure function of p */
    const scrub = clamp01((lp - 0.07) / 0.90);
    if (this.videoReady && this.video && !this.video.seeking) {
      const want = scrub * Math.max(this.duration - 0.05, 0);
      if (Math.abs(want - this.video.currentTime) > 1 / MEDIA.fps) {
        this.video.currentTime = want;
      }
    }
  }
}
