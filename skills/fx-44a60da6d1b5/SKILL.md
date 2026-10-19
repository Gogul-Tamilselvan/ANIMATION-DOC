---
name: fx-44a60da6d1b5
description: "Recreate Sunrise color and light-shaft chapter from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Sunrise color and light-shaft chapter

Use the [implementation guide](../../documentation/fx-44a60da6d1b5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/js/sunrise.js) around lines 332–392; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / pointer / video playback. 

- Gamma-shaped timing drives sunrise grading, shaftAt light beams, petal field, dust and mirrored caption lines.

Keep the original JavaScript / CSS / HTML video implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-44a60da6d1b5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
