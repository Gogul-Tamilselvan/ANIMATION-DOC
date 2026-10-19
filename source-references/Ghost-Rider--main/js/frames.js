/* ═══════════════════════════════════════════════════════════════
   CHAPTER VI — THE FINAL SCENES
   Four tall cinematic panels, assembled one at a time by scroll.

   Each column rises into its slot, locks there, and stays — the
   composition is built up, never swapped. By the last step all
   four stand side by side as a single frame, and the credits
   surface out of them.

   A panel starts its clip the moment it locks and keeps playing;
   scrolling back below its step stops and rewinds it, because
   every value here is a pure function of progress.

   Scenes are data. Give one a `src` and mountMedia() renders the
   real clip; `overlay` and caption slots already exist. Only the
   assets change — this choreography does not.
   ═══════════════════════════════════════════════════════════════ */

import { SpringProgress, beat, easeOut, easeInOut } from "./scroll.js";

/* `focus` aims the crop: these clips are ultra-wide and the panels
   are tall, so cover shows a vertical slice — this points that slice
   at the subject. Tune live: SOV.frames.setFocus(1, "38% 50%") */
export const SCENES = [
  {
    id: "fin-1", no: "01",
    title: "The Debt Comes Due",
    line: "It waited a lifetime. It waits no longer.",
    src: "assets/video/final/scene-01.mp4", focus: "50% 50%",
  },
  {
    id: "fin-2", no: "02",
    title: "Nothing Is Forgotten",
    line: "He carries every name he has ever burned.",
    src: "assets/video/final/scene-02.mp4", focus: "50% 50%",
  },
  {
    id: "fin-3", no: "03",
    title: "Look Away",
    line: "Those who don't never sleep the same.",
    src: "assets/video/final/scene-03.mp4", focus: "50% 50%",
  },
  {
    id: "fin-4", no: "04",
    title: "Ash and After",
    line: "Dawn finds the road empty. It always does.",
    src: "assets/video/final/scene-04.mp4", focus: "50% 50%",
  },
];

/* the four steps occupy the first 88%; the tail hands over to the credits */
const ASSEMBLY_END = 0.88;
const STEP = ASSEMBLY_END / SCENES.length;
const RISE = 0.78;              /* share of a step spent sliding in */

export class Frames {
  constructor(section, { footer } = {}) {
    this.section = section;
    this.row = section.querySelector("#ff-stack");
    this.dots = section.querySelector("#ff-dots");
    this.footer = footer || null;

    this.spring = new SpringProgress(section);
    this.items = [];
    this.footerShown = false;

    this.build();
  }

  build() {
    this.row.innerHTML = "";
    if (this.dots) this.dots.innerHTML = "";

    SCENES.forEach((scene) => {
      const el = document.createElement("figure");
      el.className = "vc-col";
      el.dataset.id = scene.id;
      el.innerHTML = `
        <div class="ff-media"></div>
        <div class="ff-overlay" aria-hidden="true"></div>
        <div class="vc-sheen" aria-hidden="true"></div>
        <figcaption class="vc-cap">
          <span class="vc-no">${scene.no}</span>
          <span class="vc-title">${scene.title}</span>
          <span class="vc-line">${scene.line}</span>
        </figcaption>
        <div class="vc-bar" aria-hidden="true"><span></span></div>`;
      this.mountMedia(el.querySelector(".ff-media"), scene);
      this.row.appendChild(el);

      const dot = document.createElement("span");
      dot.className = "ff-dot";
      this.dots?.appendChild(dot);

      this.items.push({ el, scene, dot, video: el.querySelector("video") || null, live: false });
    });
  }

  /* the single seam where final assets arrive */
  mountMedia(host, scene) {
    if (!scene.src) {
      host.classList.add("is-placeholder");
      return;
    }
    const v = document.createElement("video");
    v.src = scene.src;
    /* a living scene: muted, looping, and only ever playing while
       its panel holds the stage (setLive drives that) */
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.preload = "auto";
    v.setAttribute("muted", "");            /* iOS needs the attribute */
    if (scene.focus) v.style.objectPosition = scene.focus;
    if (scene.poster) v.poster = scene.poster;
    host.appendChild(v);
  }

  /* aim a panel's crop without touching the layout */
  setFocus(index, position) {
    const it = this.items[index - 1];
    if (!it) return;
    it.scene.focus = position;
    const v = it.el.querySelector("video");
    if (v) v.style.objectPosition = position;
  }

  update(dt) {
    const p = this.spring.update(dt);

    /* nothing plays while the chapter is off-screen */
    if (!this.spring.inView) {
      if (!this.suspended) {
        this.suspended = true;
        this.items.forEach((it) => it.video?.pause());
      }
      return;
    }
    if (this.suspended) {
      this.suspended = false;
      this.items.forEach((it) => { if (it.live) it.video?.play().catch(() => {}); });
    }

    this.items.forEach((it, i) => {
      const a = i * STEP;
      const b = a + STEP * RISE;
      const r = easeOut(beat(p, a, b));      /* 0 → 1, then stays 1 */

      /* slides up into its slot and locks; never leaves again */
      it.el.style.opacity = r.toFixed(3);
      it.el.style.transform =
        `translate3d(0, ${((1 - r) * 13).toFixed(2)}%, 0) ` +
        `scaleY(${(0.965 + 0.035 * r).toFixed(3)})`;
      it.el.style.filter = `blur(${((1 - r) * 6).toFixed(1)}px)`;

      /* the panel's own transport, once it holds its place */
      const played = beat(p, b, Math.min(a + STEP * 1.9, 1));
      it.el.querySelector(".vc-bar span").style.width = `${(played * 100).toFixed(1)}%`;

      const live = r > 0.85;
      if (live !== it.live) this.setLive(it, live);
    });

    this.revealFooter(p);
  }

  /* a panel plays from the moment it locks — and only then */
  setLive(it, live) {
    it.live = live;
    it.el.classList.toggle("is-live", live);
    it.dot?.classList.toggle("on", live);
    if (!it.video) return;
    if (live) it.video.play().catch(() => {});
    else { it.video.pause(); it.video.currentTime = 0; }
  }

  /* the credits surface out of the finished composition */
  revealFooter(p) {
    if (!this.footer) return;
    const rise = easeInOut(beat(p, 0.9, 1));
    this.footer.style.setProperty("--emerge", rise.toFixed(3));
    if (rise > 0.02 && !this.footerShown) {
      this.footer.classList.add("emerging");
      this.footerShown = true;
    } else if (rise <= 0.02 && this.footerShown) {
      this.footer.classList.remove("emerging");
      this.footerShown = false;
    }
  }
}
