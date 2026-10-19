---
name: fx-d97480ebe550
description: "Recreate shop · wire Wish Buttons from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# shop · wire Wish Buttons

Use the [implementation guide](../../documentation/fx-d97480ebe550.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/shop.js) around lines 349–368; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `svg`.

- if (!reduced && window.gsap) gsap.fromTo(b.querySelector('svg'), { scale: 0.7 }, { scale: 1, duration: 0.45, ease: 'luxOut' });

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-d97480ebe550/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
