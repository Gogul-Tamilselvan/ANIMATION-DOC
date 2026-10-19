---
name: fx-5063882e2f19
description: "Recreate Perspective conversation chapter panels from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Perspective conversation chapter panels

Use the [implementation guide](../../documentation/fx-5063882e2f19.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/video.js) around lines 253–338; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. Target: `.v-panel`.

- Panels enter x6em rotateY-16deg scale.9 over.55s and exit x-5em rotateY10deg scale.92 over.35s; bubbles/typing/results carry individual data-at timing.

Keep the original JavaScript / SVG / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-5063882e2f19/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
