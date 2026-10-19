---
name: fx-b60d1ff766f5
description: "Recreate Image-count progress counter and loading line from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Image-count progress counter and loading line

Use the [implementation guide](../../documentation/fx-b60d1ff766f5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/preloader/preloader.js) around lines 1–62; the excerpt alone may depend on its surrounding state.

Trigger: Image load/error. Target: `[data-anim-preloader]`.

- htmlDocument.setAttribute('data-anim-preloader-loading', '')
- htmlDocument.setAttribute('data-anim-scrolllock', '')
- showLineLoad ? showLineLoad.style.width = `${progress}%` : null;
- const intervalId = setInterval(() => {
- counter >= progress ? clearInterval(intervalId) : setValueProgress(++counter);
- htmlDocument.setAttribute('data-anim-preloader-loaded', '')

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/loaders-entrances/fx-b60d1ff766f5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Fragment supplies only preload CSS; no source images or load-progress scene exists to drive a meaningful standalone sequence.
