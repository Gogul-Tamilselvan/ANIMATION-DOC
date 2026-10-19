/* ═══════════════════════════════════════════════════════════════
   SPIRIT OF VENGEANCE — orchestration.
   Darkness → embers → hellfire → burn-through → the Rider.
   ═══════════════════════════════════════════════════════════════ */

import { Ignition } from "./fire.js";
import { Stage } from "./reveal.js";
import { FireAudio } from "./audio.js";
import { Ride } from "./ride.js";
import { Bike } from "./bike.js";
import { Becoming } from "./becoming.js";
import { Gallery, playTransition } from "./gallery.js";
import { Film } from "./film.js";
import { Frames } from "./frames.js";

const $ = (s) => document.querySelector(s);

const vidA = $("#vidA");
const vidB = $("#vidB");
const portrait = $("#portrait");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── asset gate: portrait decoded + first video frame + fonts ── */

function ready(video) {
  return new Promise((res) => {
    if (video.readyState >= 3) return res();
    video.addEventListener("canplay", res, { once: true });
    setTimeout(res, 4000);                       /* never trap the visitor */
  });
}

await Promise.all([
  portrait.complete ? Promise.resolve() : new Promise((r) => (portrait.onload = r)),
  ready(vidA),
  ready(vidB),
  document.fonts?.ready ?? Promise.resolve(),
]);

/* ── build renderers ── */

let stage = null;
let ignition = null;
try {
  stage = new Stage($("#stage"), { vidA, vidB, portrait });
  if (stage.dead) stage = null;
} catch (e) { console.warn("stage failed", e); }

if (stage && !reduced) {
  try {
    ignition = new Ignition($("#ignition"));
    if (ignition.dead) ignition = null;
  } catch (e) { console.warn("ignition failed", e); }
}
if (!ignition) $("#ignition").remove();

/* WebGL unavailable → dignified static fallback: show the video itself */
if (!stage) {
  const v = vidA;
  v.classList.remove("src-media");
  v.loop = true;
  Object.assign(v.style, {
    position: "absolute", inset: "0",
    width: "100%", height: "100%", objectFit: "cover",
    opacity: "1", pointerEvents: "none",
  });
  $("#rig").appendChild(v);
  v.play().catch(() => {});
}

/* ── the invisible loop: two copies of the footage crossfade ── */

const LOOP_FADE = 0.9;
const loopState = { active: vidA, standby: vidB, fading: false };

function updateLoop() {
  const a = loopState.active;
  const dur = a.duration;
  if (!dur || !isFinite(dur)) return;
  const remain = dur - a.currentTime;
  if (!loopState.fading && remain <= LOOP_FADE + 0.05) {
    loopState.standby.currentTime = 0;
    loopState.standby.play().catch(() => {});
    loopState.fading = true;
  }
  let fade = 0;
  if (loopState.fading) {
    fade = Math.min(Math.max((LOOP_FADE + 0.05 - remain) / LOOP_FADE, 0), 1);
    if (fade >= 1 || a.ended) {
      const old = loopState.active;
      loopState.active = loopState.standby;
      loopState.standby = old;
      old.pause();
      loopState.fading = false;
      fade = 0;
    }
  }
  if (stage) stage.vidMix = loopState.active === vidA ? fade : 1 - fade;
}

/* ── grain ── */

const grainCanvas = $("#grain");
const gtx = grainCanvas.getContext("2d");
const gbuf = document.createElement("canvas");
const gbtx = gbuf.getContext("2d");
function sizeGrain() {
  grainCanvas.width = Math.ceil(innerWidth / 2);
  grainCanvas.height = Math.ceil(innerHeight / 2);
  gbuf.width = Math.ceil(innerWidth / 4);
  gbuf.height = Math.ceil(innerHeight / 4);
  gtx.imageSmoothingEnabled = false;
}
sizeGrain();
let grainTick = 0;
function drawGrain() {
  if (reduced || (grainTick++ % 4)) return;
  const img = gbtx.createImageData(gbuf.width, gbuf.height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = (Math.random() * 255) | 0;
    d[i] = d[i + 1] = d[i + 2] = v;
    d[i + 3] = 255;
  }
  gbtx.putImageData(img, 0, 0);
  gtx.drawImage(gbuf, 0, 0, grainCanvas.width, grainCanvas.height);
}

/* ── Chapter II: the scroll-directed ride (renders only in view) ── */

let ride = null;
try {
  ride = new Ride($("#ride"), { reduced });
  if (ride.dead) ride = null;
} catch (e) { console.warn("ride failed", e); }

/* Scroll is earned — but never withheld. The opening unlocks it,
   and three failsafes guarantee the rest of the story is always
   reachable even if the intro stalls (throttled tab, slow assets,
   a renderer that never starts). Idempotent. */
let scrollUnlocked = false;
function unlockScroll() {
  if (scrollUnlocked) return;
  scrollUnlocked = true;
  document.body.classList.remove("locked");
  if (window.gsap) gsap.to("#cue", { opacity: 1, duration: 1.4, delay: 0.6 });
  else { const c = $("#cue"); c.style.transition = "opacity 1.2s"; c.style.opacity = 1; }
}

/* 1. the visitor asks to move on → let them, immediately */
const intentUnlock = () => {
  if (scrollUnlocked) return;
  tl?.progress(1);                 /* land the opening, don't strand it */
  unlockScroll();
};
["wheel", "touchmove", "keydown"].forEach((ev) =>
  addEventListener(ev, intentUnlock, { once: true, passive: true }));

/* 2. hard ceiling in wall-clock time, whatever the timeline is doing */
setTimeout(unlockScroll, 12000);

/* 3. a tab that was hidden through the intro comes back unlocked */
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && performance.now() > 9000) unlockScroll();
});

/* the header chapter label follows the story */
const chapterEl = document.querySelector(".chapter");
function updateChapter() {
  if (!chapterEl) return;
  const top = (s) => $(s)?.getBoundingClientRect().top ?? Infinity;
  const half = innerHeight * 0.5;
  const label =
    top("#credits") <= half ? "Fin." :
    top("#frames") <= half ? "Ch. VI \u2014 The Final Scenes" :
    top("#phase5") <= half ? "Ch. V \u2014 Judgement" :
    top("#gallery") <= half ? "Ch. IV \u2014 The Archive" :
    top("#becoming") <= half ? "Ch. III \u2014 The Becoming" :
    top("#bike") <= half ? "Interlude \u2014 The Hell Cycle" :
    top("#ride") <= half ? "Ch. II \u2014 The Ride Through Hell" :
    "Ch. I \u2014 The Awakening";
  if (chapterEl.textContent !== label) chapterEl.textContent = label;
}

/* ── Chapter III: the becoming (diagonal train → title → media) ── */

/* ── Interlude: the Hell Cycle (between Ch. II and Ch. III) ── */

let bike = null;
try {
  bike = new Bike($("#bike"));
} catch (e) { console.warn("bike failed", e); }

let becoming = null;
try {
  becoming = new Becoming($("#becoming"));
} catch (e) { console.warn("becoming failed", e); }

/* ── Chapter IV: the archive wall ── */

let gallery = null;
try {
  gallery = new Gallery($("#gallery"), {
    onAdvance: (item) => playTransition($("#phase5"), item),
  });
} catch (e) { console.warn("gallery failed", e); }

/* ── Chapter V: the scroll-directed film ── */

let film = null;
try {
  film = new Film($("#phase5"));
} catch (e) { console.warn("film failed", e); }

/* ── Chapter VI: sequential frames, and the credits they open into ── */

let frames = null;
try {
  frames = new Frames($("#frames"), { footer: $("#credits") });
} catch (e) { console.warn("frames failed", e); }

$("#cr-top")?.addEventListener("click", () => {
  scrollTo({ top: 0, behavior: "smooth" });
});

/* the closing scene plays only while the footer is on screen */
const crVideo = $("#cr-video");
if (crVideo) {
  new IntersectionObserver((es) => {
    if (es[0].isIntersecting) {
      crVideo.preload = "auto";
      crVideo.play().catch(() => {});
    } else {
      crVideo.pause();
    }
  }, { threshold: 0.05 }).observe($("#credits"));
}

/* touch devices hold the flame instead of hovering it */
if (matchMedia("(pointer: coarse)").matches) {
  const ht = document.querySelector("#hint .hint-text");
  if (ht) ht.innerHTML = "Press and hold the flame &mdash; meet the man beneath";
}

/* ── custom cursor ── */

const cursorEl = $("#cursor");
let cursorSeen = false;
addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  if (!cursorSeen) { cursorSeen = true; cursorEl.style.opacity = 1; }
  cursorEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
});
addEventListener("pointerout", (e) => {
  if (!e.relatedTarget) { cursorEl.style.opacity = 0; cursorSeen = false; }
});

/* ── audio ── */

const fireAudio = new FireAudio();
const sndBtn = $("#sound-toggle");
sndBtn.addEventListener("click", () => {
  const on = sndBtn.getAttribute("aria-pressed") !== "true";
  sndBtn.setAttribute("aria-pressed", on);
  sndBtn.querySelector(".snd-state").textContent = on ? "On" : "Off";
  fireAudio.setEnabled(on);
});

/* ── interaction: the face reveal ── */

function bindReveal() {
  if (!stage) return;
  let over = false;
  const enter = () => {
    over = true;
    stage.setHover(true);
    cursorEl.classList.add("on-stage");
    fireAudio.setHover(true);
  };
  const leave = () => {
    over = false;
    stage.setHover(false);
    cursorEl.classList.remove("on-stage");
    fireAudio.setHover(false);
  };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const p = stage.pointer(e);
    if (p.inside) stage.setCursor(p.lx, p.ly);
    if (p.inside && !over) enter();
    else if (!p.inside && over) leave();
  });
  /* touch: press and hold to reveal */
  addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") return;
    const p = stage.pointer(e);
    if (!p.inside) return;
    stage.setCursor(p.lx, p.ly);
    stage.setHover(true);
  });
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse" || !stage.hovering) return;
    const p = stage.pointer(e);
    stage.setCursor(p.lx, p.ly);
  });
  addEventListener("pointerup", (e) => {
    if (e.pointerType === "mouse") return;
    stage.setHover(false);
  });
}
bindReveal();

/* ── opening timeline ── */

const params = ignition ? ignition.params : null;

function startVideos() {
  vidA.play().catch(() => {});
}

function buildTimeline() {
  const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });

  /* darkness … then embers wake at the base of the screen */
  tl.to(params, { embers: 0.8, duration: 1.1 }, 0.9);

  /* hellfire climbs and engulfs */
  tl.to(params, { intensity: 1, duration: 1.4, ease: "power2.in" }, 1.6);
  tl.to(params, { spread: 1, duration: 2.5, ease: "power3.inOut" }, 1.6);
  tl.to(params, { embers: 0, duration: 1.0 }, 2.4);

  /* the hero already burns beneath the sheet */
  tl.call(startVideos, null, 2.8);
  tl.set("#stage", { opacity: 1 }, 3.4);
  tl.to(stage, { glow: 1, duration: 2.6, ease: "sine.out" }, 3.6);

  /* burn-through: the fire unveils what it made */
  tl.to(params, { burn: 1.3, duration: 2.0, ease: "power2.in" }, 4.0);
  tl.to(params, { intensity: 0.35, duration: 1.6, ease: "sine.inOut" }, 4.4);

  /* typography surfaces out of the burn */
  tl.to(".eyebrow", { opacity: 1, duration: 1.4 }, 4.8);
  tl.fromTo(".display span",
    { opacity: 0, y: 26, filter: "blur(10px)" },
    { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.5, stagger: 0.18, ease: "power3.out" },
    5.0);
  tl.to(".rule", { width: "5.5rem", duration: 1.2, ease: "power2.out" }, 5.7);
  tl.to(".sub", { opacity: 1, duration: 1.6 }, 5.9);

  /* chrome */
  tl.to("#site-head", { opacity: 1, duration: 1.4, onStart: () => $("#site-head").classList.add("live") }, 6.0);
  tl.to(".meta", { opacity: 1, duration: 1.4 }, 6.2);
  tl.to("#hint", { opacity: 1, duration: 1.6 }, 7.2);

  tl.call(() => {
    ignition?.destroy();
    ignition = null;
    $("#skip")?.classList.add("gone");
    unlockScroll();
  }, null, 6.4);

  return tl;
}

let tl = null;
if (ignition && window.gsap) {
  tl = buildTimeline();

  const skip = $("#skip");
  gsap.to(skip, { opacity: 1, duration: 0.8, delay: 1.6 });
  skip.addEventListener("click", () => {
    if (!tl) return;
    skip.classList.add("gone");
    /* jump past the burn; suppressEvents=false so startVideos still fires */
    tl.seek(6.35, false);
  });
} else {
  /* reduced motion or no fire: arrive gently, no pyrotechnics */
  $("#skip")?.classList.add("gone");
  startVideos();
  const show = (sel, delay, dur = 1.2) => {
    const els = document.querySelectorAll(sel);
    els.forEach((el) => {
      el.style.transition = `opacity ${dur}s ease ${delay}s`;
      requestAnimationFrame(() => (el.style.opacity = 1));
    });
  };
  show("#stage", 0.2, 1.6);
  if (stage) {
    if (window.gsap) gsap.to(stage, { glow: 1, duration: 2.5, delay: 0.4 });
    else stage.glow = 1;
  }
  show(".eyebrow", 0.8); show(".display span", 1.0); show(".sub", 1.4);
  show("#site-head", 1.6); show(".meta", 1.8); show("#hint", 2.4);
  document.querySelector(".rule").style.width = "5.5rem";
  $("#site-head").classList.add("live");
  unlockScroll();
}

/* ── main loop ── */

/* debug handle for tuning during development */
window.SOV = { tl, stage, ignition: () => ignition, params, loopState, ride, bike, becoming, gallery, film, frames };
if (tl && new URLSearchParams(location.search).has("hold")) tl.pause(0);

let last = performance.now();
let heroWasVisible = true;
function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  const t = now / 1000;

  /* the hero only works while it is on screen */
  const heroVisible = scrollY < innerHeight;
  if (heroVisible !== heroWasVisible) {
    heroWasVisible = heroVisible;
    if (heroVisible) loopState.active.play().catch(() => {});
    else { vidA.pause(); vidB.pause(); }
  }

  if (heroVisible) {
    updateLoop();
    if (stage) {
      stage.update(dt);
      stage.render(t);
    }
    ignition?.render(t);
  }
  ride?.update(dt, t);
  bike?.update(dt);
  becoming?.update(dt);
  gallery?.update(dt, t);
  film?.update(dt);
  frames?.update(dt);
  updateChapter();
  drawGrain();
  fireAudio.update(dt);

  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

addEventListener("resize", () => {
  stage?.resize();
  ignition?.resize();
  ride?.resize();
  bike?.resize();
  becoming?.resize();
  gallery?.resize();
  sizeGrain();
});
