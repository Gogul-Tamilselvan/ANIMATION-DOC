---
name: fx-6a1c19a3b8d7
description: "Recreate shop · 5 · ADDED TO CART SHEET from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# shop · 5 · ADDED TO CART SHEET

Use the [implementation guide](../../documentation/fx-6a1c19a3b8d7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/shop.js) around lines 645–660; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- gsap.fromTo('#addedCard', { y: 26, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, duration: 0.55, ease: 'luxOut' });
- gsap.fromTo('#adTick', { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'luxOut', delay: 0.1 });

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-6a1c19a3b8d7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
