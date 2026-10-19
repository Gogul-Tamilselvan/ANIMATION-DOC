// source-references/siaara-main/js/fabric.js
var VERT = `
attribute vec2 aPos;
uniform float uTime, uAmp, uRot, uTx, uTy, uAspect, uPlaneW, uPlaneH;
varying vec2 vUV;
varying float vShade;

void main() {
  vec2 uv = aPos;
  float px = (uv.x - 0.5) * uPlaneW;
  float py = (0.5 - uv.y) * uPlaneH;

  float t = uTime;
  float a1 = uv.x * 10.05 + t * 1.05 + uv.y * 3.0;
  float a2 = uv.x * 19.47 - t * 0.65 + uv.y * 7.5;
  float a3 = uv.y * 13.82 + t * 0.85 + uv.x * 2.2;

  float disp = uAmp * (0.62 * sin(a1) + 0.22 * sin(a2) + 0.34 * sin(a3));
  px += disp * 0.45;
  py += disp;

  float slope = uAmp * (0.62 * cos(a1) * 10.05 + 0.22 * cos(a2) * 19.47) / 10.0;
  vShade = slope;

  float c = cos(uRot), s = sin(uRot);
  vec2 p = vec2(c * px - s * py + uTx, s * px + c * py + uTy);
  gl_Position = vec4(p.x / uAspect, p.y, 0.0, 1.0);
  vUV = uv;
}`;
var FRAG = `
precision mediump float;
uniform sampler2D uTex;
uniform float uFade;
varying vec2 vUV;
varying float vShade;

void main() {
  vec2 uv = vec2(vUV.x * 2.0, vUV.y);   /* mirrored repeat across width */
  vec4 c = texture2D(uTex, uv);         /* premultiplied alpha */
  float sh = clamp(1.0 + vShade * 9.0, 0.62, 1.34);
  sh *= mix(0.8, 1.0, smoothstep(0.0, 0.5, vUV.y));
  gl_FragColor = vec4(c.rgb * sh * uFade, c.a * uFade);
}`;
var GRID_X = 96;
var GRID_Y = 128;
function createFabric(canvas2, texUrl) {
  const gl = canvas2.getContext("webgl", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: false,
    powerPreference: "high-performance"
  });
  if (!gl) return null;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error("fabric shader:", gl.getShaderInfoLog(sh));
      return null;
    }
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  gl.useProgram(prog);
  const verts = new Float32Array((GRID_X + 1) * (GRID_Y + 1) * 2);
  let vi = 0;
  for (let y = 0; y <= GRID_Y; y++) {
    for (let x = 0; x <= GRID_X; x++) {
      verts[vi++] = x / GRID_X;
      verts[vi++] = y / GRID_Y;
    }
  }
  const idx = new Uint16Array(GRID_X * GRID_Y * 6);
  let ii = 0;
  for (let y = 0; y < GRID_Y; y++) {
    for (let x = 0; x < GRID_X; x++) {
      const a = y * (GRID_X + 1) + x;
      const b = a + 1;
      const c = a + GRID_X + 1;
      const d = c + 1;
      idx[ii++] = a;
      idx[ii++] = c;
      idx[ii++] = b;
      idx[ii++] = b;
      idx[ii++] = c;
      idx[ii++] = d;
    }
  }
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
  const ibo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const U = {};
  for (const n of ["uTime", "uAmp", "uRot", "uTx", "uTy", "uAspect", "uPlaneW", "uPlaneH", "uFade", "uTex"]) {
    U[n] = gl.getUniformLocation(prog, n);
  }
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);
  function loadTexture(url) {
    const handle = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, handle);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([90, 16, 8, 255])
    );
    const ready2 = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        gl.bindTexture(gl.TEXTURE_2D, handle);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.generateMipmap(gl.TEXTURE_2D);
        resolve();
      };
      img.src = url;
    });
    return { handle, ready: ready2 };
  }
  const base = loadTexture(texUrl);
  const tex = base.handle;
  const ready = base.ready;
  const state2 = {
    time: 0,
    amp: 0.02,
    rot: -0.21,
    tx: 0.9,
    ty: 2.3,
    fade: 1
  };
  let aspect = 1, planeW = 4.8, planeH = 4.8;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas2.width = Math.round(window.innerWidth * dpr);
    canvas2.height = Math.round(window.innerHeight * dpr);
    gl.viewport(0, 0, canvas2.width, canvas2.height);
    aspect = window.innerWidth / window.innerHeight;
    planeW = Math.max(2 * aspect * 1.45, 4.9);
    planeH = Math.max(planeW, 5.2);
  }
  resize();
  function render() {
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindTexture(gl.TEXTURE_2D, state2.texHandle || tex);
    gl.uniform1f(U.uTime, state2.time);
    gl.uniform1f(U.uAmp, state2.amp);
    gl.uniform1f(U.uRot, state2.rot);
    gl.uniform1f(U.uTx, state2.tx);
    gl.uniform1f(U.uTy, state2.ty);
    gl.uniform1f(U.uAspect, aspect);
    gl.uniform1f(U.uPlaneW, planeW);
    gl.uniform1f(U.uPlaneH, planeH);
    gl.uniform1f(U.uFade, state2.fade);
    gl.uniform1i(U.uTex, 0);
    gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
  }
  render();
  return { gl, state: state2, render, resize, ready, loadTexture };
}

// source-references/siaara-main/js/scroll.js
var lenis = null;
function initSmoothScroll(reducedMotion, lock = true) {
  gsap.registerPlugin(ScrollTrigger);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  if (!reducedMotion && typeof Lenis !== "undefined") {
    lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      autoRaf: false
    });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t2) => lenis.raf(t2 * 1e3));
    gsap.ticker.lagSmoothing(0);
    if (lock) lenis.stop();
    window.__lenis = lenis;
  }
  if (lock) document.body.classList.add("is-locked");
}
var pending = [];
function registerReveal(el, tl) {
  pending.push({
    el: typeof el === "string" ? document.querySelector(el) : el,
    tl,
    strikes: 0
  });
}
function armRevealWatchdog() {
  setInterval(() => {
    for (let i = pending.length - 1; i >= 0; i--) {
      const p = pending[i];
      if (!p.tl || p.tl.progress() > 0) {
        pending.splice(i, 1);
        continue;
      }
      const inView = !p.el || p.el.getBoundingClientRect().top < window.innerHeight * 0.78;
      if (inView && ++p.strikes >= 2) {
        p.tl.progress(1, false);
        pending.splice(i, 1);
      }
    }
  }, 900);
}
function unlockScroll() {
  document.body.classList.remove("is-locked");
  window.scrollTo(0, 0);
  if (lenis) {
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.start();
  }
  ScrollTrigger.refresh();
}

// source-references/siaara-main/js/intro.js
var logo = document.getElementById("logo");
var intro = document.getElementById("intro");
var hero = document.getElementById("hero");
var heroImg = document.getElementById("heroImg");
var rings = document.getElementById("rings");
var canvas = document.getElementById("fabric");
var logoSlot = document.getElementById("logoSlot");
var florals = Array.from(document.querySelectorAll(".floral"));
var revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
var swashLines = Array.from(document.querySelectorAll(".swash-line"));
var LOGO_CY = 0.46;
var BASE_D = 270;
var HOLD = 0.55;
var fab = null;
var fabricOn = false;
var state = "boot";
var D = 0;
var LC = { x: 0, y: 0 };
var idleTweens = [];
var arrivalTl = null;
var revealTl = null;
function center() {
  return { x: window.innerWidth / 2, y: window.innerHeight * LOGO_CY };
}
function logoTarget() {
  const r = logoSlot.getBoundingClientRect();
  const hy = parseFloat(gsap.getProperty("#siteHeader", "y")) || 0;
  return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 - hy, d: r.width };
}
function layoutIntro() {
  D = logo.offsetWidth;
  LC = center();
  gsap.set(logo, { x: LC.x - D / 2, y: LC.y - D / 2 });
  rings.style.left = LC.x + "px";
  rings.style.top = LC.y + "px";
  rings.style.width = rings.style.height = D * 3.4 + "px";
  rings.style.transform = "translate(-50%, -50%)";
  for (const f of florals) {
    const a = parseFloat(f.dataset.a) * Math.PI / 180;
    const r = parseFloat(f.dataset.r) * (D / 2);
    const s = parseFloat(f.dataset.s) * (D / BASE_D);
    f.style.width = s + "px";
    gsap.set(f, {
      x: LC.x + Math.cos(a) * r - s / 2,
      y: LC.y - Math.sin(a) * r - s / 2
    });
  }
}
function arrive() {
  state = "arriving";
  const tl = gsap.timeline();
  tl.set(logo, { autoAlpha: 0, scale: 1.12, filter: "blur(10px)", rotation: 1e-3 }).to(logo, {
    autoAlpha: 1,
    scale: 1,
    filter: "blur(0px)",
    duration: 1.25,
    ease: "expo.out"
  }, 0.3).to(".ring-draw", { opacity: 0.9, duration: 0.25 }, 0.45).to(".ring-draw", { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, 0.45).to(".ring-draw", { opacity: 0, duration: 0.8, ease: "power2.out" }, 1.9).to(".ring-rest-1", { opacity: 0.55, duration: 1, ease: "sine.out" }, 1.75).to(".ring-rest-2", { opacity: 0.4, duration: 1, ease: "sine.out" }, 1.9).fromTo(
    florals,
    { autoAlpha: 0, scale: 0.55, rotation: () => gsap.utils.random(-22, 22) },
    {
      autoAlpha: 0.95,
      scale: 1,
      rotation: () => gsap.utils.random(-6, 6),
      duration: 1.05,
      ease: "back.out(1.4)",
      stagger: { each: 0.08, from: "random" }
    },
    0.85
  ).add(startBreath, 1.95);
  return tl;
}
function startBreath() {
  if (state !== "arriving") return;
  idleTweens.push(gsap.to(logo, {
    scale: 1.014,
    duration: 3.6,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  }));
  for (const f of florals) {
    idleTweens.push(gsap.to(f, {
      x: `+=${gsap.utils.random(-12, 12)}`,
      y: `+=${gsap.utils.random(-14, 9)}`,
      rotation: `+=${gsap.utils.random(-9, 9)}`,
      duration: gsap.utils.random(4.5, 8),
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1
    }));
  }
}
function reveal() {
  if (state !== "arriving") return;
  state = "transition";
  idleTweens.forEach((t2) => t2.kill());
  const target = logoTarget();
  heroImg.style.transformOrigin = `${target.cx}px ${target.cy}px`;
  const landScale = target.d / D;
  const tl = gsap.timeline();
  revealTl = tl;
  tl.fromTo(
    ".ripple",
    { scale: 1, opacity: 0 },
    { opacity: 0.5, duration: 0.2, stagger: 0.16, ease: "sine.out" },
    0.05
  ).to(
    ".ripple",
    { scale: 3.4, opacity: 0, duration: 1.5, stagger: 0.16, ease: "power2.out" },
    0.2
  ).to(
    ".ring-rest-1, .ring-rest-2",
    { scale: 1.6, opacity: 0, duration: 1, ease: "power2.out" },
    0.1
  );
  florals.forEach((f, i) => {
    const a = parseFloat(f.dataset.a) * Math.PI / 180;
    const r = parseFloat(f.dataset.r) * (D / 2) * 1.75;
    const s = parseFloat(f.style.width);
    tl.to(f, {
      x: LC.x + Math.cos(a) * r - s / 2,
      y: LC.y - Math.sin(a) * r - s / 2,
      rotation: `+=${gsap.utils.random(-24, 24)}`,
      autoAlpha: 0,
      duration: 1,
      ease: "power2.in"
    }, 0.08 + i * 0.045);
  });
  tl.add(() => {
    fabricOn = true;
    gsap.set(canvas, { autoAlpha: 1 });
  }, 0.3).to(fab.state, { ty: 1.45, duration: 1.6, ease: "power2.inOut" }, 0.32).to(fab.state, { tx: 0, duration: 1.6, ease: "power1.inOut" }, 0.32).to(fab.state, { rot: 0.03, duration: 1.6, ease: "power1.inOut" }, 0.32).to(fab.state, { amp: 0.1, duration: 0.75, ease: "power1.in" }, 0.32).to(fab.state, { amp: 0.04, duration: 1, ease: "sine.out" }, 1.15).set(hero, { autoAlpha: 1 }, 1.6).to(intro, { autoAlpha: 0, duration: 0.35 }, 1.7).to(logo, { scale: landScale, duration: 1.65, ease: "power3.inOut" }, 0.55).to(logo, { x: target.cx - D / 2, duration: 1.65, ease: "power2.inOut" }, 0.55).to(logo, { y: target.cy - D / 2, duration: 1.65, ease: "power3.inOut" }, 0.55).to(logo, { rotation: -360, duration: 1.65, ease: "power2.inOut" }, 0.55).add(() => logo.classList.add("is-landed"), 2.2).to(logo, { scale: landScale * 0.96, duration: 0.16, ease: "power2.out" }, 2.2).to(logo, { scale: landScale, duration: 0.55, ease: "back.out(2.4)" }, 2.36).to(fab.state, { ty: -4.3, duration: 1.75, ease: "power3.inOut" }, 1.9).to(fab.state, { tx: -0.45, rot: 0.08, duration: 1.75, ease: "power2.inOut" }, 1.9).to(fab.state, { amp: 0.055, duration: 0.9, ease: "sine.inOut" }, 1.95).fromTo(heroImg, { scale: 1.055 }, { scale: 1, duration: 2.5, ease: "expo.out" }, 1.95).add(finish, 3.9);
  buildTextReveal(tl, 2);
}
function buildTextReveal(tl, t0) {
  const rise = (targets, at, opts = {}) => {
    tl.fromTo(
      targets,
      { autoAlpha: 0, y: opts.y ?? 26, clipPath: "inset(0% 0% 100% 0%)" },
      {
        autoAlpha: 1,
        y: 0,
        clipPath: "inset(0% 0% -12% 0%)",
        duration: opts.dur ?? 0.9,
        ease: opts.ease ?? "power3.out",
        stagger: opts.stagger ?? 0,
        clearProps: "clipPath"
      },
      at
    );
  };
  rise(".eyebrow", t0 + 0.3, { y: 18 });
  rise(".display", t0 + 0.4, { y: 44, dur: 1.15, ease: "expo.out" });
  tl.to("#siteHeader", {
    autoAlpha: 1,
    y: 0,
    duration: 1.05,
    ease: "power2.out"
  }, t0 + 0.72).fromTo(
    "#mainNav .nav-link",
    { autoAlpha: 0, y: -9 },
    { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.045, clearProps: "opacity,visibility,transform" },
    t0 + 0.78
  ).fromTo(
    ".header-utils > *",
    { autoAlpha: 0, y: -7 },
    { autoAlpha: 1, y: 0, duration: 0.75, ease: "power2.out", stagger: 0.055, clearProps: "opacity,visibility,transform" },
    t0 + 0.92
  ).fromTo(
    ".header-rule",
    { scaleX: 0 },
    { scaleX: 1, duration: 1.25, ease: "power2.inOut" },
    t0 + 0.85
  );
  tl.set(swashLines, { strokeDasharray: 640, strokeDashoffset: 640, opacity: 1 }, 0).to(swashLines, {
    strokeDashoffset: 0,
    duration: 1.05,
    ease: "power2.inOut",
    stagger: 0.18
  }, t0 + 0.95);
  rise(".subline", t0 + 0.58, { y: 20 });
  rise(".cta", t0 + 0.72, { y: 22 });
  tl.set(".signature", { autoAlpha: 1 }, t0 + 0.88).fromTo(
    ".signature-overline",
    { autoAlpha: 0, y: 10 },
    { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" },
    t0 + 0.88
  ).fromTo(
    ".signature-rule",
    { scaleX: 0 },
    { scaleX: 1, duration: 1, ease: "power2.inOut" },
    t0 + 0.95
  ).fromTo(
    ".signature-grid li",
    { autoAlpha: 0, y: 16 },
    { autoAlpha: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.09 },
    t0 + 1
  );
  rise(".hero-side", t0 + 1.08, { y: 18 });
  tl.fromTo(
    ".hero-script",
    { autoAlpha: 0, rotation: -2, y: 12 },
    { autoAlpha: 1, rotation: 0, y: 0, duration: 1, ease: "power2.out" },
    t0 + 1.15
  );
  rise(".hero-scroll", t0 + 1.28, { y: 14 });
  tl.add(() => {
    gsap.fromTo(
      ".scroll-arrow",
      { y: -2, opacity: 0.5 },
      { y: 3, opacity: 1, duration: 1.5, ease: "sine.inOut", yoyo: true, repeat: -1 }
    );
  }, t0 + 1.6);
}
function dockLogo() {
  const header = document.getElementById("siteHeader");
  gsap.set(logo, { clearProps: "all" });
  logo.classList.add("is-landed", "in-header");
  if (logo.parentElement !== header) header.appendChild(logo);
}
function finish() {
  fabricOn = false;
  gsap.set(canvas, { autoAlpha: 0 });
  intro.style.display = "none";
  dockLogo();
  unlockScroll();
  state = "done";
}
function skipToHero() {
  state = "done";
  fabricOn = false;
  gsap.set(canvas, { autoAlpha: 0 });
  gsap.set(hero, { autoAlpha: 1 });
  gsap.set(intro, { autoAlpha: 0, display: "none" });
  gsap.set("#heroImg", { scale: 1 });
  dockLogo();
  gsap.set(revealEls, { autoAlpha: 1, y: 0, clipPath: "none" });
  gsap.set("#siteHeader", { autoAlpha: 1, y: 0 });
  gsap.set(swashLines, { strokeDashoffset: 0, opacity: 1 });
  unlockScroll();
}
function armIntroWatchdog() {
  setTimeout(() => {
    if (state === "done") return;
    if (arrivalTl) arrivalTl.kill();
    if (revealTl) revealTl.kill();
    idleTweens.forEach((t2) => t2.kill());
    gsap.killTweensOf([logo, ".floral", "#rings circle", fab && fab.state].filter(Boolean));
    skipToHero();
  }, 15e3);
}
function startIntro(skip = false) {
  fab = createFabric(canvas, "assets/img/fabric-tex.png");
  Object.assign(fab.state, { tx: 0.9, ty: 4.35, rot: -0.26, amp: 0.05 });
  window.__fab = fab;
  window.__fabShow = () => {
    fabricOn = true;
    gsap.set(canvas, { autoAlpha: 1 });
  };
  window.__introState = () => state;
  gsap.ticker.add(() => {
    if (!fab) return;
    fab.state.time += gsap.ticker.deltaRatio(60) / 60;
    if (fabricOn) fab.render();
  });
  gsap.set(revealEls, { autoAlpha: 0 });
  gsap.set("#siteHeader", { autoAlpha: 0, y: -14 });
  gsap.set(swashLines, { strokeDashoffset: 640, strokeDasharray: 640 });
  layoutIntro();
  if (skip || window.matchMedia("(prefers-reduced-motion: reduce)").matches || new URLSearchParams(location.search).has("static")) {
    skipToHero();
    return;
  }
  const arrival = arrive();
  arrivalTl = arrival;
  armIntroWatchdog();
  const heroReady = heroImg.decode ? heroImg.decode().catch(() => {
  }) : Promise.resolve();
  const fontsReady = document.fonts ? document.fonts.ready.catch(() => {
  }) : Promise.resolve();
  const fabricReady = fab ? fab.ready : Promise.resolve();
  const timeout = new Promise((res) => setTimeout(res, 4500));
  Promise.race([Promise.all([heroReady, fontsReady, fabricReady]), timeout]).then(() => {
    const wait = Math.max(0, arrival.duration() - arrival.time()) + HOLD;
    gsap.delayedCall(wait, reveal);
  });
  window.addEventListener("resize", onResize);
}
function onResize() {
  if (fab) fab.resize();
  if (state === "boot" || state === "arriving") {
    layoutIntro();
  }
}

// source-references/siaara-main/js/i18n.js
var STRINGS = {
  en: {
    "nav.home": "Home",
    "nav.new": "New Arrivals",
    "nav.categories": "Categories",
    "nav.color": "Shop By Color",
    "nav.best": "Best Seller",
    "nav.contact": "Contact",
    "hero.eyebrow": "Sarees woven with",
    "hero.display": "Culture",
    "hero.subline": "Heirloom drapes<br>for modern stories",
    "hero.cta": "Explore the Collection",
    "sig.overline": "The Siaara Signature",
    "sig.fabrics": "Finest<br>Fabrics",
    "sig.craft": "Heritage<br>Craftsmanship",
    "sig.elegance": "Enduring<br>Elegance",
    "scroll.cue": "Scroll to Discover",
    "aria.search": "Search",
    "aria.account": "Account",
    "aria.bag": "Shopping bag",
    "aria.menu": "Menu",
    "na.statement": "Heritage in Every Weave",
    "na.eyebrow": "New Arrivals",
    "na.heading": "Fresh Weaves,<br>Timeless Grace",
    "na.sub": "Colours chosen with care \u2014 for every mood, every occasion.",
    "na.cta": "Discover New Arrivals",
    "na.ethos": "Ancient<br>Craft,<br>Modern<br>Soul",
    "na.shop": "Shop Now",
    "col.pink": "Pink",
    "col.pink.desc": "A confident bloom for celebration.",
    "col.orange": "Orange",
    "col.orange.desc": "Warm threads, joyful light.",
    "col.purple": "Purple",
    "col.purple.desc": "Quiet grace, intricate detail.",
    "col.yellow": "Yellow",
    "col.yellow.desc": "Morning light, woven in.",
    "or.eyebrow": "Our Collections",
    "or.heading": "Sarees by Origin",
    "or.support": "Every origin carries its own weave \u2014 every weave, its own story.",
    "or.side": "Heritage<br>Never<br>Fades",
    "or.foot": "More than a saree \u2014<br>a legacy",
    "or.explore": "Explore",
    "or.tulip": "Tulip<br>Hand-Painted Sarees",
    "or.tulip.desc": "Brushstrokes in bloom \u2014 art you can drape.",
    "or.kota": "Kota Doria",
    "or.kota.desc": "Featherlight weaves for graceful ease.",
    "or.mangalagiri": "Mangalagiri",
    "or.mangalagiri.desc": "Temple-town looms, timeless character.",
    "or.lotus": "Lotus Embroidery",
    "or.lotus.desc": "Petals in thread, quiet splendour.",
    "or.partywear": "Partywear",
    "or.partywear.desc": "Made to shimmer through celebrations.",
    "sc.eyebrow": "Explore the Palette",
    "sc.heading": "Shop by<br>Color",
    "sc.support": "Seven moods, woven in silk \u2014 find the shade that speaks for you.",
    "sc.cta": "Explore Every Shade",
    "sc.side": "Shades<br>of<br>Heritage",
    "sc.foot": "Choose a shade. Begin a new story.",
    "shade.red": "Red",
    "shade.red.desc": "Love &<br>Ritual",
    "shade.green": "Green",
    "shade.green.desc": "Abundance &<br>Grace",
    "shade.yellow": "Yellow",
    "shade.yellow.desc": "Joy &<br>First Light",
    "shade.blue": "Blue",
    "shade.blue.desc": "Calm &<br>Majesty",
    "shade.pink": "Pink",
    "shade.pink.desc": "Charm &<br>Tenderness",
    "shade.purple": "Purple",
    "shade.purple.desc": "Opulence &<br>Spirit",
    "shade.neutrals": "Neutrals",
    "shade.neutrals.desc": "Quiet &<br>Timeless",
    "bs.eyebrow": "Our Most Loved",
    "bs.heading": "Best<br>Sellers",
    "bs.support": "The drapes you return to \u2014 chosen with love, worn into memory.",
    "bs.cta": "Explore All",
    "bs.side": "Loved<br>by<br>Generations",
    "bs.statement": "More than a saree \u2014<br>an heirloom",
    "col.black": "Black",
    "bs.yellow.desc": "A festival of light",
    "bs.purple.desc": "Grace, gently worn",
    "bs.pink.desc": "Soft, certain strength",
    "bs.green.desc": "Calm that flourishes",
    "bs.black.desc": "Bold beyond time",
    "ct.eyebrow": "Contact Us",
    "ct.heading": "We\u2019d Love<br>to Hear<br>From You",
    "ct.support": "Questions, styling advice, or a saree you can\u2019t stop thinking about \u2014 we\u2019re here, and we reply personally.",
    "ct.email.t": "Email Us",
    "ct.email.note": "We reply within a day.",
    "ct.call.t": "Call Us",
    "ct.call.hours": "Mon \u2013 Sat \xB7 10:00 AM \u2013 7:00 PM IST",
    "ct.call.note": "Our line opens soon \u2014 email reaches us fastest.",
    "ct.studio.t": "Visit Our Studio",
    "ct.studio.addr": "Jubilee Hills, Hyderabad \u2013 500033<br>Telangana, India",
    "ct.studio.note": "By appointment only.",
    "ct.directions": "Get Directions",
    "ct.follow": "Follow Us",
    "ct.form.h": "Send Us a Message",
    "ct.form.name": "Your Name",
    "ct.form.email": "Your Email",
    "ct.form.subject": "Subject",
    "ct.form.message": "Your Message",
    "ct.ph.name": "Enter your name",
    "ct.ph.email": "Enter your email",
    "ct.ph.msg": "Share your thoughts with us\u2026",
    "ct.topic.0": "Select a topic",
    "ct.topic.1": "General enquiry",
    "ct.topic.2": "Order & delivery",
    "ct.topic.3": "Styling advice",
    "ct.topic.4": "Collaborations",
    "ct.send": "Send Message",
    "ct.sending": "Opening your email app\u2026",
    "ct.sent": "Almost there \u2014 press send in your email app.",
    "ct.err.name": "Please tell us your name.",
    "ct.err.email": "That email doesn\u2019t look right.",
    "ct.err.subject": "Please choose a topic.",
    "ct.err.message": "A few words help us help you.",
    "ct.quote": "\u201CEvery message is a thread \u2014 woven into who we become.\u201D",
    "ct.loc.eyebrow": "Our Location",
    "ct.loc.city": "Hyderabad",
    "ct.loc.line": "Where heritage walks with tomorrow.",
    "ct.map.studio": "Our Studio",
    "ct.map.addr": "Jubilee Hills,<br>Hyderabad \u2013 500033",
    "ct.map.open": "Open in Maps",
    "aria.wishlist": "Wishlist",
    "col.red": "Red",
    "col.green": "Green",
    "col.blue": "Blue",
    "col.neutrals": "Neutrals",
    "com.bag": "Bag",
    "com.wishlist": "Wishlist",
    "com.account": "Account",
    "com.searchPh": "Search sarees, colours, collections\u2026",
    "com.noResults": "Nothing found \u2014 try a colour, weave, or collection.",
    "com.notFound": "We couldn\u2019t find what you were looking for.",
    "com.col.new-arrivals": "New Arrivals",
    "com.col.origins": "Sarees by Origin",
    "com.col.shades": "Shop by Color",
    "com.col.best-sellers": "Best Sellers",
    "com.colour": "Colour",
    "com.fabric": "Fabric",
    "com.craft": "Craft",
    "com.availability": "Availability",
    "com.inStock": "In stock \u2014 ships from Hyderabad",
    "com.addToCart": "Add to Bag",
    "com.buyNow": "Buy Now",
    "com.added": "Added to your bag",
    "com.addWishlist": "Add to Wishlist",
    "com.inWishlist": "In your Wishlist",
    "com.moreShade": "More in This Shade",
    "com.cart.h": "Your Bag",
    "com.wishlist.h": "Your Wishlist",
    "com.cartEmpty": "Your bag is empty \u2014 the looms are waiting.",
    "com.wishEmpty": "Your wishlist is empty \u2014 save the drapes you love.",
    "com.continue": "Continue Shopping",
    "com.remove": "Remove",
    "com.subtotal": "Subtotal",
    "com.total": "Total",
    "com.deliveryNote": "We\u2019re currently delivering only within Hyderabad.",
    "com.checkout": "Proceed to Checkout",
    "com.email": "Email",
    "com.password": "Password",
    "com.confirm": "Confirm Password",
    "com.loginBtn": "Log In",
    "com.signupBtn": "Create Account",
    "com.login.h": "Welcome Back",
    "com.login.sub": "Log in to continue your story.",
    "com.signup.h": "Join SIAARA",
    "com.signup.sub": "Create an account to place your order.",
    "com.noAccount": "New to SIAARA?",
    "com.haveAccount": "Already have an account?",
    "com.toSignup": "Create one",
    "com.toLogin": "Log in",
    "com.badEmail": "That email doesn\u2019t look right.",
    "com.shortPass": "Password needs at least 6 characters.",
    "com.passMismatch": "Those passwords don\u2019t match.",
    "com.accountExists": "An account with this email already exists \u2014 log in instead.",
    "com.badLogin": "Email or password is incorrect.",
    "com.checkout.h": "Checkout",
    "com.step.addr": "Delivery Address",
    "com.step.review": "Review & Place Order",
    "com.hydOnly": "We\u2019re currently delivering only within Hyderabad.",
    "com.addr.fullname": "Full Name",
    "com.addr.phone": "Contact Number",
    "com.addr.house": "Flat / House No., Building",
    "com.addr.street": "Street & Area",
    "com.addr.landmark": "Landmark (optional)",
    "com.addr.city": "City",
    "com.addr.state": "State",
    "com.addr.pincode": "Pincode",
    "com.addr.continue": "Continue to Review",
    "com.fillAll": "Please fill every required field.",
    "com.badPhone": "Enter a 10-digit contact number.",
    "com.onlyHyd": "We\u2019re currently delivering only within Hyderabad \u2014 this address is outside our delivery area.",
    "com.review.items": "Your Sarees",
    "com.review.addr": "Delivering To",
    "com.placeOrder": "Place Order",
    "com.back": "Edit Address",
    "com.orderPlaced": "Order Placed with Love",
    "com.testOrderNote": "This is a test order \u2014 no payment has been collected. Online payment will open once our payment gateway is connected.",
    "com.deliveringTo": "Delivering to",
    "com.viewOrders": "View My Orders",
    "com.signedInAs": "Signed in as",
    "com.orders": "Your Orders",
    "com.noOrders": "No orders yet \u2014 your first drape awaits.",
    "com.savedAddress": "Saved Address",
    "com.logout": "Log Out",
    "com.filter.all": "All",
    "com.piece": "saree",
    "com.pieces": "sarees",
    "com.noMatches": "No sarees match this filter yet \u2014 try another shade.",
    "com.origins.eyebrow": "Our Collections",
    "com.origins.h": "Sarees by Origin",
    "com.origins.sub": "Seven weaves, each with its own story \u2014 choose a collection to see every saree in it.",
    "com.new.sub": "The latest drapes to leave our looms \u2014 browse them all, or begin with a colour.",
    "com.color.sub": "One palette across every collection \u2014 pick a shade and see each saree we have in it.",
    "com.best.sub": "The drapes our patrons return to \u2014 chosen from across the collections.",
    "com.playFilm": "Play the collection film",
    "com.playVideo": "Play video",
    "com.reviews": "Reviews",
    "com.noReviewsShort": "No reviews yet",
    "com.noReviews": "No reviews yet. Once orders begin, verified customer reviews will appear here.",
    "com.priceTbc": "Indicative price \u2014 we confirm the final price when you order.",
    "com.toOrder": "Made to order \u2014 ships from Hyderabad",
    "com.moreType": "More from This Collection",
    "com.goBack": "Back"
  },
  te: {
    "nav.home": "\u0C39\u0C4B\u0C2E\u0C4D",
    "nav.new": "\u0C28\u0C42\u0C24\u0C28 \u0C38\u0C47\u0C15\u0C30\u0C23",
    "nav.categories": "\u0C35\u0C30\u0C4D\u0C17\u0C3E\u0C32\u0C41",
    "nav.color": "\u0C30\u0C02\u0C17\u0C41\u0C32 \u0C35\u0C3E\u0C30\u0C40\u0C17\u0C3E",
    "nav.best": "\u0C05\u0C24\u0C4D\u0C2F\u0C27\u0C3F\u0C15 \u0C05\u0C2E\u0C4D\u0C2E\u0C15\u0C3E\u0C32\u0C41",
    "nav.contact": "\u0C38\u0C02\u0C2A\u0C4D\u0C30\u0C26\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    "hero.eyebrow": "\u0C1A\u0C40\u0C30\u0C32\u0C32\u0C4B \u0C28\u0C47\u0C38\u0C3F\u0C28",
    "hero.display": "\u0C38\u0C02\u0C38\u0C4D\u0C15\u0C43\u0C24\u0C3F",
    "hero.subline": "\u0C06\u0C27\u0C41\u0C28\u0C3F\u0C15 \u0C15\u0C25\u0C32\u0C15\u0C41<br>\u0C35\u0C3E\u0C30\u0C38\u0C24\u0C4D\u0C35 \u0C35\u0C38\u0C4D\u0C24\u0C4D\u0C30\u0C3E\u0C32\u0C41",
    "hero.cta": "\u0C38\u0C47\u0C15\u0C30\u0C23\u0C28\u0C41 \u0C05\u0C28\u0C4D\u0C35\u0C47\u0C37\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    "sig.overline": "\u0C38\u0C3F\u0C2F\u0C3E\u0C30\u0C3E \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C2F\u0C47\u0C15\u0C24",
    "sig.fabrics": "\u0C36\u0C4D\u0C30\u0C47\u0C37\u0C4D\u0C20\u0C2E\u0C48\u0C28<br>\u0C28\u0C47\u0C24",
    "sig.craft": "\u0C35\u0C3E\u0C30\u0C38\u0C24\u0C4D\u0C35<br>\u0C28\u0C48\u0C2A\u0C41\u0C23\u0C4D\u0C2F\u0C02",
    "sig.elegance": "\u0C36\u0C3E\u0C36\u0C4D\u0C35\u0C24<br>\u0C38\u0C4A\u0C17\u0C38\u0C41",
    "scroll.cue": "\u0C2E\u0C30\u0C3F\u0C02\u0C24 \u0C05\u0C28\u0C4D\u0C35\u0C47\u0C37\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    "aria.search": "\u0C35\u0C46\u0C24\u0C15\u0C02\u0C21\u0C3F",
    "aria.account": "\u0C16\u0C3E\u0C24\u0C3E",
    "aria.bag": "\u0C37\u0C3E\u0C2A\u0C3F\u0C02\u0C17\u0C4D \u0C2C\u0C4D\u0C2F\u0C3E\u0C17\u0C4D",
    "aria.menu": "\u0C2E\u0C46\u0C28\u0C42",
    "na.statement": "\u0C2A\u0C4D\u0C30\u0C24\u0C3F \u0C28\u0C47\u0C24\u0C32\u0C4B \u0C35\u0C3E\u0C30\u0C38\u0C24\u0C4D\u0C35\u0C02",
    "na.eyebrow": "\u0C28\u0C42\u0C24\u0C28 \u0C38\u0C47\u0C15\u0C30\u0C23",
    "na.heading": "\u0C15\u0C4A\u0C24\u0C4D\u0C24 \u0C28\u0C47\u0C24\u0C32\u0C41,<br>\u0C36\u0C3E\u0C36\u0C4D\u0C35\u0C24 \u0C38\u0C4A\u0C17\u0C38\u0C41",
    "na.sub": "\u0C2A\u0C4D\u0C30\u0C24\u0C3F \u0C2D\u0C3E\u0C35\u0C3E\u0C28\u0C3F\u0C15\u0C3F, \u0C2A\u0C4D\u0C30\u0C24\u0C3F \u0C38\u0C02\u0C26\u0C30\u0C4D\u0C2D\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u2014 \u0C36\u0C4D\u0C30\u0C26\u0C4D\u0C27\u0C17\u0C3E \u0C0E\u0C02\u0C1A\u0C3F\u0C28 \u0C30\u0C02\u0C17\u0C41\u0C32\u0C41.",
    "na.cta": "\u0C15\u0C4A\u0C24\u0C4D\u0C24 \u0C38\u0C47\u0C15\u0C30\u0C23 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F",
    "na.ethos": "\u0C2A\u0C4D\u0C30\u0C3E\u0C1A\u0C40\u0C28<br>\u0C15\u0C33,<br>\u0C06\u0C27\u0C41\u0C28\u0C3F\u0C15<br>\u0C06\u0C24\u0C4D\u0C2E",
    "na.shop": "\u0C37\u0C3E\u0C2A\u0C4D \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",
    "col.pink": "\u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40",
    "col.pink.desc": "\u0C35\u0C47\u0C21\u0C41\u0C15\u0C15\u0C41 \u0C24\u0C17\u0C3F\u0C28 \u0C27\u0C40\u0C2E\u0C3E \u0C30\u0C02\u0C17\u0C41.",
    "col.orange": "\u0C28\u0C3E\u0C30\u0C3F\u0C02\u0C1C",
    "col.orange.desc": "\u0C35\u0C46\u0C1A\u0C4D\u0C1A\u0C28\u0C3F \u0C26\u0C3E\u0C30\u0C3E\u0C32\u0C41, \u0C06\u0C28\u0C02\u0C26 \u0C15\u0C3E\u0C02\u0C24\u0C3F.",
    "col.purple": "\u0C0A\u0C26\u0C3E",
    "col.purple.desc": "\u0C28\u0C3F\u0C36\u0C4D\u0C36\u0C2C\u0C4D\u0C26 \u0C38\u0C4A\u0C17\u0C38\u0C41, \u0C38\u0C42\u0C15\u0C4D\u0C37\u0C4D\u0C2E \u0C28\u0C48\u0C2A\u0C41\u0C23\u0C4D\u0C2F\u0C02.",
    "col.yellow": "\u0C2A\u0C38\u0C41\u0C2A\u0C41",
    "col.yellow.desc": "\u0C09\u0C26\u0C2F\u0C2A\u0C41 \u0C35\u0C46\u0C32\u0C41\u0C17\u0C41, \u0C28\u0C47\u0C24\u0C32\u0C4B \u0C05\u0C32\u0C4D\u0C32\u0C3F\u0C15.",
    "or.eyebrow": "\u0C2E\u0C3E \u0C38\u0C47\u0C15\u0C30\u0C23\u0C32\u0C41",
    "or.heading": "\u0C2A\u0C4D\u0C30\u0C3E\u0C02\u0C24\u0C3E\u0C32 \u0C35\u0C3E\u0C30\u0C40 \u0C1A\u0C40\u0C30\u0C32\u0C41",
    "or.support": "\u0C2A\u0C4D\u0C30\u0C24\u0C3F \u0C2E\u0C42\u0C32\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C26\u0C3E\u0C28\u0C3F \u0C28\u0C47\u0C24 \u2014 \u0C2A\u0C4D\u0C30\u0C24\u0C3F \u0C28\u0C47\u0C24\u0C15\u0C42 \u0C26\u0C3E\u0C28\u0C3F \u0C15\u0C25.",
    "or.side": "\u0C35\u0C3E\u0C30\u0C38\u0C24\u0C4D\u0C35\u0C02<br>\u0C0E\u0C28\u0C4D\u0C28\u0C1F\u0C3F\u0C15\u0C40<br>\u0C35\u0C3E\u0C21\u0C26\u0C41",
    "or.foot": "\u0C1A\u0C40\u0C30 \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47 \u0C15\u0C3E\u0C26\u0C41 \u2014<br>\u0C12\u0C15 \u0C35\u0C3E\u0C30\u0C38\u0C24\u0C4D\u0C35\u0C02",
    "or.explore": "\u0C05\u0C28\u0C4D\u0C35\u0C47\u0C37\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    "or.tulip": "\u0C24\u0C41\u0C32\u0C3F\u0C2A\u0C4D<br>\u0C1A\u0C47\u0C24\u0C3F \u0C1A\u0C3F\u0C24\u0C4D\u0C30\u0C3F\u0C24 \u0C1A\u0C40\u0C30\u0C32\u0C41",
    "or.tulip.desc": "\u0C15\u0C41\u0C02\u0C1A\u0C46\u0C24\u0C4B \u0C35\u0C3F\u0C30\u0C3F\u0C38\u0C3F\u0C28 \u0C2A\u0C42\u0C32\u0C41 \u2014 \u0C27\u0C30\u0C3F\u0C02\u0C1A\u0C47 \u0C15\u0C33.",
    "or.kota": "\u0C15\u0C4B\u0C1F\u0C3E \u0C21\u0C4B\u0C30\u0C3F\u0C2F\u0C3E",
    "or.kota.desc": "\u0C17\u0C3E\u0C32\u0C02\u0C24 \u0C24\u0C47\u0C32\u0C3F\u0C15, \u0C05\u0C32\u0C35\u0C4B\u0C15 \u0C38\u0C4A\u0C17\u0C38\u0C41.",
    "or.mangalagiri": "\u0C2E\u0C02\u0C17\u0C33\u0C17\u0C3F\u0C30\u0C3F",
    "or.mangalagiri.desc": "\u0C26\u0C47\u0C35\u0C3E\u0C32\u0C2F \u0C2A\u0C1F\u0C4D\u0C1F\u0C23\u0C2A\u0C41 \u0C2E\u0C17\u0C4D\u0C17\u0C3E\u0C32\u0C41, \u0C1A\u0C3F\u0C30\u0C15\u0C3E\u0C32 \u0C36\u0C48\u0C32\u0C3F.",
    "or.lotus": "\u0C15\u0C2E\u0C32 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F",
    "or.lotus.desc": "\u0C26\u0C3E\u0C30\u0C02\u0C24\u0C4B \u0C05\u0C32\u0C4D\u0C32\u0C3F\u0C28 \u0C2A\u0C26\u0C4D\u0C2E\u0C3E\u0C32\u0C41, \u0C28\u0C3F\u0C36\u0C4D\u0C36\u0C2C\u0C4D\u0C26 \u0C35\u0C48\u0C2D\u0C35\u0C02.",
    "or.partywear": "\u0C35\u0C47\u0C21\u0C41\u0C15 \u0C1A\u0C40\u0C30\u0C32\u0C41",
    "or.partywear.desc": "\u0C35\u0C47\u0C21\u0C41\u0C15\u0C32\u0C4D\u0C32\u0C4B \u0C2E\u0C46\u0C30\u0C3F\u0C38\u0C47\u0C02\u0C26\u0C41\u0C15\u0C41 \u0C28\u0C47\u0C38\u0C3F\u0C28\u0C35\u0C3F.",
    "sc.eyebrow": "\u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2A\u0C4D\u0C30\u0C2A\u0C02\u0C1A\u0C02",
    "sc.heading": "\u0C30\u0C02\u0C17\u0C41\u0C32<br>\u0C35\u0C3E\u0C30\u0C40\u0C17\u0C3E",
    "sc.support": "\u0C2A\u0C4D\u0C30\u0C24\u0C3F \u0C30\u0C02\u0C17\u0C41\u0C15\u0C42 \u0C12\u0C15 \u0C15\u0C25 \u2014 \u0C2E\u0C40\u0C26\u0C48\u0C28 \u0C30\u0C02\u0C17\u0C41\u0C28\u0C41 \u0C15\u0C28\u0C41\u0C17\u0C4A\u0C28\u0C02\u0C21\u0C3F.",
    "sc.cta": "\u0C05\u0C28\u0C4D\u0C28\u0C3F \u0C30\u0C02\u0C17\u0C41\u0C32\u0C42 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F",
    "sc.side": "\u0C30\u0C02\u0C17\u0C41\u0C32\u0C4D\u0C32\u0C4B<br>\u0C28\u0C47\u0C38\u0C3F\u0C28<br>\u0C35\u0C3E\u0C30\u0C38\u0C24\u0C4D\u0C35\u0C02",
    "sc.foot": "\u0C12\u0C15 \u0C30\u0C02\u0C17\u0C41 \u0C0E\u0C02\u0C1A\u0C41\u0C15\u0C4B\u0C02\u0C21\u0C3F. \u0C15\u0C4A\u0C24\u0C4D\u0C24 \u0C15\u0C25 \u0C2E\u0C4A\u0C26\u0C32\u0C41\u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C02\u0C21\u0C3F.",
    "shade.red": "\u0C0E\u0C30\u0C41\u0C2A\u0C41",
    "shade.red.desc": "\u0C2A\u0C4D\u0C30\u0C47\u0C2E &<br>\u0C38\u0C02\u0C2A\u0C4D\u0C30\u0C26\u0C3E\u0C2F\u0C02",
    "shade.green": "\u0C06\u0C15\u0C41\u0C2A\u0C1A\u0C4D\u0C1A",
    "shade.green.desc": "\u0C38\u0C2E\u0C43\u0C26\u0C4D\u0C27\u0C3F &<br>\u0C38\u0C4A\u0C17\u0C38\u0C41",
    "shade.yellow": "\u0C2A\u0C38\u0C41\u0C2A\u0C41",
    "shade.yellow.desc": "\u0C06\u0C28\u0C02\u0C26\u0C02 &<br>\u0C24\u0C4A\u0C32\u0C3F\u0C35\u0C46\u0C32\u0C41\u0C17\u0C41",
    "shade.blue": "\u0C28\u0C40\u0C32\u0C02",
    "shade.blue.desc": "\u0C2A\u0C4D\u0C30\u0C36\u0C3E\u0C02\u0C24\u0C24 &<br>\u0C30\u0C3E\u0C1C\u0C38\u0C02",
    "shade.pink": "\u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40",
    "shade.pink.desc": "\u0C32\u0C3E\u0C32\u0C3F\u0C24\u0C4D\u0C2F\u0C02 &<br>\u0C2E\u0C43\u0C26\u0C41\u0C24\u0C4D\u0C35\u0C02",
    "shade.purple": "\u0C0A\u0C26\u0C3E",
    "shade.purple.desc": "\u0C35\u0C48\u0C2D\u0C35\u0C02 &<br>\u0C35\u0C4D\u0C2F\u0C15\u0C4D\u0C24\u0C3F\u0C24\u0C4D\u0C35\u0C02",
    "shade.neutrals": "\u0C38\u0C39\u0C1C \u0C35\u0C30\u0C4D\u0C23\u0C3E\u0C32\u0C41",
    "shade.neutrals.desc": "\u0C28\u0C3F\u0C36\u0C4D\u0C36\u0C2C\u0C4D\u0C26\u0C02 &<br>\u0C36\u0C3E\u0C36\u0C4D\u0C35\u0C24\u0C02",
    "bs.eyebrow": "\u0C05\u0C24\u0C4D\u0C2F\u0C02\u0C24 \u0C2A\u0C4D\u0C30\u0C3F\u0C2F\u0C2E\u0C48\u0C28\u0C35\u0C3F",
    "bs.heading": "\u0C05\u0C24\u0C4D\u0C2F\u0C27\u0C3F\u0C15<br>\u0C05\u0C2E\u0C4D\u0C2E\u0C15\u0C3E\u0C32\u0C41",
    "bs.support": "\u0C2E\u0C40\u0C30\u0C41 \u0C2E\u0C33\u0C4D\u0C32\u0C40 \u0C2E\u0C33\u0C4D\u0C32\u0C40 \u0C0E\u0C02\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C47 \u0C1A\u0C40\u0C30\u0C32\u0C41 \u2014 \u0C2A\u0C4D\u0C30\u0C47\u0C2E\u0C24\u0C4B \u0C0E\u0C02\u0C2A\u0C3F\u0C15, \u0C1C\u0C4D\u0C1E\u0C3E\u0C2A\u0C15\u0C3E\u0C32\u0C4D\u0C32\u0C4B \u0C28\u0C3F\u0C32\u0C3F\u0C1A\u0C47\u0C35\u0C3F.",
    "bs.cta": "\u0C05\u0C28\u0C4D\u0C28\u0C40 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F",
    "bs.side": "\u0C24\u0C30\u0C24\u0C30\u0C3E\u0C32<br>\u0C05\u0C2D\u0C3F\u0C2E\u0C3E\u0C28\u0C02",
    "bs.statement": "\u0C1A\u0C40\u0C30\u0C15\u0C41 \u0C2E\u0C3F\u0C02\u0C1A\u0C3F \u2014<br>\u0C12\u0C15 \u0C1C\u0C4D\u0C1E\u0C3E\u0C2A\u0C15\u0C02",
    "col.black": "\u0C28\u0C32\u0C41\u0C2A\u0C41",
    "bs.yellow.desc": "\u0C35\u0C46\u0C32\u0C41\u0C17\u0C41\u0C32 \u0C2A\u0C02\u0C21\u0C41\u0C17",
    "bs.purple.desc": "\u0C2E\u0C43\u0C26\u0C41\u0C35\u0C41\u0C17\u0C3E \u0C27\u0C30\u0C3F\u0C02\u0C1A\u0C47 \u0C38\u0C4A\u0C17\u0C38\u0C41",
    "bs.pink.desc": "\u0C2E\u0C46\u0C24\u0C4D\u0C24\u0C28\u0C3F, \u0C38\u0C4D\u0C25\u0C3F\u0C30\u0C2E\u0C48\u0C28 \u0C2C\u0C32\u0C02",
    "bs.green.desc": "\u0C35\u0C3F\u0C15\u0C38\u0C3F\u0C02\u0C1A\u0C47 \u0C2A\u0C4D\u0C30\u0C36\u0C3E\u0C02\u0C24\u0C24",
    "bs.black.desc": "\u0C15\u0C3E\u0C32\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C05\u0C24\u0C40\u0C24\u0C2E\u0C48\u0C28 \u0C27\u0C40\u0C2E\u0C3E",
    "ct.eyebrow": "\u0C2E\u0C2E\u0C4D\u0C2E\u0C32\u0C4D\u0C28\u0C3F \u0C38\u0C02\u0C2A\u0C4D\u0C30\u0C26\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    "ct.heading": "\u0C2E\u0C40 \u0C2E\u0C3E\u0C1F<br>\u0C35\u0C3F\u0C28\u0C3E\u0C32\u0C28\u0C3F<br>\u0C09\u0C02\u0C26\u0C3F",
    "ct.support": "\u0C2A\u0C4D\u0C30\u0C36\u0C4D\u0C28\u0C32\u0C41, \u0C38\u0C4D\u0C1F\u0C48\u0C32\u0C3F\u0C02\u0C17\u0C4D \u0C38\u0C32\u0C39\u0C3E\u0C32\u0C41, \u0C32\u0C47\u0C26\u0C3E \u0C1A\u0C40\u0C30\u0C32 \u0C17\u0C41\u0C30\u0C3F\u0C02\u0C1A\u0C3F \u0C0F\u0C26\u0C48\u0C28\u0C3E \u2014 \u0C30\u0C3E\u0C2F\u0C02\u0C21\u0C3F, \u0C38\u0C4D\u0C35\u0C2F\u0C02\u0C17\u0C3E \u0C2C\u0C26\u0C41\u0C32\u0C3F\u0C38\u0C4D\u0C24\u0C3E\u0C02.",
    "ct.email.t": "\u0C07\u0C2E\u0C46\u0C2F\u0C3F\u0C32\u0C4D \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",
    "ct.email.note": "\u0C12\u0C15 \u0C30\u0C4B\u0C1C\u0C41\u0C32\u0C4B\u0C2A\u0C41 \u0C2C\u0C26\u0C41\u0C32\u0C3F\u0C38\u0C4D\u0C24\u0C3E\u0C02.",
    "ct.call.t": "\u0C15\u0C3E\u0C32\u0C4D \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",
    "ct.call.hours": "\u0C38\u0C4B\u0C2E \u2013 \u0C36\u0C28\u0C3F \xB7 \u0C09. 10:00 \u2013 \u0C38\u0C3E. 7:00 IST",
    "ct.call.note": "\u0C2B\u0C4B\u0C28\u0C4D \u0C32\u0C48\u0C28\u0C4D \u0C24\u0C4D\u0C35\u0C30\u0C32\u0C4B \u2014 \u0C07\u0C2E\u0C46\u0C2F\u0C3F\u0C32\u0C4D \u0C35\u0C47\u0C17\u0C02\u0C17\u0C3E \u0C1A\u0C47\u0C30\u0C41\u0C24\u0C41\u0C02\u0C26\u0C3F.",
    "ct.studio.t": "\u0C2E\u0C3E \u0C38\u0C4D\u0C1F\u0C42\u0C21\u0C3F\u0C2F\u0C4B\u0C15\u0C3F \u0C30\u0C02\u0C21\u0C3F",
    "ct.studio.addr": "\u0C1C\u0C42\u0C2C\u0C4D\u0C32\u0C40 \u0C39\u0C3F\u0C32\u0C4D\u0C38\u0C4D, \u0C39\u0C48\u0C26\u0C30\u0C3E\u0C2C\u0C3E\u0C26\u0C4D \u2013 500033<br>\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23, \u0C2D\u0C3E\u0C30\u0C24\u0C26\u0C47\u0C36\u0C02",
    "ct.studio.note": "\u0C05\u0C2A\u0C3E\u0C2F\u0C3F\u0C02\u0C1F\u0C4D\u200C\u0C2E\u0C46\u0C02\u0C1F\u0C4D \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47.",
    "ct.directions": "\u0C2E\u0C3E\u0C30\u0C4D\u0C17\u0C02 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F",
    "ct.follow": "\u0C2E\u0C2E\u0C4D\u0C2E\u0C32\u0C4D\u0C28\u0C3F \u0C2B\u0C3E\u0C32\u0C4B \u0C05\u0C35\u0C4D\u0C35\u0C02\u0C21\u0C3F",
    "ct.form.h": "\u0C2E\u0C3E\u0C15\u0C41 \u0C38\u0C02\u0C26\u0C47\u0C36\u0C02 \u0C2A\u0C02\u0C2A\u0C02\u0C21\u0C3F",
    "ct.form.name": "\u0C2E\u0C40 \u0C2A\u0C47\u0C30\u0C41",
    "ct.form.email": "\u0C2E\u0C40 \u0C07\u0C2E\u0C46\u0C2F\u0C3F\u0C32\u0C4D",
    "ct.form.subject": "\u0C35\u0C3F\u0C37\u0C2F\u0C02",
    "ct.form.message": "\u0C2E\u0C40 \u0C38\u0C02\u0C26\u0C47\u0C36\u0C02",
    "ct.ph.name": "\u0C2E\u0C40 \u0C2A\u0C47\u0C30\u0C41 \u0C30\u0C3E\u0C2F\u0C02\u0C21\u0C3F",
    "ct.ph.email": "\u0C2E\u0C40 \u0C07\u0C2E\u0C46\u0C2F\u0C3F\u0C32\u0C4D \u0C30\u0C3E\u0C2F\u0C02\u0C21\u0C3F",
    "ct.ph.msg": "\u0C2E\u0C40 \u0C2E\u0C3E\u0C1F\u0C32\u0C41 \u0C2E\u0C3E\u0C24\u0C4B \u0C2A\u0C02\u0C1A\u0C41\u0C15\u0C4B\u0C02\u0C21\u0C3F\u2026",
    "ct.topic.0": "\u0C35\u0C3F\u0C37\u0C2F\u0C02 \u0C0E\u0C02\u0C1A\u0C41\u0C15\u0C4B\u0C02\u0C21\u0C3F",
    "ct.topic.1": "\u0C38\u0C3E\u0C27\u0C3E\u0C30\u0C23 \u0C2A\u0C4D\u0C30\u0C36\u0C4D\u0C28",
    "ct.topic.2": "\u0C06\u0C30\u0C4D\u0C21\u0C30\u0C4D & \u0C21\u0C46\u0C32\u0C3F\u0C35\u0C30\u0C40",
    "ct.topic.3": "\u0C38\u0C4D\u0C1F\u0C48\u0C32\u0C3F\u0C02\u0C17\u0C4D \u0C38\u0C32\u0C39\u0C3E",
    "ct.topic.4": "\u0C2D\u0C3E\u0C17\u0C38\u0C4D\u0C35\u0C3E\u0C2E\u0C4D\u0C2F\u0C3E\u0C32\u0C41",
    "ct.send": "\u0C38\u0C02\u0C26\u0C47\u0C36\u0C02 \u0C2A\u0C02\u0C2A\u0C02\u0C21\u0C3F",
    "ct.sending": "\u0C2E\u0C40 \u0C07\u0C2E\u0C46\u0C2F\u0C3F\u0C32\u0C4D \u0C2F\u0C3E\u0C2A\u0C4D \u0C24\u0C46\u0C30\u0C41\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C02\u2026",
    "ct.sent": "\u0C1A\u0C3F\u0C35\u0C30\u0C3F \u0C05\u0C21\u0C41\u0C17\u0C41 \u2014 \u0C07\u0C2E\u0C46\u0C2F\u0C3F\u0C32\u0C4D \u0C2F\u0C3E\u0C2A\u0C4D\u200C\u0C32\u0C4B \u0C38\u0C46\u0C02\u0C21\u0C4D \u0C28\u0C4A\u0C15\u0C4D\u0C15\u0C02\u0C21\u0C3F.",
    "ct.err.name": "\u0C26\u0C2F\u0C1A\u0C47\u0C38\u0C3F \u0C2E\u0C40 \u0C2A\u0C47\u0C30\u0C41 \u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C02\u0C21\u0C3F.",
    "ct.err.email": "\u0C08 \u0C07\u0C2E\u0C46\u0C2F\u0C3F\u0C32\u0C4D \u0C38\u0C30\u0C48\u0C28\u0C26\u0C3F\u0C17\u0C3E \u0C32\u0C47\u0C26\u0C41.",
    "ct.err.subject": "\u0C26\u0C2F\u0C1A\u0C47\u0C38\u0C3F \u0C12\u0C15 \u0C35\u0C3F\u0C37\u0C2F\u0C02 \u0C0E\u0C02\u0C1A\u0C41\u0C15\u0C4B\u0C02\u0C21\u0C3F.",
    "ct.err.message": "\u0C15\u0C4A\u0C28\u0C4D\u0C28\u0C3F \u0C2E\u0C3E\u0C1F\u0C32\u0C41 \u0C30\u0C3E\u0C2F\u0C02\u0C21\u0C3F.",
    "ct.quote": "\u201C\u0C2A\u0C4D\u0C30\u0C24\u0C3F \u0C38\u0C02\u0C26\u0C47\u0C36\u0C02 \u0C12\u0C15 \u0C26\u0C3E\u0C30\u0C02 \u2014 \u0C2E\u0C3E \u0C15\u0C25\u0C32\u0C4B \u0C05\u0C32\u0C4D\u0C32\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C41\u0C02\u0C26\u0C3F.\u201D",
    "ct.loc.eyebrow": "\u0C2E\u0C3E \u0C1A\u0C3F\u0C30\u0C41\u0C28\u0C3E\u0C2E\u0C3E",
    "ct.loc.city": "\u0C39\u0C48\u0C26\u0C30\u0C3E\u0C2C\u0C3E\u0C26\u0C4D",
    "ct.loc.line": "\u0C35\u0C3E\u0C30\u0C38\u0C24\u0C4D\u0C35\u0C02 \u0C30\u0C47\u0C2A\u0C1F\u0C3F\u0C24\u0C4B \u0C28\u0C21\u0C3F\u0C1A\u0C47 \u0C1A\u0C4B\u0C1F\u0C41.",
    "ct.map.studio": "\u0C2E\u0C3E \u0C38\u0C4D\u0C1F\u0C42\u0C21\u0C3F\u0C2F\u0C4B",
    "ct.map.addr": "\u0C1C\u0C42\u0C2C\u0C4D\u0C32\u0C40 \u0C39\u0C3F\u0C32\u0C4D\u0C38\u0C4D,<br>\u0C39\u0C48\u0C26\u0C30\u0C3E\u0C2C\u0C3E\u0C26\u0C4D \u2013 500033",
    "ct.map.open": "\u0C2E\u0C4D\u0C2F\u0C3E\u0C2A\u0C4D\u0C38\u0C4D\u200C\u0C32\u0C4B \u0C24\u0C46\u0C30\u0C35\u0C02\u0C21\u0C3F",
    "aria.wishlist": "\u0C35\u0C3F\u0C37\u0C4D\u200C\u0C32\u0C3F\u0C38\u0C4D\u0C1F\u0C4D",
    "col.red": "\u0C0E\u0C30\u0C41\u0C2A\u0C41",
    "col.green": "\u0C06\u0C15\u0C41\u0C2A\u0C1A\u0C4D\u0C1A",
    "col.blue": "\u0C28\u0C40\u0C32\u0C02",
    "col.neutrals": "\u0C38\u0C39\u0C1C \u0C35\u0C30\u0C4D\u0C23\u0C3E\u0C32\u0C41",
    "com.bag": "\u0C2C\u0C4D\u0C2F\u0C3E\u0C17\u0C4D",
    "com.wishlist": "\u0C35\u0C3F\u0C37\u0C4D\u200C\u0C32\u0C3F\u0C38\u0C4D\u0C1F\u0C4D",
    "com.account": "\u0C16\u0C3E\u0C24\u0C3E",
    "com.searchPh": "\u0C1A\u0C40\u0C30\u0C32\u0C41, \u0C30\u0C02\u0C17\u0C41\u0C32\u0C41, \u0C38\u0C47\u0C15\u0C30\u0C23\u0C32\u0C41 \u0C35\u0C46\u0C24\u0C15\u0C02\u0C21\u0C3F\u2026",
    "com.noResults": "\u0C0F\u0C2E\u0C40 \u0C26\u0C4A\u0C30\u0C15\u0C32\u0C47\u0C26\u0C41 \u2014 \u0C30\u0C02\u0C17\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C28\u0C47\u0C24 \u0C2A\u0C47\u0C30\u0C41\u0C24\u0C4B \u0C2A\u0C4D\u0C30\u0C2F\u0C24\u0C4D\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F.",
    "com.notFound": "\u0C2E\u0C40\u0C30\u0C41 \u0C35\u0C46\u0C24\u0C41\u0C15\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C26\u0C3F \u0C15\u0C28\u0C2C\u0C21\u0C32\u0C47\u0C26\u0C41.",
    "com.col.new-arrivals": "\u0C28\u0C42\u0C24\u0C28 \u0C38\u0C47\u0C15\u0C30\u0C23",
    "com.col.origins": "\u0C2A\u0C4D\u0C30\u0C3E\u0C02\u0C24\u0C3E\u0C32 \u0C35\u0C3E\u0C30\u0C40 \u0C1A\u0C40\u0C30\u0C32\u0C41",
    "com.col.shades": "\u0C30\u0C02\u0C17\u0C41\u0C32 \u0C35\u0C3E\u0C30\u0C40\u0C17\u0C3E",
    "com.col.best-sellers": "\u0C05\u0C24\u0C4D\u0C2F\u0C27\u0C3F\u0C15 \u0C05\u0C2E\u0C4D\u0C2E\u0C15\u0C3E\u0C32\u0C41",
    "com.colour": "\u0C30\u0C02\u0C17\u0C41",
    "com.fabric": "\u0C35\u0C38\u0C4D\u0C24\u0C4D\u0C30\u0C02",
    "com.craft": "\u0C28\u0C48\u0C2A\u0C41\u0C23\u0C4D\u0C2F\u0C02",
    "com.availability": "\u0C32\u0C2D\u0C4D\u0C2F\u0C24",
    "com.inStock": "\u0C38\u0C4D\u0C1F\u0C3E\u0C15\u0C4D\u200C\u0C32\u0C4B \u0C09\u0C02\u0C26\u0C3F \u2014 \u0C39\u0C48\u0C26\u0C30\u0C3E\u0C2C\u0C3E\u0C26\u0C4D \u0C28\u0C41\u0C02\u0C21\u0C3F \u0C2A\u0C02\u0C2A\u0C2C\u0C21\u0C41\u0C24\u0C41\u0C02\u0C26\u0C3F",
    "com.addToCart": "\u0C2C\u0C4D\u0C2F\u0C3E\u0C17\u0C4D\u200C\u0C15\u0C3F \u0C1C\u0C4B\u0C21\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    "com.buyNow": "\u0C07\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C47 \u0C15\u0C4A\u0C28\u0C02\u0C21\u0C3F",
    "com.added": "\u0C2E\u0C40 \u0C2C\u0C4D\u0C2F\u0C3E\u0C17\u0C4D\u200C\u0C15\u0C3F \u0C1A\u0C47\u0C30\u0C3F\u0C02\u0C26\u0C3F",
    "com.addWishlist": "\u0C35\u0C3F\u0C37\u0C4D\u200C\u0C32\u0C3F\u0C38\u0C4D\u0C1F\u0C4D\u200C\u0C15\u0C3F \u0C1C\u0C4B\u0C21\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    "com.inWishlist": "\u0C2E\u0C40 \u0C35\u0C3F\u0C37\u0C4D\u200C\u0C32\u0C3F\u0C38\u0C4D\u0C1F\u0C4D\u200C\u0C32\u0C4B \u0C09\u0C02\u0C26\u0C3F",
    "com.moreShade": "\u0C07\u0C26\u0C47 \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B \u0C2E\u0C30\u0C3F\u0C28\u0C4D\u0C28\u0C3F",
    "com.cart.h": "\u0C2E\u0C40 \u0C2C\u0C4D\u0C2F\u0C3E\u0C17\u0C4D",
    "com.wishlist.h": "\u0C2E\u0C40 \u0C35\u0C3F\u0C37\u0C4D\u200C\u0C32\u0C3F\u0C38\u0C4D\u0C1F\u0C4D",
    "com.cartEmpty": "\u0C2E\u0C40 \u0C2C\u0C4D\u0C2F\u0C3E\u0C17\u0C4D \u0C16\u0C3E\u0C33\u0C40\u0C17\u0C3E \u0C09\u0C02\u0C26\u0C3F \u2014 \u0C28\u0C1A\u0C4D\u0C1A\u0C3F\u0C28 \u0C1A\u0C40\u0C30\u0C28\u0C41 \u0C0E\u0C02\u0C1A\u0C41\u0C15\u0C4B\u0C02\u0C21\u0C3F.",
    "com.wishEmpty": "\u0C2E\u0C40 \u0C35\u0C3F\u0C37\u0C4D\u200C\u0C32\u0C3F\u0C38\u0C4D\u0C1F\u0C4D \u0C16\u0C3E\u0C33\u0C40\u0C17\u0C3E \u0C09\u0C02\u0C26\u0C3F \u2014 \u0C28\u0C1A\u0C4D\u0C1A\u0C3F\u0C28\u0C35\u0C3F \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C26\u0C3E\u0C1A\u0C41\u0C15\u0C4B\u0C02\u0C21\u0C3F.",
    "com.continue": "\u0C37\u0C3E\u0C2A\u0C3F\u0C02\u0C17\u0C4D \u0C15\u0C4A\u0C28\u0C38\u0C3E\u0C17\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    "com.remove": "\u0C24\u0C4A\u0C32\u0C17\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    "com.subtotal": "\u0C09\u0C2A \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02",
    "com.total": "\u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02",
    "com.deliveryNote": "\u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 \u0C39\u0C48\u0C26\u0C30\u0C3E\u0C2C\u0C3E\u0C26\u0C4D \u0C2A\u0C30\u0C3F\u0C27\u0C3F\u0C32\u0C4B \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47 \u0C21\u0C46\u0C32\u0C3F\u0C35\u0C30\u0C40 \u0C1A\u0C47\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C02.",
    "com.checkout": "\u0C1A\u0C46\u0C15\u0C4D\u0C05\u0C35\u0C41\u0C1F\u0C4D\u200C\u0C15\u0C3F \u0C35\u0C46\u0C33\u0C4D\u0C32\u0C02\u0C21\u0C3F",
    "com.email": "\u0C07\u0C2E\u0C46\u0C2F\u0C3F\u0C32\u0C4D",
    "com.password": "\u0C2A\u0C3E\u0C38\u0C4D\u200C\u0C35\u0C30\u0C4D\u0C21\u0C4D",
    "com.confirm": "\u0C2A\u0C3E\u0C38\u0C4D\u200C\u0C35\u0C30\u0C4D\u0C21\u0C4D \u0C28\u0C3F\u0C30\u0C4D\u0C27\u0C3E\u0C30\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    "com.loginBtn": "\u0C32\u0C3E\u0C17\u0C3F\u0C28\u0C4D \u0C05\u0C35\u0C4D\u0C35\u0C02\u0C21\u0C3F",
    "com.signupBtn": "\u0C16\u0C3E\u0C24\u0C3E \u0C38\u0C43\u0C37\u0C4D\u0C1F\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    "com.login.h": "\u0C24\u0C3F\u0C30\u0C3F\u0C17\u0C3F \u0C38\u0C4D\u0C35\u0C3E\u0C17\u0C24\u0C02",
    "com.login.sub": "\u0C15\u0C4A\u0C28\u0C38\u0C3E\u0C17\u0C3F\u0C02\u0C1A\u0C21\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C32\u0C3E\u0C17\u0C3F\u0C28\u0C4D \u0C05\u0C35\u0C4D\u0C35\u0C02\u0C21\u0C3F.",
    "com.signup.h": "\u0C38\u0C3F\u0C2F\u0C3E\u0C30\u0C3E\u0C32\u0C4B \u0C1A\u0C47\u0C30\u0C02\u0C21\u0C3F",
    "com.signup.sub": "\u0C06\u0C30\u0C4D\u0C21\u0C30\u0C4D \u0C1A\u0C47\u0C38\u0C47\u0C02\u0C26\u0C41\u0C15\u0C41 \u0C16\u0C3E\u0C24\u0C3E \u0C38\u0C43\u0C37\u0C4D\u0C1F\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F.",
    "com.noAccount": "\u0C38\u0C3F\u0C2F\u0C3E\u0C30\u0C3E\u0C15\u0C3F \u0C15\u0C4A\u0C24\u0C4D\u0C24\u0C3E?",
    "com.haveAccount": "\u0C07\u0C2A\u0C4D\u0C2A\u0C1F\u0C3F\u0C15\u0C47 \u0C16\u0C3E\u0C24\u0C3E \u0C09\u0C02\u0C26\u0C3E?",
    "com.toSignup": "\u0C16\u0C3E\u0C24\u0C3E \u0C38\u0C43\u0C37\u0C4D\u0C1F\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F",
    "com.toLogin": "\u0C32\u0C3E\u0C17\u0C3F\u0C28\u0C4D \u0C05\u0C35\u0C4D\u0C35\u0C02\u0C21\u0C3F",
    "com.badEmail": "\u0C08 \u0C07\u0C2E\u0C46\u0C2F\u0C3F\u0C32\u0C4D \u0C38\u0C30\u0C48\u0C28\u0C26\u0C3F\u0C17\u0C3E \u0C32\u0C47\u0C26\u0C41.",
    "com.shortPass": "\u0C2A\u0C3E\u0C38\u0C4D\u200C\u0C35\u0C30\u0C4D\u0C21\u0C4D \u0C15\u0C28\u0C40\u0C38\u0C02 6 \u0C05\u0C15\u0C4D\u0C37\u0C30\u0C3E\u0C32\u0C41 \u0C09\u0C02\u0C21\u0C3E\u0C32\u0C3F.",
    "com.passMismatch": "\u0C2A\u0C3E\u0C38\u0C4D\u200C\u0C35\u0C30\u0C4D\u0C21\u0C4D\u200C\u0C32\u0C41 \u0C38\u0C30\u0C3F\u0C2A\u0C4B\u0C32\u0C21\u0C02 \u0C32\u0C47\u0C26\u0C41.",
    "com.accountExists": "\u0C08 \u0C07\u0C2E\u0C46\u0C2F\u0C3F\u0C32\u0C4D\u200C\u0C24\u0C4B \u0C16\u0C3E\u0C24\u0C3E \u0C07\u0C2A\u0C4D\u0C2A\u0C1F\u0C3F\u0C15\u0C47 \u0C09\u0C02\u0C26\u0C3F \u2014 \u0C32\u0C3E\u0C17\u0C3F\u0C28\u0C4D \u0C05\u0C35\u0C4D\u0C35\u0C02\u0C21\u0C3F.",
    "com.badLogin": "\u0C07\u0C2E\u0C46\u0C2F\u0C3F\u0C32\u0C4D \u0C32\u0C47\u0C26\u0C3E \u0C2A\u0C3E\u0C38\u0C4D\u200C\u0C35\u0C30\u0C4D\u0C21\u0C4D \u0C24\u0C2A\u0C4D\u0C2A\u0C41.",
    "com.checkout.h": "\u0C1A\u0C46\u0C15\u0C4D\u0C05\u0C35\u0C41\u0C1F\u0C4D",
    "com.step.addr": "\u0C21\u0C46\u0C32\u0C3F\u0C35\u0C30\u0C40 \u0C1A\u0C3F\u0C30\u0C41\u0C28\u0C3E\u0C2E\u0C3E",
    "com.step.review": "\u0C38\u0C2E\u0C40\u0C15\u0C4D\u0C37\u0C3F\u0C02\u0C1A\u0C3F \u0C06\u0C30\u0C4D\u0C21\u0C30\u0C4D \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",
    "com.hydOnly": "\u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 \u0C2E\u0C47\u0C2E\u0C41 \u0C39\u0C48\u0C26\u0C30\u0C3E\u0C2C\u0C3E\u0C26\u0C4D \u0C2A\u0C30\u0C3F\u0C27\u0C3F\u0C32\u0C4B \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47 \u0C21\u0C46\u0C32\u0C3F\u0C35\u0C30\u0C40 \u0C1A\u0C47\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C02.",
    "com.addr.fullname": "\u0C2A\u0C42\u0C30\u0C4D\u0C24\u0C3F \u0C2A\u0C47\u0C30\u0C41",
    "com.addr.phone": "\u0C2B\u0C4B\u0C28\u0C4D \u0C28\u0C02\u0C2C\u0C30\u0C4D",
    "com.addr.house": "\u0C2B\u0C4D\u0C32\u0C3E\u0C1F\u0C4D / \u0C07\u0C02\u0C1F\u0C3F \u0C28\u0C02\u0C2C\u0C30\u0C4D, \u0C2D\u0C35\u0C28\u0C02",
    "com.addr.street": "\u0C35\u0C40\u0C27\u0C3F & \u0C2A\u0C4D\u0C30\u0C3E\u0C02\u0C24\u0C02",
    "com.addr.landmark": "\u0C32\u0C4D\u0C2F\u0C3E\u0C02\u0C21\u0C4D\u200C\u0C2E\u0C3E\u0C30\u0C4D\u0C15\u0C4D (\u0C10\u0C1A\u0C4D\u0C1B\u0C3F\u0C15\u0C02)",
    "com.addr.city": "\u0C28\u0C17\u0C30\u0C02",
    "com.addr.state": "\u0C30\u0C3E\u0C37\u0C4D\u0C1F\u0C4D\u0C30\u0C02",
    "com.addr.pincode": "\u0C2A\u0C3F\u0C28\u0C4D\u200C\u0C15\u0C4B\u0C21\u0C4D",
    "com.addr.continue": "\u0C38\u0C2E\u0C40\u0C15\u0C4D\u0C37\u0C15\u0C41 \u0C15\u0C4A\u0C28\u0C38\u0C3E\u0C17\u0C02\u0C21\u0C3F",
    "com.fillAll": "\u0C26\u0C2F\u0C1A\u0C47\u0C38\u0C3F \u0C05\u0C28\u0C4D\u0C28\u0C3F \u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C28\u0C3F\u0C02\u0C2A\u0C02\u0C21\u0C3F.",
    "com.badPhone": "10 \u0C05\u0C02\u0C15\u0C46\u0C32 \u0C2B\u0C4B\u0C28\u0C4D \u0C28\u0C02\u0C2C\u0C30\u0C4D \u0C07\u0C35\u0C4D\u0C35\u0C02\u0C21\u0C3F.",
    "com.onlyHyd": "\u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 \u0C39\u0C48\u0C26\u0C30\u0C3E\u0C2C\u0C3E\u0C26\u0C4D \u0C2A\u0C30\u0C3F\u0C27\u0C3F\u0C32\u0C4B \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47 \u0C21\u0C46\u0C32\u0C3F\u0C35\u0C30\u0C40 \u0C1A\u0C47\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C02 \u2014 \u0C08 \u0C1A\u0C3F\u0C30\u0C41\u0C28\u0C3E\u0C2E\u0C3E \u0C2E\u0C3E \u0C2A\u0C30\u0C3F\u0C27\u0C3F\u0C32\u0C4B \u0C32\u0C47\u0C26\u0C41.",
    "com.review.items": "\u0C2E\u0C40 \u0C1A\u0C40\u0C30\u0C32\u0C41",
    "com.review.addr": "\u0C21\u0C46\u0C32\u0C3F\u0C35\u0C30\u0C40 \u0C1A\u0C3F\u0C30\u0C41\u0C28\u0C3E\u0C2E\u0C3E",
    "com.placeOrder": "\u0C06\u0C30\u0C4D\u0C21\u0C30\u0C4D \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",
    "com.back": "\u0C1A\u0C3F\u0C30\u0C41\u0C28\u0C3E\u0C2E\u0C3E \u0C2E\u0C3E\u0C30\u0C4D\u0C1A\u0C02\u0C21\u0C3F",
    "com.orderPlaced": "\u0C2E\u0C40 \u0C06\u0C30\u0C4D\u0C21\u0C30\u0C4D \u0C28\u0C2E\u0C4B\u0C26\u0C48\u0C02\u0C26\u0C3F",
    "com.testOrderNote": "\u0C07\u0C26\u0C3F \u0C1F\u0C46\u0C38\u0C4D\u0C1F\u0C4D \u0C06\u0C30\u0C4D\u0C21\u0C30\u0C4D \u2014 \u0C1A\u0C46\u0C32\u0C4D\u0C32\u0C3F\u0C02\u0C2A\u0C41 \u0C24\u0C40\u0C38\u0C41\u0C15\u0C4B\u0C32\u0C47\u0C26\u0C41. \u0C2A\u0C47\u0C2E\u0C46\u0C02\u0C1F\u0C4D \u0C17\u0C47\u0C1F\u0C4D\u200C\u0C35\u0C47 \u0C05\u0C28\u0C41\u0C38\u0C02\u0C27\u0C3E\u0C28\u0C2E\u0C2F\u0C4D\u0C2F\u0C3E\u0C15 \u0C06\u0C28\u0C4D\u200C\u0C32\u0C48\u0C28\u0C4D \u0C1A\u0C46\u0C32\u0C4D\u0C32\u0C3F\u0C02\u0C2A\u0C41 \u0C05\u0C02\u0C26\u0C41\u0C2C\u0C3E\u0C1F\u0C41\u0C32\u0C4B\u0C15\u0C3F \u0C35\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C3F.",
    "com.deliveringTo": "\u0C21\u0C46\u0C32\u0C3F\u0C35\u0C30\u0C40 \u0C1A\u0C3F\u0C30\u0C41\u0C28\u0C3E\u0C2E\u0C3E",
    "com.viewOrders": "\u0C28\u0C3E \u0C06\u0C30\u0C4D\u0C21\u0C30\u0C4D\u0C32\u0C41 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F",
    "com.signedInAs": "\u0C32\u0C3E\u0C17\u0C3F\u0C28\u0C4D \u0C05\u0C2F\u0C4D\u0C2F\u0C3E\u0C30\u0C41",
    "com.orders": "\u0C2E\u0C40 \u0C06\u0C30\u0C4D\u0C21\u0C30\u0C4D\u0C32\u0C41",
    "com.noOrders": "\u0C07\u0C02\u0C15\u0C3E \u0C06\u0C30\u0C4D\u0C21\u0C30\u0C4D\u0C32\u0C41 \u0C32\u0C47\u0C35\u0C41 \u2014 \u0C2E\u0C40 \u0C24\u0C4A\u0C32\u0C3F \u0C1A\u0C40\u0C30 \u0C0E\u0C26\u0C41\u0C30\u0C41\u0C1A\u0C42\u0C38\u0C4D\u0C24\u0C4B\u0C02\u0C26\u0C3F.",
    "com.savedAddress": "\u0C38\u0C47\u0C35\u0C4D \u0C1A\u0C47\u0C38\u0C3F\u0C28 \u0C1A\u0C3F\u0C30\u0C41\u0C28\u0C3E\u0C2E\u0C3E",
    "com.logout": "\u0C32\u0C3E\u0C17\u0C4D \u0C05\u0C35\u0C41\u0C1F\u0C4D",
    "com.filter.all": "\u0C05\u0C28\u0C4D\u0C28\u0C40",
    "com.piece": "\u0C1A\u0C40\u0C30",
    "com.pieces": "\u0C1A\u0C40\u0C30\u0C32\u0C41",
    "com.noMatches": "\u0C08 \u0C2B\u0C3F\u0C32\u0C4D\u0C1F\u0C30\u0C4D\u200C\u0C15\u0C3F \u0C38\u0C30\u0C3F\u0C2A\u0C21\u0C47 \u0C1A\u0C40\u0C30\u0C32\u0C41 \u0C32\u0C47\u0C35\u0C41 \u2014 \u0C2E\u0C30\u0C4B \u0C30\u0C02\u0C17\u0C41 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F.",
    "com.origins.eyebrow": "\u0C2E\u0C3E \u0C38\u0C47\u0C15\u0C30\u0C23\u0C32\u0C41",
    "com.origins.h": "\u0C2A\u0C4D\u0C30\u0C3E\u0C02\u0C24\u0C3E\u0C32 \u0C35\u0C3E\u0C30\u0C40 \u0C1A\u0C40\u0C30\u0C32\u0C41",
    "com.origins.sub": "\u0C0F\u0C21\u0C41 \u0C28\u0C47\u0C24\u0C32\u0C41, \u0C12\u0C15\u0C4D\u0C15\u0C4B \u0C26\u0C3E\u0C28\u0C3F\u0C15\u0C40 \u0C12\u0C15\u0C4D\u0C15\u0C4B \u0C15\u0C25 \u2014 \u0C38\u0C47\u0C15\u0C30\u0C23 \u0C0E\u0C02\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C3F \u0C05\u0C02\u0C26\u0C41\u0C32\u0C4B\u0C28\u0C3F \u0C1A\u0C40\u0C30\u0C32\u0C28\u0C4D\u0C28\u0C40 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F.",
    "com.new.sub": "\u0C2E\u0C3E \u0C2E\u0C17\u0C4D\u0C17\u0C3E\u0C32 \u0C28\u0C41\u0C02\u0C21\u0C3F \u0C24\u0C3E\u0C1C\u0C3E\u0C17\u0C3E \u0C35\u0C1A\u0C4D\u0C1A\u0C3F\u0C28 \u0C1A\u0C40\u0C30\u0C32\u0C41 \u2014 \u0C05\u0C28\u0C4D\u0C28\u0C40 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F, \u0C32\u0C47\u0C26\u0C3E \u0C12\u0C15 \u0C30\u0C02\u0C17\u0C41\u0C24\u0C4B \u0C2E\u0C4A\u0C26\u0C32\u0C41\u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C02\u0C21\u0C3F.",
    "com.color.sub": "\u0C05\u0C28\u0C4D\u0C28\u0C3F \u0C38\u0C47\u0C15\u0C30\u0C23\u0C32\u0C4D\u0C32\u0C4B\u0C02\u0C1A\u0C3F \u0C12\u0C15\u0C47 \u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2A\u0C3E\u0C32\u0C46\u0C1F\u0C4D \u2014 \u0C30\u0C02\u0C17\u0C41 \u0C0E\u0C02\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C3F \u0C06 \u0C30\u0C02\u0C17\u0C41 \u0C1A\u0C40\u0C30\u0C32\u0C28\u0C4D\u0C28\u0C40 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F.",
    "com.best.sub": "\u0C2E\u0C3E \u0C15\u0C38\u0C4D\u0C1F\u0C2E\u0C30\u0C4D\u0C32\u0C41 \u0C2E\u0C33\u0C4D\u0C32\u0C40 \u0C2E\u0C33\u0C4D\u0C32\u0C40 \u0C0E\u0C02\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C47 \u0C1A\u0C40\u0C30\u0C32\u0C41 \u2014 \u0C05\u0C28\u0C4D\u0C28\u0C3F \u0C38\u0C47\u0C15\u0C30\u0C23\u0C32\u0C4D\u0C32\u0C4B\u0C02\u0C1A\u0C3F.",
    "com.playFilm": "\u0C38\u0C47\u0C15\u0C30\u0C23 \u0C35\u0C40\u0C21\u0C3F\u0C2F\u0C4B \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F",
    "com.playVideo": "\u0C35\u0C40\u0C21\u0C3F\u0C2F\u0C4B \u0C2A\u0C4D\u0C32\u0C47 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F",
    "com.reviews": "\u0C38\u0C2E\u0C40\u0C15\u0C4D\u0C37\u0C32\u0C41",
    "com.noReviewsShort": "\u0C07\u0C02\u0C15\u0C3E \u0C38\u0C2E\u0C40\u0C15\u0C4D\u0C37\u0C32\u0C41 \u0C32\u0C47\u0C35\u0C41",
    "com.noReviews": "\u0C07\u0C02\u0C15\u0C3E \u0C38\u0C2E\u0C40\u0C15\u0C4D\u0C37\u0C32\u0C41 \u0C32\u0C47\u0C35\u0C41. \u0C06\u0C30\u0C4D\u0C21\u0C30\u0C4D\u0C32\u0C41 \u0C2E\u0C4A\u0C26\u0C32\u0C2F\u0C4D\u0C2F\u0C3E\u0C15 \u0C28\u0C3F\u0C1C\u0C2E\u0C48\u0C28 \u0C15\u0C38\u0C4D\u0C1F\u0C2E\u0C30\u0C4D \u0C38\u0C2E\u0C40\u0C15\u0C4D\u0C37\u0C32\u0C41 \u0C07\u0C15\u0C4D\u0C15\u0C21 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C3E\u0C2F\u0C3F.",
    "com.priceTbc": "\u0C38\u0C42\u0C1A\u0C28\u0C3E\u0C24\u0C4D\u0C2E\u0C15 \u0C27\u0C30 \u2014 \u0C06\u0C30\u0C4D\u0C21\u0C30\u0C4D \u0C1A\u0C47\u0C38\u0C47\u0C1F\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C24\u0C41\u0C26\u0C3F \u0C27\u0C30 \u0C28\u0C3F\u0C30\u0C4D\u0C27\u0C3E\u0C30\u0C3F\u0C38\u0C4D\u0C24\u0C3E\u0C02.",
    "com.toOrder": "\u0C06\u0C30\u0C4D\u0C21\u0C30\u0C4D\u200C\u0C2A\u0C48 \u0C24\u0C2F\u0C3E\u0C30\u0C40 \u2014 \u0C39\u0C48\u0C26\u0C30\u0C3E\u0C2C\u0C3E\u0C26\u0C4D \u0C28\u0C41\u0C02\u0C21\u0C3F \u0C21\u0C46\u0C32\u0C3F\u0C35\u0C30\u0C40",
    "com.moreType": "\u0C08 \u0C38\u0C47\u0C15\u0C30\u0C23\u0C32\u0C4B \u0C2E\u0C30\u0C3F\u0C28\u0C4D\u0C28\u0C3F",
    "com.goBack": "\u0C35\u0C46\u0C28\u0C41\u0C15\u0C15\u0C41"
  }
};
var FADE_GROUPS = ["#mainNav", ".hero-copy", ".hero-scroll", ".na-intro", ".na-ethos", ".na-statement", ".na-grid", ".or-head", ".or-side", ".or-wall", ".or-foot", ".sc-intro", ".sc-side", ".sc-rail", ".sc-foot", ".bs-intro", ".bs-side", ".bs-rail", ".ch-copy", ".ci-info", ".ci-form", ".ci-quote", ".cl-center", ".cl-map"];
var current = "en";
var swapping = false;
function getLang() {
  return current;
}
function t(key) {
  return (STRINGS[current] && STRINGS[current][key]) ?? STRINGS.en[key] ?? "";
}
function readStored() {
  try {
    return localStorage.getItem("siaara-lang");
  } catch {
    return null;
  }
}
function store(lang) {
  try {
    localStorage.setItem("siaara-lang", lang);
  } catch {
  }
}
function applyStrings(lang) {
  const dict = STRINGS[lang];
  document.documentElement.lang = lang;
  document.body.classList.toggle("lang-te", lang === "te");
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const v = dict[el.dataset.i18n];
    if (v != null) el.innerHTML = v;
  }
  for (const el of document.querySelectorAll("[data-i18n-aria]")) {
    const v = dict[el.dataset.i18nAria];
    if (v != null) el.setAttribute("aria-label", v);
  }
  for (const el of document.querySelectorAll("[data-i18n-ph]")) {
    const v = dict[el.dataset.i18nPh];
    if (v != null) el.setAttribute("placeholder", v);
  }
  for (const btn of document.querySelectorAll(".lang-btn")) {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  }
}
function setLang(lang, animate = true) {
  if (!STRINGS[lang] || lang === current || swapping) return;
  current = lang;
  store(lang);
  if (!animate || typeof gsap === "undefined") {
    applyStrings(lang);
    return;
  }
  const targets = FADE_GROUPS.filter((sel) => {
    const el = document.querySelector(sel);
    return el && parseFloat(gsap.getProperty(el, "opacity")) > 0.5;
  });
  swapping = true;
  gsap.timeline().to(targets, {
    autoAlpha: 0.12,
    duration: 0.22,
    ease: "power2.in",
    stagger: 0.02
  }).add(() => {
    applyStrings(lang);
    swapping = false;
  }).to(targets, {
    autoAlpha: 1,
    duration: 0.45,
    ease: "power2.out",
    stagger: 0.03
  }, "+=0.02");
}
function initI18n() {
  const stored = readStored();
  if (stored && STRINGS[stored] && stored !== current) {
    current = stored;
  }
  applyStrings(current);
  for (const btn of document.querySelectorAll(".lang-btn")) {
    btn.addEventListener("click", () => setLang(btn.dataset.lang, true));
  }
}

// source-references/siaara-main/js/section2.js
var COLLECTIONS = [
  { key: "pink", img: "assets/img/collection/pink.jpg", alt: "Model in a deep pink handloom saree with gold border, seated by falling bougainvillea" },
  { key: "orange", img: "assets/img/collection/orange.jpg", alt: "Model in a coral orange saree with rose embroidery, smiling on sunlit steps" },
  { key: "purple", img: "assets/img/collection/purple.jpg", alt: "Model in a lavender purple saree with floral pallu, resting by a window with lavender stems" },
  { key: "yellow", img: "assets/img/collection/yellow.jpg", alt: "Model in a soft yellow saree with embroidered drape, standing among marigold garlands" }
];
var ARROW = `<svg viewBox="0 0 26 12" fill="none" aria-hidden="true"><path d="M1 6h23m0 0-4.6-4.6M24 6l-4.6 4.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
var grid;
var track;
var cards = [];
var current2 = 0;
var hotIdx = null;
var activeIdx = null;
var interactive = false;
var revealed = false;
function renderSection2() {
  grid = document.getElementById("naGrid");
  grid.innerHTML = COLLECTIONS.map((c) => `
    <li class="na-card" data-key="${c.key}" tabindex="0" role="link"
        data-href="new-arrivals.html?colour=${c.key}">
      <figure>
        <div class="na-frame"><img src="${c.img}" alt="${c.alt}" draggable="false"></div>
        <figcaption>
          <h3 class="na-color" data-i18n="col.${c.key}"></h3>
          <p class="na-desc" data-i18n="col.${c.key}.desc"></p>
          <a class="na-shop" href="new-arrivals.html?colour=${c.key}"><span data-i18n="na.shop"></span>${ARROW}</a>
        </figcaption>
      </figure>
    </li>`).join("");
  track = grid;
  cards = Array.from(grid.querySelectorAll(".na-card"));
}
function pad(n) {
  return String(n + 1).padStart(2, "0");
}
function setCounter(i) {
  current2 = (i + COLLECTIONS.length) % COLLECTIONS.length;
  document.getElementById("naCurrent").textContent = pad(current2);
}
function paint() {
  cards.forEach((c, i) => {
    c.classList.toggle("is-active", i === activeIdx);
    c.classList.toggle("is-hot", i === hotIdx && i !== activeIdx);
  });
  grid.classList.toggle("has-spotlight", activeIdx !== null || hotIdx !== null);
  if (activeIdx !== null) setCounter(activeIdx);
  else if (hotIdx !== null) setCounter(hotIdx);
}
function setActive(i) {
  activeIdx = i;
  paint();
}
function wireSpotlight() {
  cards.forEach((card, i) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      if (card.dataset.href) {
        window.location.href = card.dataset.href;
        return;
      }
      if (!interactive) return;
      setActive(activeIdx === i ? null : i);
    });
    card.addEventListener("focusin", () => {
      if (!interactive) return;
      hotIdx = i;
      paint();
    });
    card.addEventListener("focusout", () => {
      if (hotIdx === i) {
        hotIdx = null;
        paint();
      }
    });
    card.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target === card) {
        e.preventDefault();
        if (card.dataset.href) {
          window.location.href = card.dataset.href;
          return;
        }
        if (interactive) setActive(activeIdx === i ? null : i);
      }
    });
  });
  if (window.matchMedia("(hover: hover)").matches) {
    cards.forEach((card, i) => {
      card.addEventListener("pointerenter", () => {
        if (!interactive) return;
        hotIdx = i;
        paint();
      });
      card.addEventListener("pointerleave", () => {
        if (hotIdx === i) {
          hotIdx = null;
          paint();
        }
      });
    });
  }
}
function scrollable() {
  return track.scrollWidth > track.clientWidth + 8;
}
function go(dir) {
  if (scrollable()) {
    const card = cards[0];
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 12);
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  } else if (interactive) {
    setActive(((activeIdx ?? current2) + dir + COLLECTIONS.length) % COLLECTIONS.length);
  }
}
function watchTrackScroll() {
  let raf = 0;
  track.addEventListener("scroll", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      if (!cards.length || activeIdx !== null) return;
      const step = cards[0].getBoundingClientRect().width + 12;
      setCounter(Math.round(track.scrollLeft / step));
    });
  }, { passive: true });
}
function setInitial() {
  gsap.set([".na-intro", ".na-ethos", ".na-statement"], { autoAlpha: 0, y: 26 });
  gsap.set(".na-frame", { clipPath: "inset(100% 0% 0% 0%)" });
  gsap.set(".na-frame img", { yPercent: 7, scale: 1.045 });
  gsap.set(".na-card figcaption", { autoAlpha: 0, y: 14 });
  gsap.set(".na-nav", { autoAlpha: 0 });
}
function buildReveal() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#newArrivals",
      start: "top 72%",
      once: true
    },
    onComplete: () => {
      revealed = true;
      gsap.set([".na-frame", ".na-frame img", ".na-card figcaption"], { clearProps: "all" });
      interactive = true;
    }
  });
  tl.to([".na-intro", ".na-ethos", ".na-statement"], {
    autoAlpha: 1,
    y: 0,
    duration: 0.95,
    ease: "power3.out",
    stagger: 0.07
  }, 0).to(".na-frame", {
    clipPath: "inset(0% 0% 0% 0%)",
    duration: 1.05,
    ease: "power2.out",
    stagger: 0.16
  }, 0.3).to(".na-frame img", {
    yPercent: 0,
    scale: 1,
    duration: 1.3,
    ease: "power3.out",
    stagger: 0.16
  }, 0.3).to(".na-card figcaption", {
    autoAlpha: 1,
    y: 0,
    duration: 0.75,
    ease: "power2.out",
    stagger: 0.16
  }, 0.78).to(".na-nav", { autoAlpha: 1, duration: 0.7, ease: "power2.out" }, 1.55);
  registerReveal("#newArrivals", tl);
}
function initSection2(reducedMotion) {
  document.getElementById("naPrev").addEventListener("click", () => go(-1));
  document.getElementById("naNext").addEventListener("click", () => go(1));
  watchTrackScroll();
  wireSpotlight();
  setCounter(0);
  if (reducedMotion) {
    revealed = true;
    interactive = true;
    return;
  }
  setInitial();
  buildReveal();
}

// source-references/siaara-main/js/spotlight.js
function createSpotlight(container, cards5, onChange) {
  let hot = null;
  let active = null;
  let armed = false;
  function paint2() {
    cards5.forEach((c, i) => {
      c.classList.toggle("is-active", i === active);
      c.classList.toggle("is-hot", i === hot && i !== active);
    });
    container.classList.toggle("has-spotlight", active !== null || hot !== null);
    if (onChange) onChange({ hot, active });
  }
  cards5.forEach((card, i) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      if (card.dataset.href) {
        window.location.href = card.dataset.href;
        return;
      }
      if (!armed) return;
      active = active === i ? null : i;
      paint2();
    });
    card.addEventListener("focusin", () => {
      if (!armed) return;
      hot = i;
      paint2();
    });
    card.addEventListener("focusout", () => {
      if (hot === i) {
        hot = null;
        paint2();
      }
    });
    card.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target === card) {
        e.preventDefault();
        if (card.dataset.href) {
          window.location.href = card.dataset.href;
          return;
        }
        if (!armed) return;
        active = active === i ? null : i;
        paint2();
      }
    });
  });
  if (window.matchMedia("(hover: hover)").matches) {
    cards5.forEach((card, i) => {
      card.addEventListener("pointerenter", () => {
        if (!armed) return;
        hot = i;
        paint2();
      });
      card.addEventListener("pointerleave", () => {
        if (hot === i) {
          hot = null;
          paint2();
        }
      });
    });
  }
  return {
    arm() {
      armed = true;
    },
    setActive(i) {
      if (!armed) return;
      active = i;
      paint2();
    },
    get active() {
      return active;
    }
  };
}

// source-references/siaara-main/js/section3.js
var ORIGINS = [
  { key: "tulip", type: "tulip-mul-cotton", tone: "light", img: "assets/img/origin/tulip.jpg", alt: "Model in a pistachio green hand-painted saree with pink tulips beside her" },
  { key: "kota", type: "kota-doria", tone: "light", img: "assets/img/origin/kota.jpg", alt: "Model in a sheer sky-blue Kota Doria saree with tassels, bougainvillea behind" },
  { key: "mangalagiri", type: "mangalagiri", tone: "dark", img: "assets/img/origin/mangalagiri.jpg", alt: "Model reading in a deep green Mangalagiri saree with magenta border" },
  { key: "lotus", type: "lotus-embroidery", tone: "dark", img: "assets/img/origin/lotus.jpg", alt: "Model in a midnight blue saree with bold lotus embroidery" },
  { key: "partywear", type: "partywear", tone: "dark", img: "assets/img/origin/partywear.jpg", alt: "Model in a blush pink partywear saree in candlelit interior" }
];
var CIRCLE_ARROW = `<span class="or-circle" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12h13m0 0-4.2-4.2M18 12l-4.2 4.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
var wall;
var cards2 = [];
var spotlight;
function renderSection3() {
  wall = document.getElementById("originWall");
  wall.innerHTML = ORIGINS.map((o) => `
    <li class="or-card tone-${o.tone}" data-key="${o.key}" tabindex="0" role="link"
        data-href="collections.html?type=${o.type}">
      <figure>
        <div class="or-frame">
          <img src="${o.img}" alt="${o.alt}" draggable="false">
          <span class="or-scrim" aria-hidden="true"></span>
          <div class="or-text">
            <h3 data-i18n="or.${o.key}"></h3>
            <span class="or-rule" aria-hidden="true"></span>
            <p data-i18n="or.${o.key}.desc"></p>
          </div>
          <a class="or-explore" href="collections.html?type=${o.type}">
            <span data-i18n="or.explore"></span>${CIRCLE_ARROW}
          </a>
        </div>
      </figure>
    </li>`).join("");
  cards2 = Array.from(wall.querySelectorAll(".or-card"));
  spotlight = createSpotlight(wall, cards2);
}
function setInitial2() {
  gsap.set([".or-blossoms", ".or-leaves"], { autoAlpha: 0 });
  gsap.set([".or-head > *", ".or-side"], { autoAlpha: 0, y: 24 });
  gsap.set(".or-frame", { clipPath: "inset(100% 0% 0% 0%)" });
  gsap.set(".or-frame img", { yPercent: 7, scale: 1.045 });
  gsap.set([".or-text", ".or-explore"], { autoAlpha: 0, y: 10 });
  gsap.set(".or-foot", { autoAlpha: 0, y: 18 });
}
function startLiving() {
  gsap.to(".or-blossoms", {
    y: 7,
    rotation: 0.4,
    duration: 8.5,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  });
  gsap.to(".or-leaves", {
    rotation: 1.8,
    y: 4,
    transformOrigin: "80% 0%",
    duration: 9.5,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  });
}
function buildReveal2() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#origins",
      start: "top 72%",
      once: true
    },
    onComplete: () => {
      gsap.set([".or-frame", ".or-frame img", ".or-text", ".or-explore"], { clearProps: "all" });
      spotlight.arm();
      startLiving();
    }
  });
  tl.to([".or-blossoms", ".or-leaves"], {
    autoAlpha: 1,
    duration: 1.1,
    ease: "power2.out",
    stagger: 0.12
  }, 0).to([".or-head > *", ".or-side"], {
    autoAlpha: 1,
    y: 0,
    duration: 0.95,
    ease: "power3.out",
    stagger: 0.07
  }, 0.15).to(".or-frame", {
    clipPath: "inset(0% 0% 0% 0%)",
    duration: 1.05,
    ease: "power2.out",
    stagger: 0.14
  }, 0.5).to(".or-frame img", {
    yPercent: 0,
    scale: 1,
    duration: 1.3,
    ease: "power3.out",
    stagger: 0.14
  }, 0.5).to(".or-text", {
    autoAlpha: 1,
    y: 0,
    duration: 0.7,
    ease: "power2.out",
    stagger: 0.14
  }, 1.05).to(".or-explore", {
    autoAlpha: 1,
    y: 0,
    duration: 0.7,
    ease: "power2.out",
    stagger: 0.14
  }, 1.15).to(".or-foot", { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" }, 2);
  registerReveal("#origins", tl);
}
function initSection3(reducedMotion) {
  if (reducedMotion) {
    spotlight.arm();
    return;
  }
  setInitial2();
  buildReveal2();
}

// source-references/siaara-main/js/section4.js
var SHADES = [
  { key: "red", h: 64.1, img: "assets/img/shade/red.jpg", alt: "Model in a deep red Banarasi silk saree against crimson drapery" },
  { key: "green", h: 63.2, img: "assets/img/shade/green.jpg", alt: "Model in an emerald green silk saree with gold border" },
  { key: "yellow", h: 62.4, img: "assets/img/shade/yellow.jpg", alt: "Model in a golden yellow silk saree with woven motifs" },
  { key: "blue", h: 60.5, img: "assets/img/shade/blue.jpg", alt: "Model in a royal blue silk saree with silver zari work" },
  { key: "pink", h: 60.1, img: "assets/img/shade/pink.jpg", alt: "Model in a rose pink organza saree with sheen" },
  { key: "purple", h: 61.2, img: "assets/img/shade/purple.jpg", alt: "Model in a violet silk saree with gold brocade" },
  { key: "neutrals", h: 59.5, img: "assets/img/shade/neutrals.jpg", alt: "Model in an ivory tone-on-tone embroidered saree, seen from behind" }
];
var ARROW2 = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13m0 0-4.2-4.2M18 12l-4.2 4.2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
var rail;
var cards3 = [];
var spotlight2;
var current3 = 0;
function renderSection4() {
  rail = document.getElementById("shadeRail");
  rail.innerHTML = SHADES.map((s) => `
    <li class="sc-card" data-key="${s.key}" style="--card-h: ${s.h}vh" tabindex="0" role="link"
        data-href="color.html${s.key === "neutrals" ? "" : "?colour=" + s.key}">
      <div class="sc-pill">
        <img src="${s.img}" alt="${s.alt}" draggable="false">
        <span class="sc-scrim" aria-hidden="true"></span>
        <div class="sc-text">
          <h3 data-i18n="shade.${s.key}"></h3>
          <p data-i18n="shade.${s.key}.desc"></p>
          <a class="sc-arrow" href="color.html${s.key === "neutrals" ? "" : "?colour=" + s.key}" data-i18n-aria="shade.${s.key}" aria-label="${s.key}">${ARROW2}</a>
        </div>
      </div>
    </li>`).join("");
  cards3 = Array.from(rail.querySelectorAll(".sc-card"));
  spotlight2 = createSpotlight(rail, cards3, ({ hot, active }) => {
    if (active !== null) setProgress(active);
    else if (hot !== null) setProgress(hot);
  });
}
function setProgress(i) {
  current3 = (i + SHADES.length) % SHADES.length;
  const fill = document.getElementById("scFill");
  if (fill) fill.style.transform = `translateX(${current3 * 100}%)`;
}
function scrollable2() {
  return rail.scrollWidth > rail.clientWidth + 8;
}
function go2(dir) {
  if (scrollable2()) {
    const step = cards3[0].getBoundingClientRect().width + 8;
    rail.scrollBy({ left: dir * step, behavior: "smooth" });
  } else {
    spotlight2.setActive((current3 + dir + SHADES.length) % SHADES.length);
  }
}
function watchRailScroll() {
  let raf = 0;
  rail.addEventListener("scroll", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      if (spotlight2.active !== null) return;
      const step = cards3[0].getBoundingClientRect().width + 8;
      setProgress(Math.round(rail.scrollLeft / step));
    });
  }, { passive: true });
}
function setInitial3() {
  gsap.set([".sc-shadow", ".sc-lotus"], { autoAlpha: 0 });
  gsap.set([".sc-intro > *", ".sc-side"], { autoAlpha: 0, y: 24 });
  gsap.set(".sc-swash path", { strokeDasharray: 420, strokeDashoffset: 420 });
  gsap.set(".sc-pill", { clipPath: "inset(100% 0% 0% 0%)" });
  gsap.set(".sc-pill img", { yPercent: 7, scale: 1.045 });
  gsap.set(".sc-text", { autoAlpha: 0, y: 10 });
  gsap.set(".sc-nav", { autoAlpha: 0 });
}
function startLiving2() {
  gsap.to(".sc-lotus", {
    y: 5,
    rotation: 0.5,
    transformOrigin: "20% 100%",
    duration: 10,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  });
  gsap.to(".sc-shadow", {
    x: 9,
    duration: 13,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  });
}
function buildReveal3() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#shopByColor",
      start: "top 72%",
      once: true
    },
    onComplete: () => {
      gsap.set([".sc-pill", ".sc-pill img", ".sc-text"], { clearProps: "all" });
      spotlight2.arm();
      startLiving2();
    }
  });
  tl.to([".sc-shadow", ".sc-lotus"], {
    autoAlpha: 1,
    duration: 1.1,
    ease: "power2.out",
    stagger: 0.12
  }, 0).to([".sc-intro > *", ".sc-side"], {
    autoAlpha: 1,
    y: 0,
    duration: 0.95,
    ease: "power3.out",
    stagger: 0.07
  }, 0.15).to(".sc-swash path", {
    strokeDashoffset: 0,
    duration: 1,
    ease: "power2.inOut"
  }, 0.75).to(".sc-pill", {
    clipPath: "inset(0% 0% 0% 0%)",
    duration: 1.05,
    ease: "power2.out",
    stagger: 0.12
  }, 0.5).to(".sc-pill img", {
    yPercent: 0,
    scale: 1,
    duration: 1.3,
    ease: "power3.out",
    stagger: 0.12
  }, 0.5).to(".sc-text", {
    autoAlpha: 1,
    y: 0,
    duration: 0.7,
    ease: "power2.out",
    stagger: 0.12
  }, 1.05).to(".sc-nav", { autoAlpha: 1, duration: 0.7, ease: "power2.out" }, 2.05);
  registerReveal("#shopByColor", tl);
}
function initSection4(reducedMotion) {
  document.getElementById("scPrev").addEventListener("click", () => go2(-1));
  document.getElementById("scNext").addEventListener("click", () => go2(1));
  watchRailScroll();
  setProgress(0);
  if (reducedMotion) {
    spotlight2.arm();
    return;
  }
  setInitial3();
  buildReveal3();
}

// source-references/siaara-main/js/section5.js
var BESTSELLERS = [
  { key: "yellow", n: "01", step: 5.4, archH: 76.2, w: 295, img: "assets/img/best/yellow.jpg", alt: "Model in a sunlit yellow floral saree beneath white blossom vines" },
  { key: "purple", n: "02", step: 17.7, archH: 63.9, w: 241, img: "assets/img/best/purple.jpg", alt: "Model seated in a lilac purple saree with floral border, magenta bougainvillea behind" },
  { key: "pink", n: "03", step: 24.4, archH: 57.2, w: 225, img: "assets/img/best/pink.jpg", alt: "Model from behind in a rose pink saree with bold floral pallu" },
  { key: "green", n: "04", step: 29.2, archH: 52.4, w: 229, img: "assets/img/best/green.jpg", alt: "Model resting in a sage green saree with embroidered flowers" },
  { key: "black", n: "05", step: 34.1, archH: 47.5, w: 207, img: "assets/img/best/black.jpg", alt: "Model in a black saree with vivid floral embroidery in candlelight" }
];
var PLUS = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;
var rail2;
var cards4 = [];
var spotlight3;
var current4 = 0;
function renderSection5() {
  rail2 = document.getElementById("bestRail");
  rail2.innerHTML = BESTSELLERS.map((c) => `
    <li class="bs-item" data-key="${c.key}" tabindex="0" role="link"
        data-href="best-sellers.html"
        style="--step:${c.step}vh; --arch-h:${c.archH}vh; flex-grow:${c.w}">
      <div class="bs-label">
        <span class="bs-num">${c.n}</span>
        <h3 class="bs-color" data-i18n="col.${c.key}"></h3>
        <p class="bs-desc" data-i18n="bs.${c.key}.desc"></p>
      </div>
      <div class="bs-arch">
        <img src="${c.img}" alt="${c.alt}" draggable="false">
        <span class="bs-scrim" aria-hidden="true"></span>
        <a class="bs-shop" href="best-sellers.html">
          <span class="bs-plus" aria-hidden="true">${PLUS}</span>
          <span data-i18n="na.shop"></span>
        </a>
      </div>
    </li>`).join("");
  cards4 = Array.from(rail2.querySelectorAll(".bs-item"));
  spotlight3 = createSpotlight(rail2, cards4, ({ hot, active }) => {
    const i = active !== null ? active : hot !== null ? hot : current4;
    setCounter2(i);
  });
}
function setCounter2(i) {
  current4 = (i + BESTSELLERS.length) % BESTSELLERS.length;
  document.getElementById("bsCurrent").textContent = String(current4 + 1).padStart(2, "0");
}
function scrollable3() {
  return rail2.scrollWidth > rail2.clientWidth + 8;
}
function go3(dir) {
  if (scrollable3()) {
    const step = cards4[0].getBoundingClientRect().width + 14;
    rail2.scrollBy({ left: dir * step, behavior: "smooth" });
  } else {
    spotlight3.setActive((current4 + dir + BESTSELLERS.length) % BESTSELLERS.length);
  }
}
function watchRailScroll2() {
  let raf = 0;
  rail2.addEventListener("scroll", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      if (spotlight3.active !== null) return;
      const step = cards4[0].getBoundingClientRect().width + 14;
      setCounter2(Math.round(rail2.scrollLeft / step));
    });
  }, { passive: true });
}
function setInitial4() {
  gsap.set([".bs-shadow", ".bs-bowls"], { autoAlpha: 0 });
  gsap.set([".bs-intro > *", ".bs-side"], { autoAlpha: 0, y: 24 });
  gsap.set(".bs-item", { y: 26 });
  gsap.set(".bs-arch", { clipPath: "inset(100% 0% 0% 0%)" });
  gsap.set(".bs-arch img", { yPercent: 7, scale: 1.045 });
  gsap.set(".bs-label", { autoAlpha: 0, y: 12 });
  gsap.set([".bs-shop"], { autoAlpha: 0 });
  gsap.set(".bs-nav", { autoAlpha: 0 });
}
function startLiving3() {
  gsap.to(".bs-shadow", {
    x: 8,
    duration: 12,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  });
  gsap.to(".bs-bowls", {
    y: 4,
    rotation: 0.35,
    transformOrigin: "30% 100%",
    duration: 9.5,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  });
}
function buildReveal4() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#bestSellers",
      start: "top 72%",
      once: true
    },
    onComplete: () => {
      gsap.set(
        [".bs-arch", ".bs-arch img", ".bs-label", ".bs-shop"],
        { clearProps: "all" }
      );
      gsap.set(
        ".bs-item",
        { clearProps: "transform,translate,rotate,scale,opacity,visibility" }
      );
      spotlight3.arm();
      startLiving3();
    }
  });
  tl.to([".bs-shadow", ".bs-bowls"], {
    autoAlpha: 1,
    duration: 1.1,
    ease: "power2.out",
    stagger: 0.12
  }, 0).to([".bs-intro > *", ".bs-side"], {
    autoAlpha: 1,
    y: 0,
    duration: 0.95,
    ease: "power3.out",
    stagger: 0.07
  }, 0.15).to(".bs-item", {
    y: 0,
    duration: 1.1,
    ease: "power3.out",
    stagger: 0.13
  }, 0.5).to(".bs-arch", {
    clipPath: "inset(0% 0% 0% 0%)",
    duration: 1.05,
    ease: "power2.out",
    stagger: 0.13
  }, 0.5).to(".bs-arch img", {
    yPercent: 0,
    scale: 1,
    duration: 1.3,
    ease: "power3.out",
    stagger: 0.13
  }, 0.5).to(".bs-label", {
    autoAlpha: 1,
    y: 0,
    duration: 0.7,
    ease: "power2.out",
    stagger: 0.13
  }, 0.85).to(".bs-shop", {
    autoAlpha: 1,
    duration: 0.7,
    ease: "power2.out",
    stagger: 0.13
  }, 1.1).to(".bs-nav", { autoAlpha: 1, duration: 0.7, ease: "power2.out" }, 2);
  registerReveal("#bestSellers", tl);
}
function initSection5(reducedMotion) {
  document.getElementById("bsPrev").addEventListener("click", () => go3(-1));
  document.getElementById("bsNext").addEventListener("click", () => go3(1));
  watchRailScroll2();
  setCounter2(0);
  if (reducedMotion) {
    spotlight3.arm();
    return;
  }
  setInitial4();
  buildReveal4();
}

// source-references/siaara-main/js/contact.js
var BRAND = {
  email: "siaarabysa@gmail.com",
  instagram: "siaarabysa",
  instagramUrl: "https://www.instagram.com/siaarabysa",
  phone: null,
  /* no verified number yet — never invented */
  location: "Jubilee Hills, Hyderabad, Telangana 500033, India",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Jubilee Hills, Hyderabad, Telangana 500033")
};
function applyBrand() {
  const email = document.getElementById("ctEmail");
  email.href = "mailto:" + BRAND.email;
  email.textContent = BRAND.email;
  document.getElementById("ctDirections").href = BRAND.mapsUrl;
  document.getElementById("ctOpenMaps").href = BRAND.mapsUrl;
  document.getElementById("ctInstagram").href = BRAND.instagramUrl;
  if (BRAND.phone) {
    const p = document.getElementById("ctPhone");
    p.removeAttribute("data-i18n");
    p.innerHTML = `<a class="ci-link" href="tel:${BRAND.phone.replace(/\s+/g, "")}">${BRAND.phone}</a>`;
  }
}
function fieldError(row, msg) {
  row.classList.toggle("is-error", !!msg);
  row.querySelector(".cf-err").textContent = msg || "";
  const field = row.querySelector("input, select, textarea");
  if (msg) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
}
function wireForm() {
  const form = document.getElementById("ctForm");
  const send = document.getElementById("cfSend");
  const sendLabel = send.querySelector("span");
  const status = document.getElementById("cfStatus");
  const rows = {
    name: document.getElementById("cfName").closest(".cf-row"),
    email: document.getElementById("cfEmail").closest(".cf-row"),
    subject: document.getElementById("cfSubject").closest(".cf-row"),
    message: document.getElementById("cfMessage").closest(".cf-row")
  };
  const err = {
    name: "ct.err.name",
    email: "ct.err.email",
    subject: "ct.err.subject",
    message: "ct.err.message"
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value;
    const message = form.message.value.trim();
    let firstBad = null;
    const check = (ok, key) => {
      fieldError(rows[key], ok ? "" : t(err[key]));
      if (!ok && !firstBad) firstBad = rows[key];
      return ok;
    };
    const okName = check(name.length >= 2, "name");
    const okEmail = check(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), "email");
    const okSubject = check(subject !== "", "subject");
    const okMessage = check(message.length >= 10, "message");
    if (!(okName && okEmail && okSubject && okMessage)) {
      firstBad.querySelector("input, select, textarea").focus();
      return;
    }
    const topicText = form.subject.options[form.subject.selectedIndex].textContent;
    const mail = `mailto:${BRAND.email}?subject=${encodeURIComponent("[SIAARA] " + topicText)}&body=${encodeURIComponent(`${message}

\u2014 ${name}
${email}`)}`;
    send.disabled = true;
    sendLabel.textContent = t("ct.sending");
    window.location.href = mail;
    setTimeout(() => {
      sendLabel.textContent = t("ct.send");
      send.disabled = false;
      status.textContent = t("ct.sent");
    }, 1400);
  });
  for (const row of Object.values(rows)) {
    row.querySelector("input, select, textarea").addEventListener("input", () => {
      fieldError(row, "");
    });
  }
}
function buildReveals() {
  gsap.set(["#contact .ch-shadow", "#contact .ch-florals"], { autoAlpha: 0 });
  gsap.set("#contact .ch-copy > *", { autoAlpha: 0, y: 24 });
  gsap.set("#contact .ch-media", { clipPath: "inset(0% 0% 0% 100%)" });
  gsap.set("#contact .ch-media img", { scale: 1.06, xPercent: 3 });
  const chTl = gsap.timeline({
    scrollTrigger: { trigger: "#contact .ch", start: "top 72%", once: true },
    onComplete: () => {
      gsap.to("#contact .ch-shadow", { x: 9, duration: 12, ease: "sine.inOut", yoyo: true, repeat: -1 });
      gsap.to("#contact .ch-florals", { y: -5, rotation: 1, duration: 9, ease: "sine.inOut", yoyo: true, repeat: -1 });
    }
  }).to(["#contact .ch-shadow", "#contact .ch-florals"], {
    autoAlpha: 1,
    duration: 1.1,
    ease: "power2.out",
    stagger: 0.1
  }, 0).to("#contact .ch-copy > *", {
    autoAlpha: 1,
    y: 0,
    duration: 0.95,
    ease: "power3.out",
    stagger: 0.09
  }, 0.15).to("#contact .ch-media", {
    clipPath: "inset(0% 0% 0% 0%)",
    duration: 1.35,
    ease: "power2.inOut"
  }, 0.3).to("#contact .ch-media img", {
    scale: 1,
    xPercent: 0,
    duration: 1.7,
    ease: "power3.out"
  }, 0.3);
  registerReveal("#contact .ch", chTl);
  gsap.set([".ci-block", ".ci-info .ct-btn", ".ci-social"], { autoAlpha: 0, y: 20 });
  gsap.set(".ci-form", { autoAlpha: 0, y: 24 });
  gsap.set(".ci-quote > *", { autoAlpha: 0, y: 18 });
  const ciTl = gsap.timeline({
    scrollTrigger: { trigger: ".ci", start: "top 74%", once: true }
  }).to([".ci-block", ".ci-info .ct-btn", ".ci-social"], {
    autoAlpha: 1,
    y: 0,
    duration: 0.85,
    ease: "power3.out",
    stagger: 0.09
  }, 0).to(".ci-form", { autoAlpha: 1, y: 0, duration: 0.95, ease: "power3.out" }, 0.25).to(".ci-quote > *", {
    autoAlpha: 1,
    y: 0,
    duration: 0.9,
    ease: "power2.out",
    stagger: 0.12
  }, 0.45);
  registerReveal(".ci", ciTl);
  gsap.set(".cl-photo", { clipPath: "inset(0% 100% 0% 0%)" });
  gsap.set(".cl-center > *", { autoAlpha: 0, y: 18 });
  gsap.set(".cl-map", { autoAlpha: 0, y: 20 });
  const clTl = gsap.timeline({
    scrollTrigger: { trigger: ".cl", start: "top 78%", once: true }
  }).to(".cl-photo", {
    clipPath: "inset(0% 0% 0% 0%)",
    duration: 1.2,
    ease: "power2.inOut"
  }, 0).to(".cl-center > *", {
    autoAlpha: 1,
    y: 0,
    duration: 0.85,
    ease: "power3.out",
    stagger: 0.08
  }, 0.3).to(".cl-map", { autoAlpha: 1, y: 0, duration: 0.95, ease: "power3.out" }, 0.45);
  registerReveal(".cl", clTl);
}
function initContactSection(reducedMotion) {
  applyBrand();
  wireForm();
  if (reducedMotion) return;
  buildReveals();
}

// source-references/siaara-main/js/store.js
var K = {
  cart: "siaara-cart",
  wishlist: "siaara-wishlist",
  users: "siaara-users",
  session: "siaara-session",
  address: "siaara-address",
  orders: "siaara-orders"
};
function read(key, fallback) {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v == null ? fallback : v;
  } catch {
    return fallback;
  }
}
function getCart() {
  return read(K.cart, []);
}
function cartCount() {
  return getCart().reduce((n, i) => n + i.qty, 0);
}
function getWishlist() {
  return read(K.wishlist, []);
}
function syncBadges() {
  document.querySelectorAll(".cart-count").forEach((el) => {
    el.textContent = String(cartCount());
  });
  document.querySelectorAll(".wish-count").forEach((el) => {
    const n = getWishlist().length;
    el.textContent = String(n);
    el.style.display = n ? "" : "none";
  });
}
document.addEventListener("store:change", syncBadges);

// source-references/siaara-main/js/products.js
var P = "assets/products/";
function media(id, stems, videos = []) {
  return {
    images: stems.map((s) => `${P}${id}/${s}.jpg`),
    cards: stems.map((s) => `${P}${id}/${s}-card.jpg`),
    videos: videos.map((v) => ({
      src: `${P}${id}/${v}.mp4`,
      poster: `${P}${id}/${v}-poster.jpg`
    }))
  };
}
var TYPES = [
  {
    key: "kota-doria",
    name: { en: "Kota Doria", te: "\u0C15\u0C4B\u0C1F\u0C3E \u0C21\u0C4B\u0C30\u0C3F\u0C2F\u0C3E" },
    cover: "assets/img/origin/kota.jpg",
    blurb: {
      en: "Featherlight khat-weave kotas, embroidered with cross-stitch roses and finished in crochet lace.",
      te: "\u0C17\u0C3E\u0C32\u0C02\u0C24 \u0C24\u0C47\u0C32\u0C3F\u0C15\u0C48\u0C28 \u0C15\u0C4B\u0C1F\u0C3E \u0C28\u0C47\u0C24 \u2014 \u0C15\u0C4D\u0C30\u0C3E\u0C38\u0C4D-\u0C38\u0C4D\u0C1F\u0C3F\u0C1A\u0C4D \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40\u0C32\u0C41, \u0C32\u0C47\u0C38\u0C4D \u0C05\u0C02\u0C1A\u0C41."
    },
    video: `${P}_collections/kota-doria.mp4`,
    poster: `${P}_collections/kota-doria-poster.jpg`
  },
  {
    key: "lotus-embroidery",
    name: { en: "Lotus Embroidery", te: "\u0C32\u0C4B\u0C1F\u0C38\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F" },
    cover: "assets/img/origin/lotus.jpg",
    blurb: {
      en: "Soft mul cotton scattered with hand-embroidered lotus blooms.",
      te: "\u0C2E\u0C43\u0C26\u0C41\u0C35\u0C48\u0C28 \u0C2E\u0C32\u0C4D \u0C15\u0C3E\u0C1F\u0C28\u0C4D\u200C\u0C2A\u0C48 \u0C1A\u0C47\u0C24\u0C3F \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F \u0C2A\u0C26\u0C4D\u0C2E\u0C3E\u0C32\u0C41."
    }
  },
  {
    key: "lotus-sequin",
    name: { en: "Lotus Sequin", te: "\u0C32\u0C4B\u0C1F\u0C38\u0C4D \u0C38\u0C40\u0C15\u0C4D\u0C35\u0C3F\u0C28\u0C4D" },
    cover: null,
    /* awaiting the brand's landing image */
    blurb: {
      en: "Lotus motifs lit with sequin shimmer on deep-toned drapes.",
      te: "\u0C38\u0C40\u0C15\u0C4D\u0C35\u0C3F\u0C28\u0C4D \u0C2E\u0C46\u0C30\u0C41\u0C2A\u0C41\u0C24\u0C4B \u0C32\u0C4B\u0C1F\u0C38\u0C4D \u0C05\u0C32\u0C4D\u0C32\u0C3F\u0C15\u0C32 \u0C1A\u0C40\u0C30\u0C32\u0C41."
    }
  },
  {
    key: "tulip-mul-cotton",
    name: { en: "Tulip Mul Cotton", te: "\u0C24\u0C41\u0C32\u0C3F\u0C2A\u0C4D \u0C2E\u0C32\u0C4D \u0C15\u0C3E\u0C1F\u0C28\u0C4D" },
    cover: "assets/img/origin/tulip.jpg",
    blurb: {
      en: "Quiet pastel muls with embroidered tulips and tasselled edges.",
      te: "\u0C24\u0C41\u0C32\u0C3F\u0C2A\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C15\u0C41\u0C1A\u0C4D\u0C1A\u0C41\u0C32 \u0C05\u0C02\u0C1A\u0C41\u0C32 \u0C32\u0C47\u0C24 \u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2E\u0C32\u0C4D \u0C1A\u0C40\u0C30\u0C32\u0C41."
    }
  },
  {
    key: "sunflower-mul-cotton",
    name: { en: "Sunflower Mul Cotton", te: "\u0C38\u0C28\u0C4D\u200C\u0C2B\u0C4D\u0C32\u0C35\u0C30\u0C4D \u0C2E\u0C32\u0C4D \u0C15\u0C3E\u0C1F\u0C28\u0C4D" },
    cover: null,
    /* awaiting the brand's landing image */
    blurb: {
      en: "Sunlit mul cottons blooming with embroidered sunflowers.",
      te: "\u0C38\u0C42\u0C30\u0C4D\u0C2F\u0C15\u0C3E\u0C02\u0C24\u0C3F \u0C2A\u0C42\u0C32 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F\u0C24\u0C4B \u0C2E\u0C32\u0C4D \u0C15\u0C3E\u0C1F\u0C28\u0C4D \u0C1A\u0C40\u0C30\u0C32\u0C41."
    }
  },
  {
    key: "partywear",
    name: { en: "Partywear", te: "\u0C2A\u0C3E\u0C30\u0C4D\u0C1F\u0C40\u0C35\u0C47\u0C30\u0C4D" },
    cover: "assets/img/origin/partywear.jpg",
    blurb: {
      en: "Crush chiffons carrying bold, multicolour embroidered garden borders.",
      te: "\u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2A\u0C42\u0C32 \u0C05\u0C02\u0C1A\u0C41\u0C32\u0C24\u0C4B \u0C2E\u0C46\u0C30\u0C3F\u0C38\u0C47 \u0C2A\u0C3E\u0C30\u0C4D\u0C1F\u0C40\u0C35\u0C47\u0C30\u0C4D \u0C1A\u0C40\u0C30\u0C32\u0C41."
    }
  },
  {
    key: "mangalagiri",
    name: { en: "Mangalagiri", te: "\u0C2E\u0C02\u0C17\u0C33\u0C17\u0C3F\u0C30\u0C3F" },
    cover: "assets/img/origin/mangalagiri.jpg",
    blurb: {
      en: "Silk-finish Mangalagiri drapes in scallop-edged garden florals.",
      te: "\u0C2A\u0C42\u0C32 \u0C2A\u0C4D\u0C30\u0C3F\u0C02\u0C1F\u0C4D, \u0C38\u0C4D\u0C15\u0C3E\u0C32\u0C2A\u0C4D \u0C05\u0C02\u0C1A\u0C41\u0C32 \u0C2E\u0C02\u0C17\u0C33\u0C17\u0C3F\u0C30\u0C3F \u0C1A\u0C40\u0C30\u0C32\u0C41."
    },
    video: `${P}_collections/mangalagiri.mp4`,
    poster: `${P}_collections/mangalagiri-poster.jpg`
  }
];
var KOTA_FABRIC = { en: "Kota Doria cotton-silk, khat weave", te: "\u0C15\u0C4B\u0C1F\u0C3E \u0C21\u0C4B\u0C30\u0C3F\u0C2F\u0C3E \u0C15\u0C3E\u0C1F\u0C28\u0C4D-\u0C38\u0C3F\u0C32\u0C4D\u0C15\u0C4D \u0C28\u0C47\u0C24" };
var KOTA_CRAFT = { en: "Cross-stitch floral embroidery, crochet-lace hem", te: "\u0C15\u0C4D\u0C30\u0C3E\u0C38\u0C4D-\u0C38\u0C4D\u0C1F\u0C3F\u0C1A\u0C4D \u0C2A\u0C42\u0C32 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C32\u0C47\u0C38\u0C4D \u0C05\u0C02\u0C1A\u0C41" };
var MUL_FABRIC = { en: "Feather-light mul cotton", te: "\u0C17\u0C3E\u0C32\u0C02\u0C24 \u0C24\u0C47\u0C32\u0C3F\u0C15 \u0C2E\u0C32\u0C4D \u0C15\u0C3E\u0C1F\u0C28\u0C4D" };
var PRODUCTS = [
  /* ── Kota Doria — nine colourways (the brand's own range grid) ── */
  {
    id: "kota-rani-pink",
    sareeType: "kota-doria",
    colour: "pink",
    price: 3150,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("kota-rani-pink", ["01", "02"]),
    name: { en: "Rani Pink Kota Doria", te: "\u0C30\u0C3E\u0C23\u0C3F \u0C2A\u0C3F\u0C02\u0C15\u0C4D \u0C15\u0C4B\u0C1F\u0C3E \u0C21\u0C4B\u0C30\u0C3F\u0C2F\u0C3E" },
    desc: {
      en: "The signature rani pink of the kota range \u2014 rose vines in cross-stitch over a featherlight weave, edged in gold zari and pink lace, paired with a pink ikat blouse.",
      te: "\u0C30\u0C3E\u0C23\u0C3F \u0C2A\u0C3F\u0C02\u0C15\u0C4D \u0C15\u0C4B\u0C1F\u0C3E \u2014 \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C24\u0C40\u0C17\u0C32 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C2C\u0C02\u0C17\u0C3E\u0C30\u0C41 \u0C1C\u0C30\u0C40, \u0C2A\u0C3F\u0C02\u0C15\u0C4D \u0C32\u0C47\u0C38\u0C4D \u0C05\u0C02\u0C1A\u0C41, \u0C07\u0C15\u0C24\u0C4D \u0C1C\u0C3E\u0C15\u0C46\u0C1F\u0C4D\u200C\u0C24\u0C4B."
    },
    fabric: KOTA_FABRIC,
    craft: KOTA_CRAFT
  },
  {
    id: "kota-peach",
    sareeType: "kota-doria",
    colour: "orange",
    price: 3150,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("kota-peach", ["01", "02", "03"]),
    name: { en: "Peach Blossom Kota Doria", te: "\u0C2A\u0C40\u0C1A\u0C4D \u0C2C\u0C4D\u0C32\u0C3E\u0C38\u0C2E\u0C4D \u0C15\u0C4B\u0C1F\u0C3E \u0C21\u0C4B\u0C30\u0C3F\u0C2F\u0C3E" },
    desc: {
      en: "Warm peach kota strewn with rose sprays, hemmed in deep red lace \u2014 photographed with its floral blouse pairing.",
      te: "\u0C35\u0C46\u0C1A\u0C4D\u0C1A\u0C28\u0C3F \u0C2A\u0C40\u0C1A\u0C4D \u0C15\u0C4B\u0C1F\u0C3E \u2014 \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C2A\u0C42\u0C32\u0C41, \u0C0E\u0C30\u0C41\u0C2A\u0C41 \u0C32\u0C47\u0C38\u0C4D \u0C05\u0C02\u0C1A\u0C41, \u0C1C\u0C24 \u0C1C\u0C3E\u0C15\u0C46\u0C1F\u0C4D\u200C\u0C24\u0C4B."
    },
    fabric: KOTA_FABRIC,
    craft: KOTA_CRAFT
  },
  {
    id: "kota-lavender",
    sareeType: "kota-doria",
    colour: "purple",
    price: 3150,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("kota-lavender", ["01"]),
    name: { en: "Lavender Kota Doria", te: "\u0C32\u0C3E\u0C35\u0C46\u0C02\u0C21\u0C30\u0C4D \u0C15\u0C4B\u0C1F\u0C3E \u0C21\u0C4B\u0C30\u0C3F\u0C2F\u0C3E" },
    desc: {
      en: "A lilac kota carrying a violet garden border in cross-stitch, finished with deep purple lace.",
      te: "\u0C32\u0C3F\u0C32\u0C3E\u0C15\u0C4D \u0C15\u0C4B\u0C1F\u0C3E \u2014 \u0C0A\u0C26\u0C3E \u0C2A\u0C42\u0C32 \u0C05\u0C02\u0C1A\u0C41 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C2A\u0C30\u0C4D\u0C2A\u0C41\u0C32\u0C4D \u0C32\u0C47\u0C38\u0C4D."
    },
    fabric: KOTA_FABRIC,
    craft: KOTA_CRAFT
  },
  {
    id: "kota-pistachio",
    sareeType: "kota-doria",
    colour: "green",
    price: 3150,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("kota-pistachio", ["01", "02", "03"]),
    name: { en: "Pistachio Kota Doria", te: "\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C3E \u0C15\u0C4B\u0C1F\u0C3E \u0C21\u0C4B\u0C30\u0C3F\u0C2F\u0C3E" },
    desc: {
      en: "Pistachio green kota with pink rose clusters and a rose-pink lace hem \u2014 shown with its magenta blouse pairing.",
      te: "\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C3E \u0C15\u0C4B\u0C1F\u0C3E \u2014 \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C2A\u0C42\u0C32 \u0C17\u0C41\u0C24\u0C4D\u0C24\u0C41\u0C32\u0C41, \u0C2A\u0C3F\u0C02\u0C15\u0C4D \u0C32\u0C47\u0C38\u0C4D, \u0C2E\u0C46\u0C1C\u0C46\u0C02\u0C1F\u0C3E \u0C1C\u0C3E\u0C15\u0C46\u0C1F\u0C4D\u200C\u0C24\u0C4B."
    },
    fabric: KOTA_FABRIC,
    craft: KOTA_CRAFT
  },
  {
    id: "kota-salmon",
    sareeType: "kota-doria",
    colour: "pink",
    price: 3150,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("kota-salmon", ["01", "02", "03"]),
    name: { en: "Salmon Rose Kota Doria", te: "\u0C38\u0C3E\u0C32\u0C4D\u0C2E\u0C28\u0C4D \u0C30\u0C4B\u0C1C\u0C4D \u0C15\u0C4B\u0C1F\u0C3E \u0C21\u0C4B\u0C30\u0C3F\u0C2F\u0C3E" },
    desc: {
      en: "Salmon pink kota with tulip-and-rose embroidery, deep red lace, and a dark floral blouse pairing.",
      te: "\u0C38\u0C3E\u0C32\u0C4D\u0C2E\u0C28\u0C4D \u0C2A\u0C3F\u0C02\u0C15\u0C4D \u0C15\u0C4B\u0C1F\u0C3E \u2014 \u0C24\u0C41\u0C32\u0C3F\u0C2A\u0C4D-\u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C0E\u0C30\u0C41\u0C2A\u0C41 \u0C32\u0C47\u0C38\u0C4D."
    },
    fabric: KOTA_FABRIC,
    craft: KOTA_CRAFT
  },
  {
    id: "kota-red",
    sareeType: "kota-doria",
    colour: "red",
    price: 3150,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("kota-red", ["01", "02", "03"]),
    name: { en: "Crimson Kota Doria", te: "\u0C15\u0C4D\u0C30\u0C3F\u0C2E\u0C4D\u0C38\u0C28\u0C4D \u0C15\u0C4B\u0C1F\u0C3E \u0C21\u0C4B\u0C30\u0C3F\u0C2F\u0C3E" },
    desc: {
      en: "Deep crimson kota with tonal rose embroidery over a gold zari border and lace hem.",
      te: "\u0C2E\u0C41\u0C26\u0C41\u0C30\u0C41 \u0C0E\u0C30\u0C41\u0C2A\u0C41 \u0C15\u0C4B\u0C1F\u0C3E \u2014 \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C2C\u0C02\u0C17\u0C3E\u0C30\u0C41 \u0C1C\u0C30\u0C40 \u0C05\u0C02\u0C1A\u0C41."
    },
    fabric: KOTA_FABRIC,
    craft: KOTA_CRAFT
  },
  {
    id: "kota-black",
    sareeType: "kota-doria",
    colour: "black",
    price: 3150,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("kota-black", ["01", "02", "03"]),
    name: { en: "Midnight Black Kota Doria", te: "\u0C2E\u0C3F\u0C21\u0C4D\u200C\u0C28\u0C48\u0C1F\u0C4D \u0C2C\u0C4D\u0C32\u0C3E\u0C15\u0C4D \u0C15\u0C4B\u0C1F\u0C3E \u0C21\u0C4B\u0C30\u0C3F\u0C2F\u0C3E" },
    desc: {
      en: "Black kota lit by pink rose vines, silver zari, and a rose lace hem \u2014 with a pink rose-print blouse pairing.",
      te: "\u0C28\u0C32\u0C4D\u0C32 \u0C15\u0C4B\u0C1F\u0C3E \u2014 \u0C2A\u0C3F\u0C02\u0C15\u0C4D \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C24\u0C40\u0C17\u0C32\u0C41, \u0C35\u0C46\u0C02\u0C21\u0C3F \u0C1C\u0C30\u0C40, \u0C30\u0C4B\u0C1C\u0C4D \u0C32\u0C47\u0C38\u0C4D."
    },
    fabric: KOTA_FABRIC,
    craft: KOTA_CRAFT
  },
  {
    id: "kota-lemon",
    sareeType: "kota-doria",
    colour: "yellow",
    price: 3150,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("kota-lemon", ["01", "02", "03"]),
    name: { en: "Lemon Peacock Kota Doria", te: "\u0C32\u0C46\u0C2E\u0C28\u0C4D \u0C2A\u0C40\u0C15\u0C3E\u0C15\u0C4D \u0C15\u0C4B\u0C1F\u0C3E \u0C21\u0C4B\u0C30\u0C3F\u0C2F\u0C3E" },
    desc: {
      en: "Lemon yellow kota with an embroidered peacock-and-tree tableau and a white lace hem.",
      te: "\u0C32\u0C47\u0C24 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C15\u0C4B\u0C1F\u0C3E \u2014 \u0C28\u0C46\u0C2E\u0C32\u0C3F-\u0C1A\u0C46\u0C1F\u0C4D\u0C1F\u0C41 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C24\u0C46\u0C32\u0C4D\u0C32 \u0C32\u0C47\u0C38\u0C4D \u0C05\u0C02\u0C1A\u0C41."
    },
    fabric: KOTA_FABRIC,
    craft: KOTA_CRAFT
  },
  {
    id: "kota-dark-green",
    sareeType: "kota-doria",
    colour: "green",
    price: 3150,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: true,
    rating: null,
    reviews: [],
    ...media("kota-dark-green", ["01", "02"], ["video01"]),
    name: { en: "Forest Green Kota Doria", te: "\u0C2B\u0C3E\u0C30\u0C46\u0C38\u0C4D\u0C1F\u0C4D \u0C17\u0C4D\u0C30\u0C40\u0C28\u0C4D \u0C15\u0C4B\u0C1F\u0C3E \u0C21\u0C4B\u0C30\u0C3F\u0C2F\u0C3E" },
    desc: {
      en: "Forest green kota scattered with pink roses over gold zari and a rani lace hem.",
      te: "\u0C2E\u0C41\u0C26\u0C41\u0C30\u0C41 \u0C06\u0C15\u0C41\u0C2A\u0C1A\u0C4D\u0C1A \u0C15\u0C4B\u0C1F\u0C3E \u2014 \u0C2A\u0C3F\u0C02\u0C15\u0C4D \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40\u0C32\u0C41, \u0C1C\u0C30\u0C40, \u0C30\u0C3E\u0C23\u0C3F \u0C32\u0C47\u0C38\u0C4D."
    },
    fabric: KOTA_FABRIC,
    craft: KOTA_CRAFT
  },
  /* ── Lotus Embroidery ── */
  {
    id: "lotus-embroidery-green",
    sareeType: "lotus-embroidery",
    colour: "green",
    price: 2850,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: true,
    rating: null,
    reviews: [],
    ...media("lotus-embroidery-green", ["01", "02"], ["video01"]),
    name: { en: "Pistachio Lotus Embroidery", te: "\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C3E \u0C32\u0C4B\u0C1F\u0C38\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F" },
    desc: {
      en: "Pistachio mul cotton scattered with hand-embroidered magenta lotuses, styled with a magenta blouse and tasselled edge.",
      te: "\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C3E \u0C2E\u0C32\u0C4D \u0C15\u0C3E\u0C1F\u0C28\u0C4D\u200C\u0C2A\u0C48 \u0C2E\u0C46\u0C1C\u0C46\u0C02\u0C1F\u0C3E \u0C2A\u0C26\u0C4D\u0C2E\u0C3E\u0C32 \u0C1A\u0C47\u0C24\u0C3F \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C15\u0C41\u0C1A\u0C4D\u0C1A\u0C41\u0C32 \u0C05\u0C02\u0C1A\u0C41."
    },
    fabric: { en: "Soft mul cotton", te: "\u0C2E\u0C43\u0C26\u0C41\u0C35\u0C48\u0C28 \u0C2E\u0C32\u0C4D \u0C15\u0C3E\u0C1F\u0C28\u0C4D" },
    craft: { en: "Hand-embroidered lotus motifs, tasselled pallu", te: "\u0C1A\u0C47\u0C24\u0C3F \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F \u0C2A\u0C26\u0C4D\u0C2E\u0C3E\u0C32\u0C41, \u0C15\u0C41\u0C1A\u0C4D\u0C1A\u0C41\u0C32 \u0C2A\u0C32\u0C4D\u0C32\u0C41" }
  },
  /* ── Lotus Sequin ── */
  {
    id: "lotus-sequin-navy",
    sareeType: "lotus-sequin",
    colour: "blue",
    price: 3250,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: true,
    rating: null,
    reviews: [],
    ...media("lotus-sequin-navy", ["01", "02", "03"], ["video01"]),
    name: { en: "Navy Lotus Sequin", te: "\u0C28\u0C47\u0C35\u0C40 \u0C32\u0C4B\u0C1F\u0C38\u0C4D \u0C38\u0C40\u0C15\u0C4D\u0C35\u0C3F\u0C28\u0C4D" },
    desc: {
      en: "Navy drape blooming with multicolour lotus embroidery and sequin shimmer \u2014 paired with a sunshine yellow blouse.",
      te: "\u0C28\u0C47\u0C35\u0C40 \u0C1A\u0C40\u0C30\u0C2A\u0C48 \u0C30\u0C02\u0C17\u0C41\u0C32 \u0C32\u0C4B\u0C1F\u0C38\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C38\u0C40\u0C15\u0C4D\u0C35\u0C3F\u0C28\u0C4D \u0C2E\u0C46\u0C30\u0C41\u0C2A\u0C41 \u2014 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C1C\u0C3E\u0C15\u0C46\u0C1F\u0C4D\u200C\u0C24\u0C4B."
    },
    fabric: { en: "Soft mul cotton", te: "\u0C2E\u0C43\u0C26\u0C41\u0C35\u0C48\u0C28 \u0C2E\u0C32\u0C4D \u0C15\u0C3E\u0C1F\u0C28\u0C4D" },
    craft: { en: "Multicolour lotus embroidery with sequin work, tassels", te: "\u0C30\u0C02\u0C17\u0C41\u0C32 \u0C32\u0C4B\u0C1F\u0C38\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C38\u0C40\u0C15\u0C4D\u0C35\u0C3F\u0C28\u0C4D \u0C35\u0C30\u0C4D\u0C15\u0C4D" }
  },
  {
    id: "lotus-sequin-teal",
    sareeType: "lotus-sequin",
    colour: "green",
    price: 3250,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("lotus-sequin-teal", ["01"]),
    name: { en: "Teal Lotus Sequin", te: "\u0C1F\u0C40\u0C32\u0C4D \u0C32\u0C4B\u0C1F\u0C38\u0C4D \u0C38\u0C40\u0C15\u0C4D\u0C35\u0C3F\u0C28\u0C4D" },
    desc: {
      en: "Deep teal ground carrying rose-pink lotus embroidery with sequin light.",
      te: "\u0C2E\u0C41\u0C26\u0C41\u0C30\u0C41 \u0C1F\u0C40\u0C32\u0C4D\u200C\u0C2A\u0C48 \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C32\u0C4B\u0C1F\u0C38\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C38\u0C40\u0C15\u0C4D\u0C35\u0C3F\u0C28\u0C4D \u0C2E\u0C46\u0C30\u0C41\u0C2A\u0C41."
    },
    fabric: { en: "Soft mul cotton", te: "\u0C2E\u0C43\u0C26\u0C41\u0C35\u0C48\u0C28 \u0C2E\u0C32\u0C4D \u0C15\u0C3E\u0C1F\u0C28\u0C4D" },
    craft: { en: "Lotus embroidery with sequin work", te: "\u0C32\u0C4B\u0C1F\u0C38\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C38\u0C40\u0C15\u0C4D\u0C35\u0C3F\u0C28\u0C4D \u0C35\u0C30\u0C4D\u0C15\u0C4D" }
  },
  /* ── Tulip Mul Cotton ── */
  {
    id: "tulip-sky-blue",
    sareeType: "tulip-mul-cotton",
    colour: "blue",
    price: 2750,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("tulip-sky-blue", ["01", "02", "03"]),
    name: { en: "Sky Blue Tulip Mul", te: "\u0C38\u0C4D\u0C15\u0C48 \u0C2C\u0C4D\u0C32\u0C42 \u0C24\u0C41\u0C32\u0C3F\u0C2A\u0C4D \u0C2E\u0C32\u0C4D" },
    desc: {
      en: "Sky blue mul with violet tulip embroidery and teal tassels \u2014 photographed in the SIAARA studio arch.",
      te: "\u0C38\u0C4D\u0C15\u0C48 \u0C2C\u0C4D\u0C32\u0C42 \u0C2E\u0C32\u0C4D \u2014 \u0C0A\u0C26\u0C3E \u0C24\u0C41\u0C32\u0C3F\u0C2A\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C1F\u0C40\u0C32\u0C4D \u0C15\u0C41\u0C1A\u0C4D\u0C1A\u0C41\u0C32\u0C41."
    },
    fabric: MUL_FABRIC,
    craft: { en: "Tulip embroidery, tasselled edge", te: "\u0C24\u0C41\u0C32\u0C3F\u0C2A\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C15\u0C41\u0C1A\u0C4D\u0C1A\u0C41\u0C32 \u0C05\u0C02\u0C1A\u0C41" }
  },
  {
    id: "tulip-sage",
    sareeType: "tulip-mul-cotton",
    colour: "green",
    price: 2750,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: true,
    rating: null,
    reviews: [],
    ...media("tulip-sage", ["01", "02"], ["video01"]),
    name: { en: "Sage Tulip Mul", te: "\u0C38\u0C47\u0C1C\u0C4D \u0C24\u0C41\u0C32\u0C3F\u0C2A\u0C4D \u0C2E\u0C32\u0C4D" },
    desc: {
      en: "Sage green mul with quiet tulip motifs and teal tassels, draped in the SIAARA studio arch.",
      te: "\u0C38\u0C47\u0C1C\u0C4D \u0C17\u0C4D\u0C30\u0C40\u0C28\u0C4D \u0C2E\u0C32\u0C4D \u2014 \u0C24\u0C41\u0C32\u0C3F\u0C2A\u0C4D \u0C05\u0C32\u0C4D\u0C32\u0C3F\u0C15\u0C32\u0C41, \u0C1F\u0C40\u0C32\u0C4D \u0C15\u0C41\u0C1A\u0C4D\u0C1A\u0C41\u0C32\u0C41."
    },
    fabric: MUL_FABRIC,
    craft: { en: "Tulip embroidery, tasselled edge", te: "\u0C24\u0C41\u0C32\u0C3F\u0C2A\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C15\u0C41\u0C1A\u0C4D\u0C1A\u0C41\u0C32 \u0C05\u0C02\u0C1A\u0C41" }
  },
  /* ── Sunflower Mul Cotton ── */
  {
    id: "sunflower-red",
    sareeType: "sunflower-mul-cotton",
    colour: "red",
    price: 2750,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: true,
    rating: null,
    reviews: [],
    ...media("sunflower-red", ["01", "02", "03"], ["video01", "video02"]),
    name: { en: "Scarlet Sunflower Mul", te: "\u0C38\u0C4D\u0C15\u0C3E\u0C30\u0C4D\u0C32\u0C46\u0C1F\u0C4D \u0C38\u0C28\u0C4D\u200C\u0C2B\u0C4D\u0C32\u0C35\u0C30\u0C4D \u0C2E\u0C32\u0C4D" },
    desc: {
      en: "Scarlet mul cotton blooming with embroidered sunflowers, finished with tassels \u2014 shown draped and styled.",
      te: "\u0C0E\u0C30\u0C41\u0C2A\u0C41 \u0C2E\u0C32\u0C4D \u0C15\u0C3E\u0C1F\u0C28\u0C4D\u200C\u0C2A\u0C48 \u0C38\u0C28\u0C4D\u200C\u0C2B\u0C4D\u0C32\u0C35\u0C30\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C15\u0C41\u0C1A\u0C4D\u0C1A\u0C41\u0C32 \u0C05\u0C02\u0C1A\u0C41."
    },
    fabric: MUL_FABRIC,
    craft: { en: "Sunflower embroidery, tasselled pallu", te: "\u0C38\u0C28\u0C4D\u200C\u0C2B\u0C4D\u0C32\u0C35\u0C30\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C15\u0C41\u0C1A\u0C4D\u0C1A\u0C41\u0C32 \u0C2A\u0C32\u0C4D\u0C32\u0C41" }
  },
  {
    id: "sunflower-sky-blue",
    sareeType: "sunflower-mul-cotton",
    colour: "blue",
    price: 2750,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("sunflower-sky-blue", ["01", "02"]),
    name: { en: "Sky Sunflower Mul", te: "\u0C38\u0C4D\u0C15\u0C48 \u0C38\u0C28\u0C4D\u200C\u0C2B\u0C4D\u0C32\u0C35\u0C30\u0C4D \u0C2E\u0C32\u0C4D" },
    desc: {
      en: "Sky blue mul carrying golden sunflower embroidery \u2014 worn with a navy blouse.",
      te: "\u0C38\u0C4D\u0C15\u0C48 \u0C2C\u0C4D\u0C32\u0C42 \u0C2E\u0C32\u0C4D\u200C\u0C2A\u0C48 \u0C2C\u0C02\u0C17\u0C3E\u0C30\u0C41 \u0C38\u0C28\u0C4D\u200C\u0C2B\u0C4D\u0C32\u0C35\u0C30\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F."
    },
    fabric: MUL_FABRIC,
    craft: { en: "Sunflower embroidery, tasselled pallu", te: "\u0C38\u0C28\u0C4D\u200C\u0C2B\u0C4D\u0C32\u0C35\u0C30\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C15\u0C41\u0C1A\u0C4D\u0C1A\u0C41\u0C32 \u0C2A\u0C32\u0C4D\u0C32\u0C41" }
  },
  {
    id: "sunflower-pink",
    sareeType: "sunflower-mul-cotton",
    colour: "pink",
    price: 2750,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("sunflower-pink", ["01"]),
    name: { en: "Rose Sunflower Mul", te: "\u0C30\u0C4B\u0C1C\u0C4D \u0C38\u0C28\u0C4D\u200C\u0C2B\u0C4D\u0C32\u0C35\u0C30\u0C4D \u0C2E\u0C32\u0C4D" },
    desc: {
      en: "Rose pink mul with sunflower embroidery, photographed with its sky and scarlet sisters.",
      te: "\u0C30\u0C4B\u0C1C\u0C4D \u0C2A\u0C3F\u0C02\u0C15\u0C4D \u0C2E\u0C32\u0C4D \u2014 \u0C38\u0C28\u0C4D\u200C\u0C2B\u0C4D\u0C32\u0C35\u0C30\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F."
    },
    fabric: MUL_FABRIC,
    craft: { en: "Sunflower embroidery, tasselled pallu", te: "\u0C38\u0C28\u0C4D\u200C\u0C2B\u0C4D\u0C32\u0C35\u0C30\u0C4D \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F, \u0C15\u0C41\u0C1A\u0C4D\u0C1A\u0C41\u0C32 \u0C2A\u0C32\u0C4D\u0C32\u0C41" }
  },
  /* ── Partywear ── */
  {
    id: "partywear-lime",
    sareeType: "partywear",
    colour: "green",
    price: 3650,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: true,
    rating: null,
    reviews: [],
    ...media("partywear-lime", ["01", "02"], ["video01"]),
    name: { en: "Lime Blossom Partywear", te: "\u0C32\u0C48\u0C2E\u0C4D \u0C2C\u0C4D\u0C32\u0C3E\u0C38\u0C2E\u0C4D \u0C2A\u0C3E\u0C30\u0C4D\u0C1F\u0C40\u0C35\u0C47\u0C30\u0C4D" },
    desc: {
      en: "Lime crush chiffon with a bold multicolour embroidered garden border and scalloped hem.",
      te: "\u0C32\u0C48\u0C2E\u0C4D \u0C37\u0C3F\u0C2B\u0C3E\u0C28\u0C4D \u2014 \u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2A\u0C42\u0C32 \u0C05\u0C02\u0C1A\u0C41, \u0C38\u0C4D\u0C15\u0C3E\u0C32\u0C2A\u0C4D \u0C39\u0C46\u0C2E\u0C4D."
    },
    fabric: { en: "Crush chiffon", te: "\u0C15\u0C4D\u0C30\u0C37\u0C4D \u0C37\u0C3F\u0C2B\u0C3E\u0C28\u0C4D" },
    craft: { en: "Multicolour floral embroidered border, scalloped hem", te: "\u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2A\u0C42\u0C32 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F \u0C05\u0C02\u0C1A\u0C41" }
  },
  {
    id: "partywear-navy",
    sareeType: "partywear",
    colour: "blue",
    price: 3650,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("partywear-navy", ["01"]),
    name: { en: "Navy Bloom Partywear", te: "\u0C28\u0C47\u0C35\u0C40 \u0C2C\u0C4D\u0C32\u0C42\u0C2E\u0C4D \u0C2A\u0C3E\u0C30\u0C4D\u0C1F\u0C40\u0C35\u0C47\u0C30\u0C4D" },
    desc: {
      en: "Navy crush chiffon carrying a vivid embroidered garden border.",
      te: "\u0C28\u0C47\u0C35\u0C40 \u0C37\u0C3F\u0C2B\u0C3E\u0C28\u0C4D \u2014 \u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2A\u0C42\u0C32 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F \u0C05\u0C02\u0C1A\u0C41."
    },
    fabric: { en: "Crush chiffon", te: "\u0C15\u0C4D\u0C30\u0C37\u0C4D \u0C37\u0C3F\u0C2B\u0C3E\u0C28\u0C4D" },
    craft: { en: "Multicolour floral embroidered border, scalloped hem", te: "\u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2A\u0C42\u0C32 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F \u0C05\u0C02\u0C1A\u0C41" }
  },
  {
    id: "partywear-rose",
    sareeType: "partywear",
    colour: "pink",
    price: 3650,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("partywear-rose", ["01"]),
    name: { en: "Rose Bloom Partywear", te: "\u0C30\u0C4B\u0C1C\u0C4D \u0C2C\u0C4D\u0C32\u0C42\u0C2E\u0C4D \u0C2A\u0C3E\u0C30\u0C4D\u0C1F\u0C40\u0C35\u0C47\u0C30\u0C4D" },
    desc: {
      en: "Rose pink crush chiffon with the signature multicolour embroidered border.",
      te: "\u0C30\u0C4B\u0C1C\u0C4D \u0C2A\u0C3F\u0C02\u0C15\u0C4D \u0C37\u0C3F\u0C2B\u0C3E\u0C28\u0C4D \u2014 \u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2A\u0C42\u0C32 \u0C05\u0C02\u0C1A\u0C41."
    },
    fabric: { en: "Crush chiffon", te: "\u0C15\u0C4D\u0C30\u0C37\u0C4D \u0C37\u0C3F\u0C2B\u0C3E\u0C28\u0C4D" },
    craft: { en: "Multicolour floral embroidered border, scalloped hem", te: "\u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2A\u0C42\u0C32 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F \u0C05\u0C02\u0C1A\u0C41" }
  },
  {
    id: "partywear-sage",
    sareeType: "partywear",
    colour: "green",
    price: 3650,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("partywear-sage", ["01"]),
    name: { en: "Sage Bloom Partywear", te: "\u0C38\u0C47\u0C1C\u0C4D \u0C2C\u0C4D\u0C32\u0C42\u0C2E\u0C4D \u0C2A\u0C3E\u0C30\u0C4D\u0C1F\u0C40\u0C35\u0C47\u0C30\u0C4D" },
    desc: {
      en: "Sage green crush chiffon with a garden of embroidered blooms along the border.",
      te: "\u0C38\u0C47\u0C1C\u0C4D \u0C37\u0C3F\u0C2B\u0C3E\u0C28\u0C4D \u2014 \u0C2A\u0C42\u0C32 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F \u0C05\u0C02\u0C1A\u0C41."
    },
    fabric: { en: "Crush chiffon", te: "\u0C15\u0C4D\u0C30\u0C37\u0C4D \u0C37\u0C3F\u0C2B\u0C3E\u0C28\u0C4D" },
    craft: { en: "Multicolour floral embroidered border, scalloped hem", te: "\u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2A\u0C42\u0C32 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F \u0C05\u0C02\u0C1A\u0C41" }
  },
  {
    id: "partywear-lilac",
    sareeType: "partywear",
    colour: "purple",
    price: 3650,
    priceConfirmed: false,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("partywear-lilac", ["01"]),
    name: { en: "Lilac Bloom Partywear", te: "\u0C32\u0C3F\u0C32\u0C3E\u0C15\u0C4D \u0C2C\u0C4D\u0C32\u0C42\u0C2E\u0C4D \u0C2A\u0C3E\u0C30\u0C4D\u0C1F\u0C40\u0C35\u0C47\u0C30\u0C4D" },
    desc: {
      en: "Lilac crush chiffon with the multicolour embroidered garden border.",
      te: "\u0C32\u0C3F\u0C32\u0C3E\u0C15\u0C4D \u0C37\u0C3F\u0C2B\u0C3E\u0C28\u0C4D \u2014 \u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2A\u0C42\u0C32 \u0C05\u0C02\u0C1A\u0C41."
    },
    fabric: { en: "Crush chiffon", te: "\u0C15\u0C4D\u0C30\u0C37\u0C4D \u0C37\u0C3F\u0C2B\u0C3E\u0C28\u0C4D" },
    craft: { en: "Multicolour floral embroidered border, scalloped hem", te: "\u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2A\u0C42\u0C32 \u0C15\u0C41\u0C1F\u0C4D\u0C1F\u0C41\u0C2A\u0C28\u0C3F \u0C05\u0C02\u0C1A\u0C41" }
  },
  /* ── Mangalagiri (price ₹3,400 — stated in the brand's own video) ── */
  {
    id: "mangalagiri-blush",
    sareeType: "mangalagiri",
    colour: "pink",
    price: 3400,
    priceConfirmed: true,
    availability: "to-order",
    newArrival: true,
    bestSeller: true,
    rating: null,
    reviews: [],
    ...media("mangalagiri-blush", ["01", "02", "03"], ["video01"]),
    name: { en: "Blush Garden Mangalagiri", te: "\u0C2C\u0C4D\u0C32\u0C37\u0C4D \u0C17\u0C3E\u0C30\u0C4D\u0C21\u0C46\u0C28\u0C4D \u0C2E\u0C02\u0C17\u0C33\u0C17\u0C3F\u0C30\u0C3F" },
    desc: {
      en: "Blush pink silk-finish Mangalagiri in garden florals, edged with a teal scalloped border \u2014 worn with a teal blouse.",
      te: "\u0C2C\u0C4D\u0C32\u0C37\u0C4D \u0C2A\u0C3F\u0C02\u0C15\u0C4D \u0C2E\u0C02\u0C17\u0C33\u0C17\u0C3F\u0C30\u0C3F \u2014 \u0C2A\u0C42\u0C32 \u0C2A\u0C4D\u0C30\u0C3F\u0C02\u0C1F\u0C4D, \u0C1F\u0C40\u0C32\u0C4D \u0C38\u0C4D\u0C15\u0C3E\u0C32\u0C2A\u0C4D \u0C05\u0C02\u0C1A\u0C41."
    },
    fabric: { en: "Silk-finish Mangalagiri weave", te: "\u0C38\u0C3F\u0C32\u0C4D\u0C15\u0C4D-\u0C2B\u0C3F\u0C28\u0C3F\u0C37\u0C4D \u0C2E\u0C02\u0C17\u0C33\u0C17\u0C3F\u0C30\u0C3F \u0C28\u0C47\u0C24" },
    craft: { en: "Garden floral print, scalloped border", te: "\u0C2A\u0C42\u0C32 \u0C2A\u0C4D\u0C30\u0C3F\u0C02\u0C1F\u0C4D, \u0C38\u0C4D\u0C15\u0C3E\u0C32\u0C2A\u0C4D \u0C05\u0C02\u0C1A\u0C41" }
  },
  {
    id: "mangalagiri-rose-green",
    sareeType: "mangalagiri",
    colour: "pink",
    price: 3400,
    priceConfirmed: true,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("mangalagiri-rose-green", ["01", "02"]),
    name: { en: "Rose & Fern Mangalagiri", te: "\u0C30\u0C4B\u0C1C\u0C4D & \u0C2B\u0C46\u0C30\u0C4D\u0C28\u0C4D \u0C2E\u0C02\u0C17\u0C33\u0C17\u0C3F\u0C30\u0C3F" },
    desc: {
      en: "A rose pink drape meeting a fern green floral border \u2014 a two-tone Mangalagiri pairing.",
      te: "\u0C30\u0C4B\u0C1C\u0C4D \u0C2A\u0C3F\u0C02\u0C15\u0C4D + \u0C2B\u0C46\u0C30\u0C4D\u0C28\u0C4D \u0C17\u0C4D\u0C30\u0C40\u0C28\u0C4D \u0C2A\u0C42\u0C32 \u0C05\u0C02\u0C1A\u0C41 \u2014 \u0C30\u0C46\u0C02\u0C21\u0C41 \u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2E\u0C02\u0C17\u0C33\u0C17\u0C3F\u0C30\u0C3F."
    },
    fabric: { en: "Silk-finish Mangalagiri weave", te: "\u0C38\u0C3F\u0C32\u0C4D\u0C15\u0C4D-\u0C2B\u0C3F\u0C28\u0C3F\u0C37\u0C4D \u0C2E\u0C02\u0C17\u0C33\u0C17\u0C3F\u0C30\u0C3F \u0C28\u0C47\u0C24" },
    craft: { en: "Garden floral print, scalloped border", te: "\u0C2A\u0C42\u0C32 \u0C2A\u0C4D\u0C30\u0C3F\u0C02\u0C1F\u0C4D, \u0C38\u0C4D\u0C15\u0C3E\u0C32\u0C2A\u0C4D \u0C05\u0C02\u0C1A\u0C41" }
  },
  {
    id: "mangalagiri-blue",
    sareeType: "mangalagiri",
    colour: "blue",
    price: 3400,
    priceConfirmed: true,
    availability: "to-order",
    newArrival: true,
    bestSeller: false,
    rating: null,
    reviews: [],
    ...media("mangalagiri-blue", ["01"]),
    name: { en: "Sky & Sunshine Mangalagiri", te: "\u0C38\u0C4D\u0C15\u0C48 & \u0C38\u0C28\u0C4D\u200C\u0C37\u0C48\u0C28\u0C4D \u0C2E\u0C02\u0C17\u0C33\u0C17\u0C3F\u0C30\u0C3F" },
    desc: {
      en: "Sky blue florals meeting a sunshine yellow border \u2014 a fresh two-tone Mangalagiri.",
      te: "\u0C38\u0C4D\u0C15\u0C48 \u0C2C\u0C4D\u0C32\u0C42 \u0C2A\u0C42\u0C32\u0C41, \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C05\u0C02\u0C1A\u0C41 \u2014 \u0C30\u0C46\u0C02\u0C21\u0C41 \u0C30\u0C02\u0C17\u0C41\u0C32 \u0C2E\u0C02\u0C17\u0C33\u0C17\u0C3F\u0C30\u0C3F."
    },
    fabric: { en: "Silk-finish Mangalagiri weave", te: "\u0C38\u0C3F\u0C32\u0C4D\u0C15\u0C4D-\u0C2B\u0C3F\u0C28\u0C3F\u0C37\u0C4D \u0C2E\u0C02\u0C17\u0C33\u0C17\u0C3F\u0C30\u0C3F \u0C28\u0C47\u0C24" },
    craft: { en: "Garden floral print, scalloped border", te: "\u0C2A\u0C42\u0C32 \u0C2A\u0C4D\u0C30\u0C3F\u0C02\u0C1F\u0C4D, \u0C38\u0C4D\u0C15\u0C3E\u0C32\u0C2A\u0C4D \u0C05\u0C02\u0C1A\u0C41" }
  }
];
for (const p of PRODUCTS) p.slug = p.id;
var COLOUR_ORDER = ["red", "pink", "orange", "yellow", "green", "blue", "purple", "black", "neutrals"];
var COLOURS = COLOUR_ORDER.filter((c) => PRODUCTS.some((p) => p.colour === c));
function typeByKey(key) {
  return TYPES.find((t2) => t2.key === key) || null;
}
function searchProducts(query) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  return PRODUCTS.filter((p) => {
    const type = typeByKey(p.sareeType);
    return p.name.en.toLowerCase().includes(q) || p.name.te.includes(q) || p.colour.includes(q) || p.sareeType.replace(/-/g, " ").includes(q) || type && (type.name.en.toLowerCase().includes(q) || type.name.te.includes(q)) || p.desc.en.toLowerCase().includes(q);
  });
}
function formatPrice(n) {
  return "\u20B9" + n.toLocaleString("en-IN");
}

// source-references/siaara-main/js/search.js
function initSearch() {
  const overlay = document.createElement("div");
  overlay.id = "searchOverlay";
  overlay.setAttribute("aria-hidden", "true");
  overlay.style.visibility = "hidden";
  overlay.innerHTML = `
    <button class="mm-close" aria-label="Close search">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
    </button>
    <div class="so-inner">
      <label class="so-field">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.2" stroke="currentColor" stroke-width="1.4"/><path d="m15.2 15.2 4.6 4.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
        <input id="soInput" type="search" autocomplete="off" data-i18n-ph="com.searchPh" placeholder="Search sarees, colours, collections\u2026" aria-label="Search">
      </label>
      <ul id="soResults"></ul>
    </div>`;
  document.body.appendChild(overlay);
  const input = overlay.querySelector("#soInput");
  const list = overlay.querySelector("#soResults");
  const open = () => {
    overlay.style.visibility = "";
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
    setTimeout(() => input.focus(), 140);
  };
  const close = () => {
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
    setTimeout(() => {
      if (!overlay.classList.contains("is-open")) overlay.style.visibility = "hidden";
    }, 500);
  };
  overlay.querySelector(".mm-close").addEventListener("click", close);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("is-open")) close();
  });
  document.querySelectorAll(".search-btn").forEach((b) => b.addEventListener("click", open));
  const render = () => {
    const L = getLang();
    const q = input.value;
    const results = searchProducts(q).slice(0, 8);
    if (results.length) {
      list.innerHTML = results.map((p) => {
        const type = typeByKey(p.sareeType);
        return `
        <li><a href="product.html?p=${p.slug}">
          <img src="${p.cards[0]}" alt="" loading="lazy">
          <span class="so-main">
            <span class="so-name">${p.name[L]}</span>
            <span class="so-type">${type ? type.name[L] : ""}</span>
          </span>
          <span class="so-price">${formatPrice(p.price)}</span>
        </a></li>`;
      }).join("");
    } else if (q.trim().length >= 2) {
      list.innerHTML = `<li class="so-none">${t("com.noResults")}</li>`;
    } else {
      list.innerHTML = "";
    }
  };
  input.addEventListener("input", render);
  document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => {
    if (overlay.classList.contains("is-open")) render();
  }));
}

// source-references/siaara-main/js/trail.js
var KEY = "siaara-trail";
var here = () => location.pathname.replace(/^\//, "") + location.search;
function read2() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}
function write(t2) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(t2.slice(-40)));
  } catch {
  }
}
function trackPage() {
  const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  const type = nav ? nav.type : "navigate";
  let t2 = read2();
  const cur = here();
  if (type === "back_forward") {
    const i = t2.lastIndexOf(cur);
    if (i >= 0) t2 = t2.slice(0, i + 1);
    else t2.push(cur);
  } else if (t2[t2.length - 1] !== cur) {
    t2.push(cur);
  }
  write(t2);
}

// source-references/siaara-main/js/main.js
function ssGet(key) {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}
function ssSet(key, value) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
  }
}
function navigationType() {
  const e = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  return e ? e.type : "navigate";
}
function boot() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches || new URLSearchParams(location.search).has("static");
  const navType = navigationType();
  const returning = ssGet("siaara-intro-seen") === "1" && navType !== "reload";
  ssSet("siaara-intro-seen", "1");
  if (navType === "reload" && location.hash) {
    history.replaceState(null, "", location.pathname + location.search);
  }
  trackPage();
  const settled = reduced || returning;
  renderSection2();
  renderSection3();
  renderSection4();
  renderSection5();
  initI18n();
  initSmoothScroll(reduced, !returning);
  initSection2(settled);
  initSection3(settled);
  initSection4(settled);
  initSection5(settled);
  initContactSection(settled);
  startIntro(returning && !reduced);
  if (!settled) armRevealWatchdog();
  if (returning && navType === "back_forward" && !location.hash) {
    const y = parseFloat(ssGet("siaara-index-scroll") || "0");
    if (y > 0) {
      const jump = () => {
        if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
        else window.scrollTo(0, y);
      };
      jump();
      setTimeout(jump, 80);
    }
  }
  window.addEventListener("pagehide", () => {
    ssSet("siaara-index-scroll", String(Math.round(window.scrollY)));
  });
  initNavigation();
  initMobileMenu();
  initHeaderState();
  initSearch();
  syncBadges();
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) closeMenu();
    syncBadges();
  });
}
function scrollToTarget(sel, immediate = false) {
  const target = document.querySelector(sel);
  if (!target) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(target, immediate ? { immediate: true, force: true } : { duration: 1.5 });
  } else {
    target.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
  setTimeout(() => {
    const r = target.getBoundingClientRect();
    if (Math.abs(r.top) > window.innerHeight) target.scrollIntoView();
  }, 1700);
}
function initNavigation() {
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[data-goto], .nav-link[href^="#"], .mm-link[href^="#"]');
    if (!link) return;
    const sel = link.dataset.goto || link.getAttribute("href");
    if (!sel || !sel.startsWith("#") || !document.querySelector(sel)) return;
    e.preventDefault();
    closeMenu();
    const nextHash = sel === "#hero" ? "" : sel;
    if (nextHash !== location.hash) {
      history.pushState(null, "", nextHash || location.pathname + location.search);
    }
    scrollToTarget(sel);
  });
  window.addEventListener("popstate", () => {
    if (!(window.__introState && window.__introState() === "done")) return;
    const sel = location.hash && document.querySelector(location.hash) ? location.hash : "#hero";
    scrollToTarget(sel);
  });
  if (location.hash && document.querySelector(location.hash)) {
    const toHash = setInterval(() => {
      if (window.__introState && window.__introState() === "done") {
        clearInterval(toHash);
        scrollToTarget(location.hash, true);
      }
    }, 400);
  }
}
var menuOpen = false;
function openMenu() {
  if (menuOpen) return;
  menuOpen = true;
  const menu = document.getElementById("mobileMenu");
  document.body.classList.add("menu-open");
  if (window.__lenis) window.__lenis.stop();
  menu.style.visibility = "";
  menu.classList.add("is-open");
  menu.setAttribute("aria-hidden", "false");
}
function closeMenu() {
  if (!menuOpen) return;
  menuOpen = false;
  const menu = document.getElementById("mobileMenu");
  document.body.classList.remove("menu-open");
  if (window.__lenis && window.__introState && window.__introState() === "done") {
    window.__lenis.start();
  }
  menu.classList.remove("is-open");
  menu.setAttribute("aria-hidden", "true");
  setTimeout(() => {
    if (!menuOpen) menu.style.visibility = "hidden";
  }, 500);
}
function initMobileMenu() {
  document.querySelectorAll(".menu-btn").forEach((b) => b.addEventListener("click", openMenu));
  document.querySelector(".mm-close").addEventListener("click", closeMenu);
  document.querySelectorAll('.mm-link:not([href^="#"])').forEach((a) => a.addEventListener("click", closeMenu));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}
function initHeaderState() {
  const check = () => {
    document.body.classList.toggle(
      "past-hero",
      window.scrollY > window.innerHeight * 0.82
    );
  };
  window.addEventListener("scroll", check, { passive: true });
  setInterval(check, 600);
  check();
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
//# sourceMappingURL=/p/siaara-main/_build/module-index.html-0.js.map
