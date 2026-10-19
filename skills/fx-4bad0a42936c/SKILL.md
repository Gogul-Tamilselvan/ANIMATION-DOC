---
name: fx-4bad0a42936c
description: "Recreate .hero-card:hover .hero-card-face interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hero-card:hover .hero-card-face interaction

Use the [implementation guide](../../documentation/fx-4bad0a42936c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 4–4; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.hero-card:hover .hero-card-face`.

- .hero-card:hover .hero-card-face { transform:translateY(-30px) rotate(-5deg) scale(1.07) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-4bad0a42936c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
