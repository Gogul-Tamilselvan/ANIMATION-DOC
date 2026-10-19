---
name: fx-efb8cef1381a
description: "Recreate space · loop from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# space · loop

Use the [implementation guide](../../documentation/fx-efb8cef1381a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/space.js) around lines 233–294; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- var e = ease(self.revealT / 0.5) * self.exitMul;
- self.scene.style.opacity = e.toFixed(3);
- if (self.wall) self.wall.style.opacity = (e * 0.9).toFixed(3);
- if (self.ui) self.ui.style.opacity = ease((self.revealT - 0.9) / 0.5).toFixed(3);
- var auto = reduce ? 0 : self.cfg.auto * ease(self.spinUp);
- sty.setProperty('--spin', self.spin.toFixed(3));
- sty.setProperty('--cam-x', (47 - self.cmx * 3.2).toFixed(2) + '%');
- sty.setProperty('--cam-y', (58 - self.cmy * 2.4).toFixed(2) + '%');
- sty.setProperty('--dolly', self.dolly.toFixed(1));
- sty.setProperty('--wall-x', (self.cmx * MOUSE_MAX * 0.45).toFixed(1) + 'px');
- sty.setProperty('--wall-y', (self.cmy * MOUSE_MAX * 0.30).toFixed(1) + 'px');
- self.revealT = 3; self.scene.style.opacity = 1;
- if (self.wall) self.wall.style.opacity = .9;
- if (self.ui) self.ui.style.opacity = 1;

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-efb8cef1381a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
