# Butterfly flight, landing and startle

ID: fx-c0df02e9ebd4

## Visual preview
[Open the original live scene](/p/a-small-idea-main/). Trigger: Pointer interaction; see the original event handlers. Target: #bf. Status: computed state change observed.

## Description
A 5.6s sine.inOut parameter drives a butterfly into the mapped daisy, then landing/rest wing animation and pointer startle behavior update each frame.

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[a-small-idea-main/invitation.html:1332](../source-references/a-small-idea-main/invitation.html) (through line 1389). Original project metadata and licensing files are retained in source-references/a-small-idea-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, WebGL, Canvas 2D, GLSL, Lenis, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/a-small-idea-main/ on the library server. To reuse the exact scene in another site, copy public/projects/a-small-idea-main, source-references/a-small-idea-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. A 5.6s sine.inOut parameter drives a butterfly into the mapped daisy, then landing/rest wing animation and pointer startle behavior update each frame.
2. const BF = { el: $('#bf'), mode: 'idle', u: 0, x: -200, y: -200, a: 0, sc: 1, startle: 0 };
3. const DAISY = { x: .468, y: .592 };
4. gsap.to(BF.el, { opacity: 1, duration: 0.4 });
5. gsap.fromTo(BF, { u: 0 }, { u: 1, duration: RM ? 1.6 : 5.6, ease: 'sine.inOut', onComplete: landBF });
6. const T = daisyPoint();

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-c0df02e9ebd4/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-c0df02e9ebd4/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  /* Butterfly -------------------------------------------------------------- */
  const BF = { el: $('#bf'), mode: 'idle', u: 0, x: -200, y: -200, a: 0, sc: 1, startle: 0 };
  const win0 = $('#win0');
  const DAISY = { x: .468, y: .592 };
  function daisyPoint() {
    const r = win0.getBoundingClientRect();
    const p = P0.toLocal(DAISY.x, DAISY.y);
    return { x: r.left + p.x, y: r.top + p.y };
  }
  const bez = (a, b, c, d, t) => { const m = 1 - t; return m * m * m * a + 3 * m * m * t * b + 3 * m * t * t * c + t * t * t * d; };
  const bezD = (a, b, c, d, t) => { const m = 1 - t; return 3 * m * m * (b - a) + 6 * m * t * (c - b) + 3 * t * t * (d - c); };
  function flyIn() {
    BF.mode = 'fly';
    BF.el.classList.add('is-flying');
    BF.p0 = { x: -vp.w * 0.06 - 60, y: vp.h * (LAND ? 0.72 : 0.84) };
    BF.p1 = { x: vp.w * (LAND ? 0.18 : 0.12), y: vp.h * (LAND ? 0.08 : 0.16) };
    gsap.to(BF.el, { opacity: 1, duration: 0.4 });
    gsap.fromTo(BF, { u: 0 }, { u: 1, duration: RM ? 1.6 : 5.6, ease: 'sine.inOut', onComplete: landBF });
  }
  function landBF() {
    BF.mode = 'rest';
    BF.el.classList.remove('is-flying'); BF.el.classList.add('is-resting');
    lines.l2.show();
    gsap.delayedCall(RM ? 0.3 : 1.7, () => lines.l3.show());
    gsap.delayedCall(RM ? 0.6 : 3.2, unlock);
  }
  function updateBF(dt, time) {
    if (BF.mode === 'idle') return;
    const T = daisyPoint();
    let x, y, ang;
    if (BF.mode === 'fly') {
      const u = BF.u, p0 = BF.p0, p1 = BF.p1;
      const p2 = { x: T.x + vp.w * (LAND ? 0.12 : 0.22), y: T.y - vp.h * 0.3 };
      x = bez(p0.x, p1.x, p2.x, T.x, u); y = bez(p0.y, p1.y, p2.y, T.y, u);
      const dx = bezD(p0.x, p1.x, p2.x, T.x, u), dy = bezD(p0.y, p1.y, p2.y, T.y, u);
      const len = Math.hypot(dx, dy) || 1;
      const flutter = RM ? 0 : (Math.sin(u * Math.PI * 9) * 16 + Math.sin(time * 9) * 3) * (1 - u);
      x += (-dy / len) * flutter; y += (dx / len) * flutter + (RM ? 0 : Math.sin(time * 40) * 1.3 * (1 - u));
      ang = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      if (u > 0.82) ang = ang + ((-14 - ang) * (u - 0.82)) / 0.18;
      BF.sc = 1.28 - 0.28 * u;
    } else {
      BF.startle = Math.max(0, BF.startle - dt);
      const lift = BF.startle > 0 ? Math.sin((BF.startle / 0.9) * Math.PI) * 10 : 0;
      x = T.x; y = T.y - lift + (RM ? 0 : Math.sin(time * 1.3) * 1.2);
      ang = -14; BF.sc = 1;
      if (MOTION && BF.startle <= 0 && Math.hypot(M.px - x, M.py - y) < 46) {
        BF.startle = 0.9; BF.el.classList.add('is-startled');
        gsap.delayedCall(0.9, () => BF.el.classList.remove('is-startled'));
      }
    }
    let da = ((ang - BF.a + 540) % 360) - 180;
    BF.a += da * (1 - Math.exp(-8 * dt));
    BF.x = x; BF.y = y;
    const w = BF.el.offsetWidth, h = BF.el.offsetHeight;
    BF.el.style.transform = `translate3d(${(x - w / 2).toFixed(1)}px,${(y - h / 2).toFixed(1)}px,0) rotate(${BF.a.toFixed(2)}deg) scale(${BF.sc.toFixed(3)})`;
  }

```

## Customization
- `duration: 0.4 `
- `duration: RM ? 1.6 : 5.6`
- `ease: 'sine.inOut'`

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
[Use the reproduction skill](../skills/fx-c0df02e9ebd4/SKILL.md).
