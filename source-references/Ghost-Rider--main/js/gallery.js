/* ═══════════════════════════════════════════════════════════════
   CHAPTER IV — THE ARCHIVE
   An interactive cinematic wall, not a video gallery.

   Three vertical columns of scene cards travel continuously in
   opposing directions (↑ ↓ ↑), looping seamlessly: each track
   holds enough duplicate sets to cover the column twice, and the
   offset wraps on the exact distance between set starts — so the
   repeat point can never be seen.

   Every card is an entry point to the next chapter. Choosing one
   ignites it, settles the wall around it, and carries the story
   straight into Chapter V — no modal, no overlay, no interruption.
   The chosen entry is handed to the transition, so Chapter V can
   later open on that scene without the interaction logic changing.

   Nothing is hardcoded: the wall is generated from ARCHIVE, and
   each entry gains its final clip by setting `src` — mountMedia()
   already handles both states.
   ═══════════════════════════════════════════════════════════════ */

import { createGL, buildProgram, QUAD_VERT, bindFullscreenTriangle, NOISE_GLSL } from "./gl.js";

/* ── the archive. `src: null` renders a placeholder card.
      Drop in a clip path later — nothing else changes. ── */
/* The wall reads left-to-right across the columns, so round-robin
   distribution lands the sequence in order: 1·2·3 / 4·5·6 / 7·8·9.
   `src` takes an image or a clip — mountMedia() handles both. */
export const ARCHIVE = [
  { id: "arc-01", title: "The Contract", kind: "Character", src: "assets/img/archive/arc-01.jpg" },
  { id: "arc-02", title: "Night Rider",  kind: "Bike",      src: "assets/img/archive/arc-02.jpg" },
  { id: "arc-03", title: "The Chain",    kind: "Weapon",    src: "assets/img/archive/arc-03.jpg" },
  { id: "arc-04", title: "Penance",      kind: "Character", src: "assets/img/archive/arc-04.jpg" },
  { id: "arc-05", title: "Asphalt",      kind: "Bike",      src: "assets/img/archive/arc-05.jpg" },
  { id: "arc-06", title: "Hellfire",     kind: "Fire",      src: "assets/img/archive/arc-06.jpg" },
  { id: "arc-07", title: "The Shotgun",  kind: "Weapon",    src: "assets/img/archive/arc-07.jpg" },
  { id: "arc-08", title: "Crossroads",   kind: "Moment",    src: "assets/img/archive/arc-08.jpg" },
  { id: "arc-09", title: "The Burning",  kind: "Fire",      src: "assets/img/archive/arc-09.jpg" },
];

/* per-column travel. dir: +1 = upward, -1 = downward.
   Flip a sign here to change a column's direction. */
const MOTION = [
  { dir: +1, speed: 24 },          /* left   — travels up   */
  { dir: -1, speed: 20 },          /* middle — travels down */
  { dir: +1, speed: 28 },          /* right  — travels up   */
];

const columnsFor = (w) => (w <= 720 ? 2 : 3);

/* ── ambient: embers, smoke, hellfire light. Subtle by design ── */
const FRAG = `#version 300 es
precision highp float;
uniform vec2  u_res;
uniform float u_time;
uniform float u_focus;      /* rises while a scene is open */
in vec2 v_uv;
out vec4 outColor;
${NOISE_GLSL}
void main(){
  float aspect = u_res.x / u_res.y;
  vec2 uv = v_uv;
  vec2 pa = vec2(uv.x * aspect, uv.y);
  float t = u_time;

  /* hellfire pooling along the floor of the frame */
  float floorGlow = exp(-pow(uv.y / 0.42, 2.0)) * (0.85 + 0.15 * sin(t * 0.6));
  vec3 col = vec3(0.34, 0.075, 0.016) * floorGlow * (0.55 + 0.45 * u_focus);

  /* slow smoke, heat-shifted so it never sits still */
  float sm = fbm3(pa * 1.5 + vec2(t * 0.035, -t * 0.055))
           + 0.5 * fbm3(pa * 3.4 + vec2(-t * 0.06, t * 0.028));
  col += vec3(0.055, 0.042, 0.035) * sm * 0.5;

  /* embers drifting up through the wall */
  vec2 eg = vec2(uv.x * 30.0 * aspect, uv.y * 18.0 - t * 0.9);
  float em = step(0.9972, vnoise(floor(eg) + 0.5));
  float tw = 0.5 + 0.5 * sin(t * 3.2 + hash21(floor(eg)) * 40.0);
  col += vec3(1.0, 0.46, 0.14) * em * tw * 0.5 * smoothstep(0.95, 0.1, uv.y);

  /* a breath of light that sweeps the wall */
  float sweep = smoothstep(0.35, 0.0, abs(uv.x - fract(t * 0.045)));
  col += vec3(0.10, 0.035, 0.012) * sweep * 0.5;

  vec2 vc = (uv - 0.5) * vec2(aspect, 1.1);
  col *= 1.0 - smoothstep(0.55, 1.25, length(vc)) * 0.8;

  outColor = vec4(col, 1.0);
}`;

export class Gallery {
  constructor(section, { onAdvance } = {}) {
    this.section = section;
    this.wall = section.querySelector("#gw-wall");
    this.onAdvance = onAdvance || (() => {});

    this.cols = [];
    this.colCount = 0;
    this.speedMul = 1;
    this.speedTarget = 1;
    this.focus = 0;
    this.selecting = false;
    this.inView = false;

    this.build();
    this.initAmbient();

    new IntersectionObserver((es) => {
      this.inView = es[0].isIntersecting;
      if (this.inView) this.section.classList.add("live");
    }, { rootMargin: "10% 0px" }).observe(section);
  }

  /* ── build the wall from data; rebuilt only on breakpoint change ── */
  build() {
    const n = columnsFor(innerWidth);
    if (n === this.colCount) return;
    this.colCount = n;
    this.wall.innerHTML = "";
    this.cols = [];

    /* round-robin so adjacent cards never share a column */
    const buckets = Array.from({ length: n }, () => []);
    ARCHIVE.forEach((item, i) => buckets[i % n].push(item));

    buckets.forEach((items, ci) => {
      const col = document.createElement("div");
      col.className = "gw-col";
      const track = document.createElement("div");
      track.className = "gw-track";
      col.appendChild(track);
      this.wall.appendChild(col);

      const motion = MOTION[ci % MOTION.length];
      this.cols.push({ el: col, track, items, motion, offset: Math.random() * 400, cycle: 1, perSet: items.length });
    });

    this.fill();
  }

  /* enough duplicate sets that the wrap point is always off-screen */
  fill() {
    const colH = this.wall.clientHeight || innerHeight;
    for (const c of this.cols) {
      c.track.innerHTML = "";
      c.items.forEach((item, i) => c.track.appendChild(this.makeCard(item, i)));
      /* measure one set, then repeat until it comfortably overfills */
      const setH = c.track.scrollHeight || colH;
      const repeats = Math.max(3, Math.ceil((colH * 2) / setH) + 1);
      for (let r = 1; r < repeats; r++) {
        c.items.forEach((item, i) => c.track.appendChild(this.makeCard(item, i)));
      }
      /* exact wrap distance: start of set 1 → start of set 2 */
      const kids = c.track.children;
      c.cycle = kids[c.perSet] ? kids[c.perSet].offsetTop : setH;
    }
  }

  makeCard(item, i) {
    const el = document.createElement("figure");
    el.className = "gw-card";
    el.dataset.id = item.id;
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", `${item.title} — enter the next chapter`);
    el.innerHTML = `
      <div class="gc-media"></div>
      <div class="gc-sheen" aria-hidden="true"></div>
      <figcaption class="gc-meta">
        <span class="gc-kind">${item.kind}</span>
        <span class="gc-title">${item.title}</span>
      </figcaption>
      <span class="gc-no" aria-hidden="true">${String(ARCHIVE.indexOf(item) + 1).padStart(2, "0")}</span>`;
    this.mountMedia(el.querySelector(".gc-media"), item);
    const go = () => this.select(el, item);
    el.addEventListener("click", go);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); }
    });
    /* the site cursor swells over an interactive scene */
    const cur = document.querySelector("#cursor");
    el.addEventListener("pointerenter", () => cur?.classList.add("on-stage"));
    el.addEventListener("pointerleave", () => cur?.classList.remove("on-stage"));
    return el;
  }

  /* the single seam where assets arrive — stills or clips */
  mountMedia(host, item) {
    if (!item.src) {
      host.classList.add("is-placeholder");
      return;
    }
    if (/\.(jpe?g|png|webp|avif|gif)$/i.test(item.src)) {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = "";
      /* eager: the wall travels by transform, which does not reliably
         wake lazy images — they would stay blank as they drift past */
      img.decoding = "async";
      host.appendChild(img);
      return;
    }
    const v = document.createElement("video");
    v.src = item.src;
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = "metadata";
    if (item.poster) v.poster = item.poster;
    host.appendChild(v);
  }

  initAmbient() {
    const canvas = this.section.querySelector("#gw-ambient");
    const gl = (this.gl = createGL(canvas, { alpha: false }));
    if (!gl) return;
    this.canvas = canvas;
    this.prog = buildProgram(gl, QUAD_VERT, FRAG);
    bindFullscreenTriangle(gl);
    gl.useProgram(this.prog);
    this.u = {
      res: gl.getUniformLocation(this.prog, "u_res"),
      time: gl.getUniformLocation(this.prog, "u_time"),
      focus: gl.getUniformLocation(this.prog, "u_focus"),
    };
    this.resize();
  }

  resize() {
    const had = this.colCount;
    this.build();
    if (had === this.colCount) this.fill();
    if (!this.gl) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    this.canvas.width = Math.round(innerWidth * dpr);
    this.canvas.height = Math.round(innerHeight * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  update(dt, time) {
    if (!this.inView) return;

    /* the wall eases to rest — never a hard stop */
    this.speedMul += (this.speedTarget - this.speedMul) * (1 - Math.exp(-dt * 3.2));
    this.focus += ((this.selecting ? 1 : 0) - this.focus) * (1 - Math.exp(-dt * 3));

    for (const c of this.cols) {
      c.offset += c.motion.dir * c.motion.speed * this.speedMul * dt;
      const y = -(((c.offset % c.cycle) + c.cycle) % c.cycle);
      c.track.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    }

    if (this.gl) {
      const gl = this.gl;
      gl.useProgram(this.prog);
      gl.uniform2f(this.u.res, this.canvas.width, this.canvas.height);
      gl.uniform1f(this.u.time, time);
      gl.uniform1f(this.u.focus, this.focus);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }

  /* ── choosing a scene: the card ignites, the wall settles around
        it, and the story moves on. No modal, no overlay. ── */
  select(cardEl, item) {
    if (this.selecting) return;
    this.selecting = true;
    this.speedTarget = 0.1;              /* the wall almost holds its breath */
    this.section.classList.add("choosing");
    cardEl.classList.add("is-chosen");

    const g = window.gsap;
    if (g) {
      g.fromTo(cardEl,
        { scale: 1 },
        { scale: 1.06, duration: 0.75, ease: "power2.out", overwrite: "auto" });
    }

    /* let the ignition register, then hand the chosen scene onward */
    setTimeout(() => this.onAdvance(item, cardEl), 380);
    setTimeout(() => this.release(cardEl), 2800);
  }

  /* the archive returns to life behind the visitor */
  release(cardEl) {
    this.selecting = false;
    this.speedTarget = 1;
    this.section.classList.remove("choosing");
    cardEl.classList.remove("is-chosen");
    window.gsap?.set(cardEl, { clearProps: "transform" });
  }
}

/* ═══════════════════════════════════════════════════════════════
   Placeholder hand-off into Chapter V.
   A molten seam splits the screen and wipes the archive away —
   deliberately simple, built to be replaced by the real thing.
   ═══════════════════════════════════════════════════════════════ */
export function playTransition(nextEl, item) {
  /* `item` is the scene the visitor chose — unused by the placeholder,
     handed through so Chapter V can open on it later */
  const wipe = document.querySelector("#p5-wipe");
  const seam = wipe?.querySelector(".pw-seam");
  const veil = wipe?.querySelector(".pw-veil");
  const g = window.gsap;
  if (!wipe) return;

  wipe.classList.add("run");
  const done = () => {
    /* the veil is opaque here — cut instantly so the landing is exact
       and the scroll itself is never seen */
    nextEl?.scrollIntoView({ behavior: "instant", block: "start" });
    setTimeout(() => {
      if (g) g.to(wipe, { opacity: 0, duration: 0.9, ease: "power2.inOut",
        onComplete: () => { wipe.classList.remove("run"); wipe.style.opacity = ""; } });
      else wipe.classList.remove("run");
    }, 420);
  };

  if (!g) { done(); return; }
  g.set(wipe, { opacity: 1 });
  g.fromTo(seam, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.55, ease: "power3.in" });
  g.fromTo(veil, { scaleY: 0 }, { scaleY: 1, duration: 0.6, delay: 0.4, ease: "power2.inOut", onComplete: done });
  g.to(seam, { opacity: 0, duration: 0.4, delay: 0.55 });
}
