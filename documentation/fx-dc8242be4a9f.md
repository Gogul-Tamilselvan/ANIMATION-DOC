# Photo-local petal, seed, spark, firefly and bird swarms

ID: fx-dc8242be4a9f

## Visual preview
[Open the original live scene](/p/a-small-idea-main/). Trigger: User click, tap, or press. Target: .shade. Status: target found · motion unverified.

## Description
Swarm renderer assigns particles to image-coordinate regions. Solid petals/seeds/birds paint before additive lights; tap emits scene-appropriate particles; coarse devices reduce density.

Record type: visual behavior. Category: Canvas & particles / Atmosphere & particles.

## Original source and attribution
[a-small-idea-main/invitation.html:983](../source-references/a-small-idea-main/invitation.html) (through line 1188). Original project metadata and licensing files are retained in source-references/a-small-idea-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, WebGL, Canvas 2D, GLSL, Lenis, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/a-small-idea-main/ on the library server. To reuse the exact scene in another site, copy public/projects/a-small-idea-main, source-references/a-small-idea-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Swarm renderer assigns particles to image-coordinate regions. Solid petals/seeds/birds paint before additive lights; tap emits scene-appropriate particles; coarse devices reduce density.
2. const GLOWS = {};
3. const DENS = COARSE ? 0.7 : 1;
4. const W = this.W, H = this.H, k = g.kind;
5. const A = g.area;
6. const A = g.area;
7. const A = g.area;
8. const P = this.ptr, r = this.win.getBoundingClientRect();
9. const LIVES = [];

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/canvas-particles/fx-dc8242be4a9f/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/canvas-particles/fx-dc8242be4a9f/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  // petals, seeds, sparks, fireflies and birds drawn over the photo
  const GLOWS = {};
  const glowSprite = (rgb) => {
    if (GLOWS[rgb]) return GLOWS[rgb];
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, `rgba(${rgb},1)`); g.addColorStop(0.22, `rgba(${rgb},.6)`); g.addColorStop(1, `rgba(${rgb},0)`);
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return (GLOWS[rgb] = c);
  };
  const pick = (a) => (Array.isArray(a) ? a[(Math.random() * a.length) | 0] : a);
  const DENS = COARSE ? 0.7 : 1;
  class Swarm {
    constructor(win, plate, cfg) { this.win = win; this.p = plate; this.groups = cfg.swarm || []; this.burstCfg = cfg.burst; this.items = []; this.awake = false; this.W = 0; this.H = 0; }
    wake() {
      if (this.awake || RM || !(this.groups.length || this.burstCfg)) return;
      if (!this.cv) {
        this.cv = document.createElement('canvas'); this.cv.className = 'fx'; this.cv.setAttribute('aria-hidden', 'true');
        this.win.insertBefore(this.cv, $('.shade', this.win)); this.ctx = this.cv.getContext('2d');
      }
      this.awake = true; this.size(); this.items = [];
      for (const g of this.groups) if (g.n) for (let i = 0; i < Math.round(g.n * DENS); i++) this.items.push(this.make(g, 'init'));
    }
    sleep() { this.awake = false; this.items = []; if (this.ctx) this.ctx.clearRect(0, 0, this.W, this.H); }
    size() {
      if (!this.cv) return;
      const d = Math.min(window.devicePixelRatio || 1, 2);
      this.W = this.win.clientWidth; this.H = this.win.clientHeight;
      this.cv.width = Math.round(this.W * d); this.cv.height = Math.round(this.H * d);
      this.ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    make(g, mode, x, y) {
      const W = this.W, H = this.H, k = g.kind;
      const p = { g, k, age: 0, life: Infinity, ph: rnd(0, 6.28) };
      const wx = g.wind ? g.wind[0] : 0, wy = g.wind ? g.wind[1] : 0;
      if (mode !== 'burst') {
        if (mode === 'init') { x = rnd(0, W); y = rnd(0, H); }
        else if (Math.abs(wy) > Math.abs(wx)) { x = rnd(0, W); y = wy > 0 ? -12 : H + 12; }
        else { x = wx >= 0 ? -12 : W + 12; y = rnd(0, H); }
      }
      p.x = x; p.y = y; p.vx = wx; p.vy = wy;
      if (k === 'petal') { const s = g.size || [2.5, 5]; p.s = rnd(s[0], s[1]); p.c = pick(g.rgb || '255,255,255'); p.rot = rnd(0, 6.28); p.spin = rnd(-1.6, 1.6); p.fs = rnd(2.5, 6); }
      else if (k === 'mote') { p.r = rnd(0.6, 1.9); p.a = rnd(0.3, 0.8); p.c = pick(g.rgb || '255,250,230'); p.tw = rnd(0.6, 2); }
      else if (k === 'seed') { p.r = rnd(3, 5.5); p.rot = rnd(0, 6.28); p.spin = rnd(-0.6, 0.6); p.a = rnd(0.55, 0.9); }
      else if (k === 'firefly') {
        const A = g.area;
        if (mode !== 'burst') { p.x = rnd(A[0], A[2]) * W; p.y = rnd(A[1], A[3]) * H; }
        p.dir = rnd(0, 6.28); p.sp = rnd(8, 18); p.c = g.rgb || '214,255,150'; p.bs = rnd(0.8, 1.8); p.vx = 0; p.vy = 0;
      } else if (k === 'bird') {
        const A = g.area;
        p.x = mode === 'init' ? rnd(-W, W) : -rnd(30, W * 1.6); p.y0 = rnd(A[1], A[3]) * H; p.y = p.y0;
        p.sp = rnd(16, 28); p.s = rnd(4, 7.5); p.fl = rnd(5, 8);
      } else if (k === 'ember') { p.life = rnd(1.1, 2.6); p.r = rnd(0.7, 1.8); p.vx = rnd(-14, 14); p.vy = -rnd(45, 110); }
      return p;
    }
    burst(x, y, big) {
      const b = this.burstCfg;
      if (!b || !this.awake) return;
      const base = this.groups.find((q) => q.kind === b.kind) || { kind: b.kind, wind: [0, -10] };
      const g = b.rgb ? { ...base, rgb: b.rgb } : base;
      const n = Math.round(b.n * (big ? 1.7 : 1) * DENS);
      for (let i = 0; i < n; i++) {
        const p = this.make(g, 'burst', x + rnd(-6, 6), y + rnd(-6, 6));
        const a = rnd(0, 6.28), sp = rnd(40, 170) * (b.kind === 'ember' ? 1.3 : 1);
        p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp - (b.kind === 'ember' ? 90 : 40);
        p.life = rnd(1.6, 3.4);
        this.items.push(p);
      }
    }
    step(dt, t, ptr) {
      if (!this.awake) return;
      const ctx = this.ctx, W = this.W, H = this.H;
      for (const g of this.groups) {
        if (!g.rate) continue;
        g.acc = (g.acc || 0) + g.rate * DENS * dt;
        while (g.acc >= 1) {
          g.acc -= 1;
          const pt = this.p.toLocal(g.at[0] + rnd(-g.spread, g.spread), g.at[1] + rnd(-0.01, 0.01));
          this.items.push(this.make(g, 'burst', pt.x, pt.y));
        }
      }
      const gx = WIND * 30, gy = -WIND * 45, R = 110;
      for (let i = this.items.length - 1; i >= 0; i--) {
        const p = this.items[i], g = p.g, k = p.k;
        p.age += dt;
        if (p.age > p.life) { this.items.splice(i, 1); continue; }
        if (ptr.on > 0.05) {
          const dx = p.x - ptr.x, dy = p.y - ptr.y, d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) + 0.01, f = (1 - d / R) * ptr.on;
            p.vx += ((dx / d) * 520 + ptr.vx * 2.2) * f * dt;
            p.vy += ((dy / d) * 520 + ptr.vy * 2.2) * f * dt;
          }
        }
        if (k === 'petal' || k === 'mote' || k === 'seed') {
          const wx = g.wind ? g.wind[0] : 0, wy = g.wind ? g.wind[1] : 0;
          const tx = wx * (1 + 0.35 * Math.sin(t * 0.6 + p.ph)) + gx;
          const ty = wy + Math.sin(t * 1.3 + p.ph) * (k === 'mote' ? 4 : 9) + gy;
          const e = Math.min(1, dt * (k === 'mote' ? 0.8 : 1.4));
          p.vx += (tx - p.vx) * e; p.vy += (ty - p.vy) * e;
        } else if (k === 'firefly') {
          p.dir += Math.sin(t * 0.9 + p.ph) * 1.6 * dt;
          const e = Math.min(1, dt * 2);
          p.vx += (Math.cos(p.dir) * p.sp - p.vx) * e; p.vy += (Math.sin(p.dir) * p.sp * 0.6 - p.vy) * e;
          const A = g.area;
          if (p.y < A[1] * H) p.vy += 30 * dt; if (p.y > A[3] * H) p.vy -= 30 * dt;
          if (p.x < A[0] * W) p.vx += 30 * dt; if (p.x > A[2] * W) p.vx -= 30 * dt;
        } else if (k === 'bird') {
          p.vx = p.sp; p.vy = 0; p.y = p.y0 + Math.sin(p.age * 0.5 + p.ph) * 8;
        } else if (k === 'ember') {
          p.vx += Math.sin(p.age * 6 + p.ph) * 40 * dt; p.vy -= 8 * dt;
        }
        p.x += p.vx * dt;
        if (k !== 'bird') p.y += p.vy * dt;
        if (p.life === Infinity && (p.x < -40 || p.x > W + 40 || p.y < -40 || p.y > H + 40)) {
          if (k === 'firefly') { p.x = clamp(p.x, 0, W); p.y = clamp(p.y, 0, H); p.dir += Math.PI; }
          else this.items[i] = this.make(g, 'edge');
        }
      }
      ctx.clearRect(0, 0, W, H);
      // solid things first
      for (const p of this.items) {
        const fade = p.life === Infinity ? 1 : Math.max(0, 1 - p.age / p.life);
        if (p.k === 'petal') {
          const fl = Math.cos(t * p.fs + p.ph);
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot + t * p.spin);
          ctx.scale(p.s * (0.25 + 0.75 * Math.abs(fl)), p.s * 0.55);
          ctx.globalAlpha = 0.9 * fade; ctx.fillStyle = `rgb(${p.c})`;
          ctx.beginPath(); ctx.moveTo(-1, 0); ctx.quadraticCurveTo(0, -1.25, 1, 0); ctx.quadraticCurveTo(0, 1.25, -1, 0); ctx.fill();
          ctx.restore();
        } else if (p.k === 'seed') {
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot + t * p.spin);
          ctx.globalAlpha = p.a * fade; ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = 0.6;
          ctx.beginPath();
          for (let j = 0; j < 9; j++) { const a = (j / 9) * 6.283; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * p.r, Math.sin(a) * p.r); }
          ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 0.9, 0, 6.283); ctx.fill();
          ctx.restore();
        } else if (p.k === 'bird') {
          const f = Math.sin(t * p.fl + p.ph) * p.s * 0.55, s = p.s;
          ctx.globalAlpha = 0.72; ctx.strokeStyle = '#2a1712'; ctx.lineWidth = 1.3; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(p.x - s, p.y - f); ctx.quadraticCurveTo(p.x - s * 0.45, p.y - s * 0.25, p.x, p.y);
          ctx.quadraticCurveTo(p.x + s * 0.45, p.y - s * 0.25, p.x + s, p.y - f); ctx.stroke();
        }
      }
      // then light
      ctx.globalCompositeOperation = 'lighter';
      for (const p of this.items) {
        const fade = p.life === Infinity ? 1 : Math.max(0, 1 - p.age / p.life);
        let a = 0, s = 0, c = '';
        if (p.k === 'mote') { a = p.a * (0.55 + 0.45 * Math.sin(t * p.tw + p.ph)) * fade; s = p.r * 7; c = p.c; }
        else if (p.k === 'firefly') { const b = Math.pow(Math.max(0, Math.sin(t * p.bs + p.ph)), 3); a = 0.15 + 0.85 * b; s = 12 + 9 * b; c = p.c; }
        else if (p.k === 'ember') { a = Math.pow(fade, 1.3) * (0.7 + 0.3 * Math.sin(t * 20 + p.ph)); s = p.r * 8; c = '255,150,60'; }
        else continue;
        ctx.globalAlpha = clamp(a, 0, 1);
        ctx.drawImage(glowSprite(c), p.x - s / 2, p.y - s / 2, s, s);
        if (p.k === 'ember') ctx.drawImage(glowSprite('255,232,190'), p.x - s / 5, p.y - s / 5, s / 2.5, s / 2.5);
      }
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    }
  }

  class Life {
    constructor(plate, win, key) {
      this.p = plate; this.win = win; this.cfg = LIFE[key];
      this.gl = new Living(plate, key); this.sw = new Swarm(win, plate, this.cfg);
      this.awake = false; this.acc = 0; this.n = 0;
      this.ptr = { x: -999, y: -999, vx: 0, vy: 0, on: 0, u: -9, v: -9, vu: 0, vv: 0, lx: null, ly: null };
      plate.life = this;
    }
    wake() { if (RM || this.awake) return; this.awake = true; this.gl.want = true; this.gl.wake(); this.sw.wake(); }
    sleep() { if (!this.awake) return; this.awake = false; this.gl.want = false; this.gl.sleep(); this.sw.sleep(); }
    frame(dt, t) {
      if (!this.awake) return;
      if (!this.gl.gl && !this.gl.failed && !this.gl.waiting) this.gl.wake();
      const P = this.ptr, r = this.win.getBoundingClientRect();
      const x = M.px - r.left, y = M.py - r.top;
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      const active = inside && ((MOTION && M.inside) || performance.now() - M.touchAt < 700);
      P.on = damp(P.on, active ? 1 : 0, 6, dt);
      if (active) {
        if (P.lx != null) {
          P.vx = damp(P.vx, (x - P.lx) / Math.max(dt, 1e-3), 10, dt);
          P.vy = damp(P.vy, (y - P.ly) / Math.max(dt, 1e-3), 10, dt);
        }
        P.x = x; P.y = y; P.lx = x; P.ly = y;
      } else { P.vx = damp(P.vx, 0, 4, dt); P.vy = damp(P.vy, 0, 4, dt); P.lx = P.ly = null; }
      P.vx = clamp(P.vx, -2500, 2500); P.vy = clamp(P.vy, -2500, 2500);
      const uv = this.p.fromLocal(P.x, P.y), z = this.p.geo().z;
      P.u = uv.u; P.v = uv.v; P.vu = P.vx / (this.p.pw * z); P.vv = P.vy / (this.p.ph * z);
      // phones redraw the photo at 30 fps; the petals still move at full speed
      this.acc += dt; this.n++;
      if (!COARSE || this.n % 2 === 0) { this.gl.render(this.acc, t, P); this.acc = 0; }
      this.sw.step(dt, t, P);
    }
    tap(x, y) {
      const uv = this.p.fromLocal(x, y);
      this.gl.ru = uv.u; this.gl.rv = uv.v; this.gl.rip = 0;
      let big = false;
      if (this.cfg.fire) {
        const dx = (uv.u - this.cfg.fire[0]) * 0.56, dy = uv.v - this.cfg.fire[1];
        if (Math.hypot(dx, dy) < 0.09) { this.gl.flare = 1; big = true; }
      }
      this.sw.burst(x, y, big);
    }
  }
  const LIVES = [];
```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-dc8242be4a9f/SKILL.md).
