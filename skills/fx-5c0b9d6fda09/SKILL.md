---
name: fx-5c0b9d6fda09
description: "Recreate boot2 — original sequence from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# boot2 — original sequence

Use the [implementation guide](../../documentation/fx-5c0b9d6fda09.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/scene2/boot2.js) around lines 1–98; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Original authored boot2 motion and interactions. Inspect the attached complete source, local imports and styles together.
- const SEAM = 0.45;   // seconds of veil on each side of the wrap

Keep the original WebGL / GLSL / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-5c0b9d6fda09/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
