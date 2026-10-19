---
name: fx-cde66cc7f02e
description: "Recreate Closing scene with staggered typography, magnetic links, and cinematic rewind · apply from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# Closing scene with staggered typography, magnetic links, and cinematic rewind · apply

Use the [implementation guide](../../documentation/fx-cde66cc7f02e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/fin.js) around lines 55–86; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- s.setProperty('--e-atmo', v[0]);
- s.setProperty('--e-mark', v[1]);
- s.setProperty('--e-copy', v[2]);
- s.setProperty('--e-soc',  v[3]);
- s.setProperty('--e-base', v[4]);
- navLinks[i].style.setProperty('--lk', lk);

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-cde66cc7f02e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
