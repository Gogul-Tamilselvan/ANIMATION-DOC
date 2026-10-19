---
name: fx-6a349bace2ec
description: "Recreate boot6 — original sequence from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# boot6 — original sequence

Use the [implementation guide](../../documentation/fx-6a349bace2ec.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/scene6/boot6.js) around lines 1–169; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `.f-cap`.

- Original authored boot6 motion and interactions. Inspect the attached complete source, local imports and styles together.

Keep the original Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-6a349bace2ec/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
