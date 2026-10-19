/* ═══════════════════════════════════════════════════════════════
   CHAPTER II — THE RIDE THROUGH HELL
   A scroll-directed cinematic sequence.

   The 8-second dolly-out footage is never played: the visitor's
   scroll IS the projector. Scroll maps to a smoothed progress
   value that scrubs the video (blob-loaded so every seek is
   instant), and the same progress — plus scroll velocity —
   drives the environment: heat distortion, radial speed-blur,
   ember density, edge fire, and a warming grade that all rise
   as the Rider is revealed. Everything is a pure function of
   progress, so scrubbing backward rewinds the world exactly.

   Modular: swap `videoSrc`/`crop`/`captions` in the config and
   the interaction logic is untouched.
   ═══════════════════════════════════════════════════════════════ */

import { createGL, buildProgram, QUAD_VERT, bindFullscreenTriangle, NOISE_GLSL } from "./gl.js";

const CONFIG = {
  /* "1st video phase 2 .mov" (HEVC, unseekable in-browser) transcoded to a
     scrub-optimized H.264 — dense keyframes, faststart — same frames exactly */
  videoSrc: "assets/video/ride.mp4",
  vidW: 1180,
  vidH: 488,                       /* anamorphic 2.42:1 chase footage */
  crop: { u0: 0, v0: 0, u1: 1, v1: 1 },
  focus: { x: 0.47, y: 0.5 },      /* the bike, in cropped-frame uv   */
  anchor: { x: 0.5, y: 0.5 },
  entry: 0.05,                     /* scroll fraction fading in       */
  exit: 0.94,                      /* scroll fraction fading out      */
};

const FRAG = `#version 300 es
precision highp float;

uniform sampler2D u_tex;       /* newest decoded frame            */
uniform sampler2D u_prev;      /* the frame shown before it       */
uniform float u_blend;         /* micro-dissolve between the two  */
uniform vec2  u_res;
uniform float u_time;
uniform vec4  u_box;        /* frame rect in screen uv, y up */
uniform vec4  u_crop;
uniform float u_p;          /* sequence progress 0..1        */
uniform float u_vel;        /* smoothed scroll velocity      */
uniform vec2  u_cursor;     /* screen uv, y up               */
uniform float u_fade;       /* master exposure               */
uniform float u_fx;         /* 0 = reduced motion            */

in vec2 v_uv;
out vec4 outColor;

${NOISE_GLSL}

vec3 fireRamp(float x){
  x = clamp(x, 0.0, 1.0);
  vec3 c = mix(vec3(0.02, 0.005, 0.0), vec3(0.29, 0.04, 0.01), smoothstep(0.00, 0.25, x));
  c = mix(c, vec3(0.80, 0.18, 0.02), smoothstep(0.22, 0.52, x));
  c = mix(c, vec3(1.00, 0.48, 0.08), smoothstep(0.48, 0.78, x));
  c = mix(c, vec3(1.00, 0.86, 0.55), smoothstep(0.76, 1.00, x));
  return c;
}

vec3 frame(vec2 uv){
  vec2 luv = (uv - u_box.xy) / (u_box.zw - u_box.xy);
  vec2 cl = clamp(vec2(luv.x, 1.0 - luv.y), 0.0, 1.0);
  vec2 vuv = vec2(mix(u_crop.x, u_crop.z, cl.x), mix(u_crop.y, u_crop.w, cl.y));
  /* consecutive frames micro-dissolve instead of popping */
  return mix(texture(u_prev, vuv).rgb, texture(u_tex, vuv).rgb, u_blend);
}

void main(){
  float aspect = u_res.x / u_res.y;
  vec2 uv = v_uv;
  vec2 pa = vec2(uv.x * aspect, uv.y);
  float t = u_time;
  float spd = clamp(abs(u_vel) * 10.0, 0.0, 1.0);

  /* gentle camera drift toward the cursor — the world leans with you */
  uv += (u_cursor - 0.5) * vec2(0.012, 0.008) * u_fx;

  /* ── heat shimmer: atmospheric, at the edges only — the subject
        at frame centre stays perfectly sharp ── */
  float edgeMask = smoothstep(0.18, 0.6, length((uv - vec2(0.5, 0.48)) * vec2(aspect, 1.0)));
  float amp = (0.0012 + 0.004 * u_p + 0.003 * spd) * edgeMask * u_fx;
  vec2 warp = vec2(
    fbm3(pa * 5.0 + vec2(t * 0.9, -t * 1.7)),
    fbm3(pa * 5.0 + vec2(7.3, -t * 2.1))
  ) - 0.5;
  amp *= 0.6 + 0.8 * (1.0 - uv.y);   /* heat pools low in the frame */
  vec2 duv = uv + warp * amp;

  /* ── a whisper of directional smear, only at real speed ── */
  vec2 dir = (duv - vec2(0.5, 0.48)) * spd * spd * 0.016 * u_fx;
  vec3 col = frame(duv) * 0.62
           + frame(duv - dir) * 0.26
           + frame(duv - dir * 2.0) * 0.12;

  /* ── grade: contrast and furnace warmth rise with progress ── */
  vec3 graded = pow(col, vec3(1.18)) * vec3(1.10, 0.97, 0.86) * 1.12;
  col = mix(col, graded, 0.35 + 0.45 * u_p);
  col *= 0.97 + 0.03 * sin(t * 11.0 + fbm3(vec2(t * 0.6, 0.0)) * 6.0);

  /* ── edge fire: hell licks into the frame as the ride deepens ── */
  float ed = min(min(uv.x, 1.0 - uv.x) * 1.4, uv.y * 1.1);
  float fn = fbm3(vec2(pa.x * 3.0, pa.y * 1.4 - t * 1.6));
  float lick = smoothstep(0.30, 0.0, ed) * fn * u_p;
  col += fireRamp(lick * 1.25) * lick * 0.9 * u_fx;

  /* ── embers streaming past, thicker and faster the deeper you go ── */
  float rate = 1.4 + spd * 5.0;
  vec2 eg = vec2(uv.x * 34.0 * aspect + (u_cursor.x - 0.5) * 2.0,
                 uv.y * 20.0 - t * rate);
  float th = 0.9975 - u_p * 0.0045;
  float em = step(th, vnoise(floor(eg) + 0.5));
  float tw = 0.5 + 0.5 * sin(t * 4.0 + hash21(floor(eg)) * 40.0);
  col += vec3(1.0, 0.5, 0.16) * em * tw * (0.35 + 0.65 * u_p) * u_fx;

  /* ── breathing vignette — present, never muddy ── */
  vec2 vc = (uv - 0.5) * vec2(aspect, 1.15);
  float vig = 1.0 - smoothstep(0.62, 1.32 - 0.12 * u_p, length(vc));
  col *= 0.52 + 0.48 * vig;

  outColor = vec4(col * u_fade, 1.0);
}`;

export class Ride {
  constructor(section, { reduced = false } = {}) {
    this.section = section;
    this.canvas = section.querySelector("#ride-canvas");
    this.caps = [...section.querySelectorAll(".cap")].map((el) => ({
      el,
      a: parseFloat(el.dataset.a),
      b: parseFloat(el.dataset.b),
      base: el.dataset.t || "",
    }));
    this.reduced = reduced;
    this.dead = false;

    this.p = 0;                    /* smoothed progress            */
    this.targetP = 0;
    this.pVel = 0;
    this.vel = 0;
    this.cursor = { x: 0.5, y: 0.5 };
    this.cursorTarget = { x: 0.5, y: 0.5 };
    this.inView = false;
    this.videoReady = false;

    const gl = (this.gl = createGL(this.canvas, { alpha: false }));
    if (!gl) { this.dead = true; return; }

    this.prog = buildProgram(gl, QUAD_VERT, FRAG);
    bindFullscreenTriangle(gl);
    gl.useProgram(this.prog);
    this.u = {};
    for (const n of ["u_tex", "u_prev", "u_blend", "u_res", "u_time", "u_box", "u_crop", "u_p", "u_vel", "u_cursor", "u_fade", "u_fx"]) {
      this.u[n] = gl.getUniformLocation(this.prog, n);
    }
    gl.uniform1i(this.u.u_tex, 0);
    gl.uniform1i(this.u.u_prev, 1);
    const c = CONFIG.crop;
    gl.uniform4f(this.u.u_crop, c.u0, c.v0, c.u1, c.v1);
    gl.uniform1f(this.u.u_fx, this.reduced ? 0 : 1);

    const makeTex = () => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    };
    this.texCur = makeTex();
    this.texPrev = makeTex();
    this.blend = 1;
    this.blendStart = 0;
    this.firstFrame = true;

    this.loadVideo();
    this.resize();

    /* only render while the chapter is on screen */
    new IntersectionObserver(
      (es) => { this.inView = es[0].isIntersecting; },
      { rootMargin: "20% 0px" }
    ).observe(section);

    addEventListener("pointermove", (e) => {
      this.cursorTarget.x = e.clientX / innerWidth;
      this.cursorTarget.y = 1 - e.clientY / innerHeight;
    });
  }

  /* blob-load the footage so every scrub seek hits local memory */
  async loadVideo() {
    const v = document.createElement("video");
    v.muted = true;
    v.playsInline = true;
    v.preload = "auto";
    try {
      const r = await fetch(CONFIG.videoSrc);
      v.src = URL.createObjectURL(await r.blob());
    } catch {
      v.src = CONFIG.videoSrc;                 /* stream as fallback */
    }
    await new Promise((res) => {
      v.addEventListener("loadeddata", res, { once: true });
      setTimeout(res, 5000);
    });
    this.video = v;
    this.duration = v.duration || 8;
    this.videoReady = v.readyState >= 2;
    this._lastUpload = -1;
    if (this.videoReady) v.currentTime = 0.001;  /* decode first frame */
  }

  resize() {
    if (this.dead) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.canvas.width = Math.round(innerWidth * dpr);
    this.canvas.height = Math.round(innerHeight * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);

    /* cover-fit frame, subject on the anchor (same rig as the hero) */
    const A = ((CONFIG.crop.u1 - CONFIG.crop.u0) * CONFIG.vidW) /
              ((CONFIG.crop.v1 - CONFIG.crop.v0) * CONFIG.vidH);
    const h = Math.max(innerHeight, innerWidth / A);
    const w = h * A;
    const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
    const x = clamp(CONFIG.anchor.x * innerWidth - CONFIG.focus.x * w, innerWidth - w, 0);
    const y = clamp(CONFIG.anchor.y * innerHeight - CONFIG.focus.y * h, innerHeight - h, 0);
    const gl = this.gl;
    gl.useProgram(this.prog);
    gl.uniform4f(this.u.u_box,
      x / innerWidth, 1 - (y + h) / innerHeight,
      (x + w) / innerWidth, 1 - y / innerHeight);
  }

  /* scroll position → target progress across the whole track */
  readScroll() {
    const r = this.section.getBoundingClientRect();
    const track = r.height - innerHeight;
    if (track <= 0) return;
    this.targetP = Math.min(Math.max(-r.top / track, 0), 1);
  }

  update(dt, time) {
    if (this.dead) return;
    this.readScroll();
    if (!this.inView) return;

    /* liquid scrub: a critically-damped spring — the timeline eases
       into motion and glides to rest, identical in both directions */
    const stiff = 30;
    const damp = 2 * Math.sqrt(stiff);
    const acc = (this.targetP - this.p) * stiff - this.pVel * damp;
    this.pVel += acc * dt;
    this.p += this.pVel * dt;
    if (this.p < 0) { this.p = 0; this.pVel = 0; }
    if (this.p > 1) { this.p = 1; this.pVel = 0; }
    this.vel += (this.pVel - this.vel) * (1 - Math.exp(-dt * 5));

    const ck = 1 - Math.exp(-dt * 5);
    this.cursor.x += (this.cursorTarget.x - this.cursor.x) * ck;
    this.cursor.y += (this.cursorTarget.y - this.cursor.y) * ck;

    /* sequence progress: video occupies the span between the beats */
    const { entry, exit } = CONFIG;
    const seq = Math.min(Math.max((this.p - entry) / (exit - entry), 0), 1);

    /* scrub — frame-accurate against the 30 fps all-intra store;
       only issue a seek when the last one has landed */
    if (this.videoReady && this.video && !this.video.seeking) {
      const want = seq * Math.max(this.duration - 0.05, 0);
      if (Math.abs(want - this.video.currentTime) > 1 / 30) {
        this.video.currentTime = want;
      }
    }

    this.updateCaptions(seq);
    this.render(time, seq);
  }

  updateCaptions(seq) {
    for (const c of this.caps) {
      const local = (seq - c.a) / (c.b - c.a);
      if (local <= 0 || local >= 1) {
        c.el.style.opacity = 0;
        continue;
      }
      const inR = Math.min(local / 0.16, 1);
      const outR = Math.min((1 - local) / 0.16, 1);
      const o = Math.min(inR, outR);
      /* ease the window edges — no linear pops */
      const eo = o * o * (3 - 2 * o);
      c.el.style.opacity = eo.toFixed(3);
      c.el.style.filter = `blur(${((1 - eo) * 4).toFixed(1)}px)`;
      const drift = (1 - local) * 18 - 9;
      const px = (this.cursor.x - 0.5) * -10;
      c.el.style.transform = `${c.base} translate3d(${px.toFixed(1)}px, ${drift.toFixed(1)}px, 0)`;
    }
  }

  render(time, seq) {
    const { gl, u } = this;
    gl.useProgram(this.prog);

    if (this.videoReady && this.video.readyState >= 2 &&
        this.video.currentTime !== this._lastUpload && !this.video.seeking) {
      this._lastUpload = this.video.currentTime;
      if (this.firstFrame) {
        /* prime both textures so the first dissolve has a source */
        for (const t of [this.texCur, this.texPrev]) {
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.video);
        }
        this.firstFrame = false;
        this.blend = 1;
      } else {
        /* the frame on screen becomes the dissolve source,
           the new frame dissolves in over ~90 ms */
        const spare = this.texPrev;
        this.texPrev = this.texCur;
        this.texCur = spare;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.texCur);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.video);
        this.blendStart = time;
        this.blend = 0;
      }
    }
    if (this.blend < 1) {
      const b = Math.min((time - this.blendStart) / 0.09, 1);
      this.blend = b * b * (3 - 2 * b);
    }

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.texCur);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.texPrev);
    gl.uniform1f(u.u_blend, this.blend);

    /* exposure: black in, black out — eased, never linear */
    const fadeIn = Math.min(this.p / CONFIG.entry, 1);
    const fadeOut = 1 - Math.min(Math.max((this.p - CONFIG.exit) / (1 - CONFIG.exit), 0), 1);
    let fade = Math.min(fadeIn, fadeOut);
    fade = fade * fade * (3 - 2 * fade);

    gl.uniform2f(u.u_res, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.u_time, time);
    gl.uniform1f(u.u_p, seq);
    gl.uniform1f(u.u_vel, this.vel);
    gl.uniform2f(u.u_cursor, this.cursor.x, this.cursor.y);
    gl.uniform1f(u.u_fade, fade);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
