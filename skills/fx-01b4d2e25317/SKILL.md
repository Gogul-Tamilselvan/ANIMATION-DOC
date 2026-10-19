---
name: fx-01b4d2e25317
description: "Recreate Finale luminous bloom tableau from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Finale luminous bloom tableau

Use the [implementation guide](../../documentation/fx-01b4d2e25317.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/js/finale.js) around lines 200–260; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / pointer / video playback. 

- Canvas bloom world and chapter levels(q) coordinate the final picture, color and mirrored copy; observer suspends offscreen loop.

Keep the original JavaScript / CSS / HTML video implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-01b4d2e25317/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
