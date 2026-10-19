---
name: fx-b751b5709cf9
description: "Recreate timeline · CSS light layer sync from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# timeline · CSS light layer sync

Use the [implementation guide](../../documentation/fx-b751b5709cf9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/cinematic/timeline.js) around lines 109–132; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- stage.style.setProperty(`--${key}`, map[key].toFixed(3))
- * Calm alternative for prefers-reduced-motion: no scrub, no particles —

Keep the original GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-b751b5709cf9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
