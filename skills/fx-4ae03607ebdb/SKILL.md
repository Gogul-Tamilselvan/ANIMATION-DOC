---
name: fx-4ae03607ebdb
description: "Recreate Closing scene with staggered typography, magnetic links, and cinematic rewind · frame from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Closing scene with staggered typography, magnetic links, and cinematic rewind · frame

Use the [implementation guide](../../documentation/fx-4ae03607ebdb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/fin.js) around lines 87–129; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- s.setProperty('--pxa', (px * 2).toFixed(2));
- s.setProperty('--pya', (py * 1.4).toFixed(2));
- s.setProperty('--pxm', (px * 5).toFixed(2));
- s.setProperty('--pym', (py * 3).toFixed(2));
- s.setProperty('--pxf', (px * 7).toFixed(2));
- s.setProperty('--pyf', (py * 5).toFixed(2));
- m.el.style.setProperty('--mgx', m.x.toFixed(2));
- m.el.style.setProperty('--mgy', m.y.toFixed(2));

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-4ae03607ebdb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
