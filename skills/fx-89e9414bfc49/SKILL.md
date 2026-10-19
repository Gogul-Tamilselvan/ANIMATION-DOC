---
name: fx-89e9414bfc49
description: "Recreate mouse · set Mouse Parallax Style from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# mouse · set Mouse Parallax Style

Use the [implementation guide](../../documentation/fx-89e9414bfc49.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/mouse/mouse.js) around lines 77–88; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- el.style.cssText = `transform: translate3D(${

Keep the original requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/parallax-and-depth-effects/fx-89e9414bfc49/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Original HTML fragment is empty; a visual preview would require inventing consuming markup/content.
