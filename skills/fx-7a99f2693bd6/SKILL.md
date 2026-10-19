---
name: fx-7a99f2693bd6
description: "Recreate intro — original sequence from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# intro — original sequence

Use the [implementation guide](../../documentation/fx-7a99f2693bd6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/js/intro.js) around lines 1–85; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `.gj-logo img, .gji__lock, .gji__final, .gji__gold img`.

- ========================================================================== Geetha Jewellers — PHASE 01 · intro conductor The film itself is pure CSS (css/intro.css). This file only: waits for the first plate to decode (so nothing pops in half-loaded), starts the timeline, performs the FLIP travel of the lockup into the exact header logo rect, swaps to the real logo, and removes the overlay. Reduced motion gets a short fade. A click skips ahead. No layout shift — the page renders normally beneath the fixed overlay. ==========================================================================

Keep the original requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-7a99f2693bd6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
