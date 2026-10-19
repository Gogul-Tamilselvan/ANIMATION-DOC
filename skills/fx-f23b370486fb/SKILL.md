---
name: fx-f23b370486fb
description: "Recreate tear · tear Mask from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# tear · tear Mask

Use the [implementation guide](../../documentation/fx-f23b370486fb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/lib/tear.ts) around lines 163–187; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. 

- <filter id='f' x='-4%' y='-40%' width='108%' height='180%' color-interpolation-filters='sRGB'>
- </filter>
- <path d='${fillAbove(pts, width)}' fill='#fff' filter='url(#f)'/>

Keep the original SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-f23b370486fb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
