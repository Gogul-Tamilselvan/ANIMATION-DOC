---
name: fx-030ef3b20f7a
description: "Recreate preloader · preloader from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# preloader · preloader

Use the [implementation guide](../../documentation/fx-030ef3b20f7a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/preloader/preloader.html) around lines 1–1; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- <style data-anim-preloader="[[once]]" rel="preload">body > *:not(.anim-preloader) {opacity: 0;visibility: hidden;}[data-anim-preloader-loaded] body > *:not(.anim-preloader) {transition: opacity 0.5s ease 0s;opacity: 1;visibility: visible;}</style>

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/loaders-entrances/fx-030ef3b20f7a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Fragment supplies only preload CSS; no source images or load-progress scene exists to drive a meaningful standalone sequence.
