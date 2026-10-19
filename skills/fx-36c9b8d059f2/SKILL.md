---
name: fx-36c9b8d059f2
description: "Recreate main — original sequence from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# main — original sequence

Use the [implementation guide](../../documentation/fx-36c9b8d059f2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/main.js) around lines 1–324; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.stage-wrap, .hero-spacer`.

- Autoplay was refused — offer a single deliberate entry point.
- const MEDIA = 'public/media/';
- const MIN_BLACK = 620;          // the darkness must be felt, even on a fast line
- const L = computeLayout(w, h);

Keep the original Three.js / WebGL / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-36c9b8d059f2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
