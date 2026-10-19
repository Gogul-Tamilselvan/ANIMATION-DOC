---
name: fx-483bcb7bc22c
description: "Recreate scrubber · extract Loop from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# scrubber · extract Loop

Use the [implementation guide](../../documentation/fx-483bcb7bc22c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/scrub/scrubber.js) around lines 190–243; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- duration = video.duration
- captureW = Math.min(quality.scrubWidth, videoW)
- const budget = quality.scrubWidth * quality.scrubWidth * 0.5625
- const fpsBudget = Math.round(duration * 20) // ~20 samples/s is plenty for scrub

Keep the original GSAP / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-483bcb7bc22c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
