# space · loop

ID: fx-efb8cef1381a

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Rotating archive volume with depth lighting and counter-rotating screens. space · loop. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: 3D & perspective / 3D animations.

## Original source and attribution
[GIRL-main/space.js:233](../source-references/GIRL-main/space.js) (through line 294). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
requestAnimationFrame

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. var e = ease(self.revealT / 0.5) * self.exitMul;
2. self.scene.style.opacity = e.toFixed(3);
3. if (self.wall) self.wall.style.opacity = (e * 0.9).toFixed(3);
4. if (self.ui) self.ui.style.opacity = ease((self.revealT - 0.9) / 0.5).toFixed(3);
5. var auto = reduce ? 0 : self.cfg.auto * ease(self.spinUp);
6. sty.setProperty('--spin', self.spin.toFixed(3));
7. sty.setProperty('--cam-x', (47 - self.cmx * 3.2).toFixed(2) + '%');
8. sty.setProperty('--cam-y', (58 - self.cmy * 2.4).toFixed(2) + '%');
9. sty.setProperty('--dolly', self.dolly.toFixed(1));
10. sty.setProperty('--wall-x', (self.cmx * MOUSE_MAX * 0.45).toFixed(1) + 'px');
11. sty.setProperty('--wall-y', (self.cmy * MOUSE_MAX * 0.30).toFixed(1) + 'px');
12. self.revealT = 3; self.scene.style.opacity = 1;
13. if (self.wall) self.wall.style.opacity = .9;
14. if (self.ui) self.ui.style.opacity = 1;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/3d-perspective/fx-efb8cef1381a/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-efb8cef1381a/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
    /* ---- loop ------------------------------------------------------------ */
    this.frame = function (now) {
      if (!self.running) return;
      /* never trust the clock to move forward: a backwards timestamp would
         drive the reveal negative and strand the section unlit */
      var dt = clamp((now - self.last) / 1000, 0, 0.05) || 0.016;
      self.last = now;

      if (self.revealT >= 0 && self.revealT < 3) {
        self.revealT += dt;
        var e = ease(self.revealT / 0.5) * self.exitMul;
        self.scene.style.opacity = e.toFixed(3);
        if (self.wall) self.wall.style.opacity = (e * 0.9).toFixed(3);
        if (self.ui) self.ui.style.opacity = ease((self.revealT - 0.9) / 0.5).toFixed(3);
      }

      if (!self.dragging && !self.frozen) {
        self.spinUp = Math.min(1, self.spinUp + dt / self.cfg.spinUp);
        var auto = reduce ? 0 : self.cfg.auto * ease(self.spinUp);
        self.spin += (auto + self.inertia) * dt;
        self.inertia -= self.inertia * Math.min(1, DAMPING * dt);
        if (Math.abs(self.inertia) < 0.02) self.inertia = 0;
      }
      self.spin = ((self.spin % 360) + 360) % 360;

      /* camera: pointer parallax + the dolly the scroll pushes */
      self.cmx += (self.mx - self.cmx) * 0.06;
      self.cmy += (self.my - self.cmy) * 0.06;
      self.dolly += (self.scrollDolly - self.dolly) * 0.07;

      var sty = self.el.style;
      sty.setProperty('--spin', self.spin.toFixed(3));
      sty.setProperty('--cam-x', (47 - self.cmx * 3.2).toFixed(2) + '%');
      sty.setProperty('--cam-y', (58 - self.cmy * 2.4).toFixed(2) + '%');
      sty.setProperty('--dolly', self.dolly.toFixed(1));
      if (self.wall) {
        sty.setProperty('--wall-x', (self.cmx * MOUSE_MAX * 0.45).toFixed(1) + 'px');
        sty.setProperty('--wall-y', (self.cmy * MOUSE_MAX * 0.30).toFixed(1) + 'px');
      }

      self.paint();
      self.raf = requestAnimationFrame(self.frame);
    };

    this.start = function () {
      if (self.running) return;
      self.running = true; self.last = performance.now();
      self.raf = requestAnimationFrame(self.frame);
    };
    this.stop = function () { self.running = false; cancelAnimationFrame(self.raf); };

    this.wake = function () {
      if (self.revealT >= 0) return;
      if (reduce) {
        self.revealT = 3; self.scene.style.opacity = 1;
        if (self.wall) self.wall.style.opacity = .9;
        if (self.ui) self.ui.style.opacity = 1;
        self.spinUp = 1;
      } else { self.revealT = 0; }
      self.start();
    };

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
[Use the reproduction skill](../skills/fx-efb8cef1381a/SKILL.md).
