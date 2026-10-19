---
name: fx-f979697d730f
description: "Recreate scrubber · create Scrubber from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# scrubber · create Scrubber

Use the [implementation guide](../../documentation/fx-f979697d730f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/scrub/scrubber.js) around lines 35–62; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- export function createScrubber ({ canvas, source, autostart = true, maxFrames = quality.scrubFrames, fit = 'auto' }) {
- let duration = 0

Keep the original GSAP / Canvas 2D implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-f979697d730f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
