---
name: fx-a88b0646c33b
description: "Recreate Touch/mouse before-after image divider from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Touch/mouse before-after image divider

Use the [implementation guide](../../documentation/fx-a88b0646c33b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/beforeafter/beforeafter.js) around lines 1–143; the excerpt alone may depend on its surrounding state.

Trigger: Pointer hover and touch/mouse drag. Target: `[data-anim-beforeafter]`.

- beforeAfter.classList.remove('-right')
- beforeAfter.classList.add('-left')
- beforeAfter.classList.add('-right')
- beforeAfter.classList.remove('-left')
- beforeAfter.classList.remove('-left')
- beforeAfter.classList.remove('-right')
- window.getComputedStyle(beforeAfterArrow).getPropertyValue('width')
- width: beforeAfter.offsetWidth,
- if (posLeft <= beforeAfterSizes.width && posLeft > 0) {
- const way = (posLeft / beforeAfterSizes.width) * 100
- afterItem.style.cssText = `width: ${100 - way}%`
- } else if (posLeft >= beforeAfterSizes.width) {
- afterItem.style.cssText = `width: 0%`
- afterItem.style.cssText = `width: 100%`

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-a88b0646c33b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original before/after panels contain no images or dimensions, producing a zero-height drag handle.
