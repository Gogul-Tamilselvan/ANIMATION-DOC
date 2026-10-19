"use client";

import { useEffect, useRef } from "react";
import { clamp, cue, damp, easeInOutCubic, lerp, smoothstep } from "@/lib/timeline";
import { createFire } from "@/lib/fire";
import { makeBolt, strokePath } from "@/lib/bolt";
import styles from "./WalkSection.module.css";

/*
 * ════════════════════════════════════════════════════════════════════════════
 *  SECTION II — OUT OF THE DARK / THE STORM
 * ════════════════════════════════════════════════════════════════════════════
 *  One sticky stage, one canvas, one continuous scene driven by scroll:
 *
 *  ACT I   (p 0 → .46)   The winged man walks out of the dark toward us into
 *                        a red ember haze, lighting up into colour; crows
 *                        gather and circle; fire climbs both sides of the
 *                        frame, leaning toward the mouse and flaring with it.
 *          (.40 → .47)   He overexposes — light builds on his body…
 *  FLASH   (p = .47)     …white flash. He is gone; sparks burst where he
 *                        stood; the crows scatter into the dark.
 *  ACT II  (p = .56)     THUNDER — a bolt strikes; the warrior appears in
 *                        the left corner.
 *          (p = .62)     THUNDER — the arena man appears in the right corner.
 *          (.56 → .70)   The arch rises behind them — a frame from the film:
 *                        the storm sky, the torch-lit crowd, fires both sides;
 *                        distant lightning deep in the clouds and real fire
 *                        up both edges of the frame (WebGL, lib/fire.js).
 *          (.67 → .90)   The smoking man walks out of the dark, down the
 *                        middle, toward us.
 *                        Click anywhere in the storm to call down a strike.
 *
 *  Scroll positions decide WHAT is on stage; the flashes and bolts are
 *  timed events fired when you cross their threshold (either direction),
 *  so they always hit hard no matter how fast you scroll.
 *
 *  Figures are blended INTO the scene, not pasted on it: the background
 *  light bleeds around their edges (light wrap), they're graded toward the
 *  scene's colour, reflect in the wet ground, and low smoke drifts across
 *  their feet.
 *
 *  All figures are transparent WebP sequences cut from the supplied clips
 *  (scripts/cutout-walk.py, scripts/cutout-figure.py) and play continuously.
 *  The two storm figures are drawn at the same height, feet on one ground line.
 * ════════════════════════════════════════════════════════════════════════════
 */

const P_OVEREXPOSE = 0.4;
const P_FLASH = 0.47;
const P_BOLT_A = 0.56;
const P_BOLT_B = 0.62;
const P_SMOKER = 0.67; // the third man starts walking out of the dark

const CUES = {
  a: [0.03, 0.09, 0.18, 0.24],
  b: [0.28, 0.34, 0.41, 0.46],
  c: [0.86, 0.92, 2, 3],
};

// Bump when frames are re-processed — /media is cached for a week.
const V = 6;

/* ────────────────────────────────────────────────────────────────────────── */

const HALO_M = 0.15; // transparent margin around the light-wrap silhouette

/** A looping transparent frame sequence, drawn with sub-frame blending. */
function makeSequence({ dir, frames, fps, xfade, box }) {
  const imgs = new Array(frames).fill(null);
  const loop = frames - xfade;
  let loading = false;
  const off = document.createElement("canvas");
  const octx = off.getContext("2d");
  const hal = document.createElement("canvas"); // tiny silhouette → soft glow when upscaled
  const hctx = hal.getContext("2d");

  const near = (i) => {
    for (let d = 0; d < frames; d++) {
      if (imgs[i - d]) return imgs[i - d];
      if (imgs[i + d]) return imgs[i + d];
    }
    return null;
  };

  return {
    box, // [x0,y0,x1,y1] of the crop inside the original 9:16 frame
    pos: 0,
    load() {
      if (loading) return;
      loading = true;
      const order = [];
      for (let i = 0; i < frames; i += 6) order.push(i);
      for (let i = 0; i < frames; i++) if (i % 6) order.push(i);
      let k = 0;
      const next = () => {
        if (k >= order.length) return;
        const i = order[k++];
        const img = new Image();
        img.decoding = "async";
        img.src = `/media/${dir}/${String(i).padStart(3, "0")}.webp?v=${V}`;
        img.decode().then(() => (imgs[i] = img)).catch(() => {}).finally(next);
      };
      for (let n = 0; n < 4; n++) next();
    },
    advance(dt, speed = 1) {
      this.pos = (this.pos + dt * fps * speed) % loop;
    },
    /**
     * Compose the current frame off-screen (blend + loop crossfade + tint),
     * then return the canvas. `dark` 0–1 pulls him to black; `hot` 0–1
     * burns him toward white-blue light.
     */
    render({ dark = 0, hot = 0, hotColor = "220,236,255", grade = null } = {}) {
      const fi = Math.floor(this.pos);
      const base = near(fi);
      if (!base) return null;
      const w = base.naturalWidth;
      const h = base.naturalHeight;
      if (off.width !== w || off.height !== h) {
        off.width = w;
        off.height = h;
      } else octx.clearRect(0, 0, w, h);
      octx.globalAlpha = 1;
      octx.drawImage(base, 0, 0);
      // Sub-frame blend toward the next frame (smooth at low fps).
      const nxt = imgs[(fi + 1) % frames];
      const frac = this.pos - fi;
      if (nxt && frac > 0.05) {
        octx.globalAlpha = frac;
        octx.drawImage(nxt, 0, 0);
      }
      // Seamless loop: the clip's tail fades out over its own beginning.
      if (fi < xfade && imgs[fi + loop]) {
        octx.globalAlpha = 1 - this.pos / xfade;
        octx.drawImage(imgs[fi + loop], 0, 0);
      }
      octx.globalAlpha = 1;
      if (dark > 0.001 || hot > 0.001 || grade) {
        octx.globalCompositeOperation = "source-atop";
        if (grade) {
          // Pull him into the scene's colour.
          octx.fillStyle = `rgba(${grade[0]},${grade[1]})`;
          octx.fillRect(0, 0, w, h);
        }
        if (dark > 0.001) {
          octx.fillStyle = `rgba(0,0,0,${dark})`;
          octx.fillRect(0, 0, w, h);
        }
        if (hot > 0.001) {
          octx.fillStyle = `rgba(${hotColor},${hot})`;
          octx.fillRect(0, 0, w, h);
        }
        octx.globalCompositeOperation = "source-over";
      }
      return off;
    },
    /**
     * His silhouette, tiny and filled with `color` — upscaled, it's a soft glow.
     * Drawn with a transparent margin (HALO_M on every side) so the glow can
     * fade out even where he touches the edge of his frame (the wings do).
     */
    halo(color) {
      const iw = Math.max(6, Math.round(off.width / 28));
      const ih = Math.max(6, Math.round(off.height / 28));
      const w = Math.round(iw * (1 + HALO_M * 2));
      const h = Math.round(ih * (1 + HALO_M * 2));
      if (hal.width !== w || hal.height !== h) {
        hal.width = w;
        hal.height = h;
      } else hctx.clearRect(0, 0, w, h);
      hctx.globalCompositeOperation = "source-over";
      hctx.drawImage(off, Math.round(iw * HALO_M), Math.round(ih * HALO_M), iw, ih);
      hctx.globalCompositeOperation = "source-in";
      hctx.fillStyle = `rgb(${color})`;
      hctx.fillRect(0, 0, w, h);
      hctx.globalCompositeOperation = "source-over";
      return hal;
    },
  };
}

/**
 * Put a figure INTO the scene: reflection on the wet ground, light wrap
 * (the background glow bleeding round his edges), then him.
 */
function drawFigure(ctx, seq, img, x, y, w, h, { groundY, halo, haloAlpha = 0.5, reflect = 0.16 }) {
  if (reflect > 0 && groundY < ctx.canvas.height) {
    ctx.save();
    ctx.globalAlpha = reflect;
    ctx.translate(x, groundY);
    ctx.scale(1, -0.42);
    ctx.drawImage(img, 0, y - groundY, w, h);
    ctx.restore();
  }
  if (halo && haloAlpha > 0.01) {
    const g = seq.halo(halo);
    // Map the margin back out, plus a little spread so light wraps his edges.
    const spread = 1.06;
    const gw = w * (1 + HALO_M * 2) * spread;
    const gh = h * (1 + HALO_M * 2) * (1 + (spread - 1) * 0.5);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = haloAlpha;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(g, x + w / 2 - gw / 2, y + h / 2 - gh / 2, gw, gh);
    ctx.restore();
  }
  ctx.drawImage(img, x, y, w, h);
}

/** A cloud of soft blobs — ground smoke. */
function smokeSprite(rgb, size = 256) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  for (let i = 0; i < 40; i++) {
    const a = Math.random() * Math.PI * 2;
    const d = Math.pow(Math.random(), 0.7) * size * 0.3;
    const x = size / 2 + Math.cos(a) * d * 1.4;
    const y = size / 2 + Math.sin(a) * d * 0.5;
    const r = size * (0.08 + Math.random() * 0.14);
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, `rgba(${rgb},0.2)`);
    grd.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = grd;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  return c;
}

/* ────────────────────────────────────────────────────────────────────────── */

export default function WalkSection() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const fireRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 767px)").matches;
    const fire = createFire(fireRef.current, { scale: small ? 0.35 : 0.5 }); // null without WebGL
    const rand = (a, b) => a + Math.random() * (b - a);
    const cueEls = [...stage.querySelectorAll("[data-wcue]")].map((el) => ({ el, win: CUES[el.dataset.wcue], last: "" }));

    /* ── Cast ──────────────────────────────────────────────────────────── */
    const walker = makeSequence({ dir: "walk", frames: 144, fps: 24, xfade: 12, box: [0, 0, 1, 1] });
    let warrior = null;
    let arena = null;
    let smoker = null;
    const cast = [walker];
    const loadCast = () => {
      walker.load();
      // Figures carry their crop box so they stand exactly where they stood.
      for (const [name, set] of [
        ["warrior", (s) => (warrior = s)],
        ["arena", (s) => (arena = s)],
        ["smoker", (s) => (smoker = s)],
      ]) {
        fetch(`/media/${name}/manifest.json?v=${V}`)
          .then((r) => r.json())
          .then((m) => {
            const s = makeSequence({ dir: name, frames: m.frames, fps: m.fps, xfade: 8, box: m.box });
            s.body = m.body || [m.box[1], m.box[3]];
            set(s);
            cast.push(s);
            s.load();
          })
          .catch(() => {});
      }
    };

    /* ── Crows ─────────────────────────────────────────────────────────── */
    const crows = Array.from({ length: small ? 12 : 22 }, (_, i) => ({
      th: rand(0, Math.PI * 2),
      w: rand(0.32, 0.62) * (i % 5 === 0 ? -1 : 1),
      r: rand(0.78, 1.25),
      h: rand(-0.34, 0.06),
      bob: rand(0, 6.28),
      flap: rand(0, 6.28),
      fr: rand(7, 10),
      size: rand(0.8, 1.25),
      far: rand(1.6, 2.6),
      delay: rand(0, 0.35),
      flee: rand(2.5, 5), // how far it bolts when the flash hits
    }));

    /* ── Weather ───────────────────────────────────────────────────────── */
    const embers = Array.from({ length: small ? 36 : 80 }, () => ({
      x: Math.random(), y: rand(0.4, 1.1), z: rand(0.3, 1), ph: rand(0, 6.28), sp: rand(0.03, 0.09), r: rand(0.6, 1.8),
    }));
    const sparks = []; // burst when the winged man vanishes

    // Ground smoke that swallows their feet.
    const fogRed = smokeSprite("150,40,24");
    const fogEmber = smokeSprite("46,70,68"); // cool smoke, like the arch frame
    const FOG_N = small ? 5 : 8;
    const fog = Array.from({ length: FOG_N }, (_, i) => ({
      x: i / (FOG_N - 1), ph: rand(0, 6.28), sp: rand(0.006, 0.018) * (i % 2 ? 1 : -1), s: rand(0.8, 1.3),
    }));

    /* ── Events (flashes & bolts) ──────────────────────────────────────── */
    const ev = { flash: 0, flashColor: "255,250,240", bolts: [], impacts: [], shake: 0, ambient: 0, nextAmbient: 3, hotA: 0, hotB: 0, lastClick: 0, fireT: 0 };
    const fireFlash = (strength, color) => {
      ev.flash = Math.max(ev.flash, strength);
      ev.flashColor = color;
    };

    let W = 0, H = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, small ? 2 : 1.75);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };
    resize();

    const S = { top: 0, range: 1, p: 0, prevP: 0, vel: 0, time: 0, last: performance.now(), visible: false,
      mx: 0.5, my: 0.5, tmx: 0.5, tmy: 0.5, mouseSpeed: 0 };
    const onPointer = (e) => {
      const nx = e.clientX / window.innerWidth;
      const ny = e.clientY / window.innerHeight;
      S.mouseSpeed = Math.min(1, S.mouseSpeed + Math.hypot(nx - S.tmx, ny - S.tmy) * 6);
      S.tmx = nx;
      S.tmy = ny;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    // Click in the storm → a strike where you clicked.
    let clickAt = null;
    const onClick = (e) => {
      const r = stage.getBoundingClientRect();
      clickAt = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    stage.addEventListener("pointerdown", onClick);
    const measure = () => {
      S.top = track.getBoundingClientRect().top + window.scrollY;
      S.range = Math.max(1, track.offsetHeight - stage.offsetHeight);
    };
    measure();
    const ro = new ResizeObserver(() => (resize(), measure(), fire?.resize()));
    ro.observe(track);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([e]) => {
        S.visible = e.isIntersecting;
        if (e.isIntersecting) loadCast();
      },
      { rootMargin: "150% 0px 150% 0px" }
    );
    io.observe(track);

    /** Where a figure stands: his BODY (head → feet, not the crop box) scaled
     *  to a common height, centred on `cx`, feet on one ground line — so both
     *  men stand equally tall whatever their size was in their own footage. */
    const placeFigure = (seq, cx, bodyH, groundY) => {
      const [x0, y0, x1, y1] = seq.box;
      const [head, feet] = seq.body;
      const k = bodyH / (feet - head); // px per unit of source height
      const w = (x1 - x0) * 0.5625 * k; // box is normalised to a 9:16 frame
      return { x: cx - w / 2, y: groundY - (feet - y0) * k, w, h: (y1 - y0) * k };
    };

    const crossed = (a, b, t) => (a < t && b >= t) || (a >= t && b < t);

    let raf = 0;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - S.last) / 1000 || 0.016);
      S.last = now;
      if (!S.visible) return;

      const target = clamp((window.scrollY - S.top) / S.range);
      S.prevP = S.p;
      S.p += (target - S.p) * damp(reduce ? 30 : 6, dt);
      if (Math.abs(target - S.p) < 1e-5) S.p = target;
      const p = S.p;
      S.vel = lerp(S.vel, (p - S.prevP) / dt, damp(8, dt));
      S.time += reduce ? 0 : dt * (1 + Math.min(3, Math.abs(S.vel) * 20));
      const stride = 1 + Math.min(1.5, Math.abs(S.vel) * 10);
      S.mx = lerp(S.mx, S.tmx, damp(3, dt));
      S.my = lerp(S.my, S.tmy, damp(3, dt));
      S.mouseSpeed = Math.max(0, S.mouseSpeed - dt * 1.5);
      if (!reduce) for (const c of cast) c.advance(dt, c === walker ? stride : 1);

      /* ── Geometry ──────────────────────────────────────────────────── */
      const approach = easeInOutCubic(clamp(p / 0.38));
      const light = smoothstep(0.02, 0.3, p);
      const gather = smoothstep(0.06, 0.32, p);
      const overexpose = smoothstep(P_OVEREXPOSE, P_FLASH, p);
      const scatter = smoothstep(P_FLASH - 0.004, P_FLASH + 0.05, p);
      const storm = smoothstep(P_BOLT_A - 0.01, 0.7, p);
      const walkerOn = p < P_FLASH;
      // The red world of Act I: up with him, gone with him.
      const red = light * (1 - scatter);
      ev.fireBurst = Math.max(0, (ev.fireBurst || 0) - dt * 0.9);
      const fireLevel = clamp(red * (0.75 + overexpose * 0.5) + ev.fireBurst * (1 - storm));
      const warriorOn = p >= P_BOLT_A;
      const arenaOn = p >= P_BOLT_B;

      const fitH = Math.min(H * 1.02, (W * 1.2) / 0.5625);
      const fh = fitH * lerp(0.4, 1, approach);
      const fw = fh * 0.5625;
      const ground = lerp(H * 0.66, H * 1.02, approach);
      const fx = W / 2 - fw / 2;
      const fy = ground - fh;
      const chestY = fy + fh * 0.3;

      // Chapter III: the two struck men hold the corners, the third walks
      // down the middle toward us. Corners drift against the mouse (depth).
      const groundY = small ? H * 0.96 : H * 0.97;
      const par = (S.mx - 0.5) * (small ? 10 : 26);
      const bodyH = small ? H * 0.52 : H * 0.74; // heads stay under the corner title
      const posA = warrior && placeFigure(warrior, (small ? W * 0.13 : W * 0.15) - par, bodyH, groundY);
      const posB = arena && placeFigure(arena, (small ? W * 0.87 : W * 0.85) - par, bodyH, groundY);
      const smokerWalk = easeInOutCubic(smoothstep(P_SMOKER, 0.9, p));
      const smokerLight = smoothstep(P_SMOKER - 0.01, 0.8, p);
      const smokerOn = p >= P_SMOKER - 0.01;
      const smokerH = small ? lerp(H * 0.36, H * 0.66, smokerWalk) : lerp(H * 0.4, H * 0.76, smokerWalk);
      const posC = smoker && placeFigure(smoker, W / 2 + par * 0.3, smokerH, groundY);

      /* ── Events ────────────────────────────────────────────────────── */
      const a = S.prevP;
      if (crossed(a, p, P_FLASH)) {
        fireFlash(0.62, "255,236,214");
        ev.fireBurst = 1; // the side fires roar up as he goes
        if (p >= P_FLASH) {
          // He comes apart as light: sparks from his silhouette.
          for (let i = 0; i < (small ? 60 : 130); i++) {
            const ang = rand(0, Math.PI * 2);
            const sp = rand(0.15, 1) * H * 0.9;
            sparks.push({
              x: fx + fw * rand(0.25, 0.75), y: fy + fh * rand(0.1, 0.9),
              vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - H * 0.2, life: rand(0.6, 1.6), age: 0, r: rand(0.8, 2.4),
            });
          }
        }
      }
      /*
       * A strike: two bolts (the second 160ms later, down to the ground beside
       * him), a white-gold flash, the frame shaking, a fireball and shockwave
       * at his feet and a fountain of burning sparks — and he is lit by it.
       */
      const strike = (pos, key) => {
        if (!pos) return;
        const tx = pos.x + pos.w * 0.5;
        const ty = pos.y + pos.h * 0.05;
        ev.bolts.push({ ...makeBolt(tx + rand(-0.12, 0.12) * W, -10, tx, ty, rand), age: 0, life: 0.9, fired: true });
        ev.bolts.push({
          ...makeBolt(tx + rand(-0.22, 0.22) * W, -10, tx + rand(-0.7, 0.7) * pos.w, groundY, rand),
          age: -0.16,
          life: 0.75,
          fired: false,
        });
        fireFlash(0.42, "255,190,130");
        ev.shake = 1;
        ev[key] = 1;
        ev.impacts.push({ x: tx, y: groundY, age: 0, life: 1.8 });
        for (let i = 0; i < (small ? 70 : 150); i++) {
          sparks.push({
            x: tx + rand(-0.45, 0.45) * pos.w,
            y: groundY - rand(0, 0.04) * H,
            vx: rand(-1, 1) * H * 0.75,
            vy: -rand(0.35, 1.3) * H,
            life: rand(0.7, 2),
            age: 0,
            r: rand(0.9, 2.8),
          });
        }
      };
      if (crossed(a, p, P_BOLT_A)) strike(posA, "hotA");
      if (crossed(a, p, P_BOLT_B)) strike(posB, "hotB");

      // Ambient lightning inside the clouds once the storm is up.
      if (storm > 0.6 && !reduce) {
        ev.nextAmbient -= dt;
        if (ev.nextAmbient <= 0) {
          ev.ambient = rand(0.5, 1);
          ev.nextAmbient = rand(2.5, 6);
          // A far-off bolt deep in the clouds — small, thin, behind everyone.
          const bx = W * rand(0.2, 0.8);
          ev.bolts.push({ ...makeBolt(bx, -10, bx + W * rand(-0.08, 0.08), H * rand(0.3, 0.5), rand), age: 0, life: 0.32, fired: true, distant: true });
        }
      }
      if (clickAt) {
        const c = clickAt;
        clickAt = null;
        if (storm > 0.8 && S.time - ev.lastClick > 0.6) {
          ev.lastClick = S.time;
          ev.bolts.push({ ...makeBolt(c.x + W * rand(-0.08, 0.08), -10, c.x, c.y, rand), age: 0, life: 0.6, fired: true });
          fireFlash(0.22, "255,170,110");
          ev.shake = Math.max(ev.shake, 0.55);
          ev.impacts.push({ x: c.x, y: Math.max(c.y, groundY * 0.9), age: 0, life: 1.2 });
          for (let i = 0; i < (small ? 30 : 60); i++) {
            sparks.push({
              x: c.x, y: c.y, vx: rand(-1, 1) * H * 0.6, vy: -rand(0.2, 1) * H, life: rand(0.5, 1.4), age: 0, r: rand(0.8, 2.2),
            });
          }
        }
      }
      ev.ambient = Math.max(0, ev.ambient - dt * 3.2);
      ev.flash = Math.max(0, ev.flash - dt * 2.4);
      ev.hotA = Math.max(0, ev.hotA - dt * 0.75);
      ev.hotB = Math.max(0, ev.hotB - dt * 0.75);
      ev.shake = Math.max(0, ev.shake - dt * 2.2);
      // Delayed second bolt: its own flash and jolt when it lands.
      for (const b of ev.bolts) {
        if (!b.fired && b.age + dt >= 0) {
          b.fired = true;
          fireFlash(0.3, "255,175,100");
          ev.shake = Math.max(ev.shake, 0.8);
        }
      }
      // Lightning never hits once: re-flashes while any bolt pulses.
      const flicker = ev.bolts.some((b) => (b.age > 0.11 && b.age < 0.16) || (b.age > 0.26 && b.age < 0.3)) ? 0.16 : 0;
      const shk = reduce ? 0 : ev.shake * ev.shake * (small ? 9 : 16);
      const shx = (Math.random() * 2 - 1) * shk;
      const shy = (Math.random() * 2 - 1) * shk;
      let impactGlow = 0;
      for (const im of ev.impacts) impactGlow = Math.max(impactGlow, 1 - im.age / im.life);

      /* ── Fire (WebGL) ───────────────────────────────────────────────── */
      const heat = Math.min(1.5, S.mouseSpeed * 1.2 + Math.abs(S.vel) * 15 + impactGlow);
      ev.fireT += reduce ? dt * 0.3 : dt * (1 + heat * 0.5);
      fire?.render({
        time: ev.fireT,
        mouseX: S.mx,
        mouseY: S.my,
        sides: Math.max(fireLevel, storm * 0.5),
        floor: storm * 0.3, // a low glow only — the crowd must stay visible
        wind: (S.mx - 0.5) * 1.4 + clamp(S.vel * 6, -0.6, 0.6),
        heat,
      });

      /* ── DOM layers ─────────────────────────────────────────────────── */
      stage.style.setProperty("--storm", storm.toFixed(3));
      stage.style.setProperty("--red", red.toFixed(3));
      stage.style.setProperty("--fire", fireLevel.toFixed(3));
      stage.style.setProperty("--mx", (S.mx - 0.5).toFixed(3));
      stage.style.setProperty("--flash", Math.min(1, ev.flash + flicker).toFixed(3));
      stage.style.setProperty("--flash-color", ev.flashColor);
      stage.style.setProperty("--ambient", (ev.ambient * storm).toFixed(3));
      stage.style.setProperty("--impact", impactGlow.toFixed(3));
      stage.style.setProperty("--shx", `${shx.toFixed(1)}px`);
      stage.style.setProperty("--shy", `${shy.toFixed(1)}px`);
      for (const c of cueEls) {
        const { v, dir } = cue(p, c.win);
        const key = v.toFixed(3) + dir;
        if (key !== c.last) {
          c.last = key;
          c.el.style.setProperty("--v", v.toFixed(3));
          c.el.style.setProperty("--d", dir);
          c.el.style.visibility = v > 0.001 ? "visible" : "hidden";
        }
      }

      /* ── Canvas ─────────────────────────────────────────────────────── */
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.translate(shx, shy); // thunder shakes the frame

      // Crows (only in Act I; they flee at the flash).
      const back = [];
      const front = [];
      if (scatter < 1) {
        const R = fw * 0.95;
        for (const c of crows) {
          c.th += c.w * dt * (reduce ? 0 : 1) * (1 + Math.abs(S.vel) * 6 + scatter * 4);
          const g = clamp((gather - c.delay) / (1 - c.delay));
          const rr = R * c.r * lerp(c.far, 1, easeInOutCubic(g)) * lerp(1, c.flee, scatter);
          const z = Math.sin(c.th);
          const x = W / 2 + Math.cos(c.th) * rr;
          const y = chestY + c.h * fh + Math.sin(S.time * 1.3 + c.bob) * fh * 0.02 + Math.max(0, z) * fh * 0.22
            - (1 - g) * fh * 0.35 - scatter * fh * 0.4;
          // In front of him, never above the chin — his face stays clear.
          const yy = lerp(y, Math.max(y, chestY + fh * 0.06), clamp(z * 3));
          const size = fh * 0.075 * c.size * (1 + z * 0.45);
          const dir = -Math.sin(c.th) * Math.sign(c.w) >= 0 ? 1 : -1;
          const alpha = lerp(0.15, 1, g) * lerp(0.35, 1, light) * (1 - scatter);
          (z < 0 ? back : front).push({ x, y: yy, size, dir, flap: c.flap + S.time * c.fr * (1 + scatter), z, alpha });
        }
        back.sort((m, n) => m.z - n.z);
        front.sort((m, n) => m.z - n.z);
      }
      for (const b of back) drawCrow(ctx, b);

      // ACT I — the winged man.
      if (walkerOn) {
        const img = walker.render({
          dark: (1 - light) * 0.97,
          hot: overexpose * 0.55,
          hotColor: "255,240,220",
          grade: ["150,30,14", 0.16 * light],
        });
        if (img) {
          drawFigure(ctx, walker, img, fx, fy, fw, fh, {
            groundY: ground,
            halo: "255,80,34",
            haloAlpha: (0.16 + overexpose * 0.4) * light,
            reflect: 0.14 * light,
          });
        }
      }
      for (const b of front) drawCrow(ctx, b);

      // Ground smoke across their feet.
      const fogA = red * 0.9 + storm * 0.75;
      if (fogA > 0.01) {
        const gy = storm > 0.5 ? groundY : ground;
        const sprite = storm > 0.5 ? fogEmber : fogRed;
        const fw2 = W * 0.55;
        for (const f of fog) {
          if (!reduce) f.x += f.sp * dt;
          if (f.x > 1.2) f.x = -0.2;
          if (f.x < -0.2) f.x = 1.2;
          const x = f.x * W + (S.mx - 0.5) * 30 - fw2 / 2;
          const y = gy - fw2 * 0.22 * f.s + Math.sin(S.time * 0.4 + f.ph) * 6;
          ctx.globalAlpha = Math.min(1, fogA * 1.3);
          ctx.drawImage(sprite, x, y, fw2 * f.s, fw2 * 0.5 * f.s);
        }
        ctx.globalAlpha = 1;
      }

      // ACT II — the burning storm. Distant lightning first, behind them.
      if (ev.bolts.some((b) => b.distant)) {
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (const b of ev.bolts) {
          if (!b.distant || b.age < 0) continue;
          const on = b.age < 0.06 || (b.age > 0.1 && b.age < 0.16) ? 1 : 0.3 * (1 - b.age / b.life);
          for (const [width, col] of [
            [8, `rgba(255,90,50,${0.12 * on * storm})`],
            [1.4, `rgba(255,220,200,${0.5 * on * storm})`],
          ]) {
            ctx.strokeStyle = col;
            ctx.lineWidth = width;
            strokePath(ctx, b.pts);
            ctx.lineWidth = width * 0.5;
            for (const br of b.branches) strokePath(ctx, br);
          }
        }
        ctx.globalCompositeOperation = "source-over";
      }
      for (const [on, seq, pos, hot] of [
        [warriorOn, warrior, posA, ev.hotA],
        [arenaOn, arena, posB, ev.hotB],
      ]) {
        if (!on || !seq || !pos) continue;
        // Struck: blown out white-gold by the strike, cooling into the storm.
        const img = seq.render({ hot: Math.pow(hot, 1.4) * 0.6, hotColor: "255,214,160", grade: ["18,62,60", 0.1] });
        if (img) {
          drawFigure(ctx, seq, img, pos.x, pos.y, pos.w, pos.h, {
            groundY,
            // Torchlight wrapping round him, white-gold while he's struck.
            halo: hot > 0.2 ? "255,170,90" : "255,136,56",
            haloAlpha: 0.16 + hot * 0.45,
            reflect: 0.14,
          });
        }
      }
      // The third man — out of the dark, down the middle, toward us.
      if (smokerOn && smoker && posC) {
        const img = smoker.render({ dark: (1 - smokerLight) * 0.96, grade: ["18,62,60", 0.1 * smokerLight] });
        if (img) {
          drawFigure(ctx, smoker, img, posC.x, posC.y, posC.w, posC.h, {
            groundY,
            halo: "255,136,56",
            haloAlpha: 0.18 * smokerLight,
            reflect: 0.14 * smokerLight,
          });
        }
      }
      if (storm > 0.001) drawEmbers(ctx, embers, W, H, reduce ? 0 : dt, storm, S.time);

      // Impacts: a ground-hugging fireball + shockwave where each bolt lands.
      if (ev.impacts.length) {
        ctx.globalCompositeOperation = "lighter";
        for (let i = ev.impacts.length - 1; i >= 0; i--) {
          const im = ev.impacts[i];
          im.age += dt;
          if (im.age >= im.life) {
            ev.impacts.splice(i, 1);
            continue;
          }
          const k = 1 - im.age / im.life;
          const R = H * 0.42 * (0.45 + 0.55 * Math.min(1, im.age / 0.2));
          ctx.save();
          ctx.translate(im.x, im.y);
          ctx.scale(1, 0.55);
          const g = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
          g.addColorStop(0, `rgba(255,236,200,${0.75 * k * k})`);
          g.addColorStop(0.18, `rgba(255,160,65,${0.5 * k})`);
          g.addColorStop(0.5, `rgba(230,70,15,${0.24 * k})`);
          g.addColorStop(1, "rgba(120,20,0,0)");
          ctx.fillStyle = g;
          ctx.fillRect(-R, -R, R * 2, R * 2);
          // Shockwave ring racing outward along the ground.
          const rr = H * 1.1 * Math.pow(im.age / im.life, 0.55);
          ctx.strokeStyle = `rgba(255,190,110,${0.7 * k * k})`;
          ctx.lineWidth = 3 * k + 1;
          ctx.beginPath();
          ctx.ellipse(0, 0, rr, rr * 0.32, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        ctx.globalCompositeOperation = "source-over";
      }

      // Sparks: from his vanishing, and from every strike.
      if (sparks.length) {
        ctx.globalCompositeOperation = "lighter";
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.age += dt;
          if (s.age >= s.life) {
            sparks.splice(i, 1);
            continue;
          }
          s.vx *= 1 - dt * 1.8;
          s.vy = s.vy * (1 - dt * 1.8) + H * 0.25 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          const k = 1 - s.age / s.life;
          ctx.fillStyle = `rgba(255,${Math.round(200 + 55 * k)},${Math.round(150 * k)},${k})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * (0.5 + k), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalCompositeOperation = "source-over";
      }


      // Bolts on top of everything.
      if (ev.bolts.length) {
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = ev.bolts.length - 1; i >= 0; i--) {
          const b = ev.bolts[i];
          b.age += dt;
          if (b.age >= b.life) {
            ev.bolts.splice(i, 1);
            continue;
          }
          if (b.age < 0 || b.distant) continue; // not landed yet / drawn behind
          // Hard on, off, on, off, on — then a burning afterimage.
          const t = b.age / b.life;
          const on = b.age < 0.08 || (b.age > 0.11 && b.age < 0.2) || (b.age > 0.26 && b.age < 0.33) ? 1 : 0.4 * (1 - t);
          const u = H / 720; // bolt thickness scales with the screen
          for (const [width, col] of [
            [40, `rgba(255,60,10,${0.14 * on})`],
            [20, `rgba(255,120,30,${0.3 * on})`],
            [9, `rgba(255,196,110,${0.65 * on})`],
            [3.2, `rgba(255,250,236,${on})`],
          ]) {
            ctx.strokeStyle = col;
            ctx.lineWidth = width * u;
            strokePath(ctx, b.pts);
            ctx.lineWidth = width * u * 0.45;
            for (const br of b.branches) strokePath(ctx, br);
          }
        }
        ctx.globalCompositeOperation = "source-over";
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      stage.removeEventListener("pointerdown", onClick);
    };
  }, []);

  return (
    <section ref={trackRef} id="world" className={styles.track} aria-label="Out of the dark">
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.floor} aria-hidden="true" />
        <div className={styles.sideFire} aria-hidden="true" />
        <div className={styles.storm} aria-hidden="true" />
        <div className={styles.fire} aria-hidden="true" />
        <canvas ref={fireRef} className={styles.fireCanvas} aria-hidden="true" />
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
        <div className={styles.vignette} aria-hidden="true" />
        <div className={styles.flash} aria-hidden="true" />

        <div data-wcue="a" className={`${styles.cue} ${styles.cueA}`}>
          <span className={styles.kicker}>Chapter II</span>
          <p>Out of the dark</p>
        </div>
        <div data-wcue="b" className={`${styles.cue} ${styles.cueB}`}>
          <p>
            Every king
            <br />
            was first <em>a shadow.</em>
          </p>
        </div>
        <div data-wcue="c" className={`${styles.cue} ${styles.cueC}`}>
          <span className={styles.kicker}>Chapter III</span>
          <p>
            Three kings.
            <br />
            <em>One paradise.</em>
          </p>
        </div>
      </div>
    </section>
  );
}

/** Fire embers rising off the burning horizon. */
function drawEmbers(ctx, embers, W, H, dt, alpha, time) {
  ctx.globalCompositeOperation = "lighter";
  for (const e of embers) {
    e.y -= dt * e.sp * (0.6 + e.z);
    e.x += Math.sin(time * 0.8 + e.ph) * dt * 0.02;
    if (e.y < 0.25) {
      e.y = 1.05;
      e.x = Math.random();
    }
    const fade = smoothstep(0.25, 0.5, e.y);
    const tw = 0.6 + 0.4 * Math.sin(time * 6 + e.ph);
    ctx.globalAlpha = alpha * fade * tw * (0.35 + e.z * 0.65);
    ctx.fillStyle = e.z > 0.7 ? "#ffcf7a" : "#ff8a3a";
    ctx.beginPath();
    ctx.arc(e.x * W, e.y * H, e.r * (0.6 + e.z), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

/**
 * A crow in flight — the classic spread-wing silhouette (seen from front or
 * behind), drawn procedurally so the wingbeat is real motion, not a sprite.
 * Each wing: shoulder → elbow → tip, with the fingered primaries crows have.
 */
function drawCrow(ctx, { x, y, size, dir, flap, z, alpha }) {
  if (alpha <= 0.01) return;
  const beat = Math.sin(flap);
  const e = -beat * 0.2 - 0.04;
  const t = -beat * 0.5 - 0.02;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(dir * 0.14);
  ctx.scale(size, size);
  ctx.globalAlpha = alpha;

  ctx.beginPath();
  for (const k of [1, -1]) {
    ctx.moveTo(0.04 * k, -0.05);
    ctx.quadraticCurveTo(0.25 * k, e - 0.08, 0.46 * k, e);
    ctx.quadraticCurveTo(0.74 * k, t - 0.02, 1.0 * k, t);
    ctx.lineTo(0.86 * k, t + 0.07);
    ctx.lineTo(0.93 * k, t + 0.13);
    ctx.lineTo(0.79 * k, t + 0.15);
    ctx.lineTo(0.84 * k, t + 0.22);
    ctx.lineTo(0.7 * k, t + 0.22);
    ctx.quadraticCurveTo(0.42 * k, e + 0.22, 0.05 * k, 0.1);
    ctx.closePath();
  }
  ctx.moveTo(0.075, 0);
  ctx.ellipse(0, 0.02, 0.075, 0.17, 0, 0, Math.PI * 2);
  ctx.moveTo(0.06, -0.15);
  ctx.arc(0, -0.15, 0.06, 0, Math.PI * 2);
  ctx.moveTo(-0.05, 0.14);
  ctx.lineTo(-0.11, 0.36);
  ctx.lineTo(0, 0.33);
  ctx.lineTo(0.11, 0.36);
  ctx.lineTo(0.05, 0.14);
  ctx.closePath();

  // Against pure black, a cold moonlit rim is what makes them readable.
  ctx.shadowColor = z < 0 ? "rgba(200,190,180,0.55)" : "rgba(180,170,160,0.4)";
  ctx.shadowBlur = Math.max(3, size * 0.1);
  ctx.fillStyle = "#050404";
  ctx.fill();
  ctx.restore();
}
