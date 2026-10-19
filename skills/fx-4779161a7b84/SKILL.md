---
name: fx-4779161a7b84
description: "Recreate Pointer-position image magnification from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# Pointer-position image magnification

Use the [implementation guide](../../documentation/fx-4779161a7b84.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/zoom/zoom.js) around lines 1–74; the excerpt alone may depend on its surrounding state.

Trigger: Mouse over, move, out. Target: `[data-anim-zoom]`.

- const zoomValue = +zoomBlock.dataset.animZoom || 3
- cloneImage.setAttribute('data-anim-zoom-image', '')
- width: zoomImage.offsetWidth * zoomValue,
- width: ${imageSize.width}px;
- transform: translate(-${mousePos.left}%,-${mousePos.top}%);

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-4779161a7b84/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original HTML fragment is empty; a visual preview would require inventing consuming markup/content.
