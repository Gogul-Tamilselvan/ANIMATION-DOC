# Diagonal image train to horizontal focus row

ID: fx-baf4fd6e5047

## Visual preview
[Open the original live scene](/p/Ghost-Rider--main/). Trigger: Viewport entry / visibility. Target: #becoming. Status: target animation API observed.

## Description
Image sequence first travels diagonally -178vw/-166vh then a single row sweeps left-to-right across center; cards peak presence at viewport center; burning chains swing over train and handoffs fire shockwaves.

Record type: motion / transition. Category: Images & media / Image & video.

## Original source and attribution
[Ghost-Rider--main/js/becoming.js:209](../source-references/Ghost-Rider--main/js/becoming.js) (through line 322). Original project metadata and licensing files are retained in source-references/Ghost-Rider--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Ghost-Rider--main/ on the library server. To reuse the exact scene in another site, copy public/projects/Ghost-Rider--main, source-references/Ghost-Rider--main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Image sequence first travels diagonally -178vw/-166vh then a single row sweeps left-to-right across center; cards peak presence at viewport center; burning chains swing over train and handoffs fire shockwaves.

Source conditions: []
Related files: js/atmos.js

## Reusable implementation
[Context player](../animations/images-media/fx-baf4fd6e5047/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/images-media/fx-baf4fd6e5047/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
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
[Use the reproduction skill](../skills/fx-baf4fd6e5047/SKILL.md).
